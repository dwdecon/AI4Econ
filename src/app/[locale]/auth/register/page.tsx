import type { Metadata } from "next";
import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import BrandMark from "@/components/layout/BrandMark";
import RegisterForm from "@/components/auth/RegisterForm";
import { Card } from "@/components/ui/card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Create Account",
        description: "Create a free EconAgora account for economists and researchers.",
      }
    : {
        title: "免费注册",
        description: "创建 EconAgora 账号，免费使用全站提示词、研究技能与开源工具导航。",
      };
}

export default async function RegisterPage({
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
  const loginHref = callbackUrl
    ? `/auth/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
    : "/auth/login";

  return (
    <PageShell width="3xl" className="pb-20">
      <div className="flex min-h-[58vh] items-center justify-center py-8">
        <Card className="w-full max-w-md p-7 md:p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand)]">
              <BrandMark size={24} />
            </div>
            <h1 className="font-heading text-2xl font-bold text-[var(--foreground)]">
              {isEn ? "Create account" : "创建账号"}
            </h1>
            <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
              {isEn
                ? "All research assets remain free during public beta."
                : "公测期间全站研究资源与工具完全免费开放"}
            </p>
          </div>

          <Suspense fallback={null}>
            <RegisterForm />
          </Suspense>

          <p className="mt-6 text-center text-xs text-[var(--muted-foreground)]">
            {isEn ? "Already registered?" : "已有账号？"}{" "}
            <Link
              href={loginHref}
              className="font-medium text-[var(--brand)] hover:underline"
            >
              {isEn ? "Sign in" : "立即登录"}
            </Link>
          </p>
        </Card>
      </div>
    </PageShell>
  );
}
