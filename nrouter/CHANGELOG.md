# NRouter Changelog

<!-- nrouter-changelog-top -->

## v0.1.31-merlin (2026-12-30)

**其他更新**

- Fix dual-protocol DNS test binding on Windows

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.31-merlin)

## v0.1.30-merlin (2026-12-28)

**修复**

- backport gVisor TCP send window overflow fix

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.30-merlin)

## v0.1.29-merlin (2026-12-26)

**修复**

- preserve Shadowsocks obfs plugins and fix VPN subscription TLS timeout

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.29-merlin)

## v0.1.28-merlin (2026-12-26)

**修复**

- address PR  review findings (bg-dial recovery, DNS stale/fallback, TxID, iptables dedup)

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.28-merlin)

## v0.1.27-merlin (2026-12-26)

**修复**

- resolve router admin unreachable and AnyConnect/my-vpn timeout chains

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.27-merlin)

## v0.1.26-merlin (2026-12-26)

**其他更新**

- Fix ASUS router admin access while NRouter VPN is active

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.26-merlin)

## v0.1.25-merlin (2026-12-26)

- 常规维护更新。

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.25-merlin)

## v0.1.24-merlin (2026-12-26)

**修复**

- prevent CSTP CIDR hijack of my-vpn, add cached multi-upstream public-dns proxy, and stage route-test errors

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.24-merlin)

## v0.1.23-merlin (2026-12-26)

**修复**

- eliminate port bind and handshake deadline timer races in CI tests

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.23-merlin)

## v0.1.22-merlin (2026-12-26)

**修复**

- use direct marked DNS with my-vpn fallback for subscriptions and harden peer DNS

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.22-merlin)

## v0.1.21-merlin (2026-12-25)

**修复**

- keep China-cloud enterprise traffic on AnyConnect in all-vpn

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.21-merlin)

## v0.1.20-merlin (2026-12-24)

- 常规维护更新。

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.20-merlin)

## v0.1.19-merlin (2026-12-24)

**修复**

- keep enterprise .cn traffic on AnyConnect in all-vpn and harden connect timeouts

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.19-merlin)

## v0.1.18-merlin (2026-12-21)

**修复**

- share subscription policy group rule controls

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.18-merlin)

## v0.1.17-merlin (2026-12-17)

**修复**

- 华硕梅林上的白名单设备使用自动 DNS 时，公网域名仍受路由器 VPN 分流的问题。

[版本下载](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.17-merlin)

## v0.1.16-merlin (2026-12-15)

- **Archive Release**: [`nrouter-v0.1.16-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.16-merlin)
- feat(nrouter): scoped Fake-IP remote resolution for external SOCKS5 domain rules
- feat(nrouter): use scoped Fake-IP for external SOCKS5 domain rules (`fa4defa`)

## v0.1.15-merlin (2026-12-15)

- **Archive Release**: [`nrouter-v0.1.15-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.15-merlin)
- ci(nrouter): upload Merlin build artifacts to Aliyun OSS deploy-artifacts (`3ab43b3`)
- feat(nrouter): add optional external SOCKS5 outbound with stealthy more-menu UI (`44b32dd`)

## v0.1.14-merlin (2026-12-15)

- **Archive Release**: [`nrouter-v0.1.14-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.14-merlin)
- perf(nrouter): single-hop hot-swappable VPN SOCKS5, warn default logs, and runtime log rotation
- perf(nrouter): single-hop hot-swappable VPN SOCKS5, warn default logs, and runtime log rotation (`4c58e09`)

## v0.1.13-merlin (2026-12-14)

- **Archive Release**: [`nrouter-v0.1.13-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.13-merlin)
- fix(nrouter): prevent EMFILE zombie forwarder, raise nofile limit, rotate logs, and invoke /bin/sh (`2173275`)
- fix(release): limit frontend dispatch to required metadata (#22) (`8d133fc`)

## v0.1.12-merlin (2026-12-12)

- **Archive Release**: [`nrouter-v0.1.12-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.12-merlin)
- fix(anyconnect): anti-bufferbloat gVisor tuning, non-blocking DPD, sticky IP failover & versioned release artifacts
- chore(release): include version tag in Merlin/KoolCenter release artifact filenames (`24f9336`)
- fix(anyconnect): eliminate single-TCP CSTP bufferbloat, enable gVisor SACK/CUBIC, and add sticky IP failover (`2d794b8`)

## v0.1.11-merlin (2026-12-12)

- **Archive Release**: [`nrouter-v0.1.11-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.11-merlin)
- fix(nrouter): 修复 AnyConnect 隧道 SOCKS5 DNS 超时导致 Google 等并发连接 3s code=4 断流
- fix(nrouter): harden AnyConnect tunnel SOCKS5 DNS resolver with cache, EDNS0, retry, and TCP fallback (`11b24b0`)
- docs: refresh README with unified org documentation standard (#19) (`2636a08`)

## v0.1.10-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.10-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.10-merlin)
- feat(nrouter): 设备白名单增加局域网设备下拉选择（名称/IP/MAC）
- feat(nrouter): add LAN device picker dropdown for device whitelist (`6dfa15c`)
- fix(nrouter): exclude uptime_seconds from /api/status ETag and unify statusRenderSeq (`e4c9ded`)
- test(nrouter): wait for iptables reload in split-route fast-reconnect test (`5b6e27d`)
- fix(nrouter): apply sing-box fingerprint skip to automatic AnyConnect lifecycle events while honoring explicit reloads (`b53d0b4`)
- fix(anyconnect): bounded DPD policy, seamless CSTP rekey, fast reconnect, and smooth reload (`505e60e`)

## v0.1.9-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.9-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.9-merlin)
- fix(nrouter): exclude UptimeSeconds from /api/status ETag and unify statusRenderSeq
- fix(nrouter): exclude uptime_seconds from /api/status ETag and unify statusRenderSeq (`e4c9ded`)
- test(nrouter): wait for iptables reload in split-route fast-reconnect test (`5b6e27d`)
- fix(merlin): use dnsmasq.postconf and drop command -v for RT-BE86U compatibility (`57f3fd7`)
- fix(nrouter): apply sing-box fingerprint skip to automatic AnyConnect lifecycle events while honoring explicit reloads (`b53d0b4`)
- fix(anyconnect): bounded DPD policy, seamless CSTP rekey, fast reconnect, and smooth reload (`505e60e`)

## v0.1.8-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.8-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.8-merlin)
- fix(nrouter-dns): harden DoH pool, auto-retry stale conns, and enable optimistic DNS cache
- fix(nrouter-dns): harden DoH connection pool, retry stale conns, and enable optimistic DNS cache (`04e8cc9`)

## v0.1.7-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.7-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.7-merlin)
- perf(nrouter): add ETag 304 serial web polling and align LAN/VPN gateway route eval
- perf(nrouter): add ETag 304 serial web polling and align LAN/VPN gateway route eval (`334f649`)

## v0.1.6-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.6-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.6-merlin)
- fix(nrouter-ui): left-align node selector latency column with vertical divider
- fix(nrouter-ui): left-align node selector latency column with fixed width and vertical divider (`44523fc`)

## v0.1.5-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.5-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.5-merlin)
- feat(nrouter): 自动直连国内流量并完整实现 AnyConnect CSTP Split 分流
- test(nrouter): expect cached subscription DIRECT rules in all-vpn (`e1302d6`)
- feat(nrouter): auto direct China traffic and full CSTP Split routing (`bb597b2`)
- chore(ci): upgrade GitHub Actions to Node 24 versions (`229afdc`)

## v0.1.4-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.4-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.4-merlin)
- fix(release): avoid tar SIGPIPE under pipefail when verifying injected version
- fix(release): avoid tar SIGPIPE under pipefail when verifying injected version (`fd3bff0`)
- feat(nrouter): inject release version into binary and KoolCenter package (`4daefcd`)
- ci(release): publish public NRouter releases to echo-valley/releases (`17f2471`)
- ci(release): dispatch nrouter-released event to sync degenerates.site/network-tools (`3a92f67`)

## v0.1.3-merlin (2026-12-11)

- **Archive Release**: [`nrouter-v0.1.3-merlin`](https://github.com/echo-valley/releases/releases/tag/nrouter-v0.1.3-merlin)
- feat(nrouter): default direct mode and AnyConnect login gate
- style(nrouter): reorder topbar controls and make AnyConnect button padding symmetric (`bb1abbe`)
- feat(nrouter): unify dark custom dropdowns and enforce strict frontend/backend input validation (`09450b3`)
- fix(nrouter): lock background page scroll while AnyConnect modal is open (`f2fbb37`)
- feat(nrouter): remove divider, keep topbar AnyConnect login button, and style equal-width route target tags (`195e5bb`)
- feat(nrouter): default direct mode and gate AnyConnect UI/switch behind verified login (`e3e236e`)

## v0.1.2-merlin (2026-12-11)

- feat(nrouter): 三模式分流与 YAML 批量导入升级 + Vercel 极简黑白控制台
- refactor(ui): move AnyConnect to top-right modal, hide VPN sub in split-only, add module divider (`1ba9a5b`)
- refactor(ui): ultra-minimalist Vercel monochrome layout with 65% less copy (`3825421`)
- feat(nrouter): support custom AnyConnect rules in only-vpn and YAML rule import (`55319b5`)
- feat(ui): redesign web console and KoolCenter shell in Vercel monochrome grid (`ede04c9`)

## v0.1.1-merlin (2026-12-11)

- perf(nrouter): ultra-slim ARM64 package (~5.54 MB → ~3.18 MB), `GO_GCFLAGS=all=-l` & fast startup/stop
- feat(nrouter): scope `vpn_mode` to `only-vpn`, preserve node order on ping, colored latency dropdown
- fix(nrouter): real TLS handshake on `:443` route probes and auto-sync active node on subscription refresh
- feat(merlin): VPN mode switch (`global`/`rule`/`direct`), offline CN GeoIP, node ping, lossless legacy migration

## v0.1.0-merlin (2026-12-10)

- Initial Asuswrt-Merlin RT-AX86U ARM64 release (`nrouter_slim`: AnyConnect + Shadowsocks/obfs-local + Trojan, UPX `--best --lzma`)
