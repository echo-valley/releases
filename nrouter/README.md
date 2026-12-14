# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.29 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.13-merlin`（发布时间：`2026-12-14T17:03:33Z`）
- **版本存档**：[`nrouter-v0.1.13-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.13-merlin)
- **滚动最新**：[`nrouter-latest`](https://github.com/echo-valley/releases/releases/tag/nrouter-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.13-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.13-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.29 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.13-merlin/nrouter_koolcenter_arm64_v0.1.13-merlin.tar.gz) | `f50c144c28dd786b7c9c0cbee5e126c451447e880b3d7a7428472aea7eb31d97` |
| `nrouter-merlin-arm64-v0.1.13-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.28 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.13-merlin/nrouter-merlin-arm64-v0.1.13-merlin.tar.gz) | `0bc151a7fc84a47e283be4c3a264881254eeb82ba665580e8ea64d36503af6d7` |
| `nrouter-linux-arm64-v0.1.13-merlin` | 裸静态 ARM64 二进制 | `3.26 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.13-merlin/nrouter-linux-arm64-v0.1.13-merlin) | `8d3925064c6915650df1d8f929f98ae50b96fb1c961bbd85d146641b064bc2fe` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.13-merlin/SHA256SUMS) | `ce38de14fbf32f96f93af4083a947890c1fee8d7feac7583708f8abaa153f2d8` |

> 需要固定历史版本可访问 [nrouter-v0.1.13-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.13-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.13-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.13-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.13-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
