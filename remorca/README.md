# Remorca

Remorca 多智能体桌面工作台与远程桌面客户端。本目录提供公开免登录下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v2.0.9`（发布时间：`2027-01-02T14:01:31Z`）
- **版本存档**：[`remorca-v2.0.9`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.9)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v2.0.9`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `Remorca-2.0.9.dmg` | 111659112 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.9/Remorca-2.0.9.dmg) | `6c4898cc08828d4bb682ae826f0bbfe9f20c932aa744983d72a88c60f10ca97c` |
| macOS Apple Silicon (TAR.GZ) | `Remorca-2.0.9.tar.gz` | 101521345 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.9/Remorca-2.0.9.tar.gz) | `7fee25e0355c73f489cf8c47a560e0ef2c6b29340de751cd0bdd65cab16e3010` |
| Windows x64 (NSIS) | `Remorca-2.0.9-windows-x64-setup.exe` | 105559103 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.9/Remorca-2.0.9-windows-x64-setup.exe) | `3cafa34e72f7a18f9e1380023dbfa852d9bf2b446e023ce8ff50f03a190ca1e6` |
| Windows x64 (ZIP) | `Remorca-2.0.9-windows-x64.zip` | 107876059 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.9/Remorca-2.0.9-windows-x64.zip) | `7b207f3830732830b286bd3d3516961c6c710123fc61ce9f18297b9480b23544` |
| SHA-256 校验清单 | `SHA256SUMS` | 369 B | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v2.0.9/SHA256SUMS) | `b05a16258839d2e882e6f6ebd17b068f07ffb5d9e13814888fa357e4234712bf` |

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
