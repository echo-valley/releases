# NDesk

轻量远程桌面客户端，支持 macOS Apple Silicon 与 Windows x64，提供低延迟画面传输、键鼠控制和锁屏状态远程接管。本目录提供公开 OSS 直链、安装说明与 SHA-256 校验信息。

- **当前版本**：`v0.1.31`（发布时间：`2026-12-24T18:40:39Z`）
- **版本存档**：[`ndesk-v0.1.31`](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.31)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.31`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `ndesk-macos-arm64-v0.1.31.dmg` | `24 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.31/0af61dd048e3d230f5490456e1b71b3213386c6a/ndesk-macos-arm64-v0.1.31.dmg) | `cf92a1fd41952f58c07f6a3979d9c209af4aaba02d04ae99f1f1b0a8a5ac0f86` |
| macOS Apple Silicon (ZIP) | `ndesk-macos-arm64-v0.1.31.zip` | `23 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.31/0af61dd048e3d230f5490456e1b71b3213386c6a/ndesk-macos-arm64-v0.1.31.zip) | `22cbf588c03d226aa9fb500948fee75c60c6c78a00259f591a300dc98eba89b8` |
| Windows x64 (Inno Setup) | `ndesk-windows-x64-v0.1.31-setup.exe` | `20 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.31/0af61dd048e3d230f5490456e1b71b3213386c6a/ndesk-windows-x64-v0.1.31-setup.exe) | `099a1b114d241fc34f36ef8dc18377cda14e611e31264471dc2aede9c9435575` |
| Windows x64 (Portable ZIP) | `ndesk-windows-x64-v0.1.31-portable.zip` | `27 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/ndesk/releases/ndesk-v0.1.31/0af61dd048e3d230f5490456e1b71b3213386c6a/ndesk-windows-x64-v0.1.31-portable.zip) | `6559b10f7f1a473b77916449dd394896954bfcf4e9136f66950b5fadc1a1cc6e` |
| SHA-256 校验清单 | `SHA256SUMS` | `399 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/ndesk-v0.1.31/SHA256SUMS) | `7bd6d2fae8121665ccac4a089166722013efa6644478e4fe72bd5d2d8e3bbc87` |

> 需要固定历史版本可访问 [ndesk-v0.1.31](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.31) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装

### macOS（Apple Silicon）

1. 点击上方直链下载 `ndesk-macos-arm64-v0.1.31.dmg`（或压缩包 `ndesk-macos-arm64-v0.1.31.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `NDesk.app` 拖入「应用程序」文件夹（使用 ZIP 时先解压，再将 `NDesk.app` 移入「应用程序」）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如被系统拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/NDesk.app && open /Applications/NDesk.app
```

### Windows（x64）

1. 安装版：下载并运行 `ndesk-windows-x64-v0.1.31-setup.exe`（Inno Setup 安装程序），安装后从开始菜单打开 **NDesk**。
2. 便携版：下载并解压 `ndesk-windows-x64-v0.1.31-portable.zip` 后直接运行 `NDesk.exe`。
3. 若触发 Windows SmartScreen 提示，请点击「更多信息 → 仍要运行」。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
