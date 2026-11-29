"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import PageShell from "@/components/layout/PageShell";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import AccountForm from "@/components/account/AccountForm";
import SecuritySection from "@/components/account/SecuritySection";
import MyContentSection from "@/components/account/MyContentSection";
import LikesAndHistorySection from "@/components/account/LikesAndHistorySection";
import { getSessionUser } from "@/lib/cloudbase";

interface Profile {
  name: string;
  avatar: string | null;
  affiliation: string;
  bio: string;
  locale: string;
  email: string | null;
}

const i18n = {
  zh: {
    title: "账户设置",
    loading: "加载中...",
  },
  en: {
    title: "Account Settings",
    loading: "Loading...",
  },
};

type Tab = "profile" | "security" | "content";

export default function AccountPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = i18n[locale === "en" ? "en" : "zh"];
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      try {
        const user = await getSessionUser();
        if (cancelled) return;
        if (!user) {
          router.replace("/" + locale + "/auth/login");
          return;
        }

        if (cancelled) return;
        setUserId(user.id);

        const res = await fetch("/api/profile", { cache: "no-store" });

        if (cancelled) return;

        if (res.ok) {
          const { profile: p } = await res.json();
          setProfile({
            ...p,
            name: p?.name || user.displayName || user.email?.split("@")[0] || "User",
            avatar: p?.avatar ?? null,
            affiliation: p?.affiliation ?? "",
            bio: p?.bio ?? "",
            locale: p?.locale ?? locale,
            email: user.email ?? null,
          });
        } else {
          setProfile({
            name: user.displayName || user.email?.split("@")[0] || "User",
            avatar: null,
            affiliation: "",
            bio: "",
            locale: locale,
            email: user.email ?? null,
          });
        }
      } catch (e) {
        console.error("Account page load error:", e);
        if (!cancelled) {
          router.replace("/" + locale + "/auth/login");
          return;
        }
      }

      if (!cancelled) {
        setLoading(false);
      }
    }

    loadUser();
    return () => { cancelled = true; };
  }, [router, locale]);

  if (loading) {
    return (
      <PageShell>
        <div className="flex items-center justify-center py-24">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-text-primary)] border-t-transparent" />
        </div>
      </PageShell>
    );
  }

  const tabs: { value: Tab; label: string }[] = locale === "en"
    ? [
        { value: "profile", label: "Profile" },
        { value: "security", label: "Security" },
        { value: "content", label: "My Content" },
      ]
    : [
        { value: "profile", label: "基本信息" },
        { value: "security", label: "账号安全" },
        { value: "content", label: "我的内容" },
      ];

  return (
    <PageShell width="3xl" className="pb-20">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-heading text-3xl font-bold text-[var(--foreground)]">
          {t.title}
        </h1>
        <SegmentedTabs
          options={tabs}
          value={activeTab}
          onChange={setActiveTab}
          ariaLabel={t.title}
        />
      </div>

      {/* Tab content */}
      {activeTab === "profile" && profile && (
        <AccountForm profile={profile} email={profile.email} />
      )}
      {activeTab === "security" && profile && (
        <SecuritySection email={profile.email} onEmailChanged={(email) => setProfile((current) => current ? { ...current, email } : current)} />
      )}
      {activeTab === "content" && userId && (
        <div className="flex flex-col gap-8">
          <MyContentSection userId={userId} />
          <LikesAndHistorySection userId={userId} />
        </div>
      )}
    </PageShell>
  );
}
