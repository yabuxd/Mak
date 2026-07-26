"use client";

import { create } from "zustand";

type TrackState = {
  currentStep: number;
  orderId: string | null;
  setOrderId: (id: string) => void;
  setStep: (step: number) => void;
  advance: () => void;
  reset: () => void;
};

export const useTrackStore = create<TrackState>((set, get) => ({
  currentStep: 0,
  orderId: null,
  setOrderId: (orderId) => set({ orderId, currentStep: 0 }),
  setStep: (currentStep) => set({ currentStep }),
  advance: () => {
    const next = Math.min(get().currentStep + 1, 4);
    set({ currentStep: next });
  },
  reset: () => set({ currentStep: 0, orderId: null }),
}));
