# NDesk

轻量远程桌面客户端，支持 macOS Apple Silicon 与 Windows x64，提供低延迟画面传输、键鼠控制和锁屏状态远程接管。本目录提供公开 OSS 直链、安装说明与 SHA-256 校验信息。

- **当前版本**：`v0.1.3`（发布时间：`2026-12-21T06:46:31Z`）
- **版本存档**：[ndesk-v0.1.3](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.3)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.3`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `ndesk-macos-arm64-v0.1.3.dmg` | `9.23 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.3/29afd88cb3de733fce846551776cf85f50ebc4a9/ndesk-macos-arm64-v0.1.3.dmg) | `3bc43bec4ea11fc558467db408a8404bc457dde6ed70481beb6defaa5e4afee4` |
| macOS Apple Silicon (ZIP) | `ndesk-macos-arm64-v0.1.3.zip` | `9.05 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.3/29afd88cb3de733fce846551776cf85f50ebc4a9/ndesk-macos-arm64-v0.1.3.zip) | `651077d0f74ffbc814033af42e9f4915be0b646659501f86f4319bd7e5722be1` |
| Windows x64 (NSIS) | `ndesk-windows-x64-v0.1.3-setup.exe` | `9.19 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.3/29afd88cb3de733fce846551776cf85f50ebc4a9/ndesk-windows-x64-v0.1.3-setup.exe) | `f8f4edc444816cc1e6946a43ea892193d0ac418c5f22b5c09248dddf24498c22` |
| SHA-256 校验清单 | `SHA256SUMS` | `291 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.3/SHA256SUMS) | `b024494e1711031aa5abdc6b82de0f06a162e3dd57a94c5bd40843960fc4cb9f` |

## 快速安装

### macOS（Apple Silicon）

下载 DMG 后将 NDesk 拖入「应用程序」。当前构建未经过 Apple 公证，首次启动如被拦截，请在「系统设置 → 隐私与安全性」中允许打开。

### Windows（x64）

下载 NSIS 安装包并运行。若触发 SmartScreen，请点击「更多信息 → 仍要运行」。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
