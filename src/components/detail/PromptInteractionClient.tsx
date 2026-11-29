"use client";

import * as React from "react";
import { db, getSessionUser } from "@/lib/cloudbase";
import { SHOW_ENGAGEMENT_COUNTS } from "@/lib/research-stages";
import type { PromptComment } from "@/lib/prompts";
import DetailViewTracker from "@/components/detail/DetailViewTracker";
import LikeButton from "@/components/shared/LikeButton";
import CommentSection from "@/components/shared/CommentSection";

interface PromptInteractionClientProps {
  promptId: string;
  comments: PromptComment[];
  initialLikeCount: number;
  locale: string;
}

export default function PromptInteractionClient({
  promptId,
  comments,
  initialLikeCount,
  locale,
}: PromptInteractionClientProps) {
  const [liked, setLiked] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;

    async function loadSessionAndLike() {
      try {
        const sessionUser = await getSessionUser();
        if (cancelled) return;
        setIsLoggedIn(Boolean(sessionUser));

        if (sessionUser) {
          const { data } = await db
            .from("user_like")
            .select("_id")
            .eq("user_id", sessionUser.id)
            .eq("target_type", "PROMPT")
            .eq("target_id", promptId)
            .single();

          if (!cancelled) {
            setLiked(Boolean(data));
          }
        }
      } catch {
        // Ignore session errors for anonymous visitors
      }
    }

    loadSessionAndLike();
    return () => {
      cancelled = true;
    };
  }, [promptId]);

  return (
    <div>
      <DetailViewTracker endpoint={`/api/prompts/${promptId}/view`} />

      {SHOW_ENGAGEMENT_COUNTS && (
        <div className="mb-6 flex items-center gap-3">
          <LikeButton
            targetType="PROMPT"
            targetId={promptId}
            likeCount={initialLikeCount}
            liked={liked}
          />
        </div>
      )}

      <CommentSection
        targetType="PROMPT"
        targetId={promptId}
        comments={comments}
        isLoggedIn={isLoggedIn}
        locale={locale}
      />
    </div>
  );
}
