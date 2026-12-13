# 桃溪小院 · Peachbrook

暖调低饱和治愈国风山居农耕与四季生活模拟游戏（基于 Godot `4.7.2.stable`，100% 程序化矢量绘景 + 程序化四季五声音阶音景，涵盖 1920×1080 山居画卷、四时物候与 12 种水陆农耕荷塘、西坡三大作坊 14 款手作茶点与双山灵驻场、飞鸟订单/凉亭茶叙/蒲公英远行、105 格自由装扮与三大开荒里程碑、46 项桃源风物志、4 大节气亲手奇遇及双存档槽热切换）。本目录提供公开免登录直链下载与 SHA-256 校验信息。

- **当前版本**：`v0.5.1`（发布时间：`2026-12-13T18:24:10Z`）
- **版本存档**：[`peachbrook-v0.5.1`](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.5.1)
- **滚动最新**：[`peachbrook-latest`](https://github.com/echo-valley/releases/releases/tag/peachbrook-latest)
- **变更日志**：[CHANGELOG.md](CHANGELOG.md) · **机读元数据**：[latest.json](latest.json) · **校验文件**：[SHA256SUMS](SHA256SUMS)

## 免登录直链下载（`peachbrook-latest`）

| 文件 | 适用平台 | 体积 | 直链下载 | SHA-256 |
| --- | --- | --- | --- | --- |
| `Peachbrook-v0.5.1-macOS.zip` | macOS Universal (Apple Silicon + Intel) | `66.25 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/peachbrook-latest/Peachbrook-v0.5.1-macOS.zip) | `a4cd60651ae1d9dc2a023ee233bf00d5e96ba19bb5e283ad93d8863893c358fa` |
| `Peachbrook-v0.5.1-Windows-x86_64.zip` | Windows x86_64（单文件内嵌 `.pck`） | `44.24 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/peachbrook-latest/Peachbrook-v0.5.1-Windows-x86_64.zip) | `0dc7a0cb6a86d63685f0ca783e4703d003052e03fd48d3a2582d9c52b1b20981` |
| `Peachbrook-v0.5.1-Linux-x86_64.tar.gz` | Linux x86_64（单文件内嵌 `.pck`） | `35.02 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/peachbrook-latest/Peachbrook-v0.5.1-Linux-x86_64.tar.gz) | `c6abcf779fc58af907ec60404400b908d42143c4820dc106b1803185e7bb97cb` |
| `Peachbrook-v0.5.1-Android.apk` | Android Universal（`arm64-v8a` + `armeabi-v7a`） | `58.22 MB` | [直接下载](https://github.com/echo-valley/releases/releases/download/peachbrook-latest/Peachbrook-v0.5.1-Android.apk) | `8f8cf4ee62f1bc48e3bdf527367d0d5defaba4fda13b74bb7f10107f117daf6a` |
| `SHA256SUMS` | SHA-256 校验清单 | `397 B` | [直接下载](https://github.com/echo-valley/releases/releases/download/peachbrook-latest/SHA256SUMS) | `cc67aa0f0ded410403885af778f07c96db30bc4ead52038552299e064fd75776` |

> 需要固定历史版本可访问 [peachbrook-v0.5.1](https://github.com/echo-valley/releases/releases/tag/peachbrook-v0.5.1) 或查看 [全部 Releases](https://github.com/echo-valley/releases/releases)。

## 快速启动

### macOS（Apple Silicon / Intel）

1. 点击上方直链下载 `Peachbrook-v0.5.1-macOS.zip` 并解压获得应用包（可选对比 [SHA256SUMS](SHA256SUMS) 校验完整性）。
2. 首次启动如触发 macOS Gatekeeper 未公证提示，请**右键点击应用 → 打开**，或在终端执行：

```sh
xattr -cr *.app && open *.app
```

### Windows（x86_64）

1. 下载并解压 `Peachbrook-v0.5.1-Windows-x86_64.zip`。
2. 直接双击 `Peachbrook.exe` 启动（如触发 SmartScreen 提示，点击「更多信息 → 仍要运行」）。

### Linux（x86_64）

```sh
tar -xzf Peachbrook-v0.5.1-Linux-x86_64.tar.gz && chmod +x Peachbrook.x86_64 && ./Peachbrook.x86_64
```

### Android（`arm64-v8a` + `armeabi-v7a` 通用安装包）

1. 在手机浏览器点击上方直链下载 `Peachbrook-v0.5.1-Android.apk`。
2. 点击 APK 文件安装；首次安装请在系统弹窗中**允许安装未知来源应用**。
3. 本项目全版本均使用固定签名证书构建，后续发现新版时点击游戏内 **[下载新版 Android 安装包]** 并直接覆盖安装即可，本地双存档槽进度 100% 无损保留。
4. 横屏沉浸式游玩：单指拖空白草地平移画卷、手持种子/镰刀单指滑播连收、轻点空地退空手、双指捏合无级缩放。
