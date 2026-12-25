# Twinrift

双人合作的侧视 2D 传送门解谜游戏（基于 Godot `4.7.2.stable`，含 4 章 16 关完整战役、四大原创合作机关、Mini Motorways v2.2 零贴图纯矢量日夜双主题、分步交互式教学系统、三端应用内自动更新、中英双语、6 位云端房间码零配置跨网联机与 ENet 局域网双人联机）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v1.4.1`（发布时间：`2026-12-25T20:24:37Z`）
- **版本存档**：[`twinrift-v1.4.1`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.4.1)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v1.4.1`）

| 文件 | 适用平台 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `Twinrift-macos-universal.zip` | macOS Universal (Apple Silicon + Intel) | `61.06 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/twinrift/releases/twinrift-v1.4.1/ad6826c362e2e137fd31fc1727a871217041b65a/Twinrift-macos-universal.zip) | `4511a979a49a01244c396fe6037a48981e5beccb444329b25e26d239c27464f4` |
| `Twinrift-windows-x86_64.zip` | Windows x86_64（单文件内嵌 `.pck`） | `39.58 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/twinrift/releases/twinrift-v1.4.1/ad6826c362e2e137fd31fc1727a871217041b65a/Twinrift-windows-x86_64.zip) | `de8b06b8a112b3863c8d93e9d9149d5607ecc7c6bbf40016315a56d8dc49bb47` |
| `Twinrift-linux-x86_64.tar.gz` | Linux x86_64（单文件内嵌 `.pck`） | `30.37 MB` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/twinrift/releases/twinrift-v1.4.1/ad6826c362e2e137fd31fc1727a871217041b65a/Twinrift-linux-x86_64.tar.gz) | `5327cc7daa53d200776a2efcc5d10a5ed0d7a0784fe9a335deb5cc10965121cb` |
| `SHA256SUMS` | SHA-256 校验清单 | `284 B` | [直接下载](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca/twinrift/releases/twinrift-v1.4.1/ad6826c362e2e137fd31fc1727a871217041b65a/SHA256SUMS) | `40288ac6be0d25c9b3f4e649d8d3f46a8b668bc04614ed37b6995dbc01f939a8` |

> 上方直链由阿里云上海 OSS 不可变直链加速分发；GitHub Release 页面 [`twinrift-v1.4.1`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.4.1) 亦同步保留镜像附件备份，需要固定历史版本可访问该页面或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速启动

### macOS（Apple Silicon / Intel）

1. 点击上方直链下载 `Twinrift-macos-universal.zip` 并解压得到 `Twinrift.app`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 首次启动如触发 macOS Gatekeeper 未公证提示，请**右键点击 `Twinrift.app` → 打开**，或在终端执行：

```sh
xattr -cr Twinrift.app && open Twinrift.app
```

### Windows（x86_64）

1. 下载并解压 `Twinrift-windows-x86_64.zip`。
2. 直接双击 `Twinrift.exe` 启动（如触发 SmartScreen 提示，点击「更多信息 → 仍要运行」）。

### Linux（x86_64）

```sh
tar -xzf Twinrift-linux-x86_64.tar.gz && chmod +x Twinrift.x86_64 && ./Twinrift.x86_64
```

## 双人联机指南（云端房间码 / ENet 局域网）

### 云端房间码零配置跨网联机（推荐）

- **零配置即开即玩**：解压后直接双击打开游戏，无需手动配置端口映射或虚拟局域网。
- **房主建房**：点击左上角 **「线上建房 / Host Online」** 自动生成 6 位云端房间码，点击 **「取码 / Copy」** 复制分享给同伴。
- **同伴加入**：输入 6 位房间码并点击 **「用码加入 / Join Code」**，即可通过 **DTLS 加密通道 + 60Hz 平滑插值**跨网稳定联机。

### 局域网 / 虚拟局域网直连（ENet `UDP 7777`）

- **默认端口**：保留传统 `UDP 7777` 主机权威直连（支持局域网或 Tailscale / ZeroTier 虚拟局域网）。
- **房主开房**：启动游戏后点击 **Host** 创建房间，确保本机防火墙放行 `UDP 7777`。
- **客机加入**：输入房主 IP 地址点击 **Join** 连接；两人联机后各执青门（`●`）/ 紫门（`◆`）协同通关，按 `Esc` 显隐联机面板，按 `T` 切换日/夜主题。
