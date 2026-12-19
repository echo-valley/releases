# Remorca

多智能体桌面工作台与零依赖原生远程桌面客户端（macOS Apple Silicon · Windows x64，macOS 应用为 `Remorca.app`，Windows 快捷方式为 `Remorca`）。本目录提供公开免登录阿里云 OSS 高速直链下载、安装指引与 SHA-256 校验信息。

- **当前版本**：`v1.0.44`（发布时间：`2026-12-19T07:26:29Z`）
- **版本存档**：[`remorca-v1.0.44`](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.44)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.0.44`）

| 平台 | 文件 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| macOS Apple Silicon (DMG) | `remorca-macos-arm64-v1.0.44.dmg` | `244 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.44/cf2946a1179db46113b2d9b734f99a0e65915a90/remorca-macos-arm64-v1.0.44.dmg) | `a2b240a29eed4049de9876fe448e9134b61c3573860f0081e12249365bfc816e` |
| macOS Apple Silicon (ZIP) | `remorca-macos-arm64-v1.0.44.zip` | `250 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.44/cf2946a1179db46113b2d9b734f99a0e65915a90/remorca-macos-arm64-v1.0.44.zip) | `d850d237e688465a150822ea085d22ee30fe5a6e091384fc35adc5cae1ef00eb` |
| Windows x64 (NSIS) | `remorca-windows-x64-v1.0.44.exe` | `196 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/releases/v1.0.44/cf2946a1179db46113b2d9b734f99a0e65915a90/remorca-windows-x64-v1.0.44.exe) | `3988073e4e03a3473048759b1a08fa1fd34284f98ff6ca2de1f9a7dec8c20a6b` |
| SHA-256 校验清单 | `SHA256SUMS` | `294 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/remorca-v1.0.44/SHA256SUMS) | `b6aca4b09df172d1a78d3651cfdaac6e21e16f934c11d1f0fc207704c5b885f0` |

> 需要固定历史版本可访问 [remorca-v1.0.44](https://github.com/echo-valley/releases/releases/tag/remorca-v1.0.44) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速安装与升级

### macOS（Apple Silicon）

1. 点击上方直链下载 `remorca-macos-arm64-v1.0.44.dmg`（或便携包 `remorca-macos-arm64-v1.0.44.zip`），可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性。
2. 打开 DMG 后将 `Remorca.app` 拖入「应用程序」文件夹（同版 `Remorca.app` 覆盖升级自动保留设置；若从旧版 `Orca.app` 迁移，请手动删除 `/Applications/Orca.app`，并在首次启动 `Remorca.app` 后按提示重新授予系统权限与登录）。
3. 当前版本采用 Ad-hoc 签名（未经过 Apple 公证），首次启动如触发系统安全拦截，请前往 **系统设置 → 隐私与安全性 → 仍要打开**，或在终端执行：

```sh
xattr -cr /Applications/Remorca.app && open /Applications/Remorca.app
```

### Windows（x64）

1. 点击上方直链下载 `remorca-windows-x64-v1.0.44.exe`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 双击安装程序完成安装（如触发 Windows SmartScreen 提示，点击「更多信息 → 仍要运行」）。
3. 安装完成后在开始菜单或桌面启动 **Remorca**。

## 校验下载完整性

下载安装包与 [SHA256SUMS](SHA256SUMS) 后，在同目录执行：

```sh
shasum -a 256 -c SHA256SUMS
```
