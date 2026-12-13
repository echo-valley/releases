# Twinrift

双人合作的侧视 2D 传送门解谜游戏（基于 Godot `4.7.2.stable`，含 4 章 16 关完整战役、四大原创合作机关、Mini Motorways v2.2 零贴图纯矢量日夜双主题与分步交互式教学系统、中英双语与 ENet 双人联机）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v1.1.0`（发布时间：`2026-12-13T10:08:25Z`）
- **版本存档**：[`twinrift-v1.1.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.1.0)
- **滚动最新**：[`twinrift-latest`](https://github.com/echo-valley/releases/releases/tag/twinrift-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`twinrift-latest`）

| 文件 | 适用平台 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `Twinrift-macos-universal.zip` | macOS Universal (Apple Silicon + Intel) | `60.86 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/Twinrift-macos-universal.zip) | `78c13b8ca09e6c3c34b0f07faeb56bf198467bbe42e6677fc6d1909b08cfa802` |
| `Twinrift-windows-x86_64.zip` | Windows x86_64（单文件内嵌 `.pck`） | `39.37 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/Twinrift-windows-x86_64.zip) | `d8cbea61790c31db517c3e04b6b9255b4d66e410b3c64f0acb8d7c3508b81cae` |
| `Twinrift-linux-x86_64.tar.gz` | Linux x86_64（单文件内嵌 `.pck`） | `30.16 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/Twinrift-linux-x86_64.tar.gz) | `f90aac81e2533b1d04dfb0b11bbfe0b7edb5ab74dc1067cde54c147ebde776f6` |
| `SHA256SUMS` | SHA-256 校验清单 | `284 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/twinrift-latest/SHA256SUMS) | `ba67c12fcc5ed0587926c21ad4b33acf09e48f597716a8a2af69bf7572d0bdb7` |

> 需要固定历史版本可访问 [twinrift-v1.1.0](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.1.0) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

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

- **默认端口**：`UDP 7777`（防火墙/转发可放行 `UDP/TCP 7777`，主机权威同步，支持局域网直连或 Tailscale / ZeroTier 虚拟局域网联机）。
- **房主开房**：启动游戏后点击 **Host** 创建房间，确保本机防火墙放行 `UDP 7777`。
- **客机加入**：输入房主 IP 地址点击 **Join** 连接；两人联机后各执青门（`●`）/ 紫门（`◆`）协同通关，按 `Esc` 显隐联机面板，按 `T` 切换日/夜主题，按 `H` 召回当前关卡提示。
