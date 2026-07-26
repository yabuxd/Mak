"use client";

import { TRACK_STEPS } from "@/lib/mock-data";

const ICONS = [
  // cart
  <path key="0" d="M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20h.01M18 20h.01" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />,
  // check
  <path key="1" d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  // chef
  <path key="2" d="M8 14c0-4 2-7 4-7s4 3 4 7v4H8v-4zM7 10c-2 0-3 1.5-3 3s1 3 3 3M17 10c2 0 3 1.5 3 3s-1 3-3 3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />,
  // bike
  <path key="3" d="M5 18a3 3 0 100-6 3 3 0 000 6zm14 0a3 3 0 100-6 3 3 0 000 6zM8 15l3-7h4l2 4h3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  // delivered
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
      <ol className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-2">
        {TRACK_STEPS.map((label, index) => {
          const done = index < currentStep;
          const active = index === currentStep;
          return (
            <li key={label} className="flex flex-1 items-center gap-3 md:flex-col md:text-center">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition ${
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
              <div className="md:mt-2">
                <p
                  className={`text-sm font-semibold ${
                    active || done ? "text-mak-black" : "text-mak-muted"
                  }`}
                >
                  {label}
                </p>
              </div>
              {index < TRACK_STEPS.length - 1 && (
                <div
                  className={`ml-auto hidden h-0.5 w-full md:mt-[-2.5rem] md:ml-0 md:block md:translate-x-1/2 ${
                    done ? "bg-mak-green" : "bg-black/10"
                  }`}
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
