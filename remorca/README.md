# Remorca

Remorca 多智能体桌面工作台与远程桌面客户端。本目录提供公开免登录下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v2.0.3`（发布时间：`2026-12-31T09:35:49Z`）
- **版本存档**：[`remorca-v2.0.3`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.3)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v2.0.3`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `Remorca-2.0.3.dmg` | `106 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.3/Remorca-2.0.3.dmg) | `893dabd1018d771ca2f6019c73a16f65fc1246d3df10fb2109d6f5c147d7f0d7` |
| macOS Apple Silicon (TAR.GZ) | `Remorca-2.0.3.tar.gz` | `96 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.3/Remorca-2.0.3.tar.gz) | `2ffb9dff4b4d26bd1e9cffd61c7748ad7728fe9800c7f5a88d5e03e273870685` |
| Windows x64 (NSIS · 暂提供 v1.0.83 旧版安装包，原生版适配中) | `remorca-windows-x64-v1.0.83.exe` | `195 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.83/d0d4c09c3d1b3fbc0a8c7372ade2b55a7118a4c3/remorca-windows-x64-v1.0.83.exe) | `84262188195be8be4729ee6feab36f11c6c7a4fd3eb67e0b9ef5e5be6de4617c` |
| SHA-256 校验清单 | `SHA256SUMS` | `171 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v2.0.3/SHA256SUMS) | `a0dabc3ad34f70c65eeabe0e2aa9ffcaecffbb0caa52e6a8e7e96fd735f08341` |

[全部版本存档](https://github.com/echo-valley/releases/releases)

## 快速安装与升级

### macOS（Apple Silicon）

打开 DMG，将 `Remorca.app` 拖入「应用程序」文件夹。也可解压 TAR.GZ 并将其中的 `Remorca.app` 移入同一文件夹。退出正在运行的 Remorca 后再覆盖升级。
如首次启动被拦截，可在校验下载文件后前往「系统设置 → 隐私与安全性 → 仍要打开」。

### Windows（x64）

运行上表的 v1.0.83 NSIS 安装程序，完成后从开始菜单启动 Remorca。可用 `Get-FileHash -Algorithm SHA256` 核对安装包与上表的 SHA-256。

## 校验 macOS 下载完整性

将两个 macOS 下载文件与 [SHA256SUMS](SHA256SUMS) 放在同一目录后执行：

```sh
shasum -a 256 -c SHA256SUMS
```
