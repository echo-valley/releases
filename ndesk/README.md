# NDesk

轻量远程桌面客户端，支持 macOS Apple Silicon 与 Windows x64，提供低延迟画面传输、键鼠控制和锁屏状态远程接管。本目录提供公开 OSS 直链、安装说明与 SHA-256 校验信息。

- **当前版本**：`v0.1.32`（发布时间：`2026-12-25T03:56:33Z`）
- **版本存档**：[`ndesk-v0.1.32`](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.32)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.32`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `ndesk-macos-arm64-v0.1.32.dmg` | `24 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.32/45c8d853d8bd7034c16109e8b7ec5ad064c7604e/ndesk-macos-arm64-v0.1.32.dmg) | `13ef232c2ca2d8ad9ec12876e5087208d80ff3a07ddc6a61b61fac95471beb33` |
| macOS Apple Silicon (ZIP) | `ndesk-macos-arm64-v0.1.32.zip` | `23 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.32/45c8d853d8bd7034c16109e8b7ec5ad064c7604e/ndesk-macos-arm64-v0.1.32.zip) | `7f50557cd170159975ae215da0269c8e31e6a9ea95c47e4e7cad790b7646310a` |
| Windows x64 (Inno Setup) | `ndesk-windows-x64-v0.1.32-setup.exe` | `20 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.32/45c8d853d8bd7034c16109e8b7ec5ad064c7604e/ndesk-windows-x64-v0.1.32-setup.exe) | `dd6a1f2753fda56fd81bdc9c0ef153011a11a404ae6cb8d6a12b1e384de317a9` |
| Windows x64 (Portable ZIP) | `ndesk-windows-x64-v0.1.32-portable.zip` | `27 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.32/45c8d853d8bd7034c16109e8b7ec5ad064c7604e/ndesk-windows-x64-v0.1.32-portable.zip) | `eaec3a4ea84aa8ab1441afafd91e77307706427193f0a2a2f1cee4879cff0d2d` |
| SHA-256 校验清单 | `SHA256SUMS` | `399 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.32/SHA256SUMS) | `5cbe0d42eb37ddc6d19341c9b6d18b0e64fb9a2535ca72d8b2675f0fba35ea4f` |

> 需要固定历史版本可访问 [ndesk-v0.1.32](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.32) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装

### macOS（Apple Silicon）

1. 点击上方直链下载 `ndesk-macos-arm64-v0.1.32.dmg`（或压缩包 `ndesk-macos-arm64-v0.1.32.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `NDesk.app` 拖入「应用程序」文件夹（使用 ZIP 时先解压，再将 `NDesk.app` 移入「应用程序」）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如被系统拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/NDesk.app && open /Applications/NDesk.app
```

### Windows（x64）

1. 安装版：下载并运行 `ndesk-windows-x64-v0.1.32-setup.exe`（Inno Setup 安装程序），安装后从开始菜单打开 **NDesk**。
2. 便携版：下载并解压 `ndesk-windows-x64-v0.1.32-portable.zip` 后直接运行 `NDesk.exe`。
3. 若触发 Windows SmartScreen 提示，请点击「更多信息 → 仍要运行」。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
