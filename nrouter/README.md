# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.37 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.25-merlin`（发布时间：`2026-12-26T09:11:35Z`）
- **版本存档**：[`nrouter-v0.1.25-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.25-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.25-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.25-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.37 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.25-merlin/nrouter_koolcenter_arm64_v0.1.25-merlin.tar.gz) | `130930ee778ee7521a002385016ffd3e0ae3ba9c1a019c180f0d5ea3ce5dd6ee` |
| `nrouter-merlin-arm64-v0.1.25-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.36 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.25-merlin/nrouter-merlin-arm64-v0.1.25-merlin.tar.gz) | `2ed7df058b4b46d31c89faa9b8f2394cd2041aeec718faba67445a6fd64d015d` |
| `nrouter-linux-arm64-v0.1.25-merlin` | 裸静态 ARM64 二进制 | `3.34 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.25-merlin/nrouter-linux-arm64-v0.1.25-merlin) | `0aca469d05df0ec252553d9b3ad8f80a81455350c76fe618d6b3ac11cc55cfe3` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.25-merlin/SHA256SUMS) | `3bfdc451dc56547c2211c7d8b271a0885e1da0cdb7b7ba20a225bbb543cf98b2` |

> 需要固定历史版本可访问 [nrouter-v0.1.25-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.25-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.25-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.25-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.25-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
