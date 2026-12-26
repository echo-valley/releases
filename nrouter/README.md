# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.34 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.22-merlin`（发布时间：`2026-12-26T07:06:53Z`）
- **版本存档**：[`nrouter-v0.1.22-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.22-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.22-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.22-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.34 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.22-merlin/nrouter_koolcenter_arm64_v0.1.22-merlin.tar.gz) | `649cf1d42c78e3610911ca2a2991d4c910d4849b94c8a0da04be096214a2bbf7` |
| `nrouter-merlin-arm64-v0.1.22-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.33 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.22-merlin/nrouter-merlin-arm64-v0.1.22-merlin.tar.gz) | `878e410a9e4969fcf9b35fa3ccf808d722c283fc89cb714d351ed8cb4f224147` |
| `nrouter-linux-arm64-v0.1.22-merlin` | 裸静态 ARM64 二进制 | `3.31 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.22-merlin/nrouter-linux-arm64-v0.1.22-merlin) | `2bc7edbad610e09a4c3bc1f0b1a3a387976edbdfb7d7ba0ea10ff632db2c6429` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.22-merlin/SHA256SUMS) | `6212e58e019d9232621155404f5824b1f26bcce4a1b90a161f8b83973229bbba` |

> 需要固定历史版本可访问 [nrouter-v0.1.22-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.22-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.22-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.22-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.22-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
