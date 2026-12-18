# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Orca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.35`（发布时间：`2026-12-18T11:39:35Z`）
- **版本存档**：[`remorca-v1.0.35`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.35)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.35`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.35.dmg` | `243 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.35/f135320fe65a884b3ce32ca601b5b90544557b08/remorca-macos-arm64-v1.0.35.dmg) | `9732439545c9dd8a98a84e93f96a3d122e0f1e72b234d801ef4f4616b45be1d9` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.35.zip` | `249 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.35/f135320fe65a884b3ce32ca601b5b90544557b08/remorca-macos-arm64-v1.0.35.zip) | `bd6864c2f45db83d61248fc6abb16bd25b31d0ec856dd4e493c6a29922aa877d` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.35.exe` | `196 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.35/f135320fe65a884b3ce32ca601b5b90544557b08/remorca-windows-x64-v1.0.35.exe) | `f33a89abcfad9099d76e8a0bb5227301519ed93863f7eff9761ab2138141b340` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.35/SHA256SUMS) | `92ada5b5870930d647615e4d2be56c9870afa309971be76c980877c513c9e20c` |

> 需要固定历史版本可访问 [remorca-v1.0.35](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.35) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.35.dmg`（或便携包 `remorca-macos-arm64-v1.0.35.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Orca.app` 拖入「应用程序」文件夹（覆盖升级自动保留现有配置与数据）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Orca.app && open /Applications/Orca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.35.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
