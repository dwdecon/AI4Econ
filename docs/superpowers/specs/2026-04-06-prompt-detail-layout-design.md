# Prompt 详情页两栏布局设计

**日期：** 2026-04-06
**状态：** 已批准

---

## 背景

现有 prompt 详情页（`src/app/[locale]/prompts/[slug]/page.tsx`）使用单列 `ArticleLayout`，最大宽度 720px，信息密度低，元数据与内容混在一起。目标是重构为 PromptHub 风格的两栏布局：左侧主内容 + 右侧悬浮信息栏。

---

## 目标

- 左栏：标题、描述、作者、prompt 内容（自适应高度）、评论区
- 右栏：关于（最后更新、分类、标签）+ 统计（观看数、点赞数），sticky 悬浮
- 新增浏览计数功能（每次打开详情页 +1）

---

## 文件结构

```
src/
├── components/prompts/
│   └── PromptDetailLayout.tsx     ← 新建：两栏布局展示组件
├── app/[locale]/prompts/[slug]/
│   └── page.tsx                   ← 改造：数据获取 + 传 props 给 Layout
└── app/api/prompts/[id]/view/
    └── route.ts                   ← 新建：POST 接口，view_count +1
```

---

## 数据模型变更

CloudBase 使用 NoSQL（文档型数据库），无需迁移脚本。`view_count` 字段在首次写入时自动创建。

| 字段 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `view_count` | integer | 0 | 页面浏览次数 |

**兼容性处理：** 所有读取 `view_count` 的地方使用 `(promptData as any).view_count ?? 0`，确保旧记录（字段缺失）显示为 0。

---

## 组件边界（Client vs Server）

`PromptDetailLayout.tsx` 保持 `"use client"`，原因：
- 数据通过 `useEffect` 从 CloudBase 客户端 SDK 获取（现有模式）
- `LikeButton`、`CommentSection`、`CopyPromptButton` 均为客户端组件
- 浏览计数通过 `useEffect` + `useRef` 在首次挂载时触发

`page.tsx` 只做参数读取（`useParams`）和条件判断，同样保持 `"use client"`。

---

## 组件设计

### `PromptDetailLayout.tsx`

**Props：**
```ts
interface PromptDetailLayoutProps {
  prompt: {
    id: string;
    title: string;
    description: string | null;
    content: string;
    category: string;
    tags: string[];
    likeCount: number;
    viewCount: number;
    createdAt: string;
    author: { id: string; name: string; avatar: string | null };
  };
  comments: Comment[];
  liked: boolean;
  isLoggedIn: boolean;
}
```

**布局结构：**
```
<PageShell width="6xl">
  <div class="flex gap-8 items-start">
    <!-- 左栏 -->
    <div class="flex-1 min-w-0">
      <h1>{title}</h1>
      <p>{description}</p>
      <AuthorRow />          ← 头像 + 名字 + 链接
      <hr />
      <PromptContentBlock /> ← 无固定高度，min-h-[120px]，自适应
      <CommentSection />
    </div>

    <!-- 右栏 -->
    <aside class="w-64 shrink-0 sticky top-24 self-start">
      <AboutCard />          ← 最后更新、分类、标签
      <StatsCard />          ← 观看数 + LikeButton(star variant)
    </aside>
  </div>
</PageShell>
```

---

## 左栏详细设计

### 标题区
- `h1`：prompt title，大号加粗
- `p`：description，`text-[var(--color-text-secondary)]`
- 作者行：圆形头像（fallback 为名字首字母）+ 作者名，链接到 `/u/[id]`

### Prompt 内容块
- 外层卡片：圆角边框 `rounded-[18px]`，背景 `bg-[var(--color-bg-surface)]`
- header 行：左侧「Prompt」标签，右侧 `CopyPromptButton`
- 内容区：`min-h-[120px]`，无 max-height，`whitespace-pre-wrap break-words`，内容自动撑开
- 字体：`font-mono text-[13px] leading-6`

### 评论区
- 复用现有 `CommentSection` 组件，无改动

---

## 右栏详细设计

### 关于卡片
```
最后更新   2024-01-15
分类       Economics
标签       [badge] [badge] ...
```

### 统计卡片
- 观看数：眼睛图标 + `viewCount`（渲染为 `viewCount ?? 0`）
- 点赞：使用现有 `<LikeButton variant="star" targetType="PROMPT" targetId={id} ... />` 组件，无需修改

### Sticky 行为
- `position: sticky; top: 6rem`（24 = navbar 高度 + 间距）
- `self-start` 确保不拉伸高度
- 移动端：右栏折叠到内容下方，改为正常流布局

---

## 浏览计数 API

**路由：** `POST /api/prompts/[id]/view`

**逻辑：**
1. 从路由参数取 `id`
2. 对 `prompt` 表执行 `view_count + 1`（upsert 或 update）
3. 返回 `{ ok: true }`
4. 无需鉴权（匿名访问也计数）

**调用时机：** `PromptDetailLayout` 组件 `useEffect` 首次挂载时调用一次，使用 `useRef(false)` 标志防止 React StrictMode 双重调用。

**限流说明：** 页面刷新可重复计数，机器人流量不过滤。浏览数仅作参考展示用，精确限流超出本次范围。

---

## 响应式设计

| 断点 | 布局 |
|------|------|
| `lg`（1024px）及以上 | 两栏，右侧 sticky |
| `lg` 以下 | 单列，右栏卡片移到内容**下方**（仍可见，不隐藏）|

Tailwind 类示意：外层 `flex-col lg:flex-row`，右栏 `lg:sticky lg:top-24 lg:self-start`。

---

## 不在本次范围内

- 版本历史（History tab）
- Fork 功能
- 下载按钮样式改动（保持现有）
