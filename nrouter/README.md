# NRouter

华硕梅林 RT-AX86U（ARM64）轻量化单二进制透明代理与智能分流插件（`~3.38 MB`）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.1.26-merlin`（发布时间：`2026-12-26T10:20:33Z`）
- **版本存档**：[`nrouter-v0.1.26-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.26-merlin)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`v0.1.26-merlin`）

| 文件 | 适用场景 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `nrouter_koolcenter_arm64_v0.1.26-merlin.tar.gz` | KoolCenter 软件中心离线安装（推荐） | `3.38 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.26-merlin/nrouter_koolcenter_arm64_v0.1.26-merlin.tar.gz) | `f7b36c8f207832ef9b44aa3743f9eda2f69dab422f96800ae4d3c9f98edc756d` |
| `nrouter-merlin-arm64-v0.1.26-merlin.tar.gz` | 通用梅林 / Entware SSH 安装 | `3.36 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.26-merlin/nrouter-merlin-arm64-v0.1.26-merlin.tar.gz) | `7c16ffb48d99f071a4252e376474a0422c41af116d4d199c1919aad5b280830a` |
| `nrouter-linux-arm64-v0.1.26-merlin` | 裸静态 ARM64 二进制 | `3.34 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.26-merlin/nrouter-linux-arm64-v0.1.26-merlin) | `3de43f30139cef37c83611d1970624e48e458ce4ef4362c41d7f9168931d6bf0` |
| `SHA256SUMS` | SHA-256 校验清单 | `323 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/nrouter-v0.1.26-merlin/SHA256SUMS) | `f5f38bd60fe0cb86ee159dd4b2ea114fb69a2e2a510cd26afbb784814081f296` |

> 需要固定历史版本可访问 [nrouter-v0.1.26-merlin](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.26-merlin) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## KoolCenter 软件中心安装（3 步）

1. 点击上方直链下载 `nrouter_koolcenter_arm64_v0.1.26-merlin.tar.gz`（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 登录路由器后台 → **软件中心 → 离线安装**，上传安装包完成安装（覆盖升级自动保留现有配置）。
3. 启动 **NRouter**，在局域网浏览器访问 `http://<路由器IP>:9090` 完成配置。

### 通用梅林 / Entware SSH 安装

上传 `nrouter-merlin-arm64-v0.1.26-merlin.tar.gz` 至路由器后执行：

```sh
tar -xzf nrouter-merlin-arm64-v0.1.26-merlin.tar.gz && sh nrouter-merlin/install-merlin.sh
```
