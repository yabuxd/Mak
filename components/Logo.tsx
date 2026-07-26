import Link from "next/link";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
};

export function Logo({ size = "md", showText = true, className = "" }: LogoProps) {
  const dims = { sm: 36, md: 48, lg: 64 }[size];
  const textClass =
    size === "lg"
      ? "text-2xl sm:text-3xl md:text-5xl"
      : size === "sm"
        ? "text-xs sm:text-sm"
        : "text-sm sm:text-base md:text-lg";

  return (
    <Link
      href="/"
      className={`inline-flex min-w-0 max-w-full items-center gap-2 ${className}`}
    >
      <svg
        width={dims}
        height={dims}
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <circle cx="40" cy="40" r="38" fill="#F97316" stroke="#0A0A0A" strokeWidth="3" />
        <ellipse cx="40" cy="52" rx="18" ry="16" fill="#F5D0C5" />
        <path
          d="M22 38c0-12 8-22 18-22s18 10 18 22"
          fill="#FFFFFF"
          stroke="#0A0A0A"
          strokeWidth="2"
        />
        <path
          d="M28 28c2-6 6-10 12-10s10 4 12 10"
          fill="none"
          stroke="#E10600"
          strokeWidth="2"
        />
        <circle cx="33" cy="48" r="2" fill="#0A0A0A" />
        <circle cx="47" cy="48" r="2" fill="#0A0A0A" />
        <path
          d="M34 56c2 3 10 3 12 0"
          stroke="#0A0A0A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M30 52c4 2 16 2 20 0"
          stroke="#0A0A0A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect x="36" y="18" width="8" height="6" rx="1" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.5" />
      </svg>
      {showText && (
        <span className={`font-display leading-none text-mak-black ${textClass}`}>
          <span className="sm:hidden">MAK</span>
          <span className="hidden sm:inline">MAK PIZZA &amp; BURGER</span>
        </span>
      )}
    </Link>
  );
}
