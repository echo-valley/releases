# NDesk

轻量远程桌面客户端，支持 macOS Apple Silicon 与 Windows x64，提供低延迟画面传输、键鼠控制和锁屏状态远程接管。本目录提供公开 OSS 直链、安装说明与 SHA-256 校验信息。

- **当前版本**：`v0.1.17`（发布时间：`2026-12-23T06:25:09Z`）
- **版本存档**：[`ndesk-v0.1.17`](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.17)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.17`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `ndesk-macos-arm64-v0.1.17.dmg` | `22 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.17/763b98912666dd2d10fcea37c138376a6768e2b2/ndesk-macos-arm64-v0.1.17.dmg) | `46c93578f18ace722f6ce589d08674e2cd13c372bbaca7e0b44f5e6c017a24ed` |
| macOS Apple Silicon (ZIP) | `ndesk-macos-arm64-v0.1.17.zip` | `21 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.17/763b98912666dd2d10fcea37c138376a6768e2b2/ndesk-macos-arm64-v0.1.17.zip) | `7e8c16c5a9d6ba9175fa61ce98cae06f8516c57b131d989e4cd2a2fc9f52eccb` |
| Windows x64 (Inno Setup) | `ndesk-windows-x64-v0.1.17-setup.exe` | `19 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.17/763b98912666dd2d10fcea37c138376a6768e2b2/ndesk-windows-x64-v0.1.17-setup.exe) | `b8e416ccdeb6713689595be13f6dcae8be61aab906c71f9c8d0f6ab464865b47` |
| Windows x64 (Portable ZIP) | `ndesk-windows-x64-v0.1.17-portable.zip` | `25 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.17/763b98912666dd2d10fcea37c138376a6768e2b2/ndesk-windows-x64-v0.1.17-portable.zip) | `fccb872a49630b025b792b3c25b1bbe8ad3c5fa9c544ab5a146e60511f4384e6` |
| SHA-256 校验清单 | `SHA256SUMS` | `399 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.17/SHA256SUMS) | `10122e2aec1e34b4a75ad523d5decd3d021e729e200bee0dd97648d3fb14337e` |

> 需要固定历史版本可访问 [ndesk-v0.1.17](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.17) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装

### macOS（Apple Silicon）

1. 点击上方直链下载 `ndesk-macos-arm64-v0.1.17.dmg`（或压缩包 `ndesk-macos-arm64-v0.1.17.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `NDesk.app` 拖入「应用程序」文件夹（使用 ZIP 时先解压，再将 `NDesk.app` 移入「应用程序」）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如被系统拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/NDesk.app && open /Applications/NDesk.app
```

### Windows（x64）

1. 安装版：下载并运行 `ndesk-windows-x64-v0.1.17-setup.exe`（Inno Setup 安装程序），安装后从开始菜单打开 **NDesk**。
2. 便携版：下载并解压 `ndesk-windows-x64-v0.1.17-portable.zip` 后直接运行 `NDesk.exe`。
3. 若触发 Windows SmartScreen 提示，请点击「更多信息 → 仍要运行」。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
