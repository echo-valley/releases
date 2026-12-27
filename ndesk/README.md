# NDesk

轻量远程桌面客户端，支持 macOS Apple Silicon 与 Windows x64，提供低延迟画面传输、键鼠控制和锁屏状态远程接管。本目录提供公开 OSS 直链、安装说明与 SHA-256 校验信息。

- **当前版本**：`v0.1.40`（发布时间：`2026-12-27T13:31:49Z`）
- **版本存档**：[`ndesk-v0.1.40`](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.40)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.40`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `ndesk-macos-arm64-v0.1.40.dmg` | `24 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.40/8f0bbd7f34079789486b67308c57cf449866c6fa/ndesk-macos-arm64-v0.1.40.dmg) | `9eaf51f31bd3e5ee9be492d0b5a55d6ec47cf5ed95a944682372ab39b3813832` |
| macOS Apple Silicon (ZIP) | `ndesk-macos-arm64-v0.1.40.zip` | `23 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.40/8f0bbd7f34079789486b67308c57cf449866c6fa/ndesk-macos-arm64-v0.1.40.zip) | `ecf7f7cf0c748481610e47087fb65a1ed258feb8de689bdb6aef4972cb418c07` |
| Windows x64 (Inno Setup) | `ndesk-windows-x64-v0.1.40-setup.exe` | `20 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.40/8f0bbd7f34079789486b67308c57cf449866c6fa/ndesk-windows-x64-v0.1.40-setup.exe) | `4670364a4dc438bd7938ecba0238e5b1c6a769b354a66eeef322b3a7daa9617b` |
| Windows x64 (Portable ZIP) | `ndesk-windows-x64-v0.1.40-portable.zip` | `27 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.40/8f0bbd7f34079789486b67308c57cf449866c6fa/ndesk-windows-x64-v0.1.40-portable.zip) | `bdb8f50d97d4dbacb6fb07fcc95475d3d9cc455dbf3f367733507b9685c2ed6c` |
| SHA-256 校验清单 | `SHA256SUMS` | `399 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.40/SHA256SUMS) | `585bf67207d56d9750e8967eaad90a6270eff80ea83d7a078c17027ae479c9e8` |

> 需要固定历史版本可访问 [ndesk-v0.1.40](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.40) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装

### macOS（Apple Silicon）

1. 点击上方直链下载 `ndesk-macos-arm64-v0.1.40.dmg`（或压缩包 `ndesk-macos-arm64-v0.1.40.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `NDesk.app` 拖入「应用程序」文件夹（使用 ZIP 时先解压，再将 `NDesk.app` 移入「应用程序」）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如被系统拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/NDesk.app && open /Applications/NDesk.app
```

### Windows（x64）

1. 安装版：下载并运行 `ndesk-windows-x64-v0.1.40-setup.exe`（Inno Setup 安装程序），安装后从开始菜单打开 **NDesk**。
2. 便携版：下载并解压 `ndesk-windows-x64-v0.1.40-portable.zip` 后直接运行 `NDesk.exe`。
3. 若触发 Windows SmartScreen 提示，请点击「更多信息 → 仍要运行」。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
