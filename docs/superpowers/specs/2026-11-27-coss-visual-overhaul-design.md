# EconAgora 前端视觉重构与体验止血设计规格书（coss UI × 学术刊物风）

- **日期**：2026-11-27
- **策略路线**：方案 1 —— 自底向上、分批迁移（先立 Token 与 coss 基础组件地基，再抽共享业务骨架，最后分四批替换全站 22 个页面，不改数据库表结构，为后续三库合一预留接口）
- **参考基准**：`docs/EconAgora 现状审阅与下一步计划.pdf` + `@coss/ui`（Base UI + Tailwind CSS v4 设计变量体系）

---

## 1. 设计 Token（方案 C：暖白纸面 + 墨蓝品牌色）

全部写入 `src/app/globals.css` 的 coss / shadcn 兼容变量体系，强制浅色（`defaultTheme="light"`，`enableSystem={false}`），组件内严禁硬编码色值：

- **中性骨架**
  - `--background`: `#f8f6f1`（暖白纸面底色）
  - `--card` / `--popover`: `#fdfcf9`（卡片与浮层）
  - `--foreground` / `--primary`: `#171717`（正文与主按钮黑胶囊，`--primary-foreground: #fafaf8`）
  - `--muted-foreground`: `#6b6862`（次要文字，对比度 5.1:1 满足 WCAG AA）
  - `--border`: `rgba(0, 0, 0, 0.08)`；`--input`: `rgba(0, 0, 0, 0.10)`
  - `--muted` / `--accent`: `rgba(0, 0, 0, 0.04)`（coss 悬停与浅填充底色）
- **品牌色与语义状态色**
  - `--brand`: `#1f3a5f`（墨蓝 —— 仅用于赫利俄斯日冕 Logo、文字链接、「免安装」徽章、单选选中态、焦点环与样张图表主色）
  - `--brand-soft`: `rgba(31, 58, 95, 0.07)`
  - `--success`: `#2f7a5b`；`--warning`: `#a86a12`；`--destructive`: `#b42318`
- **六个研究阶段专属色（四浅两深，仅用于阶段兜底封面与首页阶段入口）**
  1. `01 选题`：底 `#ece4d3` / 字 `#4a3a1c`
  2. `02 文献`：底 `#dfe5dc` / 字 `#2a3b2a`
  3. `03 数据`：底 `#dde3ea` / 字 `#22324a`
  4. `04 实证分析`：底 `#1f3a5f` / 字 `#f4f1ea`（深）
  5. `05 写作`（合并原「展示」）：底 `#eadcd8` / 字 `#4d2420`
  6. `06 投稿与审稿`：底 `#2b2b2a` / 字 `#efece5`（深）
- **字体体系（`next/font` 自托管，移除 `Sora`）**
  - `--font-heading`：`Source Serif 4` + `Noto Serif SC`（展示标题 44px/900、页标题 30px/700、小节标题 22px/700）
  - `--font-sans`：`Inter` + `Noto Sans SC`（卡片标题 16px/500、正文 16px/1.7 行高，每行约 40 字）
  - `--font-mono`：`IBM Plex Mono`（命令行与代码片段 13px/1.6）
- **圆角、阴影与动效**
  - 动作控件（按钮、搜索框、分段排序、徽章）：胶囊 `999px`；表单输入框 `8px`；卡片与封面 `12px`；弹窗/抽屉 `16px`。
  - 三档轻量阴影：卡片 `0 1px 0 rgba(0,0,0,.04)`；封面样张 `0 1px 0 rgba(0,0,0,.04), 0 8px 24px -12px rgba(0,0,0,.18)`；浮层 `0 0 0 1px rgba(0,0,0,.08), 0 16px 40px -12px rgba(0,0,0,.22)`。
  - 悬停零位移（仅边框加深 150ms），尊重 `prefers-reduced-motion`。

---

## 2. 三层组件架构

1. **第一层：`src/components/ui/`（coss / Base UI 原语）**
   - `button`、`toggle-group`、`kbd`、`tooltip`、`input`、`textarea`、`checkbox`、`select`、`field`、`badge`、`card`、`separator`、`avatar`、`skeleton`、`empty`、`tabs`、`pagination`、`breadcrumb`、`accordion`、`menu`、`dialog`、`sheet`、`command`、`toast`。
2. **第二层：业务共享组件**
   - `src/components/layout/`：`SiteHeader`（赫利俄斯 `BrandMark` + 中文导航「提示词 · 技能 · 开源工具 · 博客 · 关于」+ `⌘K` Command 搜索框 + 语言切换 + 登录态）、`SiteFooter`、`PageShell`。
   - `src/components/tool/`：统一 `ToolCard`、`ToolCover`、`InstallButton`、`CopyButton`（带 Toast「已复制 ✓」），并将原 `SkillCard.tsx` 中的 10 类手写样张拆分为 `src/components/tool/plates/*` 独立模块，完整复用 `src/lib/skill-schematics.ts` 数据。
   - `src/components/library/`：`FilterSidebar`（可折叠，折叠后 4 列变 5 列；每组单选圆点 + 数量统计）、`LibraryHeader`、`ToolGrid`、`MobileFilterSheet`。
   - `src/components/detail/`：`DetailLayout`（三库共用的服务端详情骨架）、`PromptVariablePlayground`（自动提取 `{{变量}}` 生成填空框）、`DomesticModelLauncher`（中文站优先 DeepSeek / Kimi / 豆包，英文站优先 ChatGPT / Claude）、`DataSafetyNotice`、`Prose`。
   - `src/components/home/`：`HomeHero`、`StageEntries`、`FeaturedToolsTabs`、`OnboardingSteps`、`LatestArticles`、`HomeFaq`。
3. **第三层：清理下线**
   - 移除开发者装饰与失实模块：`HeroHalo`、`HaloOverlay`、`HaloReveal`、`PartnerMarquee`、`StatsBar`、`Testimonials`、`ManifestoSection`、`ModulesShowcase`、`FeaturesGrid`、`Reveal`、`SmoothScrollProvider`。

---

## 3. 工具卡片与双轨封面规则

- **两步封面决策**：
  1. 若存在人工精选样张（`skill-schematics.ts` 约 80 个精选技能或真实内嵌图），渲染 `16:10` 纸面样张（三线表、事件研究图、Stata/R 代码、审稿回复文书等）。
  2. 其余所有条目（含未手写样张的技能、全部提示词、全部开源工具）统一渲染**阶段排版封面**：阶段底色 + 思源宋体平衡换行大标题 + 右上角真实英文标识/仓库名 + 底部阶段编号与名称。原自动抽取的碎片目录树/便签移入详情页作为补充示例。
- **卡片信息收敛**：左上角标「免安装」（提示词，墨蓝描边）或「需安装」（技能/开源工具，中性灰）；右上角仅精选条目显示黑底「精选」；桌面悬停右下角浮现快捷动作（「一键安装」/「复制」/「查看仓库」）；默认隐藏所有浏览数与点赞数（通过统一开关 `SHOW_ENGAGEMENT_COUNTS = false` 控制）。

---

## 4. 列表页布局（三库统一）

- 提示词（`/prompts`）、技能（`/skills`）、开源工具（`/tools`）共用同一套「顶栏 + 左侧可折叠单选筛选栏 + 右侧宋体页头/分段排序 + 库内搜索与已选条件胶囊 + 四列网格（24 条/页）+ 页码分页（含禁用态上一页与明确的下一页 FIX-12）」。
- 移动端收敛为「筛选 · N」底部抽屉（底部主按钮实时显示「查看 X 个结果」）与「排序」下拉菜单。
- 空状态明确提示无结果的筛选组合，并提供「清除筛选」「跨库查找」「按阶段浏览」三个出口。

---

## 5. 首页策略（`/`）：保留暗色视觉骨架 + 信任与真实数据精修

经产品确认，**首页保留现有暗色剧院感视觉设计**（`bg-black`、`HeroHalo` 暖金橙光晕舞台、滚动渐显毛玻璃 `Navbar`、`ManifestoSection`、`FeaturesGrid`、`CTASection` 及暗色页脚），从而与内页暖白 `#f8f6f1` 工作台形成「暗色品牌首屏 → 浅色沉浸研究台」的节奏；不推倒重做为米白首页，仅做以下外科手术式精修：

1. **修复数字矛盾与不可信模块（FIX-01 / 02 / 03）**：下线暂无真实背书的 `Testimonials` 与含失效占位项 `Latest Agent` 的 `PartnerMarquee`；将首屏第 4 项 `2+ 研究者` 替换为静态结构指标 `6 大研究阶段全覆盖`，其余三项严格展示数据库真实发布条数，清除全站 `500+` 矛盾表述。
2. **清理模板与开发标记（FIX-06 / FIX-17 / I18N-02）**：移除 `FeaturesGrid` 中的 `[MOD-01]`/`[MOD-02]`/`[MOD-03]` 与 `STABLE_RELEASE_V1.0` 开发角标；修复英文主标题 `ResearchInfrastructure` 拼写空格；英文站精选展示过滤纯中文条目。
3. **统一 FAQ 口径与真实跳转（FIX-07 / FIX-08）**：中英文 FAQ 收费回答统一为「内测期间全部免费」；将顶部「关于」从失效 `#about` 锚点改为独立 `/about` 页面；FAQ 交互按钮唤起全站 `⌘K` 快捷搜索面板，取代 `window.alert`。

---

## 6. 详情页与其余 15 个页面的迁移及验收标准

1. **三库详情页全面 SSR 化（SEO-07 / PAGE-04）**：
   - 将 `/prompts/[slug]/page.tsx` 从 `"use client"` 重构为 async Server Component，在服务端通过 `serverDb` 直查提示词与作者信息（未注册作者仅显示纯文本署名，杜绝 `/u/null` 死链 FIX-09）。
   - 提示词详情页新增 `PromptVariablePlayground`（自动识别 `{{变量}}` 生成上方填空输入框，实时替换预览并一键复制）与国内模型优先跳转栏（中文站：DeepSeek、Kimi；英文站：ChatGPT、Claude）。
   - 所有详情页底部附带针对性的数据安全与审稿保密提示。
2. **关于与合规静态页（FIX-08 / OPS-01）**：
   - 新增 `/[locale]/about`、`/[locale]/terms`、`/[locale]/privacy` 三个服务端页面，彻底消除 `#about` 空锚点；在页脚与注册表单底部挂载《用户协议》与《隐私政策》。
3. **博客、社区、认证与个人中心**：
   - **博客（`/blog`、`/series`、`/articles`）**：移除「每周更新」「每日精选」失实承诺并隐藏空专栏；修复置顶与日期排序；文章底部新增周报邮箱订阅卡片。
   - **社区（`/community`）**：列表页改为服务端直出（消除「加载中...」）；`/community/new` 未登录服务端 `redirect` 至登录页；页脚隐藏半成品「发起讨论 / 发布资产」入口（FIX-05）。
   - **登录/注册/账号（`/auth/*`、`/account`、`/u/[id]`）**：全面接入 coss 表单原语与中文文案（消除 `Create account` 等残留英文 I18N-01），登录/注册页顶栏隐藏自指按钮（FIX-14）。
4. **全站独立 Metadata（SEO-01）与错字清理（FIX-17）**：
   - 为全部 22 个路由补齐按语言区分的 `generateMetadata`，中文站使用中文标题与描述，英文站修正为 `for Economists`；修正「中译英」「Research Infrastructure」等文案细节。

---

## 分批实施顺序（每批本地 3000 端口可独立验收）

- **Batch 1（视觉与组件地基）**：接入自托管字体、写入 `globals.css` 方案 C 变量、落位 `src/components/ui/` 核心 coss 原语、完成中文 `SiteHeader`（含 `⌘K` 搜索面板）与 `SiteFooter` 及 `/about` `/terms` `/privacy`。
- **Batch 2（统一卡片与三库列表页）**：拆分 `tool/plates/*`、构建 `ToolCard` / `ToolCover` / `FilterSidebar`、完成 `/skills`、`/prompts`、`/tools` 三个列表页与分页修复。
- **Batch 3（三库 SSR 详情页）**：完成 `DetailLayout`、提示词 SSR 改造、`{{变量}}` 填空器、国内模型优先打开栏、数据安全提示。
- **Batch 4（新首页与其余页面收口）**：上线新首页 `/`，完成博客排序与订阅框、社区 SSR 与权限守卫、登录注册中文化、全站 `generateMetadata` 独立标题与自动化测试回归。
