import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import PostCard from "@/components/community/PostCard";
import Pagination from "@/components/shared/Pagination";
import { serverDb } from "@/lib/rdb-server";
import { queryAllPages } from "@/lib/rdb-pagination";
import { extractRowId, normalizeTags } from "@/lib/rdb-utils";

const PAGE_SIZE = 10;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Community",
        description:
          "Discuss empirical methodology, paper replication, and AI agent research workflows with economists.",
      }
    : {
        title: "学术社区",
        description:
          "面向经济学与社会科学研究者的方法论交流、论文复现挑战与 AI 工作流讨论社区。",
      };
}

interface PostCardData {
  id: string;
  title: string;
  content: string;
  tags: string[];
  isAgentPost: boolean;
  likeCount: number;
  createdAt: Date;
  author: { id: string; name: string; avatar: string | null };
  _count: { comments: number };
}

export default async function CommunityPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
  const isEn = locale === "en";
  const pageParam =
    typeof resolvedSearchParams.page === "string"
      ? resolvedSearchParams.page
      : "1";
  const page = Math.max(1, parseInt(pageParam, 10) || 1);

  let posts: PostCardData[] = [];
  let totalPages = 1;
  let loadError = "";

  try {
    const countResponse = await serverDb
      .from("post")
      .select("_id", { count: "exact" })
      .eq("status", "PUBLISHED")
      .limit(1);

    if (countResponse.error) {
      throw new Error(countResponse.error.message || "Failed to load posts.");
    }

    const total = countResponse.count ?? 0;
    totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);

    const postsResponse = await serverDb
      .from("post")
      .select("*")
      .eq("status", "PUBLISHED")
      .order("created_at", { ascending: false })
      .order("_id")
      .range((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE - 1);

    if (postsResponse.error) {
      throw new Error(postsResponse.error.message || "Failed to load posts.");
    }

    const rows = (postsResponse.data as any[]) || [];
    const authorIds = Array.from(
      new Set(
        rows
          .map((post) => String(post.author_id || ""))
          .filter((id) => Boolean(id) && id !== "null"),
      ),
    );

    const authorMap: Record<
      string,
      { id: string; name: string; avatar: string | null }
    > = {};
    for (let i = 0; i < authorIds.length; i += 100) {
      const batch = authorIds.slice(i, i + 100);
      const { data: profiles } = await serverDb
        .from("user_profile")
        .select("cloudbase_uid, name, avatar")
        .in("cloudbase_uid", batch);
      for (const p of (profiles as any[]) || []) {
        authorMap[p.cloudbase_uid] = {
          id: p.cloudbase_uid,
          name: p.name,
          avatar: p.avatar,
        };
      }
    }

    const postIds = rows
      .map((post) => extractRowId(post) || String(post._id || ""))
      .filter(Boolean);
    const commentCountMap: Record<string, number> = {};

    if (postIds.length > 0) {
      const commentRows = await queryAllPages<{ target_id: string }>(() =>
        serverDb
          .from("comment")
          .select("target_id")
          .eq("target_type", "POST")
          .in("target_id", postIds)
          .order("_id"),
      );

      for (const comment of commentRows || []) {
        commentCountMap[comment.target_id] =
          (commentCountMap[comment.target_id] || 0) + 1;
      }
    }

    posts = rows
      .map((post) => {
        const id = extractRowId(post) || String(post._id || "");
        if (!id) return null;
        return {
          id,
          title: post.title,
          content: post.content,
          tags: normalizeTags(post.tags),
          isAgentPost: Boolean(post.is_agent_post),
          likeCount: post.like_count ?? 0,
          createdAt: new Date(post.created_at),
          author: authorMap[post.author_id] ?? {
            id: post.author_id || "guest",
            name: post.author_name || (isEn ? "Researcher" : "研究者"),
            avatar: null,
          },
          _count: { comments: commentCountMap[id] ?? 0 },
        };
      })
      .filter(Boolean) as PostCardData[];
  } catch (error) {
    console.error("Failed to fetch community posts:", error);
    loadError =
      error instanceof Error ? error.message : "Failed to load posts.";
  }

  return (
    <PageShell width="3xl" className="pb-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6 pt-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            {isEn ? "Discourse" : "Community"}
          </p>
          <h1 className="font-heading mt-1.5 text-3xl font-bold tracking-[-0.02em] text-[var(--foreground)] md:text-4xl">
            {isEn ? "Community Discussions" : "学术讨论社区"}
          </h1>
        </div>
        <Link
          href="/community/new"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] transition-colors hover:bg-[#2a2a2a]"
        >
          <Plus className="h-4 w-4" />
          <span>{isEn ? "New Post" : "发布讨论"}</span>
        </Link>
      </div>

      {loadError ? (
        <p role="alert" className="py-8 text-sm text-[var(--destructive)]">
          {loadError}
        </p>
      ) : null}

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {!loadError && posts.length === 0 ? (
        <div className="rounded-[12px] border border-[var(--border)] bg-[var(--card)] py-16 text-center text-sm text-[var(--muted-foreground)]">
          {isEn ? "No discussions yet." : "暂无社区讨论帖，欢迎点击右上角发布第一条学术话题。"}
        </div>
      ) : null}

      <Pagination
        currentPage={Math.min(page, totalPages)}
        totalPages={totalPages}
        basePath="/community"
        locale={locale}
      />
    </PageShell>
  );
}
