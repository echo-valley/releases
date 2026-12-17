# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，安装包内应用名称为 `Orca.app` / `Orca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.18`（发布时间：`2026-12-17T12:12:53Z`）
- **版本存档**：[`remorca-v1.0.18`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.18)
- **滚动最新**：[`remorca-latest`](https://github.com/echo-valley/releases/releases/tag/remorca-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.18`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.18.dmg` | `243 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.18/7d6d459438e5a337bde14fb6765676103a0564fb/remorca-macos-arm64-v1.0.18.dmg) | `a156b26009d4e4fb684254793d050f461d08b6f51035b46d078dc0debcffe6d7` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.18.zip` | `249 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.18/7d6d459438e5a337bde14fb6765676103a0564fb/remorca-macos-arm64-v1.0.18.zip) | `54bb766b0fe8c5a5fccf72c3126c62e9f9b3ed94f5a14f5d439e9031179ae98a` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.18.exe` | `195 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.18/7d6d459438e5a337bde14fb6765676103a0564fb/remorca-windows-x64-v1.0.18.exe) | `9812ee8b21235855bb9b2128338e24b03948c2c6a4dea27bc58f0c77b87495af` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.18/SHA256SUMS) | `571a9d73337bcbc16de0cce06b2c0b4f116a596a20917edb2a9a07360118f3e2` |

> 需要固定历史版本可访问 [remorca-v1.0.18](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.18) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.18.dmg`（或便携包 `remorca-macos-arm64-v1.0.18.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Orca.app` 拖入「应用程序」文件夹（覆盖升级自动保留现有配置与数据）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Orca.app && open /Applications/Orca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.18.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Orca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
