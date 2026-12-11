# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.25 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.9-merlin`（发布时间：`2026-12-11T16:11:53Z`）
- **版本存档**：[`nrouter-v0.1.9-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.9-merlin)
- **滚动最新**：[`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`nrouter-latest`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.25 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/nrouter_koolcenter_arm64.tar.gz) | `79fade8617b17e8c81c445cbf09303c148837b7a632f136b0d4cc4d3df83d704` |
| `nrouter-merlin-arm64.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.24 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/nrouter-merlin-arm64.tar.gz) | `e0335b2ce9e7560a90914126caea6c7350329b02fb9c7c3e8c384e561c1d3c9e` |
| `nrouter-linux-arm64` | 裸静态 ARM64 二进制 | `3.22 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/nrouter-linux-arm64) | `a4431ba53fabdd0cb9d43a0e5e61758c1fc114f08f9011434ab177ab1f1af92e` |
| `SHA256SUMS` | SHA-256 校验清单 | `278 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-latest/SHA256SUMS) | `ff824ce4ce1b87ef1ae45c6f153705c260d4048ec357eed0ba3c7e5255651f6f` |

> 需要固定历史版本可访问 [nrouter-v0.1.9-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.9-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64.tar.gz && sh nrouter-merlin/install-merlin.sh
```
