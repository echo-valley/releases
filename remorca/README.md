# Remorca

Remorca 多智能体桌面工作台与远程桌面客户端。本目录提供公开免登录下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v2.0.8`（发布时间：`2027-01-02T09:39:33Z`）
- **版本存档**：[`remorca-v2.0.8`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.8)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v2.0.8`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `Remorca-2.0.8.dmg` | 112674118 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.8/Remorca-2.0.8.dmg) | `dcb85768be8df8931084a3d72c71e391f915135bfb5d5ce246d448f9e4210fc1` |
| macOS Apple Silicon (TAR.GZ) | `Remorca-2.0.8.tar.gz` | 102370585 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.8/Remorca-2.0.8.tar.gz) | `6e8ece3437e7e388e0a3d71f8e0b9a5d475fc7e9a373bdc90fab40dc02675c87` |
| Windows x64 (NSIS) | `Remorca-2.0.8-windows-x64-setup.exe` | 106409449 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.8/Remorca-2.0.8-windows-x64-setup.exe) | `9961c9c349c38c209d75cacfe44bf8ff669486adde6628d4de8d69d4dea60ace` |
| Windows x64 (ZIP) | `Remorca-2.0.8-windows-x64.zip` | 108765798 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.8/Remorca-2.0.8-windows-x64.zip) | `dfad9f057896ff69278acee67c18499f4047b8ceda8a59fedafe976f4ce701b1` |
| SHA-256 校验清单 | `SHA256SUMS` | 369 B | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v2.0.8/SHA256SUMS) | `5b63d71418439d5332b0b9a5c344fa1850cfa20f7cf378ebe80c8d460af7e7eb` |

[全部版本存档](https://github.com/echo-valley/releases/releases)

## 快速安装与升级

### macOS（Apple Silicon）

打开 DMG，将 `Remorca.app` 拖入「应用程序」文件夹。也可解压 TAR.GZ 并将其中的 `Remorca.app` 移入同一文件夹。退出正在运行的 Remorca 后再覆盖升级。
如首次启动被拦截，可在校验下载文件后前往「系统设置 → 隐私与安全性 → 仍要打开」。

### Windows（x64）

运行 NSIS 安装程序，或解压便携 ZIP 并双击其中的 `Remorca.exe`。可用 `Get-FileHash -Algorithm SHA256` 核对下载文件。

## 校验下载完整性

将下载文件与 [SHA256SUMS](SHA256SUMS) 放在同一目录后执行：

```sh
shasum -a 256 -c --ignore-missing SHA256SUMS
```
