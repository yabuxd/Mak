"use client";

import { TRACK_STEPS } from "@/lib/mock-data";

const ICONS = [
  <path key="0" d="M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20h.01M18 20h.01" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />,
  <path key="1" d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  <path key="2" d="M8 14c0-4 2-7 4-7s4 3 4 7v4H8v-4zM7 10c-2 0-3 1.5-3 3s1 3 3 3M17 10c2 0 3 1.5 3 3s-1 3-3 3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />,
  <path key="3" d="M5 18a3 3 0 100-6 3 3 0 000 6zm14 0a3 3 0 100-6 3 3 0 000 6zM8 15l3-7h4l2 4h3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  <path key="4" d="M12 3l7 4v5c0 5-3 8-7 9-4-1-7-4-7-9V7l7-4z" stroke="currentColor" strokeWidth="2" fill="none" />,
];

export function OrderStepper({
  currentStep,
  orderId,
}: {
  currentStep: number;
  orderId?: string | null;
}) {
  return (
    <div>
      {orderId && (
        <p className="mb-6 text-center text-sm text-mak-muted">
          Order <span className="font-semibold text-mak-black">{orderId}</span>
        </p>
      )}

      {/* Mobile: vertical timeline */}
      <ol className="relative space-y-0 md:hidden">
        {TRACK_STEPS.map((label, index) => {
          const done = index < currentStep;
          const active = index === currentStep;
          const isLast = index === TRACK_STEPS.length - 1;
          return (
            <li key={label} className="relative flex gap-4 pb-6 last:pb-0">
              {!isLast && (
                <span
                  className={`absolute left-5 top-12 h-[calc(100%-1.5rem)] w-0.5 -translate-x-1/2 ${
                    done ? "bg-mak-green" : "bg-black/10"
                  }`}
                  aria-hidden
                />
              )}
              <div
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  done
                    ? "border-mak-green bg-mak-green text-white"
                    : active
                      ? "animate-step-glow border-mak-red bg-mak-red text-white"
                      : "border-black/15 bg-white text-mak-muted"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  {ICONS[index]}
                </svg>
              </div>
              <div className="pt-1.5">
                <p
                  className={`text-sm font-semibold ${
                    active || done ? "text-mak-black" : "text-mak-muted"
                  }`}
                >
                  {label}
                </p>
                {active && (
                  <p className="mt-0.5 text-xs text-mak-red">Current status</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Desktop: horizontal */}
      <ol className="hidden md:flex md:items-start md:justify-between md:gap-2">
        {TRACK_STEPS.map((label, index) => {
          const done = index < currentStep;
          const active = index === currentStep;
          return (
            <li key={label} className="relative flex flex-1 flex-col items-center text-center">
              {index < TRACK_STEPS.length - 1 && (
                <div
                  className={`absolute left-[calc(50%+1.5rem)] top-6 h-0.5 w-[calc(100%-3rem)] ${
                    done ? "bg-mak-green" : "bg-black/10"
                  }`}
                  aria-hidden
                />
              )}
              <div
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  done
                    ? "border-mak-green bg-mak-green text-white"
                    : active
                      ? "animate-step-glow border-mak-red bg-mak-red text-white"
                      : "border-black/15 bg-white text-mak-muted"
                }`}
              >
                <svg width="22" height="22" viewBox="0 0 24 24">
                  {ICONS[index]}
                </svg>
              </div>
              <p
                className={`mt-2 text-sm font-semibold ${
                  active || done ? "text-mak-black" : "text-mak-muted"
                }`}
              >
                {label}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
