# Twinrift Changelog

<!-- twinrift-changelog-top -->

## v1.6.0 (2026-12-29)

- **Archive Release**: [`twinrift-v1.6.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.6.0)
- fix(finale): clear _finale_modal_timer on modal open/close and lock slow-frame regression (`4658ec3`)
- fix(ci): pass --headless --audio-driver Dummy to Godot --version check (`9270892`)
- fix(v1.6.0-rc2): remove non-tutorial wall decals, isolate online progress, harden CI/room-code & refine UI/UX (`bc24320`)
- chore(release): integrate v1.6.0 Track A + Track B, align campaign-v160-r24 and CI gates (`5cb184d`)
- feat(ui-ux): v1.6.0 Track B room selector, progress store, clear modal & micro-interactions (`67d6fe2`)
- feat(campaign): add Chapter 6 R21-R24, decals, crouch/ping prompts, i18n, and palette contrast (Track A) (`31afc80`)

## v1.5.1 (2026-12-26)

- **Archive Release**: [`twinrift-v1.5.1`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.5.1)
- fix(updater): unwrap macOS AppTranslocation path for v1.5.1 auto-update (`c40e644`)

## v1.5.0 (2026-12-25)

- **Archive Release**: [`twinrift-v1.5.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.5.0)
- fix(v1.5.0): polish RC2 R20 gate/decal, stream riser, and neutral player dust (`2052b9e`)
- feat(v1.5.0): wire remote posture_bits sync, align campaign-v150-r20, and bump version to 1.5.0 (`15fc063`)
- feat(campaign): add Chapter 5 rooms R17-R20, wall decals, and 20-room regressions (`ec51905`)
- feat(player): add crouch jump motion and posture sync (`aef158b`)

## v1.4.1 (2026-12-25)

- **Archive Release**: [`twinrift-v1.4.1`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.4.1)
- fix(rooms): calibrate R04/R07/R11/R16 water levels and enforce pit invariants (v1.4.1) (`b0e14a0`)

## v1.4.0 (2026-12-25)

- **Archive Release**: [`twinrift-v1.4.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.4.0)
- feat(hud): minimalist RC3 top bar — retire permanent tutorial strip & legacy 7777 panel (`9839649`)
- fix(guidance): RC2 convergence for idle [R] overlap, socket ants, ping cleanup, and P3 polish (`ca9703e`)
- feat(guidance,ping): integrate Track A/B visual alignment, co-op Ping polish, and bump v1.4.0 (`7f04efe`)
- Add co-op portal ping and aim feedback (`5b675d3`)
- feat(guidance): add v2.4 world-space vector prompts, 6-room decals, and gadget causal previews (Track A) (`b4c6422`)

## v1.3.1 (2026-12-25)

- **Archive Release**: [`twinrift-v1.3.1`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.3.1)
- fix(updater,release): disable HTTPRequest threads to prevent timeout deadlock and cut over OSS latest.json last (`027dd70`)
- feat(release,updater): migrate Twinrift release artifacts and auto-updater to Aliyun Shanghai OSS (v1.3.1) (`80a9537`)

## v1.3.0 (2026-12-25)

- **Archive Release**: [`twinrift-v1.3.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.3.0)
- chore(release): bump version to 1.3.0 and enable PR build workflow (`ee2c1ae`)
- fix(roomd,ui): fix supervisor secret race, IP bucket cleanup, Seat 1 rejoin, cooldown check and RoomCode focus style (`6741d5c`)
- Integrate cloud roomd worker TLS separation, cloud join ticket contract, and fullstack multi-room test (`52d0e8a`)
- Add HUD/CloudCluster room-code UI, dynamic cloud dedicated lifecycle, and embedded root CA (`5717c74`)
- feat: add cloud room codes and roomd supervisor (`0536748`)
- Fix dedicated render clock clamping and offline peer_id reset after Leave (`a48a5a6`)
- fix: close dedicated smoothing review gaps (`82c411f`)
- test: measure compact snapshots across all rooms (`e3e7ccc`)
- test: cover dedicated smoothing under jitter and loss (`df4cd41`)
- perf: smooth dedicated snapshots and room rendering (`73e9cdf`)
- fix: admit static invites across persistent restarts (`391dea7`)
- feat: persist secure dedicated invites across restarts (`cede8f5`)
- test: close greybox GV-5 and R16 caveats (`75880c9`)
- test: complete remaining greybox validations (`48838fc`)
- test: update room run for greybox batch (`b5094b2`)
- feat: add first greybox level batch (`515595c`)
- Fix integration invitation paths and Chinese charset gate (`33f52b1`)
- Integrate Godot DTLS with HTTPS room relay (`73bf256`)
- Fix dedicated room startup and leave across baselines (`3195037`)
- Add local HTTPS rooms and isolated UDP relay (`44b357f`)
- Add stock DTLS dedicated game entry and packet budget evidence (`35c224e`)
- Add loopback dedicated two-player room (`6d22cfd`)
- fix(release): stop publishing duplicate twinrift-latest release and switch updater to raw latest.json (#57) (`693ccb8`)

## v1.2.0 (2026-12-14)

- **Archive Release**: [`twinrift-v1.2.0`](https://github.com/echo-valley/releases/releases/tag/twinrift-v1.2.0)
- 新增 macOS / Windows / Linux 三端应用内静默版本检查（`UpdateManager`，基线 `13556346`）：多源回退（`raw.githubusercontent.com` → GitHub Contents API），无头测试零外联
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
