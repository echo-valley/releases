# Remorca

Remorca 多智能体桌面工作台与远程桌面客户端。本目录提供公开免登录下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v2.0.5`（发布时间：`2026-12-31T16:45:59Z`）
- **版本存档**：[`remorca-v2.0.5`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.5)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v2.0.5`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `Remorca-2.0.5.dmg` | 111566150 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.5/Remorca-2.0.5.dmg) | `00bdde511a43d87b73dc565c0dea0e2f53a914a22374cc500909a0680900c778` |
| macOS Apple Silicon (TAR.GZ) | `Remorca-2.0.5.tar.gz` | 101467737 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.5/Remorca-2.0.5.tar.gz) | `83c76d148d7c68ed00646e6e311f404fb88496bdee15452c302810a7e7cbca49` |
| Windows x64 (NSIS) | `Remorca-2.0.5-windows-x64-setup.exe` | 105502403 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.5/Remorca-2.0.5-windows-x64-setup.exe) | `6888a63a4d9cdb6d72c49dd99afdf40d3a860b607923da5f7f73918423cc021d` |
| Windows x64 (ZIP) | `Remorca-2.0.5-windows-x64.zip` | 107818819 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.5/Remorca-2.0.5-windows-x64.zip) | `561a919fa31ac6a82eea3944dd98c155f8e050fbf35f44ccc0d7d031652dc958` |
| SHA-256 校验清单 | `SHA256SUMS` | 369 B | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v2.0.5/SHA256SUMS) | `085c7d3fa089ffd09d0d27c4cd8973be6324b5e80d48d99135db2b4da0dd6ca6` |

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
