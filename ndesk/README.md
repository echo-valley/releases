# NDesk

轻量远程桌面客户端，支持 macOS Apple Silicon 与 Windows x64，提供低延迟画面传输、键鼠控制和锁屏状态远程接管。本目录提供公开 OSS 直链、安装说明与 SHA-256 校验信息。

- **当前版本**：`v0.1.37`（发布时间：`2026-12-26T09:30:39Z`）
- **版本存档**：[`ndesk-v0.1.37`](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.37)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.37`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `ndesk-macos-arm64-v0.1.37.dmg` | `24 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.37/df0b145aab008014486fe2c8c9a34762f1284a2f/ndesk-macos-arm64-v0.1.37.dmg) | `cb8da8552e89ff92cc815e3729a72a21740bfa593d8a9e25ed8d73b336d68daf` |
| macOS Apple Silicon (ZIP) | `ndesk-macos-arm64-v0.1.37.zip` | `23 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.37/df0b145aab008014486fe2c8c9a34762f1284a2f/ndesk-macos-arm64-v0.1.37.zip) | `5ffbce49be282b801f5bc94bde95d5e893888dc3505a10a57ac90cc3f6eaeaca` |
| Windows x64 (Inno Setup) | `ndesk-windows-x64-v0.1.37-setup.exe` | `20 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.37/df0b145aab008014486fe2c8c9a34762f1284a2f/ndesk-windows-x64-v0.1.37-setup.exe) | `b7b2d1737e0877bc6d8489f0097f32b3b564f2f53ebdbd38b294a72913bcc7c6` |
| Windows x64 (Portable ZIP) | `ndesk-windows-x64-v0.1.37-portable.zip` | `27 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.37/df0b145aab008014486fe2c8c9a34762f1284a2f/ndesk-windows-x64-v0.1.37-portable.zip) | `f5e9915e8aa4c2523727ee0cbc7f0ee9d1363f84932460b1c64a33dbdf747cd6` |
| SHA-256 校验清单 | `SHA256SUMS` | `399 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.37/SHA256SUMS) | `f5b100ae2670b05be5b4663f98020b028df5bd4ac048d20552ed832d93162d83` |

> 需要固定历史版本可访问 [ndesk-v0.1.37](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.37) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装

### macOS（Apple Silicon）

1. 点击上方直链下载 `ndesk-macos-arm64-v0.1.37.dmg`（或压缩包 `ndesk-macos-arm64-v0.1.37.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `NDesk.app` 拖入「应用程序」文件夹（使用 ZIP 时先解压，再将 `NDesk.app` 移入「应用程序」）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如被系统拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/NDesk.app && open /Applications/NDesk.app
```

### Windows（x64）

1. 安装版：下载并运行 `ndesk-windows-x64-v0.1.37-setup.exe`（Inno Setup 安装程序），安装后从开始菜单打开 **NDesk**。
2. 便携版：下载并解压 `ndesk-windows-x64-v0.1.37-portable.zip` 后直接运行 `NDesk.exe`。
3. 若触发 Windows SmartScreen 提示，请点击「更多信息 → 仍要运行」。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
