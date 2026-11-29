interface PageShellProps {
  children: React.ReactNode;
  width?: "article" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "full";
  className?: string;
}

const WIDTH_CLASS: Record<NonNullable<PageShellProps["width"]>, string> = {
  article: "max-w-[720px]",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-[1440px]",
  full: "max-w-full",
};

export default function PageShell({
  children,
  width = "7xl",
  className = "",
}: PageShellProps) {
  return (
    <section
      className={[
        "mx-auto w-full px-6 pt-24 pb-16 md:px-10 md:pt-28",
        WIDTH_CLASS[width],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </section>
  );
}
