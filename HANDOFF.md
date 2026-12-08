# Agent Handoff

Last updated: 2026-12-08

## 2026-12-08 — 跨设备交接（手机/网页新会话先读这一节）

**给新会话的 Claude：这一节替代了只存在于所有者电脑上的对话记录与本机记忆。**

### 所有者的工作要求（本机记忆，云端读不到，故抄在这里）
- **一律用简体中文回答。**
- **进评分的数字只认发布机构官网原文/API**；「被广泛报道」不等于存在（曾因引用一份 Indikator 官方否认发布过的民调栽过跟头）。媒体只能当线索。
- **改评分结构/方法论前先出逐期对照表（试算）**，由所有者拍板；V4 转正同理。
- 问到过去做过什么，**先查仓库再问人**。
- 对外报告要自洽：不提内部材料名，先立原则再检验方案。
- 工作区外的文件只读所有者点名的。
- 叠加 PR 不要用 `--delete-branch` 先合底层（会关掉下游 PR）。

### 自动化现状（截至 12-08）
- 周更执行者：claude.ai routine「印尼周更 autopilot」（`trig_01TAyokCossdXmXzxHwzXgxq`，Opus，无连接器）。
  主触发 = `bot/weekly-monitoring` 上 `street_heat_history.json` 的推送事件（周二采集完成即触发）；兜底 cron `0 1 * * 3`（周三 09:00 吉隆坡）。详见 `docs/WEEKLY_AUTOPILOT.md`。
- 所有者已在 claude.ai 云环境里把网络改为 Limited 并放行 bi.go.id / antaranews / cnnindonesia / kompas / detik / tempo（12-03）。
  **待办：12-08/09 那次自动周更跑完后，查运行日志，核对这些站点是否确实可访问**（文档未说明 WebFetch/WebSearch 是否受白名单约束）。
- 周三 03:17 UTC watchdog 在 main 缺本周二快照时推飞书红卡（PR #71）。

### 近两周合并的改动
- PR #73：信贷日频裁定链新增 `collective_action`（集体赖账号召）、`veracity` 与辟谣降级、周度「未撤回威胁」28 天。起因是 11 月 Manang Soebeti（退役警察高级警监，「Pak Bray」）借一条 Threads 假帖（母亲遭催收恐吓去世，11-23 发帖人承认不实，11-25 AFPI 澄清）威胁发起「全国赖账运动」。
- PR #74：周更改为采集完成即触发。
- PR #75：观察名单加入 Cak Imin / Muhaimin；新增 `POLICY_SIGNAL_TERMS`（只影响送审排序）；提示词对官员「叫停网贷」表态分级——未经总统府确认的转述 0.55 只留痕，总统本人/总统府/Inpres/OJK 具体措施 0.75 推送。周度 `event_profile` 未改（会动周分，需所有者拍板）。

### 正在跟踪的议题：「叫停网贷」政治攻势（12-01 起）
- 12-01 统筹部长兼 PKB 主席 Cak Imin 在 Instagram 称「印尼进入网贷紧急状态，按总统指示要叫停」，12-02 致信通信部长、OJK、财长（统筹部长对这三方均无行政约束力）。**总统府至今未确认。**
- 12-03 国会副议长 Cucun（PKB）办研讨会（YouTube 回放 kIb2LGe5yTQ，已读完整字幕）：
  - Cucun：持牌网贷「弊大于利」，提「分阶段退出路线图」；
  - PKB 党团秘书 Husnunia 当场不同意全关，主张限利率、设收入门槛；
  - 第十一委员会 Bertu Merlas（PKB，话题起点）：PKB 将提修 P2SK；近期向 OJK 提三条——提高 SLIK 报送门槛（现为 Rp100 万）、单人网贷总额上限、只许民事诉讼催收；
  - OJK 委员 Agusman 防守，只说「会研究」；通信部处长明确「持牌网贷不归我们管」。
- 12-04 起：AFPI 会长 Kuseryansyah 明确反对关停持牌网贷；多位经济学家反对；OJK 无正式声明。
- **判断**：全面关停不会发生，这是 PKB 的造势（Cak Imin 11-23 未获副总统提名，MPR 12-11 选 Amran/Sugiono 之一）。真正的风险是：
  1. OJK 采纳 Bertu 三条之一，尤其催收限制或 SLIK 门槛——这会推高 TWP90；
  2. 「总统要叫停网贷」被借款人理解为可以不还。
- **要盯的信号**：
  1. 第十一委员会正式与 OJK 开工作会议；
  2. P2SK 修订是否进 2027 优先立法计划；
  3. 普拉博沃本人或总统府表态；
  4. OJK 发布新规征求意见稿。
- 参考数据（OJK 2026-10 RDKB，9 月数据）：Pindar 余额 Rp106.48 万亿，同比 +17.02%（8 月 +22.07%），TWP90 5.36%（8 月 4.73%）；银行 BNPL Rp31.50 万亿 +26.68%；融资公司 BNPL Rp13.54 万亿 +31.35%，NPF 3.12%。12-03 时 11 月 RDKB（10 月数据）尚未发布。BI 11-18 新闻稿：QRIS 交易 10 月同比 +70.95%，用户 7,191 万，商户 5,131 万（新闻稿不给绝对量）。

## 2026-10-16 — market layer re-based (read first; supersedes the scores below)

- Stability `asOf 2026-10-16`: composite **42.0**, pillars 48 / 43 / 31 / 55 / 33 (V3, restated).
  V4 shadow 46.1.
- Equity and FX drivers are now **relative and base-free**: MSCI Indonesia ÷ MSCI EM and
  IDR ÷ Asian-5 FX basket, each as deviation from its own 250-day mean, continuous mapping.
  Run `python stability-monitor/scripts/market_relative.py --period YYYY-MM-DD` in every weekly
  update; it writes `stability-monitor/data/market-relative/<period>.json`, which is the source
  for both drivers. Sources are MSCI's own index levels and ECB reference rates (both primary).
- 国际市场准入 moved from currency (0.06) to institutions as 资本市场治理与国际准入 (0.15); the
  other five institutions drivers were scaled ×0.85. History from 07-22 restated; 07-07/07-16 stay
  `fxBasis: "legacy"`. Full rationale: `stability-monitor/docs/METHODOLOGY.md` (市场层 section).
- Driver renames: 汇率水平与贬速 → 汇率相对强弱(对亚洲五币); 股市与外资流向 → 股市相对表现(对MSCI EM).
  The V3/V4 bridge in `validate_repo.mjs` follows the new names.

## 2026-10-16 — count drivers: dated ledger + decay (PR #58 data fix, then this method PR)

- Composite **43.4** (48 / 43 / 34 / 55 / 37). Count drivers (政策方差, 精英清洗, 对平民镇压, 军警冲突) now use a
  decayed index over `stability-monitor/data/event-ledgers.json`; new institutions driver 要害岗位非例行更替 (0.10);
  军队文职渗透度 now subtracts territorial build-out (Kodam/38, battalions/514). Weekly: add events to the ledger with
  dates + sources, then `python stability-monitor/scripts/event_decay.py --date <period>`.
- PR #58 corrected misdated events (2025 shootings logged as 2026-03; Lembong pardoned in 2025). Undated events
  are now a test failure.

## Current state (2026-08-20)

- Repository `The-Wage-Slaves/indonesia-credit-and-social-tracker` (private). No open PRs;
  everything through #29 is merged into `main`.
- Latest confirmed stability snapshot: `asOf 2026-08-20`, composite **43.4**,
  pillars 48 / 42 / 35 / 57 / 35, eight weekly points (47.6 → 43.4).
  V4 shadow 46.1, evidence quality 67.0%, source directness 73.2%.
- Nothing runs on the owner's computer. Both local scheduled tasks were disabled on
  2026-08-04 and must not be recreated; all cadences are GitHub Actions.
- 全景等权版 (V3) is still the only production methodology. 数据置信版 (V4) stays a
  read-only shadow.
- 2026-09-20: `data.js` gained a `watchlist` (dated external events to watch — deadlines,
  rate decisions, index/rating reviews). Rendered on the dashboard as「后续观察时点」,
  appended to the Tuesday Feishu card, printed by `apply_week.py watch`/`append`, and
  policed by `validate_repo` (open items >14 days past due fail CI). Clearing this table
  is now step ⓪ of the weekly update. Seeded with 9 items 2026-09-22 → 2027-02-28.

### What #18–#26 changed (the alerting rework)

- **#18–#23** — added a presidential-approval driver and a purchasing-power driver
  (BPS wages vs necessities inflation, marked approximate), then re-adjusted both
  historical series in one PR so the curve stays comparable. Measured weekly impact
  was ±1.0, not the 2–4 points first estimated; always dry-run a methodology change
  before shipping the write-up.
- **#24–#25** — credit side keeps acknowledged events in the evidence pool but marks
  them `requiresReview: false` / `notificationLevel` instead of dropping them.
- **#26** — stability events finally have a stable identity: `type + normalized
  entities` fingerprint, `memberIds` instead of positional indexes, an
  `acknowledged-events.json` registry with `acknowledgedState` / `resumeIf`, and a
  multi-key lookup (full id / bare hash / entity key). The multi-key part is not
  defensive padding — the model returns a bare hash, and classified the same central
  bank nomination as `key_official_change` and `central_bank_independence` in two runs
  on the same day. Semantics are **retain the trace, stop nagging**; a `materialChange`
  reopens the alert.

### What #27-#29 changed (2026-08-20)

- **#29** — the street-heat collector printed its per-source table *after* the coverage
  gate, and the gate calls `sys.exit(2)`, so a refusal to score left no diagnosable trace.
  The table now prints first and the refusal names the failed sources. Trends carried the
  largest weight (0.25) yet was the only collector with no retry, while GDELT had three;
  it now has the same backoff. `MIN_WEIGHT_COVERAGE` stays 0.65 and is pinned by a test —
  the floor is a methodology commitment, not a knob for producing an answer.
- **#28** — the week of 2026-08-20. Only two drivers moved and they nearly cancel:
  PMI 35→55 (50.2 crosses the band edge) and online political sentiment 61→57.

### What #31-#32 changed (2026-08-20, second pass)

- **#31** — the weekly bot branch stopped overwriting `street_heat_history.json`.
  `merge_daily_evidence.py` became `merge_bot_evidence.py`, shared by both pipelines,
  and gained JSON-array-by-date merging. Workflow assertions are parameterised over
  both pipelines so a third collector cannot silently skip the merge step.
- **#32** — PMI band smoothed to a continuous mapping; two new drivers
  (国际市场准入 0.06 in currency, 对平民镇压强度 0.15 in coercive) close the two
  scoring gaps; a devil's-advocate pass then caught four content bugs that every
  existing check had passed: fabricated `prev` values on the new drivers, all five
  pillars' `hist1998Reason` quoting stale scores, and a five-period-stale
  `dashboard-data.json`. New guards: two internal-consistency invariants in
  `validate_repo.mjs`, a Node render harness (`test_dashboard_render.mjs`) wired into
  CI, and `test_methodology_history.py` pinning the confirmed history as a tripwire.

### Known open defects

**Structural — worth real work**

1. ~~**V3 keeps no driver-level history.**~~ **Fixed in #32.** `apply_week.py append` now
   also archives `data/driver-snapshots/YYYY-MM-DD.json` holding every driver's name, type,
   weight and score, and `apply_week.py snapshot` backfills it after a manual edit. The
   writer refuses to archive a snapshot that cannot reproduce its own pillar score, and
   `validate_repo.mjs` re-checks every archived snapshot plus requires the newest one to
   match `data.js` exactly. **Archiving starts at 2026-08-20**; earlier periods have no
   driver-level record and never will — the 2026-07-07 currency pillar already cannot be
   reconstructed (44 reconstructed vs 42 archived). From here on a methodology change can
   be replayed period by period instead of resting on prose.
2. **Collector rate limiting is chronic, not incidental.** GDELT still returns 429
   despite three retries; YouTube and Trends fail intermittently. #29 gave Trends
   the retry it lacked, which is why 2026-08-20 scored at 90% coverage, but the
   floor will keep being missed. **Fix:** move GDELT to BigQuery, or reduce the
   pillar's dependence on any single 0.25-weight source.
3. **Scheduled runs are ~192 minutes late** and moving off the hour only recovered
   ~16 minutes. The queueing hypothesis is largely unconfirmed. **Fix:** unclear;
   treat delay as normal and never infer failure from a late push.

**Waiting on external data — not defects**

4. 「执法不对称比」 needs 8–12 weeks of evidence pool before it can replace the
   ordinal 法治与执法工具化 driver; accumulation started 2026-08-11, so ~October.
5. Purchasing-power period alignment waits on the BPS Sakernas August round (~November).
6. The approval-rating driver is frozen at 75 until Indikator publishes another
   official national survey. Never use secondary reporting of a poll — Indikator
   officially denied publishing the July 2026 survey that was in use before.
7. The red-alert gate's "social mentions >= 3" threshold is still a guess. If real
   events keep stalling at `high_pending`, suspect this before anything else.

**Permanent losses**

8. The 2026-08-04 and 2026-08-11 street-heat records are gone; their values survive
   only in `data.js` changeReason text (heat 38.6 / opposition 50.2%, and 32.6 / 37.2%).
9. Daily evidence for 2026-08-05 to 2026-08-10 is gone (workflow dead six days).

**Housekeeping**

10. `bot/monthly-credit-data` has held the August collection since 2026-08-01 with
    nobody confirming it into the dashboard.
11. `bot/weekly-credit-sentiment` is a leftover branch frozen at 2026-07-29; no
    workflow writes it. Delete it once the owner confirms nothing reads it.
12. The `hist1998Reason` invariant only recognises the literal 当前N form. Prose that
    states the score another way still rots undetected.

## 2026-08-03 delivery and process correction

- PR #14 is the single container replacing the rejected startup-server/15-minute polling design.
- Target delivery is one rolling Private GitHub Release ZIP plus a Feishu download link, triggered only
  by confirmed dashboard changes on main.
- PR #10–#13 are retained as immutable history and documented as a process anti-pattern. All PR #14
  test fixes must stay on its branch until the full path passes.
- Sites delivery code and repository secrets were removed; the old hosted OpenAI Site project itself
  still awaits permanent deletion after the owner signs into Sites management.
- Durable cross-agent rules and methodology live in PROJECT_MEMORY.md and must be re-read after
  context compaction.

## Current state

- Repository: `The-Wage-Slaves/indonesia-credit-and-social-tracker` (private).
- `main` contains PR #1–#5 and PR #7, plus the 2026-07-28 confirmed
  production snapshot. Number #6 is a red-alert Issue, not a pull request.
- 全景等权版（内部代号 V3）仍是唯一正式口径。
- 数据置信版（内部代号 V4）仍是只读影子口径，不得自动替换正式分数。
- PR #7 merged the news/social fear-monitor v2 and the final weekly staging
  boundary. Routine weekly observations no longer create pull requests.

## PR #7 — news/social fear monitor v2 (merged)

The v2 formula is 25% news-density shock + 20% news negativity + 20% social
volume shock + 20% social negativity + 15% verified-event severity. Data
confidence is separate and never lowers risk. Missing components are excluded,
the available weight is disclosed, and the result is labelled provisional.

Live source coverage now includes every channel used by the stability street
heat monitor: Google Trends, Kaskus, YouTube, GDELT volume/tone and mainstream
RSS, with Reddit as an active fallback. It also adds Google News and an optional
official X API adapter. YouTube captures comments as well as video titles.

The reviewed two-week fixture contains news evidence only, so the regenerated
preview correctly shows social pressure as unavailable rather than inventing
social observations. A live weekly run fills social evidence where configured.
The weekly workflow remains human-in-the-loop. It writes pending results to
`bot/weekly-credit-sentiment`, adds a GitHub Actions run summary, and never
opens a routine data PR or writes confirmed history to `main`.

## PR #5 — V4 evidence-quality upgrade

The 2026-07-28 score was rerun on the same evidence cutoff:

| Metric | Result |
|---|---:|
| Official equal-weight V3 | 43.4 |
| V3 under proposed V4 pillar weights | 45.0 |
| V4 shadow | 46.4 |
| Methodology delta | +1.4 |
| Evidence-quality index | 65.9% |
| Availability quality | 74.1% |
| Freshness quality | 96.3% |
| Source directness | 69.3% |
| Raw-input traceability | 68.8% |

Pillar scores remain 52.2 / 45.6 / 36.9 / 50.7 / 37.3. The unchanged
score is intentional: PR #5 improves provenance and measurement disclosure,
not the underlying same-date facts.

Important changes:

- Statistical drivers must use `evidence_weighted` inputs with raw value, unit,
  transform, score and weight; they may not use a subjective `bridgeScore`.
- Every observation records observed/retrieved dates, maximum age, source type,
  source family and underlying event ID.
- Stale evidence requires an explicit carry-forward reason.
- “74.1% confidence” was split into availability, freshness, source directness
  and raw traceability. The combined 65.9% evidence-quality index is not an
  accuracy probability.
- Missing inputs remain visible. Shadow mode may renormalize with disclosure;
  production mode must carry forward with expiry or withhold publication.
- Trigger tests include the exact four-week boundary and stale-evidence cases.

## PR #5 / #7 — digital-credit fear monitor

Main files:

- `credit-tracker/sentiment-monitor/credit_sentiment.py`
- `credit-tracker/sentiment-monitor/fixtures/recent-two-weeks.json`
- `credit-tracker/sentiment-monitor/output/credit-sentiment-pending.json`
- `credit-tracker/dashboard/credit-dashboard.html` section 4
- `.github/workflows/weekly-credit-sentiment.yml`

Pilot results:

| Complete week | Fear index | Alert |
|---|---:|---|
| 2026-07-13–2026-07-19 | 65.2 | Amber |
| 2026-07-20–2026-07-26 | 69.9 | Red |

The Kredivo/KrediFazz Purworejo collection incident passes the red evidence
gate because it has an OJK primary release and independent corroborating media.
The index measures short-term fear/attention shock, not solvency or brand favorability.

The scheduled workflow runs every Monday. It writes only pending artifacts to
`bot/weekly-credit-sentiment`, adds a review summary to the Actions run, and
creates a deduplicated red-alert GitHub Issue only when the strict evidence
gate passes. It does not create a routine data PR or write confirmed dashboard
history directly. Feishu delivery is designed but not yet connected; see
`credit-tracker/sentiment-monitor/REVIEW_REQUEST.md`.

> **Superseded (2026-08-20).** The cadence is now Tuesday and the workflow is
> `Tuesday weekly monitoring`, which stages to `bot/weekly-monitoring` and pushes
> Feishu directly. No workflow writes `bot/weekly-credit-sentiment` any more; that
> branch is a leftover frozen at 2026-07-29 and should not be read as current data.

## Validation

From repository root:

```powershell
python stability-monitor/scripts/score_v4_shadow.py --check-output
python -m unittest discover -s stability-monitor/scripts -p "test_*.py"
python -m unittest discover -s credit-tracker/sentiment-monitor -p "test_*.py"
node credit-tracker/dashboard/build_credit_html.mjs
node .github/scripts/validate_repo.mjs
```

## Next priorities

1. Integrate the owner's existing daily Indonesia-news Hooks into the future
   Feishu review adapter after the payload format is provided.
2. Accumulate at least eight weekly credit-sentiment observations, then replace
   the pilot week-on-week volume component with rolling median + MAD.
3. Replace V4 migration-anchor transforms with 24–36 months of raw histories.
4. Add YouTube comments and Kaskus forum/21 to the stability street-heat source pool.
5. Complete OJK new-portal parsing and the remaining P2P source gaps.

## Takeover prompt

```text
Take over: read AGENTS.md, CLAUDE.md and HANDOFF.md; inspect main and open PRs;
summarize the latest merged changes and pending review artifacts; then continue
the first unfinished priority without bypassing human confirmation.
```

## Operating notes

- Never commit keys, tokens, cookies or private account data.
- Scripts prepare review artifacts; only an explicit human approval may publish
  confirmed data. Routine observations are not code-review pull requests.
- The current local root `.git` metadata is unreliable. GitHub `main` and PR
  branches are the source of truth until a clean clone is made.
