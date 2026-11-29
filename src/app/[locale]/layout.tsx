import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import "@fontsource-variable/inter";
import "@fontsource-variable/source-serif-4";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "@fontsource/noto-sans-sc/400.css";
import "@fontsource/noto-sans-sc/500.css";
import "@fontsource/noto-sans-sc/600.css";
import "@fontsource/noto-serif-sc/700.css";
import "@fontsource/noto-serif-sc/900.css";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AiAssistant from "@/components/ai-assistant/AiAssistant";
import { ToastProvider } from "@/components/ui/toast";
import "../globals.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    title: {
      default: isEn
        ? "EconAgora · AI Workbench for Economists"
        : "EconAgora · 经济学研究者的 AI 工作台",
      template: isEn ? "%s · EconAgora" : "%s · EconAgora",
    },
    description: isEn
      ? "Curated research prompts, reproducible agent skills, and open-source tools built for economists."
      : "面向经济学研究者的提示词模板、可复用智能体技能与开源科研工具工作台。",
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/logo.webp", type: "image/webp" },
      ],
      apple: "/logo.png",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "zh" | "en")) {
    notFound();
  }
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          defer
          src="https://analytics.econagora.com/umami-script.js"
          data-website-id="5c38c300-7260-4f18-ac77-56363bceb85e"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[var(--background)] text-[var(--foreground)] antialiased selection:bg-[var(--brand-soft)] selection:text-[var(--foreground)]"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
        >
          <NextIntlClientProvider messages={messages}>
            <ToastProvider>
              <Navbar />
              <main className="min-h-screen">{children}</main>
              <Footer />
              <AiAssistant />
            </ToastProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
