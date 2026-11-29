# Prompt 详情页两栏布局 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将 prompt 详情页从单列 ArticleLayout 重构为左栏主内容 + 右栏悬浮信息的两栏布局，并新增浏览计数功能。

**Architecture:** 新建 `PromptDetailLayout` 组件承载两栏 UI；`page.tsx` 和 `DbPromptDetail` 均保持 `"use client"`，数据通过 `useEffect` + CloudBase 客户端 SDK 获取，成功后传给 `PromptDetailLayout` 渲染。新建 `/api/prompts/[id]/view` API 路由复用 `incrementNumericCounter` 完成浏览计数。

**Tech Stack:** Next.js App Router (client components), Tailwind CSS v4, CloudBase NoSQL (`db` client), CloudBase server SDK (`serverDb` + `incrementNumericCounter`)

---

## File Map

| 操作 | 文件路径 | 职责 |
|------|----------|------|
| 新建 | `src/app/api/prompts/[id]/view/route.ts` | POST 接口，view_count +1 |
| 新建 | `src/components/prompts/PromptDetailLayout.tsx` | 两栏布局展示组件 |
| 修改 | `src/app/[locale]/prompts/[slug]/page.tsx` | 数据获取层，使用 PromptDetailLayout |

---

## Task 1: 新建浏览计数 API 路由

**Files:**
- Create: `src/app/api/prompts/[id]/view/route.ts`

参考 `src/app/api/prompts/[id]/download/route.ts` 的模式：使用 `serverDb` + `incrementNumericCounter`。

- [ ] **Step 1: 创建 API 路由文件**

创建 `src/app/api/prompts/[id]/view/route.ts`，内容如下：

```ts
import { NextRequest, NextResponse } from "next/server";
import { incrementNumericCounter } from "@/lib/rdb-counters";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: "Missing prompt ID." }, { status: 400 });
    }

    const counterUpdate = await incrementNumericCounter("prompt", id, "view_count", 1);
    if (counterUpdate.error) {
      console.error("Failed to increment view count:", counterUpdate.error);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to increment view count:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
```

- [ ] **Step 2: 手动验证路由可达**

在浏览器或终端执行（替换 `<id>` 为任意有效 prompt ID）：
```bash
curl -X POST http://localhost:3000/api/prompts/<id>/view
```
期望响应：`{"ok":true}`

- [ ] **Step 3: 确认 view_count 字段已写入数据库**

在 CloudBase 控制台查看该 prompt 文档，确认 `view_count` 字段存在且值增加了 1。旧记录若无此字段，`incrementNumericCounter` 内部 `readCounterValue` 会返回 0，首次写入后字段自动创建。

- [ ] **Step 4: Commit**

```bash
git add src/app/api/prompts/[id]/view/route.ts
git commit -m "feat: add POST /api/prompts/[id]/view for view count"
```

---

## Task 2: 新建 PromptDetailLayout 组件

**Files:**
- Create: `src/components/prompts/PromptDetailLayout.tsx`

该组件是纯展示层，接收已获取好的数据作为 props，不做任何数据请求（除了浏览计数触发）。

- [ ] **Step 1: 创建组件文件**

创建 `src/components/prompts/PromptDetailLayout.tsx`：

```tsx
"use client";

import { useEffect, useRef } from "react";
import { Eye } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import CopyPromptButton from "@/components/prompts/CopyPromptButton";
import LikeButton from "@/components/shared/LikeButton";
import CommentSection from "@/components/shared/CommentSection";
import TagBadge from "@/components/shared/TagBadge";

interface Prompt {
  id: string;
  title: string;
  description: string | null;
  content: string;
  category: string;
  tags: string[];
  likeCount: number;
  viewCount: number;
  updatedAt: string;   // 优先使用 updated_at，fallback 到 created_at
  author: { id: string; name: string; avatar: string | null };
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  is_agent_comment: boolean;
  user_id: string;
  author: { id: string; name: string; avatar: string | null };
  replies?: Comment[];
}

interface PromptDetailLayoutProps {
  prompt: Prompt;
  comments: Comment[];
  liked: boolean;
  isLoggedIn: boolean;
  locale: string;
}

export default function PromptDetailLayout({
  prompt,
  comments,
  liked,
  isLoggedIn,
  locale,
}: PromptDetailLayoutProps) {
  const viewTracked = useRef(false);

  // 依赖 [prompt.id]：prompt 切换时重新计数。
  // useRef 在 React 18 Strict Mode 双重挂载时会被重置，导致开发环境每次页面加载
  // 触发两次 POST——属于预期行为，生产环境不会发生。
  useEffect(() => {
    if (viewTracked.current) return;
    viewTracked.current = true;
    fetch(`/api/prompts/${prompt.id}/view`, { method: "POST" }).catch(() => {});
  }, [prompt.id]);

  const copyLabel = locale === "en" ? "Copy" : "复制";
  const copiedLabel = locale === "en" ? "Copied" : "已复制";
  const initials = prompt.author.name.charAt(0).toUpperCase();
  const formattedDate = new Date(prompt.updatedAt).toLocaleDateString(
    locale === "en" ? "en-US" : "zh-CN",
    { year: "numeric", month: "short", day: "numeric" },
  );

  return (
    <PageShell width="6xl" className="pb-20">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* ── 左栏 ── */}
        <div className="min-w-0 flex-1">
          {/* 标题区 */}
          <span className="font-mono text-xs text-primary">{prompt.category}</span>
          <h1 className="mt-2 text-2xl font-bold text-[var(--color-text-primary)]">
            {prompt.title}
          </h1>
          {prompt.description && (
            <p className="mt-2 text-[var(--color-text-secondary)]">{prompt.description}</p>
          )}

          {/* 作者 */}
          <div className="mt-4 flex items-center gap-2">
            <Link
              href={`/u/${prompt.author.id}`}
              className="flex items-center gap-2 transition hover:opacity-80"
            >
              {prompt.author.avatar ? (
                <img
                  src={prompt.author.avatar}
                  alt={prompt.author.name}
                  className="h-7 w-7 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
                  {initials}
                </div>
              )}
              <span className="text-sm font-medium text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)]">
                {prompt.author.name}
              </span>
            </Link>
          </div>

          <hr className="my-6 border-[var(--color-border)]" />

          {/* Prompt 内容块 */}
          <div className="overflow-hidden rounded-[18px] border border-[var(--color-border)] bg-[var(--color-bg-surface)]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] px-4 py-3">
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                Prompt
              </span>
              <CopyPromptButton
                content={prompt.content}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
                stopPropagation={false}
              />
            </div>
            <div className="px-4 py-4">
              <pre className="min-h-[120px] whitespace-pre-wrap break-words font-mono text-[13px] leading-6 text-[var(--color-text-primary)]">
                {prompt.content}
              </pre>
            </div>
          </div>

          {/* 评论区 */}
          <CommentSection
            targetType="PROMPT"
            targetId={prompt.id}
            comments={comments}
            isLoggedIn={isLoggedIn}
          />
        </div>

        {/* ── 右侧边栏 ── */}
        <aside className="flex w-full flex-col gap-4 lg:w-64 lg:shrink-0 lg:self-start lg:sticky lg:top-24">
          {/* 关于卡片 */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <h3 className="mb-3 text-sm font-semibold text-[var(--color-text-primary)]">
              {locale === "en" ? "About" : "关于"}
            </h3>
            <dl className="flex flex-col gap-3 text-sm">
              <div>
                <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                  {locale === "en" ? "Last updated" : "最后更新"}
                </dt>
                <dd className="text-[var(--color-text-primary)]">{formattedDate}</dd>
              </div>
              <div>
                <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                  {locale === "en" ? "Category" : "分类"}
                </dt>
                <dd className="font-mono text-xs text-primary">{prompt.category}</dd>
              </div>
              {prompt.tags.length > 0 && (
                <div>
                  <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                    {locale === "en" ? "Tags" : "标签"}
                  </dt>
                  <dd className="flex flex-wrap gap-1">
                    {prompt.tags.map((tag) => (
                      <TagBadge key={tag} tag={tag} />
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* 统计卡片 */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <h3 className="mb-3 text-sm font-semibold text-[var(--color-text-primary)]">
              {locale === "en" ? "Statistics" : "统计"}
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                <Eye className="h-4 w-4 shrink-0" />
                <span>{locale === "en" ? "Views" : "观看"}</span>
                <span className="ml-auto font-medium text-[var(--color-text-primary)]">
                  {(prompt.viewCount ?? 0).toLocaleString()}
                </span>
              </div>
              <LikeButton
                targetType="PROMPT"
                targetId={prompt.id}
                likeCount={prompt.likeCount}
                liked={liked}
                variant="star"
              />
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
```

- [ ] **Step 2: 确认 TypeScript 无报错**

```bash
cd E:/BaiduSyncdisk/01project/EconAgora/AI4Econ && npx tsc --noEmit 2>&1 | head -30
```

期望：无报错，或仅有与本次改动无关的已有报错。

- [ ] **Step 3: Commit**

```bash
git add src/components/prompts/PromptDetailLayout.tsx
git commit -m "feat: add PromptDetailLayout two-column component"
```

---

## Task 3: 重构 page.tsx 使用 PromptDetailLayout

**Files:**
- Modify: `src/app/[locale]/prompts/[slug]/page.tsx`

**架构说明：** `page.tsx` 和 `DbPromptDetail` 均保持 `"use client"`，数据在 `DbPromptDetail` 的 `useEffect` 中通过 CloudBase 客户端 SDK 异步获取。本次改动是：将 `DbPromptDetail` 成功分支的 return 内容（原来是一大块 JSX）替换为 `<PromptDetailLayout ... />`，其余加载/缺失状态仍用 `ArticleLayout`（窄布局，有意为之——加载/错误状态不需要两栏结构）。

主要改动：
1. `Prompt` 接口增加 `viewCount` 和 `updatedAt` 字段（删除 `createdAt`）
2. `setPrompt` 映射中读取 `view_count ?? 0` 和 `updated_at ?? created_at`
3. `DbPromptDetail` 成功分支 return 改为 `<PromptDetailLayout />`
4. 删除原有的标题、作者、内容块、LikeButton、download 链接等 JSX（已移入 Layout）

- [ ] **Step 1: 更新 page.tsx**

将 `src/app/[locale]/prompts/[slug]/page.tsx` 替换为以下内容：

```tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getShowcaseArticle } from "@/components/landing/content";
import { db, getSessionUser } from "@/lib/cloudbase";
import { normalizeTags } from "@/lib/rdb-utils";
import TagBadge from "@/components/shared/TagBadge";
import ArticleLayout from "@/components/shared/ArticleLayout";
import PromptDetailLayout from "@/components/prompts/PromptDetailLayout";

/* ── Types ─────────────────────────────────────────────── */

interface Prompt {
  id: string;
  title: string;
  description: string | null;
  content: string;
  category: string;
  tags: string[];
  likeCount: number;
  viewCount: number;
  updatedAt: string;   // updated_at，fallback 到 created_at
  author: { id: string; name: string; avatar: string | null };
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  is_agent_comment: boolean;
  user_id: string;
  author: { id: string; name: string; avatar: string | null };
  replies?: Comment[];
}

/* ── Page ──────────────────────────────────────────────── */

export default function PromptDetailPage() {
  const { slug, locale } = useParams<{ slug: string; locale: string }>();

  /* 1. Static showcase article (instant, no DB) */
  const staticArticle = getShowcaseArticle(slug, locale);
  if (staticArticle) {
    return (
      <ArticleLayout>
        <div className="mb-4 flex flex-wrap gap-2">
          {staticArticle.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        <div dangerouslySetInnerHTML={{ __html: staticArticle.articleContent }} />
      </ArticleLayout>
    );
  }

  /* 2. DB-backed prompt */
  return <DbPromptDetail id={slug} locale={locale} />;
}

/* ── DB detail ─────────────────────────────────────────── */

function DbPromptDetail({ id, locale }: { id: string; locale: string }) {
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [liked, setLiked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setMissing(false);

      try {
        const { data: promptData, error: promptError } = await db
          .from("prompt")
          .select("*")
          .eq("_id", id)
          .single();

        if (cancelled) return;
        if (promptError || !promptData) {
          setPrompt(null);
          setComments([]);
          setMissing(true);
          return;
        }

        const { data: authorData } = await db
          .from("user_profile")
          .select("cloudbase_uid, name, avatar")
          .eq("cloudbase_uid", (promptData as any).author_id)
          .single();

        const author = authorData
          ? {
              id: (authorData as any).cloudbase_uid,
              name: (authorData as any).name,
              avatar: (authorData as any).avatar,
            }
          : {
              id: (promptData as any).author_id,
              name: "Public Resource",
              avatar: null,
            };

        setPrompt({
          id: (promptData as any)._id,
          title: (promptData as any).title,
          description: (promptData as any).description,
          content: (promptData as any).content,
          category: (promptData as any).category,
          tags: normalizeTags((promptData as any).tags),
          likeCount: (promptData as any).like_count ?? 0,
          viewCount: (promptData as any).view_count ?? 0,
          // updated_at 优先；旧记录若无此字段则退回 created_at
          updatedAt: (promptData as any).updated_at ?? (promptData as any).created_at,
          author,
        });

        const sessionUser = await getSessionUser();
        if (cancelled) return;
        setIsLoggedIn(Boolean(sessionUser));

        if (sessionUser) {
          const { data: likeData } = await db
            .from("user_like")
            .select("_id")
            .eq("user_id", sessionUser.id)
            .eq("target_type", "PROMPT")
            .eq("target_id", id)
            .single();

          if (!cancelled) setLiked(Boolean(likeData));
        } else {
          setLiked(false);
        }

        const { data: commentRows } = await db
          .from("comment")
          .select("*")
          .eq("target_type", "PROMPT")
          .eq("target_id", id)
          .order("created_at", { ascending: true });

        const commentList = (commentRows as any[]) || [];
        if (commentList.length === 0) {
          if (!cancelled) setComments([]);
          return;
        }

        const authorIds = Array.from(
          new Set(commentList.map((c) => String(c.author_id))),
        );
        const authorMap: Record<
          string,
          { id: string; name: string; avatar: string | null }
        > = {};

        if (authorIds.length > 0) {
          const { data: profiles } = await db
            .from("user_profile")
            .select("cloudbase_uid, name, avatar")
            .in("cloudbase_uid", authorIds);

          for (const p of (profiles as any[]) || []) {
            authorMap[p.cloudbase_uid] = {
              id: p.cloudbase_uid,
              name: p.name,
              avatar: p.avatar,
            };
          }
        }

        if (cancelled) return;

        const commentMap: Record<string, Comment> = {};
        const rootComments: Comment[] = [];

        for (const c of commentList) {
          commentMap[c._id] = {
            id: c._id,
            content: c.content,
            created_at: c.created_at,
            is_agent_comment: c.is_agent_comment ?? false,
            user_id: c.author_id,
            author: authorMap[c.author_id] ?? {
              id: c.author_id,
              name: "Public Resource",
              avatar: null,
            },
            replies: [],
          };
        }

        for (const c of commentList) {
          if (c.parent_id && commentMap[c.parent_id]) {
            commentMap[c.parent_id].replies!.push(commentMap[c._id]);
          } else {
            rootComments.push(commentMap[c._id]);
          }
        }

        setComments(rootComments);
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to fetch prompt:", error);
          setMissing(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <ArticleLayout>
        <p className="py-20 text-center text-gray-text">Loading prompt...</p>
      </ArticleLayout>
    );
  }

  if (missing || !prompt) {
    return (
      <ArticleLayout>
        <p className="py-20 text-center text-gray-text">Prompt not found.</p>
      </ArticleLayout>
    );
  }

  return (
    <PromptDetailLayout
      prompt={prompt}
      comments={comments}
      liked={liked}
      isLoggedIn={isLoggedIn}
      locale={locale}
    />
  );
}
```

注意：`TagBadge` import 保留，静态文章分支仍使用它。`CommentSection` 已移入 `PromptDetailLayout`，不在 `page.tsx` 中 import。

- [ ] **Step 2: 确认 TypeScript 无报错**

```bash
cd E:/BaiduSyncdisk/01project/EconAgora/AI4Econ && npx tsc --noEmit 2>&1 | head -30
```

- [ ] **Step 3: 本地启动并访问任意 prompt 详情页**

```bash
npm run dev
```

访问 `http://localhost:3000/zh/prompts/<任意id>`，确认：
- [ ] 页面呈现两栏布局
- [ ] 左栏：标题、描述、作者头像+名字、prompt 内容块（无固定高度，随内容撑开）、评论区
- [ ] 右栏（lg 断点以上）：「关于」卡片（最后更新、分类、标签）+ 「统计」卡片（观看数、点赞星标）
- [ ] 右栏在滚动左栏时保持悬浮（sticky）
- [ ] 移动端（< 1024px）：右栏移到内容下方，不隐藏
- [ ] 刷新后 CloudBase 控制台中该 prompt 的 `view_count` +1

- [ ] **Step 4: Commit**

```bash
git add src/app/[locale]/prompts/[slug]/page.tsx
git commit -m "feat: refactor prompt detail page to two-column layout"
```

---

## 完成标准

- [ ] `POST /api/prompts/:id/view` 可调用，成功返回 `{ ok: true }`
- [ ] 详情页两栏布局正确渲染，右栏 sticky 行为正常
- [ ] Prompt 内容块高度随内容自适应，无固定截断
- [ ] 观看数在 CloudBase 数据库中正确递增
- [ ] TypeScript 无新增报错
- [ ] 移动端单列布局正常
