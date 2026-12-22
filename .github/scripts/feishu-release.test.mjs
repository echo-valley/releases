import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { buildCard, sendCard } from "./feishu-release.mjs";

const published = {
  action: "published",
  release: {
    name: "Remorca v1.0.58 (macOS Apple Silicon · Windows x64)",
    tag_name: "remorca-v1.0.58",
    body: "### 更新日志\n\n- 修复侧边栏分区\n- **优化**更新提示\n- [查看修复详情](https://example.com/issue/1)\n\n### Direct OSS Downloads\n\n| Platform | File | Size | SHA-256 |\n| --- | --- | --- | --- |\n| macOS Apple Silicon (DMG) | [macOS](https://example.com/package.dmg) | 1 MB | `abc` |\n| macOS Apple Silicon (ZIP) | [macOS ZIP](https://example.com/package.zip) | 1 MB | `def` |\n| Windows x64 (NSIS) | [win](https://example.com/package.exe) | 1 MB | `ghi` |",
  },
};

test("published releases use Markdown changelog and download lists", () => {
  const { card } = buildCard(published);
  assert.equal(card.header.title.content, "🎉　Remorca v1.0.58 · 已发布");
  assert.equal(card.header.template, "turquoise");
  assert.equal(
    card.body.elements[0].content,
    "📝 **Changelog:**\n- 修复侧边栏分区\n- 优化更新提示\n- [查看修复详情](https://example.com/issue/1)\n\n📦 **Download:**\n- [macOS Apple Silicon (DMG)](https://example.com/package.dmg)\n- [macOS Apple Silicon (ZIP)](https://example.com/package.zip)\n- [Windows x64 (NSIS)](https://example.com/package.exe)",
  );
  assert.equal(
    card.body.elements.length,
    1,
  );
});

test("NDesk releases use the same linked row layout", () => {
  const { card } = buildCard({
    action: "ndesk-released",
    client_payload: { repository: "echo-valley/ndesk", version: "ndesk-v1.2.3" },
  });
  assert.equal(card.header.template, "turquoise");
  assert.equal(
    card.body.elements[0].content,
    "📦 **Download:**\n- [NDesk](https://degenerates.site/tools)",
  );
});

test("a failure before version allocation links to the failed run without guessing a version", () => {
  const event = {
    action: "release-failed",
    client_payload: { repository: "echo-valley/remorca", run_id: "123", stage: "准备发布" },
  };
  const { card } = buildCard(event);
  assert.equal(card.header.title.content, "❌　Remorca · 发布失败");
  assert.equal(card.header.template, "red");
  assert.equal(
    card.body.elements[0].content,
    "🧩 **Stage:** 准备发布\n🔍 **Details:** [查看构建日志](https://github.com/echo-valley/remorca/actions/runs/123)",
  );
  event.client_payload.repository = "other/remorca";
  assert.throws(() => buildCard(event), /Invalid release failure source/);
});

test("signs when configured and detects application-level webhook failures", async () => {
  const webhook = "https://open.feishu.cn/open-apis/bot/v2/hook/test-hook";
  await assert.rejects(
    sendCard(webhook, buildCard(published), "test-signing-secret", async (_, request) => {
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
