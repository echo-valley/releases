# echo-valley Releases

`echo-valley` 组织公开二进制产物分发中心，为私有源码项目提供免登录永久直链、不可变版本存档、机读元数据与 SHA-256 校验清单。

> **分发载体**：GitHub Releases · 仅在 Git 仓库内托管轻量元数据与文档（严禁向 Git 提交大体积二进制包）

## 托管项目清单

| 项目 | 文档目录 | 最新版本 | 机读元数据 | 变更日志 |
| --- | --- | --- | --- | --- |
| **NRouter** | [`nrouter/`](nrouter/README.md) | [`v0.1.31-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.31-merlin) | [`nrouter/latest.json`](nrouter/latest.json) | [`nrouter/CHANGELOG.md`](nrouter/CHANGELOG.md) |
| **NDesk** | [`ndesk/`](ndesk/README.md) | [`v0.1.41`](https://github.com/echo-valley/releases/releases/tag/ndesk-v0.1.41) | [`ndesk/latest.json`](ndesk/latest.json) | [`ndesk/CHANGELOG.md`](ndesk/CHANGELOG.md) |
| **Twinrift** | [`twinrift/`](twinrift/README.md) | [`v1.6.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.6.0) | [`twinrift/latest.json`](twinrift/latest.json) | [`twinrift/CHANGELOG.md`](twinrift/CHANGELOG.md) |
| **Peachbrook** | [`peachbrook/`](peachbrook/README.md) | [`v1.0.0`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v1.0.0) | [`peachbrook/latest.json`](peachbrook/latest.json) | [`peachbrook/CHANGELOG.md`](peachbrook/CHANGELOG.md) |
| **Remorca** | [`remorca/`](remorca/README.md) | [`v2.0.6`](https://github.com/echo-valley/releases/releases/tag/remorca-v2.0.6) <!-- remorca-windows --> · [Windows NSIS](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.6/Remorca-2.0.6-windows-x64-setup.exe "105509299 B · SHA-256 d25171627b42178f810a4348812fe7acc2be58895729578f91b931b6eda34e03") · [Windows ZIP](https://tap-android-dev-static.oss-cn-shanghai.aliyuncs.com/remorca-nsh/nsh-v2.0.6/Remorca-2.0.6-windows-x64.zip "107826818 B · SHA-256 5e84829127f6f2f01172fcecaf5c032781f766cde9ba7c6a425a8839726286d9") | [`remorca/latest.json`](remorca/latest.json) | [`remorca/CHANGELOG.md`](remorca/CHANGELOG.md) |

## 下载链接与元数据规范

所有托管项目遵循统一的 URL 约定，用户与自动化脚本无需登录 GitHub 即可直接拉取：

- **不可变版本存档直链（每版唯一 Release）**：
  ```text
  https://github.com/echo-valley/releases/releases/download/<project>-<version>/<asset>
  ```
- **稳定机读版本与校验元数据（始终指向最新正式版）**：
  ```text
  https://raw.githubusercontent.com/echo-valley/releases/main/<project>/latest.json
  ```

## 目录结构

```text
releases/
├── nrouter/                   # NRouter（梅林 ARM64 路由器插件）发布元数据
│   ├── README.md              # 最新版本下载表与安装指引
│   ├── latest.json            # 机读版本、体积与 SHA-256 元数据
│   ├── SHA256SUMS             # 最新版本校验清单
│   └── CHANGELOG.md           # 版本变更记录
├── ndesk/                     # NDesk（macOS / Windows 远程桌面客户端）发布元数据
│   ├── README.md              # 下载表与安装指引
│   ├── latest.json            # 机读版本、体积与 SHA-256 元数据
│   ├── SHA256SUMS             # 最新版本校验清单
│   └── CHANGELOG.md           # 版本变更记录
├── twinrift/                  # Twinrift（macOS / Windows / Linux 三端游戏）发布元数据
│   ├── README.md              # 三端下载表、运行说明与联机指引
│   ├── latest.json            # 机读版本、体积与 SHA-256 元数据
│   ├── SHA256SUMS             # 最新版本校验清单
│   └── CHANGELOG.md           # 版本变更记录
├── peachbrook/                # Peachbrook（桃溪小院 · macOS Universal 游戏）发布元数据
│   ├── README.md              # 最新版本下载表与安装更新指引
│   ├── latest.json            # 机读版本、体积与 SHA-256 元数据
│   ├── SHA256SUMS             # 最新版本校验清单
│   └── CHANGELOG.md           # 版本变更记录
├── remorca/                   # Remorca（macOS / Windows 桌面客户端）发布元数据
│   ├── README.md              # 最新版本 OSS 直链下载表与安装指引
│   ├── latest.json            # 机读版本、体积与 SHA-256 元数据
│   ├── SHA256SUMS             # 最新版本校验清单
│   └── CHANGELOG.md           # 版本变更记录
└── README.md                  # 组织分发总览与接入规范
```

## 新项目接入与本地校验

1. 在本仓库创建 `<project>/` 目录，仅维护四类轻量元数据与文档文件：
   - `<project>/README.md` — 免登录下载表与快速安装说明
   - `<project>/latest.json` — 机读版本号、下载地址、文件大小与 SHA-256 哈希
   - `<project>/SHA256SUMS` — 最新版本二进制产物校验清单
   - `<project>/CHANGELOG.md` — 按时间倒序记录的版本变更日志
2. 在本仓库根 `README.md` 的「托管项目清单」表格中添加对应项目行（保持列格式一致，供上游发布工作流正则自动更新版本号）。
3. 本地下载产物后可执行校验核验完整性：
   ```bash
   sha256sum -c SHA256SUMS
   ```

## 部署与发布

- **上游自动化发布**：各私有源码仓（如 `merlin-anyconnect-router`、`twinrift`、`Peachbrook`、`remorca`）在 GitHub Actions 发版流程中，通过最小权限 Fine-grained PAT（仅授予本仓库 `Contents: Read and write`）按固定顺序自动完成：
  1. 同步更新本仓库 `main` 分支对应 `<project>/` 目录下的文档、机读元数据 `latest.json` 与校验文件，并刷新根 `README.md` 中的最新版本号，提交并推送至 `main`；
  2. 以本次推送后的 `main` HEAD 提交 SHA 创建或更新唯一不可变版本存档 Release（`<project>-<version>`）并上传附件（不再创建滚动别名 Release）。
- **公开安全红线**：本仓库及所有 Release 附件均为公开可见，严禁写入任何内网地址、私钥、Token 或个人隐私信息。

## 发版飞书通知

工作流优先使用 `FEISHU_APP_ID`、`FEISHU_APP_SECRET` 和 `FEISHU_RELEASE_CHAT_ID` 配置的飞书应用机器人发送卡片。应用凭据只从 GitHub Actions secrets 或组织级 Variables 读取，不写入仓库。未配置完整应用机器人配置时，兼容读取组织级 Variable 或本仓库 Actions secret 中的 `FEISHU_RELEASE_WEBHOOK`，签名机器人同时读取 `FEISHU_RELEASE_SIGNING_SECRET`。

- 本仓库创建公开版本时发送「项目 v版本 · 已发布」，列出最多三条变更，链接到下载页。
- Remorca、NDesk、NRouter、Twinrift 和 Peachbrook 的发版失败事件使用同一张失败卡片。标题省略尚未分配的版本号，日志链接沿用源仓库的访问权限。
- NDesk 的新版直接发布到源仓库和公开工具页，由源工作流转发 `ndesk-released`。其他项目的成功通知从本仓库的公开 Release 触发。
