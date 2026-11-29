# UX 优化 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 减少用户信息注意力压力：精简 Prompt 列表卡片、极简分页、Skill Header 去重、Account 导航扁平化、统一分类主题色。

**Architecture：** 纯展示层调整，无后端变更。按组件边界拆分 6 个独立任务，每个任务可单独提交验证。

**Tech Stack：** Next.js App Router, React, TypeScript, Tailwind CSS v4, next-intl

---

## 文件结构

| 文件 | 操作 | 说明 |
|------|------|------|
| `src/lib/category-theme.ts` | 新建 | 统一分类颜色映射 |
| `src/components/prompts/categoryTheme.ts` | 删除 | 迁移至统一文件 |
| `src/components/prompts/PromptShowcaseCard.tsx` | 修改 | 移除代码预览块，使用统一主题 |
| `src/app/[locale]/prompts/page.tsx` | 修改 | masonry 改 grid |
| `src/components/shared/Pagination.tsx` | 修改 | 重写为极简分页 |
| `src/app/[locale]/skills/[...slug]/page.tsx` | 修改 | Header 移除重复元数据 |
| `src/components/skills/SkillSidebar.tsx` | 修改 | About Card 新增 platform |
| `src/app/[locale]/account/page.tsx` | 修改 | 4 Tab 改 3 Tab |
| `src/components/account/LikesAndHistorySection.tsx` | 修改 | 移除 sub-tab，导出独立区块 |
| `src/components/skills/SkillCard.tsx` | 修改 | 导入统一主题 |
| `src/components/tools/ToolCard.tsx` | 修改 | 导入统一主题 |
| `src/components/prompts/PromptDetailLayout.tsx` | 修改 | 详情页 category badge 使用统一主题 |

---

## Task 1: 统一分类主题色 — 新建 `src/lib/category-theme.ts`

**Files:**
- Create: `src/lib/category-theme.ts`
- Modify: `src/components/prompts/categoryTheme.ts`（后续 Task 6 删除）

**参考：** `src/components/prompts/categoryTheme.ts` 为基准，融合 Skill/Tool 的分类。

- [ ] **Step 1: 新建统一主题文件**

```ts
const CATEGORY_THEME: Record<string, string> = {
  // Prompt categories
  Research: "border-sky-300 bg-sky-100 text-sky-800",
  文献: "border-sky-300 bg-sky-100 text-sky-800",
  Writing: "border-emerald-300 bg-emerald-100 text-emerald-800",
  写作: "border-emerald-300 bg-emerald-100 text-emerald-800",
  Coding: "border-rose-300 bg-rose-100 text-rose-800",
  编程: "border-rose-300 bg-rose-100 text-rose-800",
  Analysis: "border-amber-300 bg-amber-100 text-amber-900",
  数据: "border-amber-300 bg-amber-100 text-amber-900",
  // Skill categories
  "Data Analysis": "border-sky-300 bg-sky-100 text-sky-800",
  Visualization: "border-emerald-300 bg-emerald-100 text-emerald-800",
  Automation: "border-amber-300 bg-amber-100 text-amber-900",
  "API Integration": "border-rose-300 bg-rose-100 text-rose-800",
  // Tool categories
  "AI Assistant": "border-purple-300 bg-purple-100 text-purple-800",
  "Reference Management": "border-blue-300 bg-blue-100 text-blue-800",
  Default: "border-[#d8cab3] bg-[#efe4d1] text-[#7f4a22]",
};

export function getCategoryTheme(category: string): string {
  return CATEGORY_THEME[category] ?? CATEGORY_THEME.Default;
}
```

- [ ] **Step 2: 验证 TypeScript 编译无报错**

Run: `npx tsc --noEmit --pretty`
Expected: 无错误（项目可能有既有警告，确认无新增错误即可）

- [ ] **Step 3: Commit**

```bash
git add src/lib/category-theme.ts
git commit -m "feat: add unified category theme library"
```

---

## Task 2: PromptShowcaseCard 精简 + masonry 改 grid

**Files:**
- Modify: `src/components/prompts/PromptShowcaseCard.tsx`
- Modify: `src/app/[locale]/prompts/page.tsx`

**前提：** Task 1 已完成（`src/lib/category-theme.ts` 存在）。

- [ ] **Step 1: 修改 PromptShowcaseCard — 移除代码预览块，使用统一主题**

在 `src/components/prompts/PromptShowcaseCard.tsx` 中：

1. 将 `import { getPromptCategoryTheme } from "./categoryTheme";` 改为 `import { getCategoryTheme } from "@/lib/category-theme";`
2. 将 `const categoryTheme = getPromptCategoryTheme(prompt.category);` 改为 `const categoryTheme = getCategoryTheme(prompt.category);`
3. **移除整个代码预览块**（从 `<div data-prevent-navigation="true" className={\`mt-5 ...\`}>` 开始到其对应的 `</div>` 结束）。保留 `CopyPromptButton` 导入（详情页仍用它），但卡片内不再渲染代码块。
4. 移除 `DEFAULT_SNIPPET`、`getSnippet` 函数（卡片内不再使用）。
5. 移除 `Code2` 导入（若卡片内无其他引用）。
6. 调整 card 的 `min-h`：当前 `min-h-[280px]` 可能因移除代码块而过矮，改为 `min-h-[200px]` 或保持由内容自然撑开。

预期修改后的卡片结构：
```tsx
<article ...>
  {/* Top: category + author */}
  <div className="flex items-start justify-between gap-4">
    <span className={...}>{prompt.category}</span>
    <AuthorBadge />
  </div>
  {/* Title */}
  <h3 ...>{prompt.title}</h3>
  {/* Description */}
  <p className="line-clamp-3">{prompt.description || DEFAULT_DESCRIPTION}</p>
  {/* Bottom: tags + stats */}
  <div className="mt-auto flex items-end justify-between ...">
    <Tags />
    <Stats />
  </div>
</article>
```

- [ ] **Step 2: 修改 prompts page — masonry 改 grid**

在 `src/app/[locale]/prompts/page.tsx` 中，找到卡片容器：

Old:
```tsx
<div className="columns-1 gap-5 xl:columns-2 [&>article]:mb-5">
```

New:
```tsx
<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
```

- [ ] **Step 3: 本地 dev server 验证**

Run: `npm run dev`（或项目对应的 dev 命令）
验证：
1. `/prompts` 页面卡片无代码预览块
2. 卡片以整齐 grid 排列（两列）
3. 分类 badge 颜色正常
4. 作者头像和名字保留

- [ ] **Step 4: Commit**

```bash
git add src/components/prompts/PromptShowcaseCard.tsx src/app/[locale]/prompts/page.tsx
git commit -m "feat: lean PromptShowcaseCard, switch to grid layout"
```

---

## Task 3: Pagination 重写为极简模式

**Files:**
- Modify: `src/components/shared/Pagination.tsx`

- [ ] **Step 1: 重写 Pagination 组件**

替换 `src/components/shared/Pagination.tsx` 全部内容：

```tsx
import { Link } from "@/i18n/navigation";

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  queryString = "",
}: {
  currentPage: number;
  totalPages: number;
  basePath: string;
  queryString?: string;
}) {
  if (totalPages <= 1) return null;

  const hasPreviousPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  function buildHref(page: number) {
    const params = new URLSearchParams(queryString);
    if (page <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  }

  const navLinkClass =
    "rounded-full border border-[var(--color-border-hover)] bg-[var(--color-bg-surface-strong)] px-4 py-1.5 text-center text-[14px] text-[var(--color-text-secondary)] transition-colors shadow-[var(--shadow-inset-button)] hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)]";
  const disabledNavClass =
    "cursor-not-allowed rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-1.5 text-center text-[14px] text-[var(--color-text-muted)] opacity-50 shadow-[var(--shadow-inset-button)]";

  return (
    <nav
      className="mt-12 flex items-center justify-center gap-4"
      aria-label="Pagination"
    >
      {hasPreviousPage ? (
        <Link href={buildHref(currentPage - 1)} className={navLinkClass}>
          上一页
        </Link>
      ) : (
        <span className={disabledNavClass} aria-disabled="true">
          上一页
        </span>
      )}

      <span className="text-sm text-[var(--color-text-secondary)]">
        第 {currentPage} / {totalPages} 页
      </span>

      {hasNextPage ? (
        <Link href={buildHref(currentPage + 1)} className={navLinkClass}>
          下一页
        </Link>
      ) : (
        <span className={disabledNavClass} aria-disabled="true">
          下一页
        </span>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: 验证所有使用 Pagination 的页面**

确认以下页面均能正常编译：
- `src/app/[locale]/prompts/page.tsx`
- `src/app/[locale]/skills/page.tsx`
- `src/app/[locale]/tools/page.tsx`
- `src/app/[locale]/community/page.tsx`

Run: `npx tsc --noEmit --pretty`
Expected: 无新增错误

- [ ] **Step 3: 本地验证分页行为**

在 `/prompts` 或其他列表页，确认：
1. 分页只显示"上一页 / 第 X / Y 页 / 下一页"
2. 第一页时"上一页"禁用
3. 最后一页时"下一页"禁用
4. 翻页后 URL 参数正确更新

- [ ] **Step 4: Commit**

```bash
git add src/components/shared/Pagination.tsx
git commit -m "feat: simplify pagination to prev/next with page counter"
```

---

## Task 4: Skill 详情页 Header 精简 + Sidebar 加 platform

**Files:**
- Modify: `src/app/[locale]/skills/[...slug]/page.tsx`
- Modify: `src/components/skills/SkillSidebar.tsx`

- [ ] **Step 1: 精简 Skill Detail Header**

在 `src/app/[locale]/skills/[...slug]/page.tsx` 中：

1. **移除 Header 中的 badges 行**：当前 category badge + workflowStage badge + tags 同时出现在 Header。保留 **仅 category badge**，移除 workflowStage badge 和 tags 行。
2. **移除 Header 中的 stats 行**：移除 views / likes 的展示（已在 Sidebar Stats Card）。
3. **移除 Header 中的 platform 行**：移除 platform tags 展示。
4. **移除 Header 中的 source repo link**：source repo 已在 Sidebar About Card，从 Header 移除。
5. **保留**：title、titleZh、description、author。

具体删除范围（参考当前代码行）：
- 删除 `workflowStage` badge 的 `<span>`（约 100-104 行）
- 删除 tags 的 map 渲染（约 105-115 行）
- 删除 Stats row 的 `<div className="mt-4 flex flex-wrap items-center gap-6 ...">` 及其内容（约 172-194 行）
- 删除 source repo link 行

- [ ] **Step 2: Sidebar About Card 新增 platform**

在 `src/components/skills/SkillSidebar.tsx` 中，About Card 的 `dl` 内，在 `sourceRepo` 之后（或 tags 之后）新增 platform 字段：

```tsx
{skill.platform && (
  <div>
    <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
      {t.platform}
    </dt>
    <dd className="flex flex-wrap gap-1">
      {skill.platform.split(",").map((p) => (
        <span
          key={p.trim()}
          className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-2 py-0.5 text-xs font-medium text-[var(--color-text-secondary)]"
        >
          {p.trim()}
        </span>
      ))}
    </dd>
  </div>
)}
```

- [ ] **Step 3: 本地验证 Skill 详情页**

访问 `/skills/[slug]`，确认：
1. Header 只有 category、title、titleZh、description、author
2. Sidebar About Card 显示 platform tags
3. views/likes 仍在 Sidebar Stats Card
4. category/tags/workflowStage/sourceRepo 仍在 Sidebar About Card

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/skills/[...slug]/page.tsx src/components/skills/SkillSidebar.tsx
git commit -m "feat: lean skill detail header, move platform to sidebar"
```

---

## Task 5: Account 页扁平化为 3 Tab

**Files:**
- Modify: `src/app/[locale]/account/page.tsx`
- Modify: `src/components/account/LikesAndHistorySection.tsx`

- [ ] **Step 1: 重构 LikesAndHistorySection — 移除 sub-tab，导出独立区块**

在 `src/components/account/LikesAndHistorySection.tsx` 中：

1. 移除 `SubTab` 类型和 `subTabs` 数组。
2. 移除 `subTab` state。
3. 将 `LikesTab` 和 `HistoryTab` 组件导出（添加 `export` 关键字）。
4. 保留 `recordBrowseHistory` 导出不变。
5. 默认导出改为一个简单包装或完全移除默认导出（由 `page.tsx` 直接导入 `LikesTab` 和 `HistoryTab`）。

简化后的结构示例：
```tsx
export function LikesTab({ userId, t }: { userId: string; t: I18nText }) { ... }
export function HistoryTab({ t }: { t: I18nText }) { ... }
export function recordBrowseHistory(...) { ... }

// 可选：保留默认导出兼容旧代码，或直接删除
export default function LikesAndHistorySection({ userId }: LikesAndHistorySectionProps) {
  // 如果其他地方仍引用默认导出，保留为简单组合
  const t = ...
  return (
    <div className="flex flex-col gap-8">
      <LikesTab userId={userId} t={t} />
      <HistoryTab t={t} />
    </div>
  );
}
```

**注意：** 如果默认导出不再被任何地方使用，可直接删除默认导出，只保留具名导出。

- [ ] **Step 2: 修改 Account page — 3 Tab + "我的内容"纵向展示**

在 `src/app/[locale]/account/page.tsx` 中：

1. tabs 数组从 4 个改为 3 个：
```tsx
const tabs: { id: Tab; label: string }[] = locale === "en"
  ? [
      { id: "profile", label: "Profile" },
      { id: "security", label: "Security" },
      { id: "content", label: "My Content" },
    ]
  : [
      { id: "profile", label: "基本信息" },
      { id: "security", label: "账号安全" },
      { id: "content", label: "我的内容" },
    ];
```

2. `type Tab` 从 `"profile" | "security" | "content" | "activity"` 改为 `"profile" | "security" | "content"`。

3. tab content 渲染改为：
```tsx
{activeTab === "content" && userId && (
  <div className="flex flex-col gap-8">
    <MyContentSection userId={userId} />
    <LikesAndHistorySection userId={userId} />
  </div>
)}
```

同时修改 `LikesAndHistorySection` 的默认导出为纵向排列（无 sub-tab），保留默认导出签名不变，侵入性最小。

- [ ] **Step 3: 本地验证 Account 页**

1. `/account` 页面只有 3 个 tab
2. "我的内容" tab 纵向展示：已发布列表 → 点赞列表 → 浏览记录
3. 空状态直接可见，无需点击
4. 无 sub-tab 切换

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/account/page.tsx src/components/account/LikesAndHistorySection.tsx
git commit -m "feat: flatten account tabs to 3, remove sub-tab nesting"
```

---

## Task 6: 迁移所有组件使用统一分类主题

**Files:**
- Modify: `src/components/skills/SkillCard.tsx`
- Modify: `src/components/tools/ToolCard.tsx`
- Modify: `src/app/[locale]/skills/[...slug]/page.tsx`
- Modify: `src/components/prompts/PromptDetailLayout.tsx`
- Delete: `src/components/prompts/categoryTheme.ts`

**前提：** Task 1 已完成。

- [ ] **Step 1: SkillCard 使用统一主题**

在 `src/components/skills/SkillCard.tsx` 中：
1. 删除本地 `CATEGORY_THEME` 对象。
2. 添加 `import { getCategoryTheme } from "@/lib/category-theme";`
3. 将 `CATEGORY_THEME[skill.category] || CATEGORY_THEME.Default` 改为 `getCategoryTheme(skill.category)`。

- [ ] **Step 2: ToolCard 使用统一主题**

在 `src/components/tools/ToolCard.tsx` 中：
1. 删除本地 `CATEGORY_THEME` 对象。
2. 添加 `import { getCategoryTheme } from "@/lib/category-theme";`
3. 将 `CATEGORY_THEME[tool.category] || CATEGORY_THEME.Default` 改为 `getCategoryTheme(tool.category)`。

- [ ] **Step 3: Skill Detail page category badge 使用统一主题**

在 `src/app/[locale]/skills/[...slug]/page.tsx` 中：
1. 添加 `import { getCategoryTheme } from "@/lib/category-theme";`
2. 将 header 中内联的 category badge className（当前为硬编码的 `border-[var(--color-border)] bg-[var(--color-bg-surface-strong)] ...`）改为 `getCategoryTheme(skill.category)`。

**注意：** 当前 Skill detail 的 category badge 使用的是中性样式（非彩色），改为统一主题后会获得彩色 badge。这是预期行为，与 Prompt 详情页一致。

- [ ] **Step 4: PromptDetailLayout category badge 使用统一主题**

在 `src/components/prompts/PromptDetailLayout.tsx` 中：
1. 添加 `import { getCategoryTheme } from "@/lib/category-theme";`
2. 将内联的 `prompt.category === "Research" || prompt.category === "文献" ? ...` 条件 className 改为 `getCategoryTheme(prompt.category)`。

- [ ] **Step 5: 删除旧的 Prompt categoryTheme 文件**

```bash
git rm src/components/prompts/categoryTheme.ts
```

确认 `PromptShowcaseCard.tsx` 已在 Task 2 中迁移至统一主题。

- [ ] **Step 6: TypeScript 编译验证**

Run: `npx tsc --noEmit --pretty`
Expected: 无新增错误（`categoryTheme.ts` 删除后，确认无残留导入）

- [ ] **Step 7: 本地验证分类颜色一致性**

访问以下页面，确认同名分类颜色一致：
1. `/prompts` — Prompt 卡片分类 badge 颜色正常
2. `/skills` — Skill 卡片分类 badge 颜色与 Prompt 对应分类一致
3. `/tools` — Tool 卡片分类 badge 颜色与 Prompt 对应分类一致
4. `/prompts/[slug]` — 详情页 category badge 颜色正常
5. `/skills/[slug]` — 详情页 category badge 颜色正常

- [ ] **Step 8: Commit**

```bash
git add src/components/skills/SkillCard.tsx src/components/tools/ToolCard.tsx src/app/[locale]/skills/[...slug]/page.tsx src/components/prompts/PromptDetailLayout.tsx src/components/prompts/categoryTheme.ts
git commit -m "refactor: unify category theme across prompts, skills, tools"
```

---

## 验证清单（全部任务完成后）

- [ ] `/prompts` 列表卡片无代码预览，grid 两列整齐
- [ ] `/prompts` 分页为"上一页 / 第 X / Y 页 / 下一页"
- [ ] `/skills/[slug]` Header 精简，views/likes/platform 在 sidebar
- [ ] `/account` 只有 3 个 tab，"我的内容"纵向展示已发布/点赞/浏览
- [ ] Prompt/Skill/Tool 同名分类颜色一致
- [ ] `npm run build` 成功（或 `next build`）
