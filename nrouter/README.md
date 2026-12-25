# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.33 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.21-merlin`（发布时间：`2026-12-25T19:27:44Z`）
- **版本存档**：[`nrouter-v0.1.21-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.21-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.21-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.21-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.33 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.21-merlin/nrouter_koolcenter_arm64_v0.1.21-merlin.tar.gz) | `5e3e96e73da6c63cf8de3b7add5bfeaa45d12fc25645b226ea9ba6f4e0a8140a` |
| `nrouter-merlin-arm64-v0.1.21-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.32 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.21-merlin/nrouter-merlin-arm64-v0.1.21-merlin.tar.gz) | `59dd2dbf385d669f2b49da455c2e067f79e67f5ec3a4e8bc7a9b810f2e038ce8` |
| `nrouter-linux-arm64-v0.1.21-merlin` | 裸静态 ARM64 二进制 | `3.30 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.21-merlin/nrouter-linux-arm64-v0.1.21-merlin) | `f1d32ce0458ad87c4d1a9405d2d9197621815d91970fc67a4dce9f7abf5b0df2` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.21-merlin/SHA256SUMS) | `897a6af01fa82bbe31225e0c2b57f042df811695c1380a0c630a1b4dfb126152` |

> 需要固定历史版本可访问 [nrouter-v0.1.21-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.21-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.21-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.21-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.21-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
