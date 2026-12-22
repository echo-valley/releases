import { createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const releasePage = "https://github.com/echo-valley/releases/releases/tag/";
const projectNames = new Map([
  ["echo-valley/remorca", "Remorca"],
  ["echo-valley/ndesk", "NDesk"],
  ["echo-valley/merlin-anyconnect-router", "NRouter"],
  ["echo-valley/twinrift", "Twinrift"],
  ["echo-valley/peachbrook", "Peachbrook"],
]);

function projectVersion(value) {
  return /^(?:ndesk-)?v?(\d+\.\d+\.\d+(?:[-+][\w.-]+)?)$/.exec(value)?.[1];
}

function shorten(text, limit) {
  const characters = Array.from(text);
  return characters.length > limit ? `${characters.slice(0, limit - 1).join("")}…` : text;
}

function releaseHighlights(body = "") {
  const highlights = [];
  let versionHeadingSeen = false;
  for (const line of body.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/)) {
    if (/^#{1,6}\s+(?:下载|Downloads?\b|安装|Installation\b)/i.test(line.trim())) break;
    if (/^#{1,6}\s+v?\d+\.\d+\.\d+/i.test(line.trim())) {
      if (versionHeadingSeen) break;
      versionHeadingSeen = true;
    }
    const bullet = /^\s{0,3}(?:[-*+]|\d+\.)\s+(.+)$/.exec(line)?.[1];
    if (!bullet || /^\[[^\]]+\]\([^\s]+\)(?:\s*·.*)?$/.test(bullet)) continue;
    const text = bullet
      .replace(/\[([^\]]+)\]\([^\s]+\)/g, "$1")
      .replace(/[*`]/g, "")
      .trim();
    if (text) highlights.push(`• ${shorten(text, 110)}`);
    if (highlights.length === 3) break;
  }
  return highlights.join("\n");
}

export function buildCard(event) {
  const release = event.release;
  let title, template, summary, link, linkLabel;
  if (event.action === "published" && release && !release.draft && release.tag_name) {
    const name = (release.name || release.tag_name).replace(/\s+\([^()]*\)\s*$/, "").trim();
    title = `🎉　${shorten(name, 72)} · 已发布`;
    template = "turquoise";
    summary = releaseHighlights(release.body ?? "");
    link = `${releasePage}${encodeURIComponent(release.tag_name)}`;
    linkLabel = "下载与更新日志";
  } else if (event.action === "ndesk-released" && event.client_payload?.repository === "echo-valley/ndesk") {
    const version = projectVersion(event.client_payload.version);
    if (!version) throw new Error("Invalid NDesk release version");
    title = `🎉　NDesk v${version} · 已发布`;
    template = "turquoise";
    summary = "macOS Apple Silicon · Windows x64";
    link = "https://degenerates.site/tools";
    linkLabel = "下载 NDesk";
  } else if (event.action === "release-failed" && event.client_payload) {
    const { repository, run_id: runId, version, stage } = event.client_payload;
    const project = projectNames.get(repository?.toLowerCase());
    if (!project || !/^\d+$/.test(runId)) {
      throw new Error("Invalid release failure source");
    }
    const normalizedVersion = projectVersion(version);
    const tag = normalizedVersion ? ` v${normalizedVersion}` : "";
    title = `❌　${shorten(`${project}${tag}`, 72)} · 发布失败`;
    template = "carmine";
    summary = stage ? `失败阶段　${shorten(String(stage), 110)}` : "发版流程未完成";
    link = `https://github.com/${repository}/actions/runs/${runId}`;
    linkLabel = "查看构建日志";
  } else {
    throw new Error("Unsupported release event");
  }

  const elements = [];
  if (summary) elements.push({ tag: "div", text: { tag: "plain_text", content: summary } });
  elements.push({ tag: "markdown", content: `[${linkLabel}](${link})` });
  return {
    msg_type: "interactive",
    card: {
      schema: "2.0",
      header: { template, title: { tag: "plain_text", content: title } },
      body: { elements },
    },
  };
}

export async function sendCard(webhook, card, secret, send = fetch) {
  if (!/^https:\/\/open\.feishu\.cn\/open-apis\/bot\/v2\/hook\/[\w-]+$/.test(webhook)) {
    throw new Error("Invalid FEISHU_RELEASE_WEBHOOK");
  }
  const timestamp = String(Math.floor(Date.now() / 1000));
  const payload = secret
    ? { ...card, timestamp, sign: createHmac("sha256", `${timestamp}\n${secret}`).digest("base64") }
    : card;
  const response = await send(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  }).catch(() => {
    throw new Error("Feishu webhook request failed");
  });
  if (!response.ok) throw new Error(`Feishu webhook returned HTTP ${response.status}`);
  const result = await response.json().catch(() => null);
  const code = result?.code ?? result?.StatusCode;
  if (code !== 0)
    throw new Error(`Feishu rejected the card (code ${Number.isInteger(code) ? code : "unknown"})`);
}

async function main() {
  const { FEISHU_RELEASE_WEBHOOK, FEISHU_RELEASE_SIGNING_SECRET, GITHUB_EVENT_PATH } = process.env;
  if (!FEISHU_RELEASE_WEBHOOK) {
    console.log("::notice::FEISHU_RELEASE_WEBHOOK is not configured");
    return;
  }
  const event = JSON.parse(await readFile(GITHUB_EVENT_PATH, "utf8"));
  await sendCard(FEISHU_RELEASE_WEBHOOK, buildCard(event), FEISHU_RELEASE_SIGNING_SECRET);
  console.log("Feishu release card sent");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
  });
}
