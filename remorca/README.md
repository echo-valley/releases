# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Remorca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.81`（发布时间：`2026-12-26T11:56:47Z`）
- **版本存档**：[`remorca-v1.0.81`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.81)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.81`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.81.dmg` | `251 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.81/2f41e24c1a753b35cba3e0624605557e9e94edd6/remorca-macos-arm64-v1.0.81.dmg) | `ac5c5aaa4aed41424cf9b9ff5be8b343352fd9c83e9951287a2f1c7e6e0417ac` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.81.zip` | `256 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.81/2f41e24c1a753b35cba3e0624605557e9e94edd6/remorca-macos-arm64-v1.0.81.zip) | `8658f8a75e9fc475cb00f27189e5498fbec8b97e0e77e8882895d23ab902dcf9` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.81.exe` | `195 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.81/2f41e24c1a753b35cba3e0624605557e9e94edd6/remorca-windows-x64-v1.0.81.exe) | `6ba58dd6b30a9f1c196d64015dcafed5dde0abf6f720b6a238d8fb25f3ba3e58` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.81/SHA256SUMS) | `dc4921a27365e091643a395a25bc00bfb24cebf7e3a8dd67b2ecdaa262274b1c` |

> 需要固定历史版本可访问 [remorca-v1.0.81](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.81) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.81.dmg`（或便携包 `remorca-macos-arm64-v1.0.81.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Remorca.app` 拖入「应用程序」文件夹（同版 `Remorca.app` 覆盖升级自动保留设置；若从旧版 `Orca.app` 迁移，请手动删除 `/Applications/Orca.app`，并在首次启动 `Remorca.app` 后按提示重新授予系统权限与登录）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Remorca.app && open /Applications/Remorca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.81.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
