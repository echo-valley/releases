# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.31 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.15-merlin`（发布时间：`2026-12-15T09:40:16Z`）
- **版本存档**：[`nrouter-v0.1.15-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.15-merlin)
- **滚动最新**：[`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.15-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.15-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.31 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.15-merlin/nrouter_koolcenter_arm64_v0.1.15-merlin.tar.gz) | `913efd93329651c47a7a7e34032f4eecdc8032adcdeb6d106e9a2188ddd319b6` |
| `nrouter-merlin-arm64-v0.1.15-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.30 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.15-merlin/nrouter-merlin-arm64-v0.1.15-merlin.tar.gz) | `6108ce64553304987d579b4b2982398c23d9037931f2e8577554cdc303c221f8` |
| `nrouter-linux-arm64-v0.1.15-merlin` | 裸静态 ARM64 二进制 | `3.28 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.15-merlin/nrouter-linux-arm64-v0.1.15-merlin) | `1ef999737361def85232407fa8d24e98988a796fb080bf1cd932fd22c8666542` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.15-merlin/SHA256SUMS) | `29c8612a900c6e4e90701ac96d5369dec40e8ff6c89242180033a8647cb61af2` |

> 需要固定历史版本可访问 [nrouter-v0.1.15-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.15-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.15-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.15-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.15-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
