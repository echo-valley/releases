import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  buildCard,
  deliverCard,
  getTenantAccessToken,
  resolveNotificationTarget,
  sendAppCard,
  sendCard,
} from "./feishu-release.mjs";

const remorcaPublished = {
  action: "published",
  release: {
    name: "Remorca v1.0.62 (macOS Apple Silicon · Windows x64)",
    tag_name: "remorca-v1.0.62",
    body: [
      "### 更新日志",
      "",
      "**新功能**",
      "",
      "- add sidebar taxonomy grouping, auto model badges, and role/trait tags",
      "",
      "### 下载",
      "",
      "- [macOS Apple Silicon (DMG)](https://example.com/remorca-macos-arm64-v1.0.62.dmg) · 250 MB",
      "- [macOS Apple Silicon (ZIP)](https://example.com/remorca-macos-arm64-v1.0.62.zip?download=1#top) · 256 MB",
      "- [Windows x64 (NSIS)](https://example.com/remorca-windows-x64-v1.0.62.exe) · 195 MB",
      "- [安装说明](https://github.com/echo-valley/releases/tree/main/remorca)",
      "- [SHA256SUMS](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.62/SHA256SUMS)",
      "",
      "[安装说明](https://github.com/echo-valley/releases/tree/main/remorca) · [SHA256SUMS](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.62/SHA256SUMS)",
      "",
      "### 校验说明",
      "",
      "- [Extra non-download link](https://example.com/ignored.dmg)",
    ].join("\n"),
  },
};

const repoRoot = new URL("../../", import.meta.url);
const readRepoFile = (relativePath) => readFile(new URL(relativePath, repoRoot), "utf8");

const ndeskPublished = {
  action: "published",
  release: {
    name: "NDesk v0.1.19 (macOS Apple Silicon · Windows x64)",
    tag_name: "ndesk-v0.1.19",
    body: [
      "### 更新日志",
      "",
      "**修复**",
      "",
      "- 修复远控首帧丢失导致的阶段性黑屏并补齐首帧等待态",
      "- **优化**更新提示",
      "- [查看修复详情](https://example.com/issue/1)",
      "",
      "### 下载",
      "",
      "| 平台 | 文件 | 体积 |",
      "| --- | --- | --- |",
      "| macOS Apple Silicon (DMG) | [ndesk-macos-arm64-v0.1.19.dmg](https://example.com/ndesk-macos-arm64-v0.1.19.dmg) | 22 MB |",
      "| macOS Apple Silicon (ZIP) | [ndesk-macos-arm64-v0.1.19.zip](https://example.com/ndesk-macos-arm64-v0.1.19.zip) | 21 MB |",
      "| Windows x64 (Inno Setup) | [ndesk-windows-x64-v0.1.19-setup.exe](https://example.com/ndesk-windows-x64-v0.1.19-setup.exe) | 19 MB |",
      "| Windows x64 (Portable ZIP) | [ndesk-windows-x64-v0.1.19-portable.zip](https://example.com/ndesk-windows-x64-v0.1.19-portable.zip) | 25 MB |",
      "",
      "[安装说明](https://github.com/echo-valley/releases/tree/main/ndesk) · [SHA256SUMS](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.19/SHA256SUMS)",
    ].join("\n"),
  },
};

function assertCompactMarkdownLayout(card) {
  assert.equal(card.body.vertical_spacing, "0px");
  for (const element of card.body.elements) {
    if (element.tag !== "markdown") continue;
    assert.doesNotMatch(element.content, /\n[ \t]*\n/);
    if (element.margin) assert.equal(element.margin, "-4px 0px 0px 18px");
  }
}

test("Remorca bullet downloads parse with (.xxx) labels, ignore aux links, and exit on next heading", () => {
  const { card } = buildCard(remorcaPublished);
  assert.equal(card.schema, "2.0");
  assert.equal(card.body.vertical_spacing, "0px");
  assert.equal(card.header.title.content, "🎉Remorca v1.0.62 · 已发布");
  assert.equal(card.header.template, "turquoise");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "📝 **Changelog:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: "- add sidebar taxonomy grouping, auto model badges, and role/trait tags",
    },
    { tag: "markdown", content: "📦 **Download:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: [
        "- [macOS (.dmg)](https://example.com/remorca-macos-arm64-v1.0.62.dmg)",
        "- [macOS (.zip)](https://example.com/remorca-macos-arm64-v1.0.62.zip?download=1#top)",
        "- [Windows (.exe)](https://example.com/remorca-windows-x64-v1.0.62.exe)",
      ].join("\n"),
    },
  ]);
});

test("NDesk table downloads parse with (.xxx) labels and indented list sections", () => {
  const { card } = buildCard(ndeskPublished);
  assert.equal(card.schema, "2.0");
  assert.equal(card.body.vertical_spacing, "0px");
  assert.equal(card.header.title.content, "🎉NDesk v0.1.19 · 已发布");
  assert.equal(card.header.template, "turquoise");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "📝 **Changelog:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: [
        "- 修复远控首帧丢失导致的阶段性黑屏并补齐首帧等待态",
        "- 优化更新提示",
        "- [查看修复详情](https://example.com/issue/1)",
      ].join("\n"),
    },
    { tag: "markdown", content: "📦 **Download:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: [
        "- [macOS (.dmg)](https://example.com/ndesk-macos-arm64-v0.1.19.dmg)",
        "- [macOS (.zip)](https://example.com/ndesk-macos-arm64-v0.1.19.zip)",
        "- [Windows (.exe)](https://example.com/ndesk-windows-x64-v0.1.19-setup.exe)",
        "- [Windows (.zip)](https://example.com/ndesk-windows-x64-v0.1.19-portable.zip)",
      ].join("\n"),
    },
  ]);
});

test("preserves custom firmware labels, avoids duplicate extensions, and infers fallback extensions", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "NRouter v0.1.18-merlin (RT-AX86U ARM64)",
      tag_name: "nrouter-v0.1.18-merlin",
      body: [
        "### 更新日志",
        "",
        "- share subscription policy group rule controls",
        "",
        "### 下载",
        "",
        "- [KoolCenter 离线安装包](https://example.com/nrouter_koolcenter_arm64_v0.1.18-merlin.tar.gz) · 3.33 MB",
        "- [梅林 / Entware 安装包 (.tar.gz)](https://example.com/nrouter-merlin-arm64-v0.1.18-merlin.tar.gz) · 3.31 MB",
        "- [ARM64 独立二进制](https://example.com/nrouter-linux-arm64-v0.1.18-merlin) · 3.29 MB",
        "- [Windows x64 (Inno Setup)](https://example.com/download?id=42)",
      ].join("\n"),
    },
  });
  assert.equal(card.header.title.content, "🎉NRouter v0.1.18-merlin · 已发布");
  assert.equal(card.header.template, "turquoise");
  assert.equal(card.body.vertical_spacing, "0px");
  assert.equal(
    card.body.elements[3].content,
    [
      "- [KoolCenter 离线安装包 (.tar.gz)](https://example.com/nrouter_koolcenter_arm64_v0.1.18-merlin.tar.gz)",
      "- [梅林 / Entware 安装包 (.tar.gz)](https://example.com/nrouter-merlin-arm64-v0.1.18-merlin.tar.gz)",
      "- [ARM64 独立二进制](https://example.com/nrouter-linux-arm64-v0.1.18-merlin)",
      "- [Windows (.exe)](https://example.com/download?id=42)",
    ].join("\n"),
  );
});

test("does not replace custom firmware labels from a linux filename", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "NRouter v0.1.19-merlin",
      tag_name: "nrouter-v0.1.19-merlin",
      body: [
        "### 下载",
        "- [梅林 / Entware 安装包](https://example.com/nrouter-linux-arm64-v0.1.19-merlin.tar.gz)",
      ].join("\n"),
    },
  });
  assert.equal(
    card.body.elements[3].content,
    "- [梅林 / Entware 安装包 (.tar.gz)](https://example.com/nrouter-linux-arm64-v0.1.19-merlin.tar.gz)",
  );
});

test("NRouter repository_dispatch releases accept the nrouter prefix and -merlin suffix", () => {
  const { card } = buildCard({
    action: "nrouter-released",
    client_payload: {
      repository: "echo-valley/merlin-anyconnect-router",
      version: "nrouter-v0.1.18-merlin",
    },
  });
  assert.equal(card.header.title.content, "🎉NRouter v0.1.18-merlin · 已发布");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "📦 **Download:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: "- [NRouter](https://degenerates.site/network-tools)",
    },
  ]);
});

test("falls back to release.assets when release body has no download links", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "Twinrift v1.0.0 (macOS Universal / Windows x64 / Linux x64)",
      tag_name: "twinrift-v1.0.0",
      body: "### 版本亮点\n\n- 双人合作解谜\n\n### 产物清单与 SHA-256 校验\n\n| 文件 | 适用平台 |\n| --- | --- |\n| `Twinrift-macos-universal.zip` | macOS |",
      assets: [
        {
          name: "SHA256SUMS",
          browser_download_url: "https://example.com/SHA256SUMS",
        },
        {
          name: "latest.json",
          browser_download_url: "https://example.com/latest.json",
        },
        {
          name: "Twinrift-macos-universal.zip",
          browser_download_url: "https://example.com/Twinrift-macos-universal.zip",
        },
        {
          name: "Twinrift-windows-x86_64.zip",
          browser_download_url: "https://example.com/Twinrift-windows-x86_64.zip",
        },
        {
          name: "Twinrift-linux-x86_64.tar.gz",
          browser_download_url: "https://example.com/Twinrift-linux-x86_64.tar.gz",
        },
        {
          name: "Twinrift-android.apk",
          browser_download_url: "https://example.com/Twinrift-android.apk",
        },
      ],
    },
  });
  assert.equal(card.schema, "2.0");
  assert.equal(card.body.vertical_spacing, "0px");
  assert.equal(card.body.elements[3].margin, "-4px 0px 0px 18px");
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS (.zip)](https://example.com/Twinrift-macos-universal.zip)",
      "- [Windows (.zip)](https://example.com/Twinrift-windows-x86_64.zip)",
      "- [Linux (.tar.gz)](https://example.com/Twinrift-linux-x86_64.tar.gz)",
      "- [Android (.apk)](https://example.com/Twinrift-android.apk)",
    ].join("\n"),
  );
});

test("NDesk repository_dispatch releases use indented list layout", () => {
  const { card } = buildCard({
    action: "ndesk-released",
    client_payload: { repository: "echo-valley/ndesk", version: "ndesk-v1.2.3" },
  });
  assert.equal(card.schema, "2.0");
  assert.equal(card.body.vertical_spacing, "0px");
  assert.equal(card.header.template, "turquoise");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "📦 **Download:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: "- [NDesk](https://degenerates.site/tools)",
    },
  ]);
});

test("NRouter repository_dispatch releases use the app notification path", async () => {
  const card = buildCard({
    action: "nrouter-released",
    client_payload: {
      repository: "echo-valley/merlin-anyconnect-router",
      version: "nrouter-v0.1.19-merlin",
    },
  }).card;
  const requests = [];
  const result = await deliverCard(
    card,
    {
      FEISHU_APP_ID: "cli_nrouter_test",
      FEISHU_APP_SECRET: "nrouter-test-secret",
      FEISHU_RELEASE_CHAT_ID: "oc_225aa5732b2db40054f7f47aa00e83ec",
      FEISHU_RELEASE_DEDUPE_KEY: "feishu-release-nrouter-test",
    },
    {
      baseDelayMs: 0,
      send: async (url, init) => {
        requests.push({ url, init });
        if (url.includes("tenant_access_token")) {
          return new Response(JSON.stringify({ code: 0, tenant_access_token: "nrouter-tenant-token" }));
        }
        return new Response(JSON.stringify({ code: 0, data: { message_id: "om_nrouter" } }));
      },
    },
  );
  assert.deepEqual(result, { sent: true, mode: "app" });
  assert.equal(requests.length, 2);
  assert.equal(card.header.title.content, "🎉NRouter v0.1.19-merlin · 已发布");
  assert.equal(card.header.template, "turquoise");
  assert.equal(card.body.elements[1].content, "- [NRouter](https://degenerates.site/network-tools)");
  const message = JSON.parse(requests[1].init.body);
  assert.equal(message.receive_id, "oc_225aa5732b2db40054f7f47aa00e83ec");
  assert.equal(message.uuid, "feishu-release-nrouter-test");
  assert.deepEqual(JSON.parse(message.content), card);
});

test("supports subheadings under downloads and skips fenced code blocks", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "Remorca v2.0.0",
      tag_name: "remorca-v2.0.0",
      body: [
        "## 更新日志",
        "",
        "```markdown",
        "- fake changelog bullet inside code fence",
        "## 下载",
        "- [Fake DMG](https://example.com/fake.dmg)",
        "```",
        "",
        "- 真正的更新条目",
        "",
        "## 下载",
        "",
        "### macOS",
        "",
        "- [Apple Silicon (DMG)](https://example.com/remorca-macos-arm64.dmg)",
        "",
        "~~~sh",
        "# fake heading inside tilde fence",
        "- [Ignored Inside Fence](https://example.com/ignored.zip)",
        "~~~",
        "",
        "### Windows",
        "",
        "- [Installer (EXE)](https://example.com/remorca-win-x64.exe)",
        "",
        "## 校验",
        "",
        "- [After Same Level Heading](https://example.com/outside.dmg)",
      ].join("\n"),
    },
  });
  assert.equal(card.body.elements[1].content, "- 真正的更新条目");
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS (.dmg)](https://example.com/remorca-macos-arm64.dmg)",
      "- [Windows (.exe)](https://example.com/remorca-win-x64.exe)",
    ].join("\n"),
  );
});

test("disambiguates duplicate same-platform same-extension downloads by arch or variant", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "Remorca v2.1.0",
      tag_name: "remorca-v2.1.0",
      body: [
        "### 更新日志",
        "- 支持多架构安装包",
        "",
        "### 下载",
        "- [macOS Apple Silicon (DMG)](https://example.com/remorca-macos-arm64.dmg)",
        "- [macOS Intel (DMG)](https://example.com/remorca-macos-x64.dmg)",
        "- [Windows x64 (Setup)](https://example.com/remorca-win-x64-setup.zip)",
        "- [Windows x64 (Portable)](https://example.com/remorca-win-x64-portable.zip)",
        "- [Windows ARM64 (NSIS)](https://example.com/remorca-win-arm64.exe)",
      ].join("\n"),
    },
  });
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS arm64 (.dmg)](https://example.com/remorca-macos-arm64.dmg)",
      "- [macOS x64 (.dmg)](https://example.com/remorca-macos-x64.dmg)",
      "- [Windows setup (.zip)](https://example.com/remorca-win-x64-setup.zip)",
      "- [Windows portable (.zip)](https://example.com/remorca-win-x64-portable.zip)",
      "- [Windows (.exe)](https://example.com/remorca-win-arm64.exe)",
    ].join("\n"),
  );
});

test("extracts multiple valid links per bullet or table row even after ignored leading links", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "NDesk v0.2.0",
      tag_name: "ndesk-v0.2.0",
      body: [
        "### 更新日志",
        "- 多链接测试",
        "",
        "### 下载",
        "- [SHA256SUMS](https://example.com/SHA256SUMS) · macOS: [DMG](https://example.com/dl?id=1) · [ZIP](https://example.com/dl?id=2)",
        "| Windows x64 | [SHA256SUMS](https://example.com/SHA256SUMS) · [EXE](https://example.com/app-win.exe) / [ZIP](https://example.com/app-win.zip) | 20 MB |",
      ].join("\n"),
    },
  });
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS (.dmg)](https://example.com/dl?id=1)",
      "- [macOS (.zip)](https://example.com/dl?id=2)",
      "- [Windows (.exe)](https://example.com/app-win.exe)",
      "- [Windows (.zip)](https://example.com/app-win.zip)",
    ].join("\n"),
  );
});

test("ignores installation guide headings, non-http links, source archives, signatures, and unknown extensions", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "Remorca v2.2.0",
      tag_name: "remorca-v2.2.0",
      body: [
        "### 下载",
        "- [Anchor Link](#top)",
        "- [Relative Path](./remorca.dmg)",
        "- [Source Code](https://github.com/echo-valley/releases/archive/refs/tags/v2.2.0.tar.gz)",
        "- [Signature](https://example.com/remorca.dmg.minisig)",
        "- [GPG Sig](https://example.com/remorca.dmg.gpg)",
        "- [Squirrel](https://example.com/RELEASES)",
        "- [NuPkg](https://example.com/remorca.nupkg)",
        "- [macOS（Apple Silicon）](https://example.com/remorca(1).dmg)",
        "- [直接下载](https://example.com/remorca-windows-x64.exe)",
        "- [Linux/x64 (tar.zst)](https://example.com/download?id=9)",
        "- [Windows·便携版 (7z)](https://example.com/download?id=10)",
        "- [macOS (DMG)](https://example.com/remorca.flatpak)",
        "| Custom [Beta] | [下载](https://example.com/custom(v2).tgz) | 5 MB |",
        "",
        "### 安装说明",
        "- [Homebrew](https://brew.sh/install.dmg)",
        "- [FAQ](#faq)",
      ].join("\n"),
    },
  });
  assert.equal(
    card.body.elements[1].content,
    "- [Release notes](https://github.com/echo-valley/releases/releases/tag/remorca-v2.2.0)",
  );
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS (.dmg)](https://example.com/remorca%281%29.dmg)",
      "- [Windows (.exe)](https://example.com/remorca-windows-x64.exe)",
      "- [Linux (.tar.zst)](https://example.com/download?id=9)",
      "- [Windows (.7z)](https://example.com/download?id=10)",
      "- [macOS](https://example.com/remorca.flatpak)",
      "- [Custom (Beta) (.tgz)](https://example.com/custom%28v2%29.tgz)",
    ].join("\n"),
  );

  const installOnly = buildCard({
    action: "published",
    release: {
      name: "Remorca v2.2.1",
      tag_name: "remorca-v2.2.1",
      body: "### 安装说明\n\n- [Homebrew](https://brew.sh/install.dmg)\n",
    },
  }).card;
  assert.equal(
    installOnly.body.elements[3].content,
    "- [Release page](https://github.com/echo-valley/releases/releases/tag/remorca-v2.2.1)",
  );
});

test("switches back to changelog when changelog headings appear after downloads or other sections", () => {
  const directAfterDownloads = buildCard({
    action: "published",
    release: {
      name: "Remorca v2.3.0",
      tag_name: "remorca-v2.3.0",
      body: [
        "## Downloads",
        "- [macOS (DMG)](https://example.com/remorca-macos.dmg)",
        "",
        "## What's Changed",
        "- 支持下载区在前的发版正文",
        "- 修复标题状态切换",
      ].join("\n"),
    },
  }).card;
  assert.equal(
    directAfterDownloads.body.elements[1].content,
    ["- 支持下载区在前的发版正文", "- 修复标题状态切换"].join("\n"),
  );
  assert.equal(
    directAfterDownloads.body.elements[3].content,
    "- [macOS (.dmg)](https://example.com/remorca-macos.dmg)",
  );

  const viaOtherSection = buildCard({
    action: "published",
    release: {
      name: "Remorca v2.3.1",
      tag_name: "remorca-v2.3.1",
      body: [
        "### 下载",
        "- [Windows (EXE)](https://example.com/remorca-win.exe)",
        "",
        "### 校验说明",
        "- 这条校验说明不应混入变更日志",
        "",
        "### 变更内容",
        "- 从 other 状态切回 changelog 后保留变更条目",
      ].join("\n"),
    },
  }).card;
  assert.equal(
    viaOtherSection.body.elements[1].content,
    "- 从 other 状态切回 changelog 后保留变更条目",
  );
  assert.equal(
    viaOtherSection.body.elements[3].content,
    "- [Windows (.exe)](https://example.com/remorca-win.exe)",
  );
});

test("preserves platform prefix across file sizes, connectors, and modifiers on single-line multi-link bullets", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "NDesk v0.3.0",
      tag_name: "ndesk-v0.3.0",
      body: [
        "### 更新日志",
        "- 优化多链接解析",
        "",
        "### 下载",
        "- macOS: [DMG](https://example.com/dl?id=1) · 250 MB · [ZIP](https://example.com/dl?id=2) 或 [PKG](https://example.com/dl?id=3) / [TGZ](https://example.com/dl?id=11)",
        "- Linux: [DEB](https://example.com/dl?id=4) (42.5 MB) and [RPM](https://example.com/dl?id=5) or 镜像 [AppImage](https://example.com/dl?id=6) · 1.2 GB · Windows: [MSI](https://example.com/dl?id=12)",
        "- Windows x64: Setup [ZIP](https://example.com/dl?id=7) · 18 MB · Portable [ZIP](https://example.com/dl?id=8)",
        "- macOS: Apple Silicon [DMG](https://example.com/dl?id=9) · 240 MB · Intel [DMG](https://example.com/dl?id=10)",
      ].join("\n"),
    },
  });
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS (.dmg)](https://example.com/dl?id=1)",
      "- [macOS (.zip)](https://example.com/dl?id=2)",
      "- [macOS (.pkg)](https://example.com/dl?id=3)",
      "- [macOS (.tgz)](https://example.com/dl?id=11)",
      "- [Linux (.deb)](https://example.com/dl?id=4)",
      "- [Linux (.rpm)](https://example.com/dl?id=5)",
      "- [Linux (.appimage)](https://example.com/dl?id=6)",
      "- [Windows (.msi)](https://example.com/dl?id=12)",
      "- [Windows setup (.zip)](https://example.com/dl?id=7)",
      "- [Windows portable (.zip)](https://example.com/dl?id=8)",
      "- [macOS arm64 (.dmg)](https://example.com/dl?id=9)",
      "- [macOS x64 (.dmg)](https://example.com/dl?id=10)",
    ].join("\n"),
  );
});

test("disambiguates from nearest context (link label -> URL filename -> parent context) and prioritizes Inno/NSIS variants", () => {
  const { card } = buildCard({
    action: "published",
    release: {
      name: "Remorca v2.4.0",
      tag_name: "remorca-v2.4.0",
      body: [
        "### 更新日志",
        "- 优化近到远消歧与安装包变体识别",
        "",
        "## 下载",
        "### macOS (Apple Silicon / Intel)",
        "- [DMG](https://example.com/remorca-arm64.dmg)",
        "- [DMG](https://example.com/remorca-x64.dmg)",
        "- [Apple Silicon (ZIP)](https://example.com/download?id=1)",
        "- [Intel (ZIP)](https://example.com/download?id=2)",
        "",
        "### Windows (Inno Setup / NSIS Installer / Setup)",
        "- [Inno Setup](https://example.com/download?id=3)",
        "- [NSIS Installer](https://example.com/download?id=4)",
        "- [Setup](https://example.com/download?id=5)",
      ].join("\n"),
    },
  });
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS arm64 (.dmg)](https://example.com/remorca-arm64.dmg)",
      "- [macOS x64 (.dmg)](https://example.com/remorca-x64.dmg)",
      "- [macOS arm64 (.zip)](https://example.com/download?id=1)",
      "- [macOS x64 (.zip)](https://example.com/download?id=2)",
      "- [Windows inno (.exe)](https://example.com/download?id=3)",
      "- [Windows nsis (.exe)](https://example.com/download?id=4)",
      "- [Windows setup (.exe)](https://example.com/download?id=5)",
    ].join("\n"),
  );
});

test("concatenates multi-column table context while excluding link, file size, and 64/128-hex checksum cells", () => {
  const sha256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
  const sha512 = `${sha256}${sha256}`;
  const { card } = buildCard({
    action: "published",
    release: {
      name: "NDesk v0.4.0",
      tag_name: "ndesk-v0.4.0",
      body: [
        "### 更新日志",
        "- 支持多列下载表格上下文合并",
        "",
        "### 下载",
        "| 平台 | 架构 | 文件 | 体积 | 校验和 |",
        "| --- | --- | --- | --- | --- |",
        `| macOS | Apple Silicon | [下载](https://example.com/dl?id=1) | 250 MB | \`${sha256}\` |`,
        `| macOS | Intel | [下载](https://example.com/dl?id=2) | 255 MB | ${sha512} |`,
        `| Router | ARM64 | [下载](https://example.com/router.tar.gz) | 3.3 MB | \`${sha256}\` |`,
      ].join("\n"),
    },
  });
  assert.equal(
    card.body.elements[3].content,
    [
      "- [macOS arm64](https://example.com/dl?id=1)",
      "- [macOS x64](https://example.com/dl?id=2)",
      "- [Router ARM64 (.tar.gz)](https://example.com/router.tar.gz)",
    ].join("\n"),
  );
});

test("a failure before version allocation uses indented list layout, sanitizes multiline stage, and validates source", () => {
  const event = {
    action: "release-failed",
    client_payload: {
      repository: "echo-valley/remorca",
      run_id: "123",
      stage: "  准备发布\n\n  校验产物  ",
    },
  };
  const { card } = buildCard(event);
  assert.equal(card.schema, "2.0");
  assert.equal(card.body.vertical_spacing, "0px");
  assert.equal(card.header.title.content, "❌Remorca · 发布失败");
  assert.equal(card.header.template, "red");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "🧩 **Stage:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: "- 准备发布 校验产物",
    },
    { tag: "markdown", content: "🔍 **Details:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: "- [查看构建日志](https://github.com/echo-valley/remorca/actions/runs/123)",
    },
  ]);

  const blankStageCard = buildCard({
    action: "release-failed",
    client_payload: { repository: "echo-valley/remorca", run_id: "123", stage: "  \n\t  " },
  }).card;
  assert.equal(blankStageCard.body.elements[1].content, "- 发版流程未完成");

  event.client_payload.repository = "other/remorca";
  assert.throws(() => buildCard(event), /Invalid release failure source/);
});

test("NRouter release failures retain the -merlin version and source run details", () => {
  const { card } = buildCard({
    action: "release-failed",
    client_payload: {
      repository: "echo-valley/merlin-anyconnect-router",
      run_id: "987654",
      version: "nrouter-v0.1.19-merlin",
      stage: "创建公开 Release",
    },
  });
  assert.equal(card.header.title.content, "❌NRouter v0.1.19-merlin · 发布失败");
  assert.equal(card.header.template, "red");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "🧩 **Stage:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content: "- 创建公开 Release",
    },
    { tag: "markdown", content: "🔍 **Details:**" },
    {
      tag: "markdown",
      margin: "-4px 0px 0px 18px",
      content:
        "- [查看构建日志](https://github.com/echo-valley/merlin-anyconnect-router/actions/runs/987654)",
    },
  ]);
});

test("release and repository_dispatch retries share stable dedupe identities", async () => {
  const workflow = await readFile(new URL("../workflows/feishu-release.yml", import.meta.url), "utf8");
  assert.match(workflow, /group: feishu-release\r?\n  cancel-in-progress: false/);
  assert.doesNotMatch(workflow, /group: feishu-release-\$\{/);
  for (const field of [
    "EVENT_NAME",
    "EVENT_ACTION",
    "RELEASE_ID",
    "PAYLOAD_REPO",
    "PAYLOAD_RUN_ID",
    "PAYLOAD_VERSION",
  ]) {
    assert.ok(workflow.includes(`${field}: $` + "{{"));
  }
  assert.match(workflow, /notification_key="released-\$\{normalized_product\}-\$\{normalized_version\}"/);
  assert.match(workflow, /notification_key="failed-\$\{payload_repo_lower\}-\$\{PAYLOAD_RUN_ID\}"/);
  assert.match(workflow, /remorca-\*\) version_product="remorca"/);
  assert.match(workflow, /ndesk-released:echo-valley\/ndesk\) expected_product="ndesk"/);
  assert.match(workflow, /nrouter-released:echo-valley\/merlin-anyconnect-router\) expected_product="nrouter"/);
  assert.match(workflow, /does not match expected/);
  assert.match(workflow, /artifact_names="\$\(gh api --paginate/);
  assert.doesNotMatch(workflow, /\| grep -Fxq/);
  assert.doesNotMatch(workflow, /\$\{[^}]+,,\}/);
  assert.match(workflow, /types: \[release-failed, release-succeeded, ndesk-released, nrouter-released\]/);
});

test("private binary releases use the same card without publishing their assets", () => {
  const event = {
    action: "release-succeeded",
    client_payload: { repository: "echo-valley/caretakers-multiplayer-rs", run_id: "12", version: "v1.0.0" },
  };
  const card = buildCard(event).card;
  assert.equal(card.header.template, "turquoise");
  assert.match(JSON.stringify(card), /github\.com\/echo-valley\/caretakers-multiplayer-rs\/releases\/tag\/v1\.0\.0/);
  assert.throws(() => buildCard({ ...event, client_payload: { ...event.client_payload, repository: "other/source" } }));
});

test("keeps every notification template to one spacing gap without repeated blank lines", () => {
  const publishedWithDownloads = buildCard({
    action: "published",
    release: {
      tag_name: "remorca-v2.5.0",
      body: [
        "## Downloads",
        "",
        "- [macOS DMG](https://example.com/remorca-macos.dmg)",
        "",
        "- [Windows EXE](https://example.com/remorca-windows.exe)",
      ].join("\n"),
    },
  }).card;
  assert.equal(
    publishedWithDownloads.body.elements[1].content,
    "- [Release notes](https://github.com/echo-valley/releases/releases/tag/remorca-v2.5.0)",
  );
  assert.equal(
    publishedWithDownloads.body.elements[3].content,
    [
      "- [macOS (.dmg)](https://example.com/remorca-macos.dmg)",
      "- [Windows (.exe)](https://example.com/remorca-windows.exe)",
    ].join("\n"),
  );

  const publishedWithoutBody = buildCard({
    action: "published",
    release: { tag_name: "peachbrook-v0.9.3", body: "" },
  }).card;
  const ndeskDispatch = buildCard({
    action: "ndesk-released",
    client_payload: { repository: "echo-valley/ndesk", version: "v0.2.0" },
  }).card;
  const failedWithoutOptionalFields = buildCard({
    action: "release-failed",
    client_payload: { repository: "echo-valley/peachbrook", run_id: "456" },
  }).card;

  for (const card of [publishedWithDownloads, publishedWithoutBody, ndeskDispatch, failedWithoutOptionalFields]) {
    assertCompactMarkdownLayout(card);
  }
  assert.equal(failedWithoutOptionalFields.body.elements[1].content, "- 发版流程未完成");
});

test("signs when configured and detects application-level webhook failures", async () => {
  const webhook = "https://open.feishu.cn/open-apis/bot/v2/hook/test-hook";
  await assert.rejects(
    sendCard(webhook, buildCard(remorcaPublished), "test-signing-secret", async (_, request) => {
      const { timestamp, sign, msg_type: type } = JSON.parse(request.body);
      assert.match(timestamp, /^\d+$/);
      assert.equal(
        sign,
        createHmac("sha256", `${timestamp}\ntest-signing-secret`).digest("base64"),
      );
      assert.equal(type, "interactive");
      return new Response(JSON.stringify({ code: 19022 }));
    }),
    /Feishu rejected the card \(code 19022\)/,
  );
});

test("app bot fetches tenant_access_token and sends Schema 2.0 interactive card as JSON string", async () => {
  const calls = [];
  const built = buildCard(remorcaPublished);
  const result = await deliverCard(
    built,
    {
      FEISHU_APP_ID: "  cli_test123  ",
      FEISHU_APP_SECRET: "  sec_super_secret_value\n",
      FEISHU_RELEASE_CHAT_ID: " oc_225aa5732b2db40054f7f47aa00e83ec ",
      FEISHU_RELEASE_WEBHOOK: "https://open.feishu.cn/open-apis/bot/v2/hook/old-group-hook",
      NOTIFICATION_KEY: "987654321",
    },
    {
      baseDelayMs: 0,
      send: async (url, init) => {
        calls.push({ url, init });
        if (calls.length === 1) {
          assert.equal(
            url,
            "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal",
          );
          assert.equal(init.method, "POST");
          assert.deepEqual(JSON.parse(init.body), {
            app_id: "cli_test123",
            app_secret: "sec_super_secret_value",
          });
          return new Response(
            JSON.stringify({ code: 0, tenant_access_token: "t-token-abc123", expire: 7200 }),
          );
        }
        assert.equal(
          url,
          "https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type=chat_id",
        );
        assert.equal(init.method, "POST");
        assert.equal(init.headers.Authorization, "Bearer t-token-abc123");
        const body = JSON.parse(init.body);
        assert.equal(body.receive_id, "oc_225aa5732b2db40054f7f47aa00e83ec");
        assert.equal(body.msg_type, "interactive");
        assert.equal(body.uuid, "feishu-release-987654321");
        assert.equal(typeof body.content, "string");
        const parsedContent = JSON.parse(body.content);
        assert.equal(parsedContent.schema, "2.0");
        assert.equal(parsedContent.msg_type, undefined);
        assert.deepEqual(parsedContent, built.card);
        return new Response(JSON.stringify({ code: 0, data: { message_id: "om_123" } }));
      },
    },
  );

  assert.deepEqual(result, { sent: true, mode: "app" });
  assert.equal(calls.length, 2);
});

test("sendAppCard omits uuid when dedupeKey is absent and hashes overly long dedupeKey to <= 50 chars", async () => {
  const built = buildCard(remorcaPublished);
  const bodies = [];
  const mockSend = async (url, init) => {
    if (url.includes("tenant_access_token")) {
      return new Response(JSON.stringify({ code: 0, tenant_access_token: "t-tok" }));
    }
    bodies.push(JSON.parse(init.body));
    return new Response(JSON.stringify({ code: 0 }));
  };

  await sendAppCard(
    {
      appId: "cli_123",
      appSecret: "sec_456",
      chatId: "oc_225aa5732b2db40054f7f47aa00e83ec",
      card: built.card,
    },
    { send: mockSend, baseDelayMs: 0 },
  );
  assert.equal("uuid" in bodies[0], false);
  assert.deepEqual(JSON.parse(bodies[0].content), built.card);

  await sendAppCard(
    {
      appId: "cli_123",
      appSecret: "sec_456",
      chatId: "oc_225aa5732b2db40054f7f47aa00e83ec",
      card: built,
      dedupeKey: "feishu-release-" + "x".repeat(80),
    },
    { send: mockSend, baseDelayMs: 0 },
  );
  assert.match(bodies[1].uuid, /^feishu-[a-f0-9]{40}$/);
  assert.ok(bodies[1].uuid.length <= 50);
});

test("rejects non-zero Feishu API code on token or message endpoints without retrying or leaking secrets", async () => {
  const secret = "super-sensitive-app-secret";
  const token = "super-sensitive-tenant-token";

  let tokenCalls = 0;
  await assert.rejects(
    getTenantAccessToken("cli_123", secret, {
      baseDelayMs: 0,
      send: async () => {
        tokenCalls += 1;
        return new Response(JSON.stringify({ code: 10014, msg: `bad ${secret}` }));
      },
    }),
    (error) => {
      assert.match(error.message, /Feishu rejected tenant_access_token request \(code 10014\)/);
      assert.equal(error.message.includes(secret), false);
      return true;
    },
  );
  assert.equal(tokenCalls, 1);

  await assert.rejects(
    getTenantAccessToken("cli_123", secret, {
      baseDelayMs: 0,
      send: async () => new Response(JSON.stringify({ code: 0, tenant_access_token: "" })),
    }),
    /missing valid token/,
  );

  let messageCalls = 0;
  await assert.rejects(
    sendAppCard(
      {
        appId: "cli_123",
        appSecret: secret,
        chatId: "oc_225aa5732b2db40054f7f47aa00e83ec",
        card: buildCard(remorcaPublished),
      },
      {
        baseDelayMs: 0,
        send: async (url) => {
          if (url.includes("tenant_access_token")) {
            return new Response(JSON.stringify({ code: 0, tenant_access_token: token }));
          }
          messageCalls += 1;
          return new Response(JSON.stringify({ code: 230002, msg: `denied ${token}` }));
        },
      },
    ),
    (error) => {
      assert.match(error.message, /Feishu rejected the card \(code 230002\)/);
      assert.equal(error.message.includes(secret), false);
      assert.equal(error.message.includes(token), false);
      return true;
    },
  );
  assert.equal(messageCalls, 1);
});

test("retries transient network, HTTP 429, and HTTP 5xx failures with exponential backoff", async () => {
  const delays = [];
  let tokenAttempts = 0;
  let messageAttempts = 0;

  await sendAppCard(
    {
      appId: "cli_123",
      appSecret: "sec_456",
      chatId: "oc_225aa5732b2db40054f7f47aa00e83ec",
      card: buildCard(remorcaPublished),
    },
    {
      baseDelayMs: 100,
      sleep: async (ms) => {
        delays.push(ms);
      },
      send: async (url) => {
        if (url.includes("tenant_access_token")) {
          tokenAttempts += 1;
          if (tokenAttempts === 1) throw new TypeError("network reset");
          if (tokenAttempts === 2) return new Response("rate limited", { status: 429 });
          return new Response(JSON.stringify({ code: 0, tenant_access_token: "t-ok" }));
        }
        messageAttempts += 1;
        if (messageAttempts === 1) return new Response("bad gateway", { status: 502 });
        if (messageAttempts === 2) return new Response("unavailable", { status: 503 });
        return new Response(JSON.stringify({ code: 0 }));
      },
    },
  );

  assert.equal(tokenAttempts, 3);
  assert.equal(messageAttempts, 3);
  assert.deepEqual(delays, [100, 200, 100, 200]);

  let failAttempts = 0;
  const secret = "secret-never-logged";
  await assert.rejects(
    getTenantAccessToken("cli_123", secret, {
      baseDelayMs: 10,
      sleep: async () => {},
      send: async () => {
        failAttempts += 1;
        return new Response(`upstream error ${secret}`, { status: 503 });
      },
    }),
    (error) => {
      assert.match(error.message, /HTTP 503/);
      assert.equal(error.message.includes(secret), false);
      return true;
    },
  );
  assert.equal(failAttempts, 3);

  let nonRetryableAttempts = 0;
  await assert.rejects(
    getTenantAccessToken("cli_123", "sec_456", {
      baseDelayMs: 10,
      sleep: async () => {
        throw new Error("should not sleep on HTTP 400");
      },
      send: async () => {
        nonRetryableAttempts += 1;
        return new Response("bad request", { status: 400 });
      },
    }),
    /HTTP 400/,
  );
  assert.equal(nonRetryableAttempts, 1);
});

test("validates chat_id format and rejects whitespace or control characters in app credentials", async () => {
  let called = false;
  const neverSend = async () => {
    called = true;
    throw new Error("should not perform network call");
  };

  for (const invalidChatId of [
    "ou_225aa5732b2db40054f7f47aa00e83ec",
    "oc_",
    "oc_225aa5732-bad",
    "oc_225aa 5732",
    "oc_225aa\n5732",
  ]) {
    await assert.rejects(
      sendAppCard(
        {
          appId: "cli_123",
          appSecret: "sec_456",
          chatId: invalidChatId,
          card: buildCard(remorcaPublished),
        },
        { send: neverSend },
      ),
      /Invalid FEISHU_RELEASE_CHAT_ID/,
    );
  }

  for (const badSecret of ["sec ret", "sec\tret", "sec\nret", "sec\u0000ret"]) {
    await assert.rejects(
      getTenantAccessToken("cli_123", badSecret, { send: neverSend }),
      (error) => {
        assert.match(error.message, /Invalid FEISHU_APP_SECRET/);
        assert.equal(error.message.includes(badSecret), false);
        return true;
      },
    );
  }

  await assert.rejects(
    getTenantAccessToken("cli 123", "sec_456", { send: neverSend }),
    /Invalid FEISHU_APP_ID/,
  );
  assert.equal(called, false);
});

test("fails closed when app bot variables are partially configured and never falls back to legacy webhook", async () => {
  const legacyWebhook = "https://open.feishu.cn/open-apis/bot/v2/hook/legacy-group-hook";
  let called = false;
  const neverSend = async () => {
    called = true;
    throw new Error("must not call legacy webhook");
  };

  const partialCases = [
    {
      env: {
        FEISHU_RELEASE_CHAT_ID: "oc_225aa5732b2db40054f7f47aa00e83ec",
        FEISHU_RELEASE_WEBHOOK: legacyWebhook,
      },
      expected: /FEISHU_APP_ID, FEISHU_APP_SECRET/,
    },
    {
      env: {
        FEISHU_RELEASE_CHAT_ID: "oc_225aa5732b2db40054f7f47aa00e83ec",
        FEISHU_APP_ID: "cli_123",
        FEISHU_APP_SECRET: "   ",
        FEISHU_RELEASE_WEBHOOK: legacyWebhook,
      },
      expected: /FEISHU_APP_SECRET/,
    },
    {
      env: {
        FEISHU_APP_ID: "cli_123",
        FEISHU_APP_SECRET: "sec_456",
        FEISHU_RELEASE_WEBHOOK: legacyWebhook,
      },
      expected: /FEISHU_RELEASE_CHAT_ID/,
    },
  ];

  for (const { env, expected } of partialCases) {
    assert.throws(() => resolveNotificationTarget(env), expected);
    await assert.rejects(
      deliverCard(buildCard(remorcaPublished), env, { send: neverSend }),
      expected,
    );
  }

  await assert.rejects(
    deliverCard(
      buildCard(remorcaPublished),
      {
        FEISHU_RELEASE_CHAT_ID: "invalid_chat_id",
        FEISHU_APP_ID: "cli_123",
        FEISHU_APP_SECRET: "sec_456",
        FEISHU_RELEASE_WEBHOOK: legacyWebhook,
      },
      { send: neverSend },
    ),
    /Invalid FEISHU_RELEASE_CHAT_ID/,
  );
  assert.equal(called, false);
});

test("falls back to legacy webhook only when all app bot variables are unset or blank", async () => {
  const webhook = "https://open.feishu.cn/open-apis/bot/v2/hook/legacy-hook";
  const built = buildCard(remorcaPublished);
  let calledUrl = null;

  const sent = await deliverCard(
    built,
    {
      FEISHU_APP_ID: "   ",
      FEISHU_APP_SECRET: "",
      FEISHU_RELEASE_CHAT_ID: "",
      FEISHU_RELEASE_WEBHOOK: webhook,
      FEISHU_RELEASE_SIGNING_SECRET: "legacy-sign",
    },
    {
      send: async (url, init) => {
        calledUrl = url;
        const body = JSON.parse(init.body);
        assert.equal(body.msg_type, "interactive");
        assert.deepEqual(body.card, built.card);
        assert.match(body.timestamp, /^\d+$/);
        assert.ok(body.sign);
        return new Response(JSON.stringify({ code: 0 }));
      },
    },
  );
  assert.deepEqual(sent, { sent: true, mode: "webhook" });
  assert.equal(calledUrl, webhook);

  const none = await deliverCard(built, {}, { send: async () => { throw new Error("unexpected"); } });
  assert.deepEqual(none, { sent: false, mode: "none" });
});

test("keeps the release chat ID consistent across notification configuration", async () => {
  const workflow = await readRepoFile(".github/workflows/feishu-release.yml");
  const readme = await readRepoFile("README.md");
  assert.match(workflow, /FEISHU_APP_ID: \$\{\{ secrets\.FEISHU_APP_ID \|\| vars\.FEISHU_APP_ID \}\}/);
  assert.match(
    workflow,
    /FEISHU_RELEASE_CHAT_ID: \$\{\{ secrets\.FEISHU_RELEASE_CHAT_ID \|\| vars\.FEISHU_RELEASE_CHAT_ID \}\}/,
  );
  assert.match(workflow, /FEISHU_RELEASE_DEDUPE_KEY: \$\{\{ steps\.dedupe\.outputs\.artifact-name \}\}/);
  assert.doesNotMatch(workflow, /FEISHU_RELEASE_CHAT_ID:\s*oc_[A-Za-z0-9]+/);
  assert.match(readme, /FEISHU_RELEASE_CHAT_ID/);
});
