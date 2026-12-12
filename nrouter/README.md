# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.29 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.12-merlin`（发布时间：`2026-12-12T11:57:06Z`）
- **版本存档**：[`nrouter-v0.1.12-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.12-merlin)
- **滚动最新**：[`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.12-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.12-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.29 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.12-merlin/nrouter_koolcenter_arm64_v0.1.12-merlin.tar.gz) | `6b0285bf28957dcc1637cb9e8882e6d64274a3e192af6784e3ef40053bd702c4` |
| `nrouter-merlin-arm64-v0.1.12-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.28 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.12-merlin/nrouter-merlin-arm64-v0.1.12-merlin.tar.gz) | `da04bf689d2c62db518322f75b7ee67fe71782e8da139ae301bba628e32e65cf` |
| `nrouter-linux-arm64-v0.1.12-merlin` | 裸静态 ARM64 二进制 | `3.26 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.12-merlin/nrouter-linux-arm64-v0.1.12-merlin) | `b0a25596e6b2ce8f563807fa2c06fa0a33c0fb198672f4dd22b50da770eb17f9` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.12-merlin/SHA256SUMS) | `487f288a9980a9f645bccbbb2e94fe7231182884365be0526a013381d1b4e881` |

> 需要固定历史版本可访问 [nrouter-v0.1.12-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.12-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.12-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.12-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.12-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
