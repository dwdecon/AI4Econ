"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { auth } from "@/lib/cloudbase";
import { safeRedirectPath } from "@/lib/auth/redirect";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginForm() {
  const locale = useLocale();
  const isEn = locale === "en";
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    try {
      const { error: authError } = await auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(
          authError.message ||
            (isEn ? "Sign-in failed." : "登录失败，请检查邮箱或密码。"),
        );
        return;
      }

      const callbackUrl = safeRedirectPath(searchParams.get("callbackUrl"));
      window.location.href = callbackUrl;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isEn
            ? "Sign-in failed."
            : "登录失败，请稍后重试。",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
      {error ? (
        <p className="rounded-[8px] border border-[var(--destructive)]/25 bg-[var(--destructive)]/8 px-3 py-2 text-xs text-[var(--destructive)]">
          {error}
        </p>
      ) : null}

      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--foreground)]">
          {isEn ? "Email" : "邮箱"}
        </label>
        <Input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={isEn ? "you@university.edu" : "请输入注册邮箱"}
          className="h-10"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--foreground)]">
          {isEn ? "Password" : "密码"}
        </label>
        <Input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder={isEn ? "Enter password" : "请输入密码"}
          className="h-10"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        variant="brand"
        size="lg"
        className="mt-1 w-full"
      >
        {loading
          ? isEn
            ? "Signing In..."
            : "登录中…"
          : isEn
            ? "Sign In"
            : "登录"}
      </Button>
    </form>
  );
}
