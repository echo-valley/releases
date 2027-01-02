# Remorca

Remorca 多智能体桌面工作台与远程桌面客户端。本目录提供公开免登录下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v2.0.7`（发布时间：`2027-01-02T07:18:54Z`）
- **版本存档**：[`remorca-v2.0.7`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.7)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v2.0.7`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `Remorca-2.0.7.dmg` | 112674486 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.7/Remorca-2.0.7.dmg) | `d701b150335bfd5e962ab65eab5d651017a1f309a923f2e83e6e54782d020d04` |
| macOS Apple Silicon (TAR.GZ) | `Remorca-2.0.7.tar.gz` | 102370657 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.7/Remorca-2.0.7.tar.gz) | `974c1881205f69f7d3141587d2f3094298ef85e97efbce54c8bfe019b793a414` |
| Windows x64 (NSIS) | `Remorca-2.0.7-windows-x64-setup.exe` | 106409458 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.7/Remorca-2.0.7-windows-x64-setup.exe) | `45cef37ff2ab37394f504b90a212a454616a3b6aa58bee476d935701a7e8ded2` |
| Windows x64 (ZIP) | `Remorca-2.0.7-windows-x64.zip` | 108765807 B | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.7/Remorca-2.0.7-windows-x64.zip) | `f71c67964439c010d2f067d4fc1c31f0eeb85ee9070424f56d8eca8406167e8d` |
| SHA-256 校验清单 | `SHA256SUMS` | 369 B | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v2.0.7/SHA256SUMS) | `5ff936feb09b43cf2c7030e774bf21fb110d2359e25ce49a5d20d8feb42dbe0c` |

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
