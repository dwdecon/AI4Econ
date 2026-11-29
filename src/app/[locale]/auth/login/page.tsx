import type { Metadata } from "next";
import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import BrandMark from "@/components/layout/BrandMark";
import LoginForm from "@/components/auth/LoginForm";
import { Card } from "@/components/ui/card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "Sign In", description: "Sign in to your EconAgora account." }
    : { title: "登录", description: "登录 EconAgora 学术 AI 工作台账号。" };
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
  const isEn = locale === "en";
  const callbackUrl =
    typeof resolvedSearchParams.callbackUrl === "string"
      ? resolvedSearchParams.callbackUrl
      : "";
  const registerHref = callbackUrl
    ? `/auth/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
    : "/auth/register";

  return (
    <PageShell width="3xl" className="pb-20">
      <div className="flex min-h-[58vh] items-center justify-center py-8">
        <Card className="w-full max-w-md p-7 md:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand)]">
              <BrandMark size={24} />
            </div>
            <h1 className="font-heading text-2xl font-bold text-[var(--foreground)]">
              {isEn ? "Sign in to EconAgora" : "登录 EconAgora"}
            </h1>
            <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
              {isEn
                ? "Save prompts, track research workflows, and join discussions."
                : "登录即可同步收藏模板、保存偏好并参与学术讨论"}
            </p>
          </div>

          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>

          <p className="mt-6 text-center text-xs text-[var(--muted-foreground)]">
            {isEn ? "Need an account?" : "还没有账号？"}{" "}
            <Link
              href={registerHref}
              className="font-medium text-[var(--brand)] hover:underline"
            >
              {isEn ? "Create one" : "免费注册"}
            </Link>
          </p>
        </Card>
      </div>
    </PageShell>
  );
}
