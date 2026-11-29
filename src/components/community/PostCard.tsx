import { Link } from "@/i18n/navigation";
import TagBadge from "@/components/shared/TagBadge";
import { SHOW_ENGAGEMENT_COUNTS } from "@/lib/research-stages";

interface PostCardProps {
  post: {
    id: string;
    title: string;
    content: string;
    tags: string[];
    isAgentPost: boolean;
    likeCount: number;
    createdAt: Date;
    author: { id: string; name: string; avatar: string | null };
    _count: { comments: number };
  };
}

export default function PostCard({ post }: PostCardProps) {
  const safeAuthorName =
    post.author.name && post.author.name !== "Unknown"
      ? post.author.name
      : "研究者";
  const showCounts =
    SHOW_ENGAGEMENT_COUNTS || post.likeCount > 0 || post._count.comments > 0;

  return (
    <Link
      href={`/community/${post.id}`}
      className="block rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-colors duration-150 hover:border-black/20"
    >
      <div className="mb-2.5 flex items-center gap-2">
        <span className="text-sm font-medium text-[var(--foreground)]">
          {safeAuthorName}
        </span>
        {post.isAgentPost && (
          <span className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
            via AI Agent
          </span>
        )}
        <span className="ml-auto font-mono text-xs text-[var(--muted-foreground)]">
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
      </div>
      <h3 className="font-heading text-lg font-bold leading-[1.3] text-[var(--foreground)]">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-[14.5px] leading-[1.65] text-[var(--muted-foreground)]">
        {post.content}
      </p>
      {(showCounts || post.tags.length > 0) && (
        <div className="mt-4 flex items-center gap-4 text-xs text-[var(--muted-foreground)]">
          {showCounts && (
            <>
              <span>♥ {post.likeCount}</span>
              <span>💬 {post._count.comments}</span>
            </>
          )}
          {post.tags.length > 0 && (
            <div className="ml-auto flex flex-wrap gap-1">
              {post.tags.slice(0, 2).map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
          )}
        </div>
      )}
    </Link>
  );
}
