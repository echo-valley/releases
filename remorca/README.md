# Remorca

Remorca 多智能体桌面工作台与远程桌面客户端。本目录提供公开免登录下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v2.0.4`（发布时间：`2026-12-31T16:04:48Z`）
- **版本存档**：[`remorca-v2.0.4`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.4)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v2.0.4`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `Remorca-2.0.4.dmg` | 111563624 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.4/Remorca-2.0.4.dmg) | `a0641370be3980c0734f2c51b4e668ea5b280029e2e906c42bb5fa1fc3f2b7d9` |
| macOS Apple Silicon (TAR.GZ) | `Remorca-2.0.4.tar.gz` | 101466471 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.4/Remorca-2.0.4.tar.gz) | `581c483bf15b2cd42784f55725091f5d8a151987a5a912b3ee1a38c0a19da804` |
| Windows x64 (NSIS) | `Remorca-2.0.4-windows-x64-setup.exe` | 105501534 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.4/Remorca-2.0.4-windows-x64-setup.exe) | `fb0d042b49e6fe6ec8728a78c55b22cf64c50e297e43b7e527a26674cd9a2e9a` |
| Windows x64 (ZIP) | `Remorca-2.0.4-windows-x64.zip` | 107816187 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.4/Remorca-2.0.4-windows-x64.zip) | `137f8059a006b908d91521d2d88e11d8559a20d719547ff2c52ab8ceebfc5f88` |
| SHA-256 校验清单 | `SHA256SUMS` | 369 B | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v2.0.4/SHA256SUMS) | `ccc82718b733feadc755ade318d035638259b086fd165e0d248fc63d1cd1933b` |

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
