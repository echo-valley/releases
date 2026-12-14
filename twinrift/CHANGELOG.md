# Twinrift Changelog

<!-- twinrift-changelog-top -->

## v1.2.0 (2026-12-14)

- **Archive Release**: [`twinrift-v1.2.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.2.0)
- 新增 macOS / Windows / Linux 三端应用内静默版本检查（`UpdateManager`，基线 `13556346`）：三源依次回退（`twinrift-latest/latest.json` → `raw.githubusercontent.com` → GitHub Contents API），无头测试零外联
- 新增 64KB 流式分块 SHA-256 完整性校验下载、逐跳 302 白名单重定向校验、资产文件名白名单与 POSIX/Windows 防命令注入加固
- 新增三端一键原子替换与自动重启更新（失败 `.bak` 自动回滚，源码/只读安装目录优雅降级）与 Mini Motorways 纯矢量更新胶囊 `UpdatePill` / 弹窗 `UpdateModal`（中英双语、日夜双主题、零联机快照污染）
- 新增第 12 套自动化测试套件 `tests/auto_update.tscn` 并纳入云端 CI 全门禁构建，对齐三端 `1.2.0` 版本元数据

## v1.1.0 (2026-12-13)

- **Archive Release**: [`twinrift-v1.1.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.1.0)
- 新增《传送门2》式分步交互式教学状态机（`TutorialDirector`，基线 `b4e4d0e3`）：按玩家动作步进触发、学会即消隐，覆盖 Rooms 01 / 02 / 03 / 05 / 09 / 13 多步教学与其余策略关操作后自动淡出，纯本地表现不写入联机快照
- 升级顶部居中无遮挡跑道进度胶囊 `HintStrip`（`y = 2..32 px` 安全带、动态自适应宽度、双编码进度点、完成翠绿闪光与平滑淡出、2.5D 键帽及 `H` 键手动召回）
- 新增第 1 关目标白轨 `1.6 Hz` 三层门色呼吸引导与双编码门徽、第 5 关相位梭首次 `[E]` 远近感应微浮标，以及单人 / 双人联机按执掌门色精准差异化提示
- 优化中英双语提示词条（含 `aim_stone`、`sealed_actor` 修正与冷启动 CSV 兜底）并扩充重构 `NotoSansSC-Regular.otf` CFF 字库子集（`MISSING_ZH 0`）

## v1.0.0 (2026-12-11)

- **Archive Release**: [`twinrift-v1.0.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.0.0)
- 首发正式版：基于 Godot `4.7.2.stable`（基线 `af81f69e`）发布 macOS Universal、Windows x86_64、Linux x86_64 三端正式成品包
- 完整 4 章 16 关（Rooms 01–16）双人合作传送门解谜战役，含 `RUN_CLEAR` 终局通关
- 四大原创合作机关：极性相位梭 / 调谐锚座 / 相位闸门、定向牵引流带、穿门奇偶翻转器 / 相位块、双生分割幕（透视格栅与雾化幕墙）
- Mini Motorways v2.1 零贴图纯矢量日夜双主题（按 `T` 本地一键切换）、完整中英双语（内置 Noto Sans SC 字体子集）与 ENet（默认 `UDP 7777`）双人联机
