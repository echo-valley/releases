# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Remorca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.52`（发布时间：`2026-12-21T09:09:12Z`）
- **版本存档**：[`remorca-v1.0.52`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.52)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.52`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.52.dmg` | `244 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.52/2f0bd0009d6fe251efc7f736d69c3e8906da57f4/remorca-macos-arm64-v1.0.52.dmg) | `45b59a04f0de97b75d5b70bce1ad2ff04f27c22dd123bb7645a9dfae4b6040f6` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.52.zip` | `250 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.52/2f0bd0009d6fe251efc7f736d69c3e8906da57f4/remorca-macos-arm64-v1.0.52.zip) | `b08a8c1ef4ea762f1d0159a0e9f294a4987b1acbf524b546b02b227cf42f5e30` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.52.exe` | `197 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.52/2f0bd0009d6fe251efc7f736d69c3e8906da57f4/remorca-windows-x64-v1.0.52.exe) | `7390900e5f9b263d5d390203ca4c82d428ecab24d2fdbe7792f1201236bff7c3` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.52/SHA256SUMS) | `2a14ede5836fe36281435b59853615d4cbbf8e836b6ab3851cfaf34a5b511ba2` |

> 需要固定历史版本可访问 [remorca-v1.0.52](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.52) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.52.dmg`（或便携包 `remorca-macos-arm64-v1.0.52.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Remorca.app` 拖入「应用程序」文件夹（同版 `Remorca.app` 覆盖升级自动保留设置；若从旧版 `Orca.app` 迁移，请手动删除 `/Applications/Orca.app`，并在首次启动 `Remorca.app` 后按提示重新授予系统权限与登录）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Remorca.app && open /Applications/Remorca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.52.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
