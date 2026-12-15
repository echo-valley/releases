# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.30 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.14-merlin`（发布时间：`2026-12-15T01:45:57Z`）
- **版本存档**：[`nrouter-v0.1.14-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.14-merlin)
- **滚动最新**：[`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.14-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.14-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.30 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.14-merlin/nrouter_koolcenter_arm64_v0.1.14-merlin.tar.gz) | `396341061136e5a74c66e3dcd1c3dd1dc9067b1e9a5090fceb900a1e8100bd0f` |
| `nrouter-merlin-arm64-v0.1.14-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.28 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.14-merlin/nrouter-merlin-arm64-v0.1.14-merlin.tar.gz) | `94e40df3d992c03c9a383a0fd7bc0b4798d5b56be077918a82d12310aca66438` |
| `nrouter-linux-arm64-v0.1.14-merlin` | 裸静态 ARM64 二进制 | `3.27 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.14-merlin/nrouter-linux-arm64-v0.1.14-merlin) | `2de7a4b4179aa41192c2b3c82b8d6cf946f67a4dfc297d850a23891c0a4fe09d` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.14-merlin/SHA256SUMS) | `54af462fc7007404cf9dbb9bd6af66c7ed22c5b67435a22cd61cd13ce5f0ffb0` |

> 需要固定历史版本可访问 [nrouter-v0.1.14-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.14-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.14-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.14-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.14-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
