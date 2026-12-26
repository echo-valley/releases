# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.34 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.23-merlin`（发布时间：`2026-12-26T07:24:00Z`）
- **版本存档**：[`nrouter-v0.1.23-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.23-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.23-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.23-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.34 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.23-merlin/nrouter_koolcenter_arm64_v0.1.23-merlin.tar.gz) | `b2211e8e50de36ce7eb832cce189d51d62ae749c990a1fd8d237f8a69bacb8f8` |
| `nrouter-merlin-arm64-v0.1.23-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.33 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.23-merlin/nrouter-merlin-arm64-v0.1.23-merlin.tar.gz) | `acc0203e4b149f43449b49b23939da9d7b177a8fd507ab591a3f26bb9cedd82e` |
| `nrouter-linux-arm64-v0.1.23-merlin` | 裸静态 ARM64 二进制 | `3.31 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.23-merlin/nrouter-linux-arm64-v0.1.23-merlin) | `21ce5ab0e0c22ff57c9c225e3dbb35786b3a64d008f4182a61e5b0e9d64d5b17` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.23-merlin/SHA256SUMS) | `ba1f275d1f5c7bf8595f4e32234bd0e912e468584c00be0cdb9f0b8586986448` |

> 需要固定历史版本可访问 [nrouter-v0.1.23-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.23-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.23-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.23-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.23-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
