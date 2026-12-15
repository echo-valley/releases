# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.32 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.16-merlin`（发布时间：`2026-12-15T17:17:43Z`）
- **版本存档**：[`nrouter-v0.1.16-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.16-merlin)
- **滚动最新**：[`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.16-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.16-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.32 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.16-merlin/nrouter_koolcenter_arm64_v0.1.16-merlin.tar.gz) | `d7483e5b0f1f4fcc256af7e4567e30d659856c5067e42e9ad01ec9622ec51215` |
| `nrouter-merlin-arm64-v0.1.16-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.31 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.16-merlin/nrouter-merlin-arm64-v0.1.16-merlin.tar.gz) | `0f1590d90c463dff7140d0cc21072315898bd8cd3dc2ffcd772096ed10a8b3a2` |
| `nrouter-linux-arm64-v0.1.16-merlin` | 裸静态 ARM64 二进制 | `3.29 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.16-merlin/nrouter-linux-arm64-v0.1.16-merlin) | `8c39c374e38cc354afc434b3a0ed99dfe4d1fbadde6b60be81b89f974afdf3fd` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.16-merlin/SHA256SUMS) | `02171350299a58dd84079fb02eb6f097399ec8af2da5a63dbb4f0f5901322d19` |

> 需要固定历史版本可访问 [nrouter-v0.1.16-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.16-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.16-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.16-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.16-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
