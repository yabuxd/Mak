import type { ReactNode } from "react";

export function PhoneFrame({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <div className="overflow-hidden rounded-[2rem] border-[10px] border-mak-black bg-white shadow-2xl">
        <div className="flex items-center justify-center bg-mak-black px-4 py-2">
          <div className="h-1.5 w-20 rounded-full bg-white/30" />
        </div>
        {title && (
          <div className="border-b border-black/10 px-4 py-3">
            <h2 className="font-display text-xl text-mak-black">{title}</h2>
          </div>
        )}
        <div className="min-h-[520px] bg-mak-cream/40">{children}</div>
      </div>
    </div>
  );
}
