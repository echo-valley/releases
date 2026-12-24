# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.33 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.19-merlin`（发布时间：`2026-12-24T18:19:33Z`）
- **版本存档**：[`nrouter-v0.1.19-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.19-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.19-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.19-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.33 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.19-merlin/nrouter_koolcenter_arm64_v0.1.19-merlin.tar.gz) | `02754f56cc7af2af64b729f14a2bb22c50a7e6ae66d0cb082cff78c72467392c` |
| `nrouter-merlin-arm64-v0.1.19-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.32 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.19-merlin/nrouter-merlin-arm64-v0.1.19-merlin.tar.gz) | `e5968df97678701644b092d9c6da93a327874345cb7f85453644e50380e44d9f` |
| `nrouter-linux-arm64-v0.1.19-merlin` | 裸静态 ARM64 二进制 | `3.30 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.19-merlin/nrouter-linux-arm64-v0.1.19-merlin) | `4a2ad2065404d48989995ce4bf3672cab7f07e54eb5a271dc5f900f204a3f10f` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.19-merlin/SHA256SUMS) | `70ef4a76e83ecc44b147f98e38cbf3948a825fd72fbcbb8c1948813cb422e2c0` |

> 需要固定历史版本可访问 [nrouter-v0.1.19-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.19-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.19-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.19-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.19-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
