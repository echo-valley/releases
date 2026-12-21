# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.33 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.18-merlin`（发布时间：`2026-12-21T17:36:53Z`）
- **版本存档**：[`nrouter-v0.1.18-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.18-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.18-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.18-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.33 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.18-merlin/nrouter_koolcenter_arm64_v0.1.18-merlin.tar.gz) | `7f527b1e0b641a7dfdbb259550004d9d3ae9699d6ac0fd778ce26184abf00205` |
| `nrouter-merlin-arm64-v0.1.18-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.31 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.18-merlin/nrouter-merlin-arm64-v0.1.18-merlin.tar.gz) | `1300f6753c54cb610092aeec04aad0668a2746cc48dba73bfa9608a0a1be75ec` |
| `nrouter-linux-arm64-v0.1.18-merlin` | 裸静态 ARM64 二进制 | `3.29 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.18-merlin/nrouter-linux-arm64-v0.1.18-merlin) | `e0b56677f8422108742af823e8bf481c372df7f171fc13a01347b73a058d55a4` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.18-merlin/SHA256SUMS) | `5364ce0351af9f29010c11b8f6e78e9174daa5f3a291c1675b124d0bb07ce68a` |

> 需要固定历史版本可访问 [nrouter-v0.1.18-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.18-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.18-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.18-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.18-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
