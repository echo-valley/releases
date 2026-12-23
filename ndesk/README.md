# NDesk

轻量远程桌面客户端，支持 macOS Apple Silicon 与 Windows x64，提供低延迟画面传输、键鼠控制和锁屏状态远程接管。本目录提供公开 OSS 直链、安装说明与 SHA-256 校验信息。

- **当前版本**：`v0.1.19`（发布时间：`2026-12-23T10:42:27Z`）
- **版本存档**：[`ndesk-v0.1.19`](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.19)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.19`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `ndesk-macos-arm64-v0.1.19.dmg` | `22 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.19/f64af016992ce32ee1e562e9bc827dd41617e930/ndesk-macos-arm64-v0.1.19.dmg) | `5675a1a75326982cc7c5ff8c0e8428dadc1dc9ffbcabd4de750164a70c85aafa` |
| macOS Apple Silicon (ZIP) | `ndesk-macos-arm64-v0.1.19.zip` | `21 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.19/f64af016992ce32ee1e562e9bc827dd41617e930/ndesk-macos-arm64-v0.1.19.zip) | `ac572c4c128a8d12fd096958a844138776a9a83b6a5d5786cc4ad610291988f0` |
| Windows x64 (Inno Setup) | `ndesk-windows-x64-v0.1.19-setup.exe` | `19 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.19/f64af016992ce32ee1e562e9bc827dd41617e930/ndesk-windows-x64-v0.1.19-setup.exe) | `19f6b58679d9fae477fb9f4468b0970aa059cbb1fc3795594206949da9b06a2b` |
| Windows x64 (Portable ZIP) | `ndesk-windows-x64-v0.1.19-portable.zip` | `25 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.19/f64af016992ce32ee1e562e9bc827dd41617e930/ndesk-windows-x64-v0.1.19-portable.zip) | `66f9e2288ebe3a2c1b99d393c8877c0801d6098ee752b8cb5c6f68004f2e784c` |
| SHA-256 校验清单 | `SHA256SUMS` | `399 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.19/SHA256SUMS) | `614d2e181734a8d2a0a3c2d4a2b56dc4bf8b9ef7a9872cf999bed9bafc1c6c0d` |

> 需要固定历史版本可访问 [ndesk-v0.1.19](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.19) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装

### macOS（Apple Silicon）

1. 点击上方直链下载 `ndesk-macos-arm64-v0.1.19.dmg`（或压缩包 `ndesk-macos-arm64-v0.1.19.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `NDesk.app` 拖入「应用程序」文件夹（使用 ZIP 时先解压，再将 `NDesk.app` 移入「应用程序」）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如被系统拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/NDesk.app && open /Applications/NDesk.app
```

### Windows（x64）

1. 安装版：下载并运行 `ndesk-windows-x64-v0.1.19-setup.exe`（Inno Setup 安装程序），安装后从开始菜单打开 **NDesk**。
2. 便携版：下载并解压 `ndesk-windows-x64-v0.1.19-portable.zip` 后直接运行 `NDesk.exe`。
3. 若触发 Windows SmartScreen 提示，请点击「更多信息 → 仍要运行」。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
