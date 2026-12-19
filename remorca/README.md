# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Remorca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.46`（发布时间：`2026-12-19T08:49:10Z`）
- **版本存档**：[`remorca-v1.0.46`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.46)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.46`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.46.dmg` | `244 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.46/eb629d3e440d6c4c1e263c116f5da58816f7d1f0/remorca-macos-arm64-v1.0.46.dmg) | `d021c6d80e51c5755818605a276070eb4197f452192efc66c88f6b4469db41d6` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.46.zip` | `250 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.46/eb629d3e440d6c4c1e263c116f5da58816f7d1f0/remorca-macos-arm64-v1.0.46.zip) | `85d52f19782a766a293df6a73d1c98dc1e646a2d86a3287219a885c4681375b0` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.46.exe` | `197 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.46/eb629d3e440d6c4c1e263c116f5da58816f7d1f0/remorca-windows-x64-v1.0.46.exe) | `d72e61b7ee14a4dd622921a4f644ed207ba190bd58454ca50e37fcf32ac28b56` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.46/SHA256SUMS) | `ee0daeb1dfe56b65a69c62ea9f34f8ef5090d90ace90adb7a081a0029c00b108` |

> 需要固定历史版本可访问 [remorca-v1.0.46](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.46) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.46.dmg`（或便携包 `remorca-macos-arm64-v1.0.46.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Remorca.app` 拖入「应用程序」文件夹（同版 `Remorca.app` 覆盖升级自动保留设置；若从旧版 `Orca.app` 迁移，请手动删除 `/Applications/Orca.app`，并在首次启动 `Remorca.app` 后按提示重新授予系统权限与登录）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Remorca.app && open /Applications/Remorca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.46.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
