# Twinrift

双人合作的侧视 2D 传送门解谜游戏（基于 Godot `4.7.2.stable`，含 4 章 16 关完整战役、四大原创合作机关、Mini Motorways v2.1 零贴图纯矢量日夜双主题、中英双语与 ENet 双人联机）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v1.0.0`（发布时间：`2026-12-11T11:22:40Z`）
- **版本存档**：[`twinrift-v1.0.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.0.0)
- **滚动最新**：[`twinrift-latest`](https://github.com/echo-valley/releases/releases/tag/twinrift-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`twinrift-latest`）

| 文件 | 适用平台 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `Twinrift-macos-universal.zip` | macOS Universal (Apple Silicon + Intel) | `60.79 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/Twinrift-macos-universal.zip) | `7f0b4975dc166d923b0539bc3552d89dc2a77dfd788ded165823eb4fb3658e5c` |
| `Twinrift-windows-x86_64.zip` | Windows x86_64（单文件内嵌 `.pck`） | `39.31 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/Twinrift-windows-x86_64.zip) | `198d3de4f17dd9c1d510ec198e138d458d5a8528634aa88a22fb2aaeeb9934dc` |
| `Twinrift-linux-x86_64.tar.gz` | Linux x86_64（单文件内嵌 `.pck`） | `30.10 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/Twinrift-linux-x86_64.tar.gz) | `908374660d89d658887afdc41e98ca97c6086d229a3be1dd678953115f7e90be` |
| `SHA256SUMS` | SHA-256 校验清单 | `284 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/SHA256SUMS) | `8f656cf38eb9050e5cede90d010beb909f2993297383363f9305013b60ea7caf` |

> 需要固定历史版本可访问 [twinrift-v1.0.0](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.0.0) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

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

## ENet 双人联机指南

- **默认端口**：`UDP 7777`（主机权威同步，支持局域网直连或 Tailscale / ZeroTier 虚拟局域网联机）。
- **房主开房**：启动游戏后点击 **Host** 创建房间，确保本机防火墙放行 `UDP 7777`。
- **客机加入**：输入房主 IP 地址点击 **Join** 连接；两人联机后各执青门（`●`）/ 紫门（`◆`）协同通关，按 `Esc` 显隐联机面板，按 `T` 切换日/夜主题。
