# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，安装包内应用名称为 `Orca.app` / `Orca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.16`（发布时间：`2026-12-17T04:50:26Z`）
- **版本存档**：[`remorca-v1.0.16`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.16)
- **滚动最新**：[`remorca-latest`](https://github.com/echo-valley/releases/releases/tag/remorca-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.16`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.16.dmg` | `243 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.16/55aed29b78c3c4b297ed4c3d08ae03885b2dab4a/remorca-macos-arm64-v1.0.16.dmg) | `e2346b21595e28e5e0db9f2958a862661c1fcd855a4e1bc5ec91c7647eb58d74` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.16.zip` | `248 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.16/55aed29b78c3c4b297ed4c3d08ae03885b2dab4a/remorca-macos-arm64-v1.0.16.zip) | `727693ea98106f2905c9a69a5d132ef2afadbaaf3b6d8533fcb52d151f0ad11b` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.16.exe` | `195 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.16/55aed29b78c3c4b297ed4c3d08ae03885b2dab4a/remorca-windows-x64-v1.0.16.exe) | `b9a314beb0f98b6b5971dbd6ded4679a16eed7a5df30818b53274a53d44fd811` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.16/SHA256SUMS) | `a2baea1c7fd1cfa6df602b0b7ae0dace7c1d17c096a626800b92fe2480e7c640` |

> 需要固定历史版本可访问 [remorca-v1.0.16](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.16) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.16.dmg`（或便携包 `remorca-macos-arm64-v1.0.16.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Orca.app` 拖入「应用程序」文件夹（覆盖升级自动保留现有配置与数据）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Orca.app && open /Applications/Orca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.16.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Orca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
