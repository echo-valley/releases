import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { buildCard, sendCard } from "./feishu-release.mjs";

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

test("Remorca bullet downloads parse with (.xxx) labels, ignore aux links, and exit on next heading", () => {
  const { card } = buildCard(remorcaPublished);
  assert.equal(card.schema, "2.0");
  assert.equal(card.header.title.content, "🎉Remorca v1.0.62 · 已发布");
  assert.equal(card.header.template, "turquoise");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "📝 **Changelog:**" },
    {
      tag: "markdown",
      margin: "4px 0px 10px 18px",
      content: "- add sidebar taxonomy grouping, auto model badges, and role/trait tags",
    },
    { tag: "markdown", content: "📦 **Download:**" },
    {
      tag: "markdown",
      margin: "4px 0px 0px 18px",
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
  assert.equal(card.header.title.content, "🎉NDesk v0.1.19 · 已发布");
  assert.equal(card.header.template, "turquoise");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "📝 **Changelog:**" },
    {
      tag: "markdown",
      margin: "4px 0px 10px 18px",
      content: [
        "- 修复远控首帧丢失导致的阶段性黑屏并补齐首帧等待态",
        "- 优化更新提示",
        "- [查看修复详情](https://example.com/issue/1)",
      ].join("\n"),
    },
    { tag: "markdown", content: "📦 **Download:**" },
    {
      tag: "markdown",
      margin: "4px 0px 0px 18px",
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
  assert.equal(card.body.elements[3].margin, "4px 0px 0px 18px");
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
  assert.equal(card.header.template, "turquoise");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "📦 **Download:**" },
    {
      tag: "markdown",
      margin: "4px 0px 0px 18px",
      content: "- [NDesk](https://degenerates.site/tools)",
    },
  ]);
});

test("a failure before version allocation uses indented list layout and validates source", () => {
  const event = {
    action: "release-failed",
    client_payload: { repository: "echo-valley/remorca", run_id: "123", stage: "准备发布" },
  };
  const { card } = buildCard(event);
  assert.equal(card.schema, "2.0");
  assert.equal(card.header.title.content, "❌Remorca · 发布失败");
  assert.equal(card.header.template, "red");
  assert.deepEqual(card.body.elements, [
    { tag: "markdown", content: "🧩 **Stage:**" },
    {
      tag: "markdown",
      margin: "4px 0px 10px 18px",
      content: "- 准备发布",
    },
    { tag: "markdown", content: "🔍 **Details:**" },
    {
      tag: "markdown",
      margin: "4px 0px 0px 18px",
      content: "- [查看构建日志](https://github.com/echo-valley/remorca/actions/runs/123)",
    },
  ]);
  event.client_payload.repository = "other/remorca";
  assert.throws(() => buildCard(event), /Invalid release failure source/);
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
