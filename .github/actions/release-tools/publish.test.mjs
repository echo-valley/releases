import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { publishRelease } from "./publish.mjs";

test("stages, verifies and publishes a release, then safely resumes", async () => {
  const dir = await mkdtemp(join(tmpdir(), "valley-release-"));
  try {
    const asset = join(dir, "build.zip");
    const notes = join(dir, "notes.md");
    await writeFile(asset, "first build");
    await writeFile(notes, "Release notes");
    const calls = [];
    let release;
    const run = ([, action]) => {
      calls.push(action);
      if (action === "view") {
        if (!release) throw Object.assign(new Error("missing"), { stderr: "release not found\n" });
        return JSON.stringify(release);
      }
      if (action === "create") release = { isDraft: true, url: "https://example.invalid/release", assets: [] };
      if (action === "upload") {
        assert.equal(release.isDraft, true);
        release.assets = [{
          name: "build.zip", size: 11, state: "uploaded",
          digest: `sha256:${createHash("sha256").update("first build").digest("hex")}`,
        }];
      }
      if (action === "edit") release.isDraft = false;
    };
    const options = {
      repo: "echo-valley/releases", tag: "example-v1.0.0", target: "a".repeat(40),
      title: "Example", notesFile: notes, token: "test", assets: [asset],
    };
    await publishRelease(options, run);
    assert.deepEqual(calls, ["view", "create", "view", "upload", "view", "edit"]);
    calls.length = 0;
    await publishRelease(options, run);
    assert(!calls.includes("upload"));
    await writeFile(asset, "changed");
    await assert.rejects(publishRelease(options, run), /Published asset .* differs/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("an authentication error is not treated as a missing release", async () => {
  const dir = await mkdtemp(join(tmpdir(), "valley-release-"));
  try {
    const file = join(dir, "asset");
    await writeFile(file, "asset");
    const calls = [];
    await assert.rejects(publishRelease({
      repo: "echo-valley/releases", tag: "example-v1.0.0", target: "a".repeat(40),
      title: "Example", notesFile: file, token: "test", assets: [file],
    }, ([, action]) => {
      calls.push(action);
      throw Object.assign(new Error("Unauthorized"), { stderr: "HTTP 401" });
    }), /Unauthorized/);
    assert.deepEqual(calls, ["view"]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
