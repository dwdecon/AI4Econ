import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PostForm from "@/components/community/PostForm";
import PageShell from "@/components/layout/PageShell";
import { AUTH_COOKIE, verifySessionToken } from "@/lib/auth-local";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "en" ? "New Community Post" : "发布讨论",
  };
}

export default async function NewPostPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  const user = token ? verifySessionToken(token) : null;

  if (!user) {
    redirect(
      `/${locale}/auth/login?callbackUrl=${encodeURIComponent(`/${locale}/community/new`)}`,
    );
  }

  return (
    <PageShell width="3xl" className="pb-20">
      <h1 className="font-heading mb-8 text-3xl font-bold text-[var(--foreground)]">
        {locale === "en" ? "New Post" : "发帖"}
      </h1>
      <PostForm />
    </PageShell>
  );
}
