# Remorca

Remorca 多智能体桌面工作台与远程桌面客户端。本目录提供公开免登录下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v2.0.6`（发布时间：`2027-01-01T11:05:47Z`）
- **版本存档**：[`remorca-v2.0.6`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.6)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v2.0.6`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `Remorca-2.0.6.dmg` | 111580501 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.6/Remorca-2.0.6.dmg) | `f7d3e0e2381601f48c7ee0891b3a2bcf1428e47a38e2a3c3d3a0e5506a50471c` |
| macOS Apple Silicon (TAR.GZ) | `Remorca-2.0.6.tar.gz` | 101472490 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.6/Remorca-2.0.6.tar.gz) | `8025c5dcd61b9dda98482b31387be3adcf01806f868085161bc12364f17221b2` |
| Windows x64 (NSIS) | `Remorca-2.0.6-windows-x64-setup.exe` | 105509299 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.6/Remorca-2.0.6-windows-x64-setup.exe) | `d25171627b42178f810a4348812fe7acc2be58895729578f91b931b6eda34e03` |
| Windows x64 (ZIP) | `Remorca-2.0.6-windows-x64.zip` | 107826818 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.6/Remorca-2.0.6-windows-x64.zip) | `5e84829127f6f2f01172fcecaf5c032781f766cde9ba7c6a425a8839726286d9` |
| SHA-256 校验清单 | `SHA256SUMS` | 369 B | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v2.0.6/SHA256SUMS) | `a11b43af7b9e84e8e2969234a044b7776251d944ac351df6fec1ea778ea5a6f2` |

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
