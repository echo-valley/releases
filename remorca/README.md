# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Remorca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.79`（发布时间：`2026-12-26T04:06:42Z`）
- **版本存档**：[`remorca-v1.0.79`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.79)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.79`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.79.dmg` | `251 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.79/b83af3b9b4607c19f6ef9d71f380bf83728adaee/remorca-macos-arm64-v1.0.79.dmg) | `4c1393ccc8159d63d2bb36d772eafac9c266515b5092972ac61e348493cb015b` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.79.zip` | `257 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.79/b83af3b9b4607c19f6ef9d71f380bf83728adaee/remorca-macos-arm64-v1.0.79.zip) | `159fdc02c39a2e310cca474b92f6728960be12e7b9a77f6398a2e3f6bfe90440` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.79.exe` | `195 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.79/b83af3b9b4607c19f6ef9d71f380bf83728adaee/remorca-windows-x64-v1.0.79.exe) | `7cc1617d380de415d5aff110b3b8b2fb5d81745533d402c57ba2739e0ce965ee` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.79/SHA256SUMS) | `be0ad531ecc9e3b794d4c248e383a49230560b3f5e00558afbf0cca71d322127` |

> 需要固定历史版本可访问 [remorca-v1.0.79](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.79) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.79.dmg`（或便携包 `remorca-macos-arm64-v1.0.79.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Remorca.app` 拖入「应用程序」文件夹（同版 `Remorca.app` 覆盖升级自动保留设置；若从旧版 `Orca.app` 迁移，请手动删除 `/Applications/Orca.app`，并在首次启动 `Remorca.app` 后按提示重新授予系统权限与登录）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Remorca.app && open /Applications/Remorca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.79.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
