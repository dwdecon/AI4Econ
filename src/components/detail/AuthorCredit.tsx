import Image from "next/image";
import { Link } from "@/i18n/navigation";

export interface AuthorCreditProps {
  id?: string | null;
  name: string;
  avatar?: string | null;
  hasProfile?: boolean;
  subtitle?: string | null;
}

export default function AuthorCredit({
  id,
  name,
  avatar,
  hasProfile = true,
  subtitle,
}: AuthorCreditProps) {
  const safeName = name && name !== "Unknown" ? name : "EconAgora";
  const initials = safeName.charAt(0).toUpperCase();
  const canLink =
    Boolean(hasProfile) &&
    Boolean(id) &&
    id !== "null" &&
    id !== "undefined" &&
    id !== "imported";

  const inner = (
    <div className="inline-flex items-center gap-2.5">
      {avatar ? (
        <Image
          src={avatar}
          alt={safeName}
          width={28}
          height={28}
          unoptimized
          className="h-7 w-7 rounded-full object-cover border border-[var(--border)]"
        />
      ) : (
        <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[11px] font-semibold uppercase text-[var(--muted-foreground)]">
          {initials}
        </div>
      )}
      <div className="leading-tight">
        <div className="text-[13.5px] font-medium text-[var(--foreground)]">
          {safeName}
        </div>
        {subtitle && (
          <div className="text-[11px] text-[var(--muted-foreground)]">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );

  if (!canLink) {
    return inner;
  }

  return (
    <Link
      href={`/u/${id}`}
      className="inline-flex items-center transition-opacity hover:opacity-80"
    >
      {inner}
    </Link>
  );
}
