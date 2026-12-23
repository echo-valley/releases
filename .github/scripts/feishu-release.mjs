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

const downloadHeadingPattern = /^#{1,6}\s+(?:下载|Downloads?\b|Direct OSS Downloads|安装|Installation\b)/i;
const compoundExtensionPattern = /\.(tar\.gz|tar\.xz|tar\.bz2|tar\.zst)$/i;
const knownExtensionPattern = /\.(dmg|zip|exe|msi|pkg|apk|ipa|deb|rpm|appimage|7z|tgz)$/i;

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function urlPathname(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return String(url ?? "").split(/[?#]/, 1)[0];
  }
}

function urlFilename(url) {
  const segment = urlPathname(url).split("/").pop() ?? "";
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function isIgnoredDownload(label, url) {
  const normalizedLabel = String(label ?? "").replace(/[*`]/g, "").trim();
  const normalizedUrl = String(url ?? "").trim();
  if (!normalizedUrl) return true;
  if (/\/(?:tree|blob)\//i.test(urlPathname(normalizedUrl))) return true;
  const filename = urlFilename(normalizedUrl);
  const checksumOrMeta =
    /(?:^|[\s._/-])(?:sha(?:256|512)?sums?|checksums?|md5sums?)(?:$|[\s._/-])/i;
  if (checksumOrMeta.test(normalizedLabel) || checksumOrMeta.test(filename)) return true;
  if (/\.(?:sha256|sha512|sha256sum|sig|asc|blockmap|json|ya?ml|txt|md)$/i.test(filename)) {
    return true;
  }
  if (
    /^(?:安装说明|使用说明|文档|校验|release\s*notes?|changelog|installation(?:\s+guide)?|docs?|documentation|readme)$/i.test(
      normalizedLabel,
    ) ||
    /安装说明/.test(normalizedLabel)
  ) {
    return true;
  }
  return false;
}

function downloadExtension(label, url) {
  const filename = urlFilename(url);
  const compound = compoundExtensionPattern.exec(filename);
  if (compound) return `.${compound[1].toLowerCase()}`;
  const simple = knownExtensionPattern.exec(filename);
  if (simple) return `.${simple[1].toLowerCase()}`;
  const text = String(label ?? "");
  if (/\btar\.gz\b/i.test(text)) return ".tar.gz";
  if (/\btar\.xz\b/i.test(text)) return ".tar.xz";
  if (/\btar\.bz2\b/i.test(text)) return ".tar.bz2";
  if (/\bDMG\b/i.test(text)) return ".dmg";
  if (/\bZIP\b/i.test(text)) return ".zip";
  if (/\b(?:EXE|NSIS|Inno\s*Setup)\b/i.test(text)) return ".exe";
  if (/\bMSI\b/i.test(text)) return ".msi";
  if (/\bPKG\b/i.test(text)) return ".pkg";
  if (/\bAPK\b/i.test(text)) return ".apk";
  if (/\bIPA\b/i.test(text)) return ".ipa";
  if (/\bDEB\b/i.test(text)) return ".deb";
  if (/\bRPM\b/i.test(text)) return ".rpm";
  if (/\bAppImage\b/i.test(text)) return ".appimage";
  return null;
}

function detectPlatform(label) {
  const text = String(label ?? "").trim();
  if (/(?:^|[\s_-])(?:macOS|darwin|osx)(?:$|[\s_.)(-])/i.test(text)) return "macOS";
  if (/(?:^|[\s_-])(?:Windows|win(?:32|64)?)(?:$|[\s_.)(-])/i.test(text)) return "Windows";
  if (/(?:^|[\s_-])linux(?:$|[\s_.)(-])/i.test(text)) return "Linux";
  if (/(?:^|[\s_-])android(?:$|[\s_.)(-])/i.test(text)) return "Android";
  if (/(?:^|[\s_-])ios(?:$|[\s_.)(-])/i.test(text)) return "iOS";
  return null;
}

function compactDownloadLabel(label, url = "") {
  const trimmed = String(label ?? "").replace(/[*`]/g, "").trim();
  const ext = downloadExtension(trimmed, url);
  const platform = detectPlatform(trimmed);
  if (platform) {
    return ext ? `${platform} (${ext})` : platform;
  }
  if (!ext) return trimmed;
  const extWithDotPattern = new RegExp(`\\(${escapeRegExp(ext)}\\)$`, "i");
  if (extWithDotPattern.test(trimmed)) return trimmed;
  const extNoDotPattern = new RegExp(`\\s*\\(${escapeRegExp(ext.slice(1))}\\)$`, "i");
  if (extNoDotPattern.test(trimmed)) {
    return trimmed.replace(extNoDotPattern, ` (${ext})`);
  }
  const trailingExtPattern = new RegExp(`${escapeRegExp(ext)}$`, "i");
  const base = trailingExtPattern.test(trimmed) ? trimmed.slice(0, -ext.length).trim() : trimmed;
  return base ? `${base} (${ext})` : `(${ext})`;
}

function parseDownloadLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return null;

  const bullet = /^\s{0,3}(?:[-*+]|\d+\.)\s+(.+)$/.exec(line)?.[1];
  if (bullet) {
    const link = /\[([^\]]+)\]\(([^\s)]+)\)/.exec(bullet);
    if (link && !isIgnoredDownload(link[1], link[2])) {
      return { label: compactDownloadLabel(link[1], link[2]), url: link[2] };
    }
    return null;
  }

  if (trimmed.includes("|")) {
    const cells = trimmed
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
    if (cells.length >= 2 && !cells.every((cell) => /^:?-{2,}:?$/.test(cell))) {
      const linkCellIndex = cells.findIndex((cell) => /\[([^\]]+)\]\(([^\s)]+)\)/.test(cell));
      if (linkCellIndex !== -1) {
        const link = /\[([^\]]+)\]\(([^\s)]+)\)/.exec(cells[linkCellIndex]);
        const platformCell =
          linkCellIndex > 0
            ? cells[0]
            : cells.find(
                (cell, index) =>
                  index !== linkCellIndex &&
                  cell &&
                  !/^\d+(?:\.\d+)?\s*(?:B|KB|MB|GB)\b/i.test(cell),
              );
        const rawLabel = platformCell || link[1];
        const url = link[2];
        if (!isIgnoredDownload(rawLabel, url) && !isIgnoredDownload(link[1], url)) {
          return { label: compactDownloadLabel(rawLabel, url), url };
        }
      }
    }
  }

  return null;
}

function releaseSections(body = "", assets = []) {
  const changelog = [];
  const downloads = [];
  let section = "changelog";
  for (const line of body.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (/^#{1,6}\s+/.test(trimmed)) {
      if (downloadHeadingPattern.test(trimmed)) {
        section = "downloads";
      } else if (section === "downloads") {
        section = "other";
      }
      continue;
    }
    if (section === "downloads") {
      const entry = parseDownloadLine(line);
      if (entry) downloads.push(entry);
      continue;
    }
    if (section !== "changelog" || changelog.length === 3) continue;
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
  if (!downloads.length && Array.isArray(assets)) {
    for (const asset of assets) {
      const url = asset?.browser_download_url;
      const name = asset?.name || urlFilename(url);
      if (!url || isIgnoredDownload(name, url)) continue;
      downloads.push({ label: compactDownloadLabel(name, url), url });
    }
  }
  return { changelog, downloads };
}

function listSection(heading, items, bottomMargin = 0) {
  return [
    { tag: "markdown", content: heading },
    {
      tag: "markdown",
      margin: `4px 0px ${bottomMargin}px 18px`,
      content: items.map((item) => `- ${item}`).join("\n"),
    },
  ];
}

export function buildCard(event) {
  const release = event.release;
  let title, template, elements;
  if (event.action === "published" && release && !release.draft && release.tag_name) {
    const name = (release.name || release.tag_name).replace(/\s+\([^()]*\)\s*$/, "").trim();
    title = `🎉${shorten(name, 72)} · 已发布`;
    template = "turquoise";
    const sections = releaseSections(release.body ?? "", release.assets);
    const downloadLink = `${releasePage}${encodeURIComponent(release.tag_name)}`;
    const changelogItems = sections.changelog.length ? sections.changelog : ["[Release notes]"];
    const downloadItems = sections.downloads.length
      ? sections.downloads.map(({ label, url }) => `[${label}](${url})`)
      : [`[Release page](${downloadLink})`];
    elements = [
      ...listSection("📝 **Changelog:**", changelogItems, 10),
      ...listSection("📦 **Download:**", downloadItems, 0),
    ];
  } else if (event.action === "ndesk-released" && event.client_payload?.repository === "echo-valley/ndesk") {
    const version = projectVersion(event.client_payload.version);
    if (!version) throw new Error("Invalid NDesk release version");
    title = `🎉NDesk v${version} · 已发布`;
    template = "turquoise";
    elements = listSection("📦 **Download:**", ["[NDesk](https://degenerates.site/tools)"], 0);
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
    elements = [
      ...listSection("🧩 **Stage:**", [stageText], 10),
      ...listSection("🔍 **Details:**", [`[查看构建日志](https://github.com/${repository}/actions/runs/${runId})`], 0),
    ];
  } else {
    throw new Error("Unsupported release event");
  }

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
