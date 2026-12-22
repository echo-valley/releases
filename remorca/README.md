# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Remorca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.58`（发布时间：`2026-12-22T06:51:36Z`）
- **版本存档**：[`remorca-v1.0.58`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.58)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.58`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.58.dmg` | `250 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.58/1fc8f8682b3531e81222a2826600f5c5576cf372/remorca-macos-arm64-v1.0.58.dmg) | `6cb64eb460f9553e0ad8683a2a165193a369852b825bed92c28de65d5ce1e14e` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.58.zip` | `256 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.58/1fc8f8682b3531e81222a2826600f5c5576cf372/remorca-macos-arm64-v1.0.58.zip) | `15326538a4ce9c98b09f904117adbc4428811d34104f905b36572ae6d3f26414` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.58.exe` | `195 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.58/1fc8f8682b3531e81222a2826600f5c5576cf372/remorca-windows-x64-v1.0.58.exe) | `8945b46a54dfa0c565bac0cc9433ce74202c902cca8a92aba1c4488521bbe65a` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.58/SHA256SUMS) | `bbc89cd7404fdb194c7dc914c26905e5258f6013e7d7179c1fe7ccbc8bb8d13a` |

> 需要固定历史版本可访问 [remorca-v1.0.58](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.58) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.58.dmg`（或便携包 `remorca-macos-arm64-v1.0.58.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Remorca.app` 拖入「应用程序」文件夹（同版 `Remorca.app` 覆盖升级自动保留设置；若从旧版 `Orca.app` 迁移，请手动删除 `/Applications/Orca.app`，并在首次启动 `Remorca.app` 后按提示重新授予系统权限与登录）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Remorca.app && open /Applications/Remorca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.58.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
