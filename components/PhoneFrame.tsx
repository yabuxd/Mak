import type { ReactNode } from "react";

export function PhoneFrame({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="mx-auto w-full max-w-[360px] px-1 sm:px-0">
      <div className="overflow-hidden rounded-[1.5rem] border-[8px] border-mak-black bg-white shadow-2xl sm:rounded-[2rem] sm:border-[10px]">
        <div className="flex items-center justify-center bg-mak-black px-4 py-2">
          <div className="h-1.5 w-20 rounded-full bg-white/30" />
        </div>
        {title && (
          <div className="border-b border-black/10 px-4 py-3">
            <h2 className="font-display text-lg text-mak-black sm:text-xl">{title}</h2>
          </div>
        )}
        <div className="min-h-[480px] bg-mak-cream/40 sm:min-h-[520px]">{children}</div>
      </div>
    </div>
  );
}
