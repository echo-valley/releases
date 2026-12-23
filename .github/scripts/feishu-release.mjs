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

function compactDownloadLabel(platform) {
  if (/^macOS/i.test(platform)) return /DMG/i.test(platform) ? "macOS DMG" : "macOS ZIP";
  if (/^Windows/i.test(platform)) return /ZIP/i.test(platform) ? "Windows ZIP" : "Windows EXE";
  return platform;
}

function releaseSections(body = "") {
  const changelog = [];
  const downloads = [];
  let section = "changelog";
  for (const line of body.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/)) {
    if (/^#{1,6}\s+(?:下载|Downloads?\b|Direct OSS Downloads|安装|Installation\b)/i.test(line.trim())) {
      section = "downloads";
      continue;
    }
    if (section === "downloads") {
      const cells = line.split("|").map((cell) => cell.trim());
      const link = /\[([^\]]+)\]\(([^\s)]+)\)/.exec(line);
      if (cells.length >= 3 && link) {
        const platform = cells[1];
        downloads.push({ label: compactDownloadLabel(platform), url: link[2] });
      }
      continue;
    }
    if (changelog.length === 3) continue;
    const bullet = /^\s{0,3}(?:[-*+]|\d+\.)\s+(.+)$/.exec(line)?.[1];
    if (!bullet) continue;
    const text = bullet
      .replace(/\[([^\]]+)\]\([^\s]+\)/g, "$1")
      .replace(/[*`]/g, "")
      .trim();
    if (text) {
      const links = [...bullet.matchAll(/\[([^\]]+)\]\(([^\s)]+)\)/g)];
      const formatted = bullet.replace(/[*`]/g, "").trim();
      changelog.push(links.length ? formatted : shorten(formatted, 110));
    }
  }
  return { changelog, downloads };
}

export function buildCard(event) {
  const release = event.release;
  let title, template, body;
  if (event.action === "published" && release && !release.draft && release.tag_name) {
    const name = (release.name || release.tag_name).replace(/\s+\([^()]*\)\s*$/, "").trim();
    title = `🎉${shorten(name, 72)} · 已发布`;
    template = "turquoise";
    const sections = releaseSections(release.body ?? "");
    const downloadLink = `${releasePage}${encodeURIComponent(release.tag_name)}`;
    body = [
      `📝 **Changelog:**\n${(sections.changelog.length ? sections.changelog : ["[Release notes]"]).map((item) => `- ${item}`).join("\n")}`,
      `📦 **Download:**\n${(sections.downloads.length ? sections.downloads.map(({ label, url }) => `[${label}](${url})`) : [`[Release page](${downloadLink})`]).map((item) => `- ${item}`).join("\n")}`,
    ].join("\n\n");
  } else if (event.action === "ndesk-released" && event.client_payload?.repository === "echo-valley/ndesk") {
    const version = projectVersion(event.client_payload.version);
    if (!version) throw new Error("Invalid NDesk release version");
    title = `🎉NDesk v${version} · 已发布`;
    template = "turquoise";
    body = "📦 **Download:**\n- [NDesk](https://degenerates.site/tools)";
  } else if (event.action === "release-failed" && event.client_payload) {
    const { repository, run_id: runId, version, stage } = event.client_payload;
    const project = projectNames.get(repository?.toLowerCase());
    if (!project || !/^\d+$/.test(runId)) {
      throw new Error("Invalid release failure source");
    }
    const normalizedVersion = projectVersion(version);
    const tag = normalizedVersion ? ` v${normalizedVersion}` : "";
    title = `❌${shorten(`${project}${tag}`, 72)} · 发布失败`;
    template = "red";
    const stageText = stage ? shorten(String(stage), 110) : "发版流程未完成";
    body = `🧩 **Stage:** ${stageText}\n🔍 **Details:** [查看构建日志](https://github.com/${repository}/actions/runs/${runId})`;
  } else {
    throw new Error("Unsupported release event");
  }

  return {
    msg_type: "interactive",
    card: {
      schema: "2.0",
      header: { template, title: { tag: "plain_text", content: title } },
      body: { elements: [{ tag: "markdown", content: body }] },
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
