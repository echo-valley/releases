import { createHash, createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const releasePage = "https://github.com/echo-valley/releases/releases/tag/";
const projectNames = new Map([
  ["echo-valley/remorca", "Remorca"],
  ["echo-valley/ndesk", "NDesk"],
  ["echo-valley/merlin-anyconnect-router", "NRouter"],
  ["echo-valley/twinrift", "Twinrift"],
  ["echo-valley/peachbrook", "Peachbrook"],
  ["echo-valley/caretakers-multiplayer-rs", "Caretakers Multiplayer"],
  ["echo-valley/flight-chess-wechat-mini-program", "Flight Chess"],
]);

const releasedDispatches = new Map([
  ["ndesk-released", { repository: "echo-valley/ndesk", name: "NDesk", url: "https://degenerates.site/tools" }],
  [
    "nrouter-released",
    {
      repository: "echo-valley/merlin-anyconnect-router",
      name: "NRouter",
      url: "https://degenerates.site/network-tools",
    },
  ],
]);

function projectVersion(value) {
  const normalized = String(value ?? "").trim().replace(/^(?:ndesk|nrouter)-/i, "");
  return /^v?(\d+\.\d+\.\d+(?:[-+][\w.-]+)?)$/i.exec(normalized)?.[1];
}

function shorten(text, limit) {
  const characters = Array.from(text);
  return characters.length > limit ? `${characters.slice(0, limit - 1).join("")}…` : text;
}

const downloadHeadingPattern = /^#{1,6}\s+(?:下载|Downloads?\b|Direct OSS Downloads)/i;
const changelogHeadingPattern =
  /^#{1,6}\s+(?:更新日志|更新内容|更新亮点|变更日志|变更内容|版本亮点|Changelog\b|What['’]?s\s+Changed\b|Changes\b|Highlights\b|Release\s*Notes?\b)/i;
const fileSizePattern = /^[(\uFF08]?\d+(?:\.\d+)?\s*(?:[KMGT]i?)?B[)\uFF09]?$/i;
const connectorOnlyPattern = /^(?:或|和|与|及|and|or|\/|&|\+)$/i;
const leadingFileSizePattern =
  /^[(\uFF08]?\d+(?:\.\d+)?\s*(?:[KMGT]i?)?B[)\uFF09]?(?:[\s·•/|,;:：-]+|$)/i;
const leadingConnectorPattern = /^(?:或|和|与|及|and|or)(?:[\s·•/|,;:：]+|$)/i;
const checksumHexPattern = /^(?:sha(?:256|512)\s*:\s*)?[a-f0-9]{64}(?:[a-f0-9]{64})?$/i;
const markdownLinkPattern = /\[([^\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)\)/g;
const compoundExtensionPattern = /\.(tar\.gz|tar\.xz|tar\.bz2|tar\.zst)$/i;
const knownExtensionPattern = /\.(dmg|zip|exe|msi|pkg|apk|ipa|deb|rpm|appimage|7z|tgz)$/i;
const explicitExtensionPattern = /\.[a-z][a-z0-9]{0,7}$/i;
const genericDownloadLabelPattern =
  /^(?:直接下载|立即下载|点击下载|下载|download(?:\s+now)?|installer|package|安装包|客户端|主程序|直链|dmg|zip|exe|msi|pkg|apk|ipa|deb|rpm|appimage|7z|tgz|tar\.(?:gz|xz|bz2|zst))$/i;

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

function formatMarkdownLink(label, url) {
  const safeLabel = String(label ?? "")
    .replace(/\[/g, "(")
    .replace(/\]/g, ")")
    .replace(/\s+/g, " ")
    .trim();
  const safeUrl = String(url ?? "")
    .trim()
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29");
  return `[${safeLabel}](${safeUrl})`;
}

function isIgnoredDownload(label, url) {
  const normalizedUrl = String(url ?? "").trim();
  if (!/^https?:\/\//i.test(normalizedUrl)) return true;
  const normalizedLabel = String(label ?? "").replace(/[*`]/g, "").trim();
  if (/\/(?:tree|blob|archive)\//i.test(urlPathname(normalizedUrl))) return true;
  const filename = urlFilename(normalizedUrl);
  if (/^RELEASES$/i.test(filename)) return true;
  const checksumOrMeta =
    /(?:^|[\s._/-])(?:sha(?:256|512)?sums?|checksums?|md5sums?)(?:$|[\s._/-])/i;
  if (checksumOrMeta.test(normalizedLabel) || checksumOrMeta.test(filename)) return true;
  if (
    /\.(?:sha256|sha512|sha256sum|sha512sum|sha1|md5|b2sum|sig|minisig|asc|gpg|pem|pub|blockmap|jsonl?|ya?ml|txt|md|nupkg)$/i.test(
      filename,
    )
  ) {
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
  if (explicitExtensionPattern.test(filename)) return null;
  const text = String(label ?? "");
  if (/\btar\.gz\b/i.test(text)) return ".tar.gz";
  if (/\btar\.xz\b/i.test(text)) return ".tar.xz";
  if (/\btar\.bz2\b/i.test(text)) return ".tar.bz2";
  if (/\btar\.zst\b/i.test(text)) return ".tar.zst";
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
  if (/\b7z\b/i.test(text)) return ".7z";
  if (/\bTGZ\b/i.test(text)) return ".tgz";
  return null;
}

function detectPlatform(label) {
  const text = String(label ?? "").trim();
  if (/(?:^|[^a-zA-Z0-9])(?:macOS|darwin|osx)(?:$|[^a-zA-Z0-9])/i.test(text)) return "macOS";
  if (/(?:^|[^a-zA-Z0-9])(?:Windows|win(?:32|64)?)(?:$|[^a-zA-Z0-9])/i.test(text)) return "Windows";
  if (/(?:^|[^a-zA-Z0-9])linux(?:$|[^a-zA-Z0-9])/i.test(text)) return "Linux";
  if (/(?:^|[^a-zA-Z0-9])android(?:$|[^a-zA-Z0-9])/i.test(text)) return "Android";
  if (/(?:^|[^a-zA-Z0-9])ios(?:$|[^a-zA-Z0-9])/i.test(text)) return "iOS";
  return null;
}

function compactDownloadLabel(label, url = "", context = "") {
  const trimmed = String(label ?? "").replace(/[*`]/g, "").trim();
  const trimmedContext = String(context ?? "").replace(/[*`]/g, "").trim();
  const ext =
    downloadExtension(trimmed, url) ??
    (trimmedContext ? downloadExtension(trimmedContext, url) : null);
  const platform =
    detectPlatform(trimmed) ??
    (trimmedContext ? detectPlatform(trimmedContext) : null) ??
    (genericDownloadLabelPattern.test(trimmed) ? detectPlatform(urlFilename(url)) : null);
  if (platform) {
    return ext ? `${platform} (${ext})` : platform;
  }
  const baseLabel =
    genericDownloadLabelPattern.test(trimmed) && trimmedContext ? trimmedContext : trimmed;
  if (!ext) return baseLabel;
  const extWithDotPattern = new RegExp(`\\(${escapeRegExp(ext)}\\)$`, "i");
  if (extWithDotPattern.test(baseLabel)) return baseLabel;
  const extNoDotPattern = new RegExp(`\\s*\\(${escapeRegExp(ext.slice(1))}\\)$`, "i");
  if (extNoDotPattern.test(baseLabel)) {
    return baseLabel.replace(extNoDotPattern, ` (${ext})`);
  }
  const trailingExtPattern = new RegExp(`${escapeRegExp(ext)}$`, "i");
  const base = trailingExtPattern.test(baseLabel)
    ? baseLabel.slice(0, -ext.length).trim()
    : baseLabel;
  return base ? `${base} (${ext})` : `(${ext})`;
}

function extractArch(text) {
  const value = String(text ?? "");
  if (/(?:^|[\s_./·(（)）-])(?:universal2?|fat)(?:$|[\s_./·)）（(-])/i.test(value)) return "universal";
  if (/(?:^|[\s_./·(（)）-])(?:arm64|aarch64|apple\s*silicon)(?:$|[\s_./·)）（(-])/i.test(value)) {
    return "arm64";
  }
  if (/(?:^|[\s_./·(（)）-])(?:x86_64|amd64|x64|intel)(?:$|[\s_./·)）（(-])/i.test(value)) return "x64";
  if (/(?:^|[\s_./·(（)）-])(?:x86|i[36]86|ia32|win32)(?:$|[\s_./·)）（(-])/i.test(value)) return "x86";
  if (/(?:^|[\s_./·(（)）-])(?:armv7l?|armhf|arm32)(?:$|[\s_./·)）（(-])/i.test(value)) return "armv7";
  return null;
}

function extractVariant(text) {
  const value = String(text ?? "");
  if (/(?:^|[\s_./·(（)）-])(?:portable|便携版?)(?:$|[\s_./·)）（(-])/i.test(value)) return "portable";
  if (/(?:^|[\s_./·(（)）-])inno(?:\s*setup)?(?:$|[\s_./·)）（(-])/i.test(value)) return "inno";
  if (/(?:^|[\s_./·(（)）-])nsis(?:$|[\s_./·)）（(-])/i.test(value)) return "nsis";
  if (/(?:^|[\s_./·(（)）-])(?:setup|installer|安装版?)(?:$|[\s_./·)）（(-])/i.test(value)) return "setup";
  if (/(?:^|[\s_./·(（)）-])standalone(?:$|[\s_./·)）（(-])/i.test(value)) return "standalone";
  if (/(?:^|[\s_./·(（)）-])musl(?:$|[\s_./·)）（(-])/i.test(value)) return "musl";
  if (/(?:^|[\s_./·(（)）-])gnu(?:$|[\s_./·)）（(-])/i.test(value)) return "gnu";
  if (/(?:^|[\s_./·(（)）-])lite(?:$|[\s_./·)）（(-])/i.test(value)) return "lite";
  if (/(?:^|[\s_./·(（)）-])full(?:$|[\s_./·)）（(-])/i.test(value)) return "full";
  return null;
}

function insertQualifier(label, qualifier) {
  const trimmed = String(qualifier ?? "").trim();
  if (!trimmed) return label;
  const extMatch = /\s+(\(\.[^()]+\))$/.exec(label);
  if (extMatch) {
    return `${label.slice(0, extMatch.index)} ${trimmed} ${extMatch[1]}`;
  }
  return `${label} ${trimmed}`;
}

function filenameStem(url) {
  const name = urlFilename(url);
  if (!name) return "";
  const compound = compoundExtensionPattern.exec(name);
  if (compound) return name.slice(0, compound.index);
  const simple = knownExtensionPattern.exec(name);
  if (simple) return name.slice(0, simple.index);
  return name;
}

function disambiguateDownloads(entries) {
  const groups = new Map();
  entries.forEach((entry, index) => {
    const list = groups.get(entry.label) ?? [];
    list.push(index);
    groups.set(entry.label, list);
  });

  const resolved = entries.map(({ label, url }) => ({ label, url }));

  for (const [baseLabel, indices] of groups) {
    if (indices.length < 2) continue;
    const meta = indices.map((index) => {
      const entry = entries[index];
      const fname = urlFilename(entry.url);
      return {
        index,
        arch:
          extractArch(entry.linkLabel) ??
          extractArch(fname) ??
          extractArch(entry.parentContext),
        variant:
          extractVariant(entry.linkLabel) ??
          extractVariant(fname) ??
          extractVariant(entry.parentContext),
        stem: filenameStem(entry.url),
      };
    });

    const strategies = [
      (item) => item.arch,
      (item) => item.variant,
      (item) => [item.arch, item.variant].filter(Boolean).join(" "),
    ];

    let applied = null;
    for (const pick of strategies) {
      const candidates = meta.map((item) => {
        const qualifier = pick(item);
        return qualifier ? insertQualifier(baseLabel, qualifier) : baseLabel;
      });
      if (new Set(candidates).size === candidates.length) {
        applied = candidates;
        break;
      }
    }

    if (!applied) {
      applied = meta.map((item) => {
        const qualifier = [item.arch, item.variant].filter(Boolean).join(" ");
        return qualifier ? insertQualifier(baseLabel, qualifier) : baseLabel;
      });
      const subGroups = new Map();
      applied.forEach((label, pos) => {
        const list = subGroups.get(label) ?? [];
        list.push(pos);
        subGroups.set(label, list);
      });
      for (const [dupLabel, positions] of subGroups) {
        if (positions.length < 2) continue;
        const stems = positions.map((pos) => meta[pos].stem);
        if (stems.every(Boolean) && new Set(stems).size === stems.length) {
          positions.forEach((pos, i) => {
            applied[pos] = insertQualifier(dupLabel, stems[i]);
          });
        } else {
          positions.forEach((pos, i) => {
            applied[pos] = insertQualifier(dupLabel, `#${i + 1}`);
          });
        }
      }
    }

    meta.forEach((item, pos) => {
      resolved[item.index].label = applied[pos];
    });
  }

  return resolved;
}

function cleanLineSegment(raw) {
  let text = String(raw ?? "")
    .replace(/[*`]/g, "")
    .replace(/^[\s·•/|,;]+/, "")
    .replace(/[\s·•/|,:：-]+$/, "")
    .trim();
  while (text) {
    if (fileSizePattern.test(text) || connectorOnlyPattern.test(text)) return "";
    const stripped = text
      .replace(leadingFileSizePattern, "")
      .replace(leadingConnectorPattern, "")
      .replace(/^[\s·•/|,;]+/, "")
      .trim();
    if (stripped === text) break;
    text = stripped;
  }
  return text.replace(/[\s·•/|,:：-]+$/, "").trim();
}

function parseDownloadLine(line, subheading = "") {
  const trimmed = line.trim();
  if (!trimmed) return [];

  const bullet = /^\s{0,3}(?:[-*+]|\d+\.)\s+(.+)$/.exec(line)?.[1];
  if (bullet) {
    const links = [...bullet.matchAll(markdownLinkPattern)];
    if (!links.length) return [];
    const entries = [];
    let currentPrefix = "";
    let prevEnd = 0;
    for (const match of links) {
      const segment = cleanLineSegment(bullet.slice(prevEnd, match.index));
      if (segment) {
        const segmentPlatform = detectPlatform(segment);
        const existingPlatform = detectPlatform(currentPrefix);
        if (segmentPlatform || !existingPlatform) {
          currentPrefix = segment;
        } else {
          const segmentArch = extractArch(segment);
          const segmentVariant = extractVariant(segment);
          if (segmentArch) {
            currentPrefix = `${existingPlatform} ${segment}`;
          } else if (segmentVariant) {
            const existingArch = extractArch(currentPrefix);
            currentPrefix = [existingPlatform, existingArch, segment].filter(Boolean).join(" ");
          }
        }
      }
      prevEnd = match.index + match[0].length;
      const linkLabel = match[1];
      const url = match[2];
      if (isIgnoredDownload(linkLabel, url)) continue;
      const parentContext = [currentPrefix, subheading].filter(Boolean).join(" ");
      entries.push({
        label: compactDownloadLabel(linkLabel, url, parentContext),
        url,
        linkLabel,
        parentContext,
      });
    }
    return entries;
  }

  if (trimmed.includes("|")) {
    const cells = trimmed
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
    if (cells.length >= 2 && !cells.every((cell) => /^:?-{2,}:?$/.test(cell))) {
      const cellLinks = cells.map((cell) => [...cell.matchAll(markdownLinkPattern)]);
      if (!cellLinks.some((links) => links.length)) return [];
      const contextCells = cells
        .map((cell, index) => (cellLinks[index].length ? "" : cell.replace(/[*`]/g, "").trim()))
        .filter(
          (cell) =>
            cell &&
            !/^[-—–]+$/.test(cell) &&
            !fileSizePattern.test(cell) &&
            !checksumHexPattern.test(cell),
        );
      const rowContext = contextCells.join(" ");
      const parentContext = [rowContext, subheading].filter(Boolean).join(" ");
      const entries = [];
      for (const links of cellLinks) {
        for (const match of links) {
          const linkLabel = match[1];
          const url = match[2];
          if (
            isIgnoredDownload(linkLabel, url) ||
            contextCells.some((cell) => isIgnoredDownload(cell, url))
          ) {
            continue;
          }
          entries.push({
            label: compactDownloadLabel(linkLabel, url, parentContext),
            url,
            linkLabel,
            parentContext,
          });
        }
      }
      return entries;
    }
  }

  return [];
}

function releaseSections(body = "", assets = []) {
  const changelog = [];
  const rawDownloads = [];
  let section = "changelog";
  let downloadHeadingLevel = 0;
  let currentSubheading = "";
  let fence = null;

  for (const line of body.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (fence) {
      const closeMatch = new RegExp(`^\\s{0,3}${fence.char}{${fence.length},}\\s*$`).test(line);
      if (closeMatch) fence = null;
      continue;
    }
    const openFence = /^\s{0,3}(?:(`{3,})(?=[^`]*$)|(~{3,}))/.exec(line);
    if (openFence) {
      const marker = openFence[1] || openFence[2];
      fence = { char: marker[0], length: marker.length };
      continue;
    }

    const headingMatch = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2].trim();
      if (downloadHeadingPattern.test(trimmed)) {
        section = "downloads";
        downloadHeadingLevel = level;
        currentSubheading = "";
      } else if (section === "downloads") {
        if (level <= downloadHeadingLevel) {
          section = changelogHeadingPattern.test(trimmed) ? "changelog" : "other";
          downloadHeadingLevel = 0;
          currentSubheading = "";
        } else {
          currentSubheading = headingText;
        }
      } else if (section === "other" && changelogHeadingPattern.test(trimmed)) {
        section = "changelog";
      }
      continue;
    }
    if (section === "downloads") {
      rawDownloads.push(...parseDownloadLine(line, currentSubheading));
      continue;
    }
    if (section !== "changelog" || changelog.length === 3) continue;
    const bullet = /^\s{0,3}(?:[-*+]|\d+\.)\s+(.+)$/.exec(line)?.[1];
    if (!bullet) continue;
    const text = bullet
      .replace(markdownLinkPattern, "$1")
      .replace(/[*`]/g, "")
      .trim();
    if (text) {
      const links = [...bullet.matchAll(markdownLinkPattern)];
      const formatted = bullet.replace(/[*`]/g, "").trim();
      changelog.push(links.length ? formatted : shorten(formatted, 110));
    }
  }
  if (!rawDownloads.length && Array.isArray(assets)) {
    for (const asset of assets) {
      const url = asset?.browser_download_url;
      const name = asset?.name || urlFilename(url);
      if (!url || isIgnoredDownload(name, url)) continue;
      rawDownloads.push({
        label: compactDownloadLabel(name, url),
        url,
        linkLabel: name,
        parentContext: "",
      });
    }
  }
  return { changelog, downloads: disambiguateDownloads(rawDownloads) };
}

function listSection(heading, items) {
  return [
    { tag: "markdown", content: heading },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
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
    const changelogItems = sections.changelog.length
      ? sections.changelog
      : [formatMarkdownLink("Release notes", downloadLink)];
    const downloadItems = sections.downloads.length
      ? sections.downloads.map(({ label, url }) => formatMarkdownLink(label, url))
      : [formatMarkdownLink("Release page", downloadLink)];
    elements = [
      ...listSection("📝 **Changelog:**", changelogItems),
      ...listSection("📦 **Download:**", downloadItems),
    ];
  } else if (releasedDispatches.has(event.action)) {
    const dispatch = releasedDispatches.get(event.action);
    if (String(event.client_payload?.repository ?? "").toLowerCase() !== dispatch.repository) {
      throw new Error(`Invalid ${dispatch.name} release source`);
    }
    const version = projectVersion(event.client_payload.version);
    if (!version) throw new Error(`Invalid ${dispatch.name} release version`);
    title = `🎉${dispatch.name} v${version} · 已发布`;
    template = "turquoise";
    elements = listSection("📦 **Download:**", [formatMarkdownLink(dispatch.name, dispatch.url)]);
  } else if (event.action === "release-succeeded" && event.client_payload) {
    const { repository, run_id: runId, version } = event.client_payload;
    const source = repository?.toLowerCase();
    const project = projectNames.get(source);
    if (!project || !/^\d+$/.test(runId) || !/^[A-Za-z0-9][A-Za-z0-9_.+-]{0,95}$/.test(version)) {
      throw new Error("Invalid release success source or version");
    }
    title = `🎉${shorten(`${project} ${version}`, 72)} · 已发布`;
    template = "turquoise";
    const url = source === "echo-valley/flight-chess-wechat-mini-program"
      ? `https://github.com/${source}/actions/runs/${runId}`
      : `https://github.com/${source}/releases/tag/${encodeURIComponent(version)}`;
    elements = listSection("📦 **Download:**", [formatMarkdownLink(project, url)]);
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
    const normalizedStage = String(stage ?? "").replace(/\s+/g, " ").trim();
    const stageText = normalizedStage ? shorten(normalizedStage, 110) : "发版流程未完成";
    elements = [
      ...listSection("🧩 **Stage:**", [stageText]),
      ...listSection(
        "🔍 **Details:**",
        [formatMarkdownLink("查看构建日志", `https://github.com/${repository}/actions/runs/${runId}`)],
      ),
    ];
  } else {
    throw new Error("Unsupported release event");
  }

  return {
    msg_type: "interactive",
    card: {
      schema: "2.0",
      header: { template, title: { tag: "plain_text", content: title } },
      body: { vertical_spacing: "0px", elements },
    },
  };
}

const tenantAccessTokenUrl =
  "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal";
const appMessageUrl =
  "https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type=chat_id";
const chatIdPattern = /^oc_[A-Za-z0-9]+$/;
const invalidSecretCharPattern = /[\s\u0000-\u001f\u007f]/;
const defaultMaxAttempts = 3;
const defaultBaseRetryDelayMs = 500;
const maxRetryDelayMs = 10000;

function validateCredential(value, name) {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) {
    throw new Error(`Missing ${name}`);
  }
  if (invalidSecretCharPattern.test(trimmed)) {
    throw new Error(`Invalid ${name}: must not contain whitespace or control characters`);
  }
  return trimmed;
}

function validateChatId(value) {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) {
    throw new Error("Missing FEISHU_RELEASE_CHAT_ID");
  }
  if (!chatIdPattern.test(trimmed)) {
    throw new Error("Invalid FEISHU_RELEASE_CHAT_ID: expected oc_<alphanumeric>");
  }
  return trimmed;
}

function extractCardPayload(cardOrEnvelope) {
  if (
    cardOrEnvelope &&
    typeof cardOrEnvelope === "object" &&
    cardOrEnvelope.msg_type === "interactive" &&
    cardOrEnvelope.card &&
    typeof cardOrEnvelope.card === "object"
  ) {
    return cardOrEnvelope.card;
  }
  if (cardOrEnvelope && typeof cardOrEnvelope === "object") {
    return cardOrEnvelope;
  }
  throw new Error("Invalid Feishu card payload");
}

function normalizeMessageUuid(dedupeKey) {
  const trimmed = String(dedupeKey ?? "").trim();
  if (!trimmed) return null;
  if (trimmed.length <= 50 && !invalidSecretCharPattern.test(trimmed)) {
    return trimmed;
  }
  return `feishu-${createHash("sha256").update(trimmed).digest("hex").slice(0, 40)}`;
}

async function fetchJsonWithRetry(
  url,
  init,
  {
    label,
    send = fetch,
    maxAttempts = defaultMaxAttempts,
    baseDelayMs = defaultBaseRetryDelayMs,
    sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  } = {},
) {
  const attempts = Math.max(1, Number(maxAttempts) || defaultMaxAttempts);
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    let response;
    try {
      response = await send(url, {
        ...init,
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
    } catch {
      lastError = new Error(`${label} request failed`);
      if (attempt < attempts) {
        await sleep(baseDelayMs * 2 ** (attempt - 1));
        continue;
      }
      throw lastError;
    }

    if (response.status === 429 || (response.status >= 500 && response.status <= 599)) {
      lastError = new Error(`${label} returned HTTP ${response.status}`);
      if (attempt < attempts) {
        const retryAfterRaw = response.headers?.get?.("retry-after");
        const retryAfterSec =
          retryAfterRaw && /^\d+$/.test(retryAfterRaw.trim())
            ? Number(retryAfterRaw.trim())
            : null;
        const backoffMs = baseDelayMs * 2 ** (attempt - 1);
        const delayMs =
          retryAfterSec !== null && baseDelayMs > 0
            ? Math.min(Math.max(retryAfterSec * 1000, backoffMs), maxRetryDelayMs)
            : backoffMs;
        await sleep(delayMs);
        continue;
      }
      throw lastError;
    }

    if (!response.ok) {
      throw new Error(`${label} returned HTTP ${response.status}`);
    }

    const result = await response.json().catch(() => null);
    if (!result || typeof result !== "object") {
      throw new Error(`${label} returned invalid JSON`);
    }
    return result;
  }
  throw lastError ?? new Error(`${label} request failed`);
}

export async function getTenantAccessToken(appId, appSecret, options = {}) {
  const validAppId = validateCredential(appId, "FEISHU_APP_ID");
  const validAppSecret = validateCredential(appSecret, "FEISHU_APP_SECRET");
  const result = await fetchJsonWithRetry(
    tenantAccessTokenUrl,
    {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ app_id: validAppId, app_secret: validAppSecret }),
    },
    { ...options, label: "Feishu tenant_access_token" },
  );
  if (result.code !== 0) {
    throw new Error(
      `Feishu rejected tenant_access_token request (code ${Number.isInteger(result.code) ? result.code : "unknown"})`,
    );
  }
  const token =
    typeof result.tenant_access_token === "string" ? result.tenant_access_token.trim() : "";
  if (!token || invalidSecretCharPattern.test(token)) {
    throw new Error("Feishu tenant_access_token response missing valid token");
  }
  return token;
}

export async function sendAppCard({ appId, appSecret, chatId, card, dedupeKey }, options = {}) {
  const validAppId = validateCredential(appId, "FEISHU_APP_ID");
  const validAppSecret = validateCredential(appSecret, "FEISHU_APP_SECRET");
  const validChatId = validateChatId(chatId);
  const cardPayload = extractCardPayload(card);
  const token = await getTenantAccessToken(validAppId, validAppSecret, options);
  const body = {
    receive_id: validChatId,
    msg_type: "interactive",
    content: JSON.stringify(cardPayload),
  };
  const uuid = normalizeMessageUuid(dedupeKey);
  if (uuid) {
    body.uuid = uuid;
  }

  const result = await fetchJsonWithRetry(
    appMessageUrl,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    },
    { ...options, label: "Feishu app message" },
  );
  if (result.code !== 0) {
    throw new Error(
      `Feishu rejected the card (code ${Number.isInteger(result.code) ? result.code : "unknown"})`,
    );
  }
  return result;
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

export function resolveNotificationTarget(env = process.env) {
  const appId = String(env.FEISHU_APP_ID ?? "").trim();
  const appSecret = String(env.FEISHU_APP_SECRET ?? "").trim();
  const chatId = String(env.FEISHU_RELEASE_CHAT_ID ?? "").trim();

  if (appId || appSecret || chatId) {
    const missing = [];
    if (!appId) missing.push("FEISHU_APP_ID");
    if (!appSecret) missing.push("FEISHU_APP_SECRET");
    if (!chatId) missing.push("FEISHU_RELEASE_CHAT_ID");
    if (missing.length) {
      throw new Error(
        `Feishu app bot configuration is incomplete; missing: ${missing.join(", ")} (refusing to fall back to FEISHU_RELEASE_WEBHOOK)`,
      );
    }
    const explicitDedupeKey = String(env.FEISHU_RELEASE_DEDUPE_KEY ?? "").trim();
    const notificationKey = String(env.NOTIFICATION_KEY ?? "").trim();
    const dedupeKey = explicitDedupeKey || (notificationKey ? `feishu-release-${notificationKey}` : null);
    return {
      mode: "app",
      appId: validateCredential(appId, "FEISHU_APP_ID"),
      appSecret: validateCredential(appSecret, "FEISHU_APP_SECRET"),
      chatId: validateChatId(chatId),
      dedupeKey,
    };
  }

  const webhook = String(env.FEISHU_RELEASE_WEBHOOK ?? "").trim();
  if (webhook) {
    return {
      mode: "webhook",
      webhook,
      signingSecret: env.FEISHU_RELEASE_SIGNING_SECRET,
    };
  }

  return { mode: "none" };
}

export async function deliverCard(card, env = process.env, options = {}) {
  const target = resolveNotificationTarget(env);
  if (target.mode === "none") {
    return { sent: false, mode: "none" };
  }
  if (target.mode === "app") {
    await sendAppCard(
      {
        appId: target.appId,
        appSecret: target.appSecret,
        chatId: target.chatId,
        card,
        dedupeKey: target.dedupeKey,
      },
      options,
    );
    return { sent: true, mode: "app" };
  }
  await sendCard(target.webhook, card, target.signingSecret, options.send);
  return { sent: true, mode: "webhook" };
}

async function main() {
  const target = resolveNotificationTarget(process.env);
  if (target.mode === "none") {
    console.log("::notice::Feishu release notification is not configured");
    return;
  }
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8"));
  const card = buildCard(event);
  if (target.mode === "app") {
    await sendAppCard({
      appId: target.appId,
      appSecret: target.appSecret,
      chatId: target.chatId,
      card,
      dedupeKey: target.dedupeKey,
    });
    console.log("Feishu release card sent via app bot");
  } else {
    await sendCard(target.webhook, card, target.signingSecret);
    console.log("Feishu release card sent via webhook");
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
  });
}
