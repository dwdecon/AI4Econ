"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getHomeContent, localizeHref } from "@/components/landing/content";
import BrandMark from "./BrandMark";

export default function Footer() {
  const locale = useLocale();
  const isEn = locale === "en";
  const content = getHomeContent(locale);

  return (
    <footer className="bg-black pt-20 pb-16 text-white">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="mb-16 grid grid-cols-1 gap-16 lg:grid-cols-4 lg:gap-16">
          <div className="lg:col-span-2">
            <Link href="/" className="mb-8 flex items-center gap-3 text-white">
              <BrandMark size={30} />
              <span className="text-[26px] leading-none tracking-[-0.04em]">
                <span className="font-semibold">Econ</span>
                <span className="font-normal opacity-90">Agora</span>
              </span>
            </Link>
            <p className="max-w-sm text-[16px] leading-relaxed text-gray-400">
              {content.footer.description}
            </p>
          </div>

          {content.footer.groups.map((group) => (
            <div key={group.title}>
              <h4 className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                {group.title}
              </h4>
              <ul className="space-y-4">
                {group.items.map((item) => {
                  const href = localizeHref(locale, item.href);

                  if ("external" in item && item.external) {
                    return (
                      <li key={item.label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[15px] font-medium text-gray-300 transition-colors duration-200 hover:text-white"
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[15px] font-medium text-gray-300 transition-colors duration-200 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 md:flex-row">
          <p className="text-[12px] text-gray-500">
            {content.footer.legal}
          </p>
          <div className="flex flex-wrap items-center gap-6 text-[12px] text-gray-400">
            <Link href="/about" className="transition-colors hover:text-white">
              {isEn ? "About" : "关于我们"}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {isEn ? "Terms" : "用户协议"}
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-white">
              {isEn ? "Privacy" : "隐私政策"}
            </Link>
            <a
              href="https://github.com/dwdecon/EconAgora"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
