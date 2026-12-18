# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Orca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.36`（发布时间：`2026-12-18T12:04:24Z`）
- **版本存档**：[`remorca-v1.0.36`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.36)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.36`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.36.dmg` | `243 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.36/c7abcaac06b1b2361636dc0e0844d87c081ce440/remorca-macos-arm64-v1.0.36.dmg) | `f41b70e78f556a2219e05318edbe6334496c47670d846538d70454da17a47581` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.36.zip` | `249 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.36/c7abcaac06b1b2361636dc0e0844d87c081ce440/remorca-macos-arm64-v1.0.36.zip) | `81226eed54d2848474feee4f99ad7d8f51d20f07659ba5a7ece74b1335c5c038` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.36.exe` | `196 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.36/c7abcaac06b1b2361636dc0e0844d87c081ce440/remorca-windows-x64-v1.0.36.exe) | `b78123fc4651240db97975f8656a1a52a0e6f532cea8b8a11df03c0d0d1264ea` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.36/SHA256SUMS) | `53296765d01c1f9d2cf176d7aa8c2764293a4759b1d84d358c70cee9cd0b2f8b` |

> 需要固定历史版本可访问 [remorca-v1.0.36](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.36) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.36.dmg`（或便携包 `remorca-macos-arm64-v1.0.36.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Orca.app` 拖入「应用程序」文件夹（覆盖升级自动保留现有配置与数据）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Orca.app && open /Applications/Orca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.36.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
