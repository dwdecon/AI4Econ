# UX 优化设计：减少信息注意力压力

**日期：** 2026-05-11
**状态：** 已批准
**范围：** Prompt 列表卡片、分页组件、Skill 详情页 Header、Account 页导航、分类主题色统一

---

## 背景

现有界面在信息密度和注意力分配上存在可优化空间：列表卡片承载过多非关键信息、分页在数据量大时产生视觉噪音、详情页 Header 信息堆叠、Account 页导航嵌套过深、分类颜色映射分散维护。

本次优化聚焦"减少用户的信息注意力压力"，通过精简非必要元素、统一信息层级、降低交互深度来提升扫描效率和阅读体验。

---

## 设计决策

### 1. PromptShowcaseCard — 精简列表卡片

**问题：** 单张卡片包含分类 badge、作者头像/名字、标题、描述、220-320px 代码预览块、tags、点赞/浏览数。代码预览块在列表中占最大视觉面积，但用户此时处于"挑选"而非"阅读代码"阶段。

**方案：**
- 移除代码预览块（代码块保留在详情页）
- 保留：分类 badge、作者头像 + 名字、标题、描述、tags、点赞/浏览统计
- 布局从 masonry (`columns-1 xl:columns-2`) 改为 grid (`grid-cols-1 md:grid-cols-2`)，确保卡片高度一致

**文件变更：**
- `src/components/prompts/PromptShowcaseCard.tsx` — 移除代码预览相关 JSX
- `src/app/[locale]/prompts/page.tsx` — 卡片容器从 masonry 改为 grid

---

### 2. Pagination — 极简分页

**问题：** `Pagination` 组件通过 `Array.from({ length: totalPages })` 渲染全部页码按钮。100 条数据即产生 9 个圆形按钮，50 页即 50 个按钮，视觉噪音严重。

**方案：**
- 移除所有数字页码按钮
- 只保留：上一页、下一页、当前页码文字（如"第 5 / 50 页"）
- 无需窗口折叠逻辑，实现最简单

**文件变更：**
- `src/components/shared/Pagination.tsx` — 重写为极简模式

---

### 3. Skill 详情页 Header — 精简 + Sidebar 收纳

**问题：** Header 区域同时存在 category badge、workflowStage badge、tags（最多 3 个）、title、titleZh、description、author avatar + name、source repo link、views、likes、platform tags。首屏被元数据填满，真正的 Skill 内容（tutorial/skillMd）被推到折叠线以下。

**方案：**
- Header 只保留：category badge、title、titleZh、description、author avatar + name
- 从 Header 移除（Sidebar 已存在，无需重复展示）：
  - views / likes → 已在 Stats Card
  - category / tags / workflowStage / sourceRepo → 已在 About Card
- 新增移至 Sidebar：
  - platform tags → About Card（当前 Sidebar 无此字段）

**文件变更：**
- `src/app/[locale]/skills/[...slug]/page.tsx` — 精简 header JSX，移除重复元数据
- `src/components/skills/SkillSidebar.tsx` — About Card 中新增 platform 字段

---

### 4. Account 页导航 — 扁平化为 3 Tab

**问题：** 当前 4 个顶层 tab（基本信息 / 账号安全 / 我的内容 / 点赞与浏览），最后一个内含 likes/history 两个 sub-tab。找"浏览记录"需要点击两次。4 个 tab 在移动端拥挤。

**方案：**
- 顶层只留 3 个 tab：基本信息、账号安全、我的内容
- "我的内容"页内纵向分 3 个区块：
  1. 已发布（Prompts / Posts / Skills / Tools）
  2. 我的点赞
  3. 最近浏览
- 区块之间自然滚动，无锚点链接
- 移除所有 sub-tab 切换逻辑
- 空状态直接展示，无需点击即可感知

**文件变更：**
- `src/app/[locale]/account/page.tsx` — tab 定义从 4 个改为 3 个
- `src/components/account/LikesAndHistorySection.tsx` — 移除 sub-tab 切换，改为独立区块导出；或直接在 account page 中内联展示
- `src/components/account/MyContentSection.tsx` — 评估是否将点赞/浏览区块合并进来，或保持独立组件由 account page 组合

---

### 5. 分类主题色 — 统一映射

**问题：** Prompt、Skill、Tool 各自维护独立的 `CATEGORY_THEME`。同名分类颜色不一致，例如 "Writing" 在 Prompt/Tool 中为 emerald，在 Skill 中为 violet。用户无法建立"颜色 = 语义"的条件反射。

**方案：**
- 新建 `src/lib/category-theme.ts`，统一定义所有分类的颜色映射
- Prompt、Skill、Tool 的卡片和详情页均从该文件导入
- 保证同名分类（中英文）颜色一致

**文件变更：**
- 新建 `src/lib/category-theme.ts`
- `src/components/prompts/categoryTheme.ts` — 删除，迁移至统一文件
- `src/components/skills/SkillCard.tsx` — 导入统一主题
- `src/components/tools/ToolCard.tsx` — 导入统一主题
- `src/components/prompts/PromptShowcaseCard.tsx` — 导入统一主题
- `src/app/[locale]/skills/[...slug]/page.tsx` — 详情页 category badge 使用统一主题
- `src/components/prompts/PromptDetailLayout.tsx` — 详情页 category badge 使用统一主题

---

## 组件边界

所有变更均为展示层调整，不涉及：
- 数据库 schema 变更
- API 路由变更
- 认证逻辑变更
- 新增依赖包

---

## 响应式策略

| 问题 | 移动端影响 | 处理 |
|------|-----------|------|
| Prompt 卡片精简 | 正面 — 更少的垂直滚动 | 直接受益 |
| 极简分页 | 正面 — 按钮少不挤 | 直接受益 |
| Skill Header 精简 | 正面 — sidebar 在移动端下移，header 更短 | 直接受益 |
| Account 3 Tab | 正面 — 4→3 tab 不拥挤 | 直接受益 |

---

## 不在本次范围内

- Prompt 详情页布局（已有独立 spec：2026-04-06-prompt-detail-layout-design.md）
- 新增功能（搜索算法、推荐系统等）
- 动画效果调整（Reveal 组件等）
- 深色模式专项优化
