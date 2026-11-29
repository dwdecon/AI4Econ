"use client";

import * as React from "react";
import { Check, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function BlogNewsletterBox({ locale }: { locale: string }) {
  const isEn = locale === "en";
  const { showToast } = useToast();
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError(isEn ? "Please enter a valid email address." : "请输入有效的电子邮箱地址。");
      return;
    }
    setError("");
    setSubscribed(true);
    showToast(isEn ? "Subscribed to research updates ✓" : "已订阅研究动态 ✓");
  }

  return (
    <Card className="p-6">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand)]">
          <Mail className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-base font-bold text-[var(--foreground)]">
            {isEn ? "Subscribe to Research Updates" : "订阅研究动态"}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
            {isEn
              ? "Get notified on new econometric workflows, replication notes, and empirical tools."
              : "第一时间获取经济学 AI 工作流、计量复现专栏与新上架工具更新通知。"}
          </p>

          {subscribed ? (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-700/20 bg-emerald-600/10 px-3 py-1 text-xs font-medium text-emerald-800">
              <Check className="h-3.5 w-3.5" />
              <span>
                {isEn
                  ? `Subscribed with ${email.trim()}`
                  : `已登记邮箱：${email.trim()}`}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? "your.name@university.edu" : "输入常用科研邮箱…"}
                aria-label={isEn ? "Email address" : "电子邮箱"}
                className="sm:max-w-[260px]"
              />
              <Button type="submit" variant="brand" size="default">
                {isEn ? "Subscribe" : "立即订阅"}
              </Button>
            </form>
          )}

          {error && <p className="mt-2 text-xs text-[var(--destructive)]">{error}</p>}
        </div>
      </div>
    </Card>
  );
}
