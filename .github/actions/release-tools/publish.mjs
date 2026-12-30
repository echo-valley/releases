import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { basename } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

function gh(args, token) {
  return execFileSync("gh", args, {
    encoding: "utf8",
    env: { ...process.env, GH_TOKEN: token },
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
}

async function localAsset(path) {
  const info = await stat(path);
  const { size } = info;
  if (!info.isFile() || !size) throw new Error(`Invalid release asset: ${path}`);
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  return { path, name: basename(path), size, digest: `sha256:${hash.digest("hex")}` };
}

function findRelease(read) {
  try {
    return JSON.parse(read());
  } catch (error) {
    if (/^release not found\s*$/im.test(error.stderr ?? "")) return null;
    throw error;
  }
}

export async function publishRelease(options, run = gh) {
  const { repo, tag, target, title, notesFile, token, latest = "false", prerelease = false, linksOnly = false } = options;
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo) || !/^[A-Za-z0-9][\w.+-]*$/.test(tag) ||
      !/^[a-f0-9]{40}$/i.test(target) || !["true", "false"].includes(latest) ||
      !title || !notesFile || !token?.trim() || (!linksOnly && !options.assets?.length)) {
    throw new Error("A repository, tag, commit SHA, title, notes file, token and assets are required");
  }
  if (!(await stat(notesFile)).isFile()) throw new Error("Release notes must be a file");
  const assets = [];
  for (const path of options.assets ?? []) assets.push(await localAsset(path));
  if (new Set(assets.map(({ name }) => name)).size !== assets.length) throw new Error("Duplicate release asset names");

  const release = (action, ...args) => run(["release", action, tag, "--repo", repo, ...args], token);
  const view = () => release("view", "--json", "assets,isDraft,url");
  const edit = ["--title", title, "--notes-file", notesFile, `--prerelease=${prerelease}`];
  let current = findRelease(view);
  if (!current) {
    release("create", "--draft", "--target", target, ...edit);
    current = JSON.parse(view());
  }
  const byName = new Map(current.assets.map(asset => [asset.name, asset]));
  const matches = (local, remote) =>
    local.size === remote?.size && local.digest === remote?.digest && remote.state === "uploaded";
  for (const asset of assets) {
    const remote = byName.get(asset.name);
    if (remote && !current.isDraft && !matches(asset, remote)) {
      throw new Error(`Published asset ${asset.name} differs from this build in ${repo}@${tag}`);
    }
  }
  for (const asset of assets) {
    const remote = byName.get(asset.name);
    if (!matches(asset, remote)) {
      for (let attempt = 1; ; attempt++) {
        try {
          release("upload", asset.path, ...(current.isDraft ? ["--clobber"] : []));
          break;
        } catch (error) {
          if (attempt === 3) throw error;
          await new Promise(resolve => setTimeout(resolve, attempt * 2_000));
        }
      }
    }
  }
  const verified = JSON.parse(view());
  for (const asset of assets) {
    if (!matches(asset, verified.assets.find(remote => remote.name === asset.name))) {
      throw new Error(`Release asset verification failed: ${asset.name}`);
    }
  }
  release("edit", "--draft=false", `--latest=${latest}`, ...edit);
  return `https://github.com/${repo}/releases/tag/${encodeURIComponent(tag)}`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      repo: { type: "string" }, tag: { type: "string" }, target: { type: "string" },
      title: { type: "string" }, "notes-file": { type: "string" },
      latest: { type: "string" }, prerelease: { type: "boolean" }, "links-only": { type: "boolean" },
    },
  });
  try {
    console.log(await publishRelease({
      ...values,
      linksOnly: values["links-only"],
      notesFile: values["notes-file"],
      token: process.env.GH_TOKEN,
      assets: positionals,
    }));
  } catch (error) {
    console.error(error.stderr?.trim() || error.message);
    process.exitCode = 1;
  }
}
