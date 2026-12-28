# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.39 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.30-merlin`（发布时间：`2026-12-28T17:02:03Z`）
- **版本存档**：[`nrouter-v0.1.30-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.30-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.30-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.30-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.39 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.30-merlin/nrouter_koolcenter_arm64_v0.1.30-merlin.tar.gz) | `dd074697a2f6602493ca29327b643f871efc337c0f772317be0bb4577de2e83a` |
| `nrouter-merlin-arm64-v0.1.30-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.38 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.30-merlin/nrouter-merlin-arm64-v0.1.30-merlin.tar.gz) | `2127d34b657be52773e95fcf12f5fb69207ae6dcb6c68fc2bf89738a2169d505` |
| `nrouter-linux-arm64-v0.1.30-merlin` | 裸静态 ARM64 二进制 | `3.36 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.30-merlin/nrouter-linux-arm64-v0.1.30-merlin) | `7a03b7ce428d72417e6a779e1b608d2073e5ef58660c79040d0d6eaa92cfe08e` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.30-merlin/SHA256SUMS) | `5faca35859e4d5a60207e05655e0f100be7577d44bea676898c8b1d685903432` |

> 需要固定历史版本可访问 [nrouter-v0.1.30-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.30-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.30-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.30-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.30-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
