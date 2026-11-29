"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { auth } from "@/lib/cloudbase";
import { safeRedirectPath } from "@/lib/auth/redirect";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterForm() {
  const locale = useLocale();
  const isEn = locale === "en";
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError(isEn ? "Please complete all fields." : "请填写所有必填字段。");
      return;
    }
    if (password.length < 6) {
      setError(
        isEn ? "Password must be at least 6 characters." : "密码长度至少需要 6 个字符。",
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data: signUpData, error: signUpError } = await auth.signUp({
        email: email.trim(),
        password,
        nickname: name.trim(),
      });

      if (signUpError) {
        setError(
          signUpError.message ||
            (isEn ? "Registration failed." : "注册失败，请检查输入信息。"),
        );
        return;
      }

      if (signUpData?.user) {
        const response = await fetch("/api/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim(), locale }),
        });
        if (!response.ok) {
          const payload = await response.json().catch(() => null);
          setError(
            payload?.error ||
              (isEn ? "Failed to initialize profile." : "初始化用户信息失败。"),
          );
          return;
        }
      }

      const callbackUrl = safeRedirectPath(searchParams.get("callbackUrl"));
      window.location.href = callbackUrl;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isEn
            ? "Registration failed."
            : "注册失败，请稍后重试。",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full flex-col gap-4">
      {error ? (
        <p className="rounded-[8px] border border-[var(--destructive)]/25 bg-[var(--destructive)]/8 px-3 py-2 text-xs text-[var(--destructive)]">
          {error}
        </p>
      ) : null}

      <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--foreground)]">
            {isEn ? "Display name" : "显示名称"}
          </label>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isEn ? "e.g. Wei Chen" : "例如：陈老师 / 研究者昵称"}
            required
            className="h-10"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--foreground)]">
            {isEn ? "Email" : "邮箱"}
          </label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={isEn ? "you@university.edu" : "请输入常用邮箱"}
            required
            autoComplete="email"
            className="h-10"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--foreground)]">
            {isEn ? "Password" : "密码"}
          </label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={isEn ? "At least 6 characters" : "密码（至少 6 个字符）"}
            required
            minLength={6}
            autoComplete="new-password"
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
              ? "Creating account..."
              : "正在创建…"
            : isEn
              ? "Create account"
              : "创建账号"}
        </Button>

        <p className="text-center text-[11.5px] leading-relaxed text-[var(--muted-foreground)]">
          {isEn ? "By signing up, you agree to our " : "注册即表示同意 "}
          <Link href="/terms" className="text-[var(--brand)] hover:underline">
            {isEn ? "Terms of Use" : "用户条款"}
          </Link>
          {isEn ? " and " : " 与 "}
          <Link href="/privacy" className="text-[var(--brand)] hover:underline">
            {isEn ? "Privacy Policy" : "隐私政策"}
          </Link>
          {isEn ? "." : "。"}
        </p>
      </form>
    </div>
  );
}
