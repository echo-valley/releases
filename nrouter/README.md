# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.23 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.5-merlin`（发布时间：`2026-12-11T14:50:16Z`）
- **版本存档**：[`nrouter-v0.1.5-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.5-merlin)
- **滚动最新**：[`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`nrouter-latest`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.23 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/nrouter_koolcenter_arm64.tar.gz) | `3bf6e0b7329148d8c2cd3ef65846ec0d2acfff0e6d9c5c11db1cedd36193b707` |
| `nrouter-merlin-arm64.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.21 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/nrouter-merlin-arm64.tar.gz) | `14ff26af0a95d3ed2cec92d29d02205b941cbb22df7466649a6abdce5fc7e03d` |
| `nrouter-linux-arm64` | 裸静态 ARM64 二进制 | `3.20 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/nrouter-linux-arm64) | `e93fca91b6bafec470fc41ff958e8a368788cdfd3c75e83975580a5714464088` |
| `SHA256SUMS` | SHA-256 校验清单 | `278 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/SHA256SUMS) | `6d13d60905430cddf7369f5bf6210686ce4ebe4f01f8f187b64f7dd781825c74` |

> 需要固定历史版本可访问 [nrouter-v0.1.5-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.5-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64.tar.gz && sh nrouter-merlin/install-merlin.sh
```
