"use client";

import { useState } from "react";

export type LocationInfo = {
  titleEn: string;
  titleAm: string;
  branchEn: string;
  branchAm: string;
  rating: number;
  reviewsCountText: string;
  priceRange: string;
  category: string;
  address: string;
  plusCode: string;
  eta: string;
  statusText: string;
  isOpen: boolean;
  priceReportedCount: number;
};

export const KALITY_BRANCH_INFO: LocationInfo = {
  titleEn: "Mak Pizza & Burger",
  titleAm: "ማክ ፒዛና በርገር",
  branchEn: "Kality Gebriel",
  branchAm: "ቃሊቲ ገብርኤል",
  rating: 4.3,
  reviewsCountText: "4.3 (12 Google ክለሣዎች)",
  priceRange: "ብር 800–1,000",
  category: "ምግብ ቤት",
  address: "WQ58+WCR, አዲስ አበባ",
  plusCode: "WQ58+WCR",
  eta: "23 ደቂቃ",
  statusText: "ተዘግቷል · ጥዋት 9 ሰኞ ላይ ይከፈታል",
  isOpen: false,
  priceReportedCount: 3,
};

export function StoreLocationCard() {
  const [saved, setSaved] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<"edit" | "phone" | "website" | "missing" | null>(null);
  const [phoneInput, setPhoneInput] = useState("");
  const [websiteInput, setWebsiteInput] = useState("");
  const [missingInfoInput, setMissingInfoInput] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = async () => {
    const text = "Mak Pizza & Burger | Kality Gebriel | ማክ ፒዛና በርገር | ቃሊቲ ገብርኤል\nአድራሻ፡ WQ58+WCR, አዲስ አበባ\n4.3 ★ (12 Google ክለሣዎች)";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mak Pizza & Burger - Kality Gebriel",
          text,
          url: window.location.href,
        });
        showToast("ተጋርቷል! (Shared successfully)");
        return;
      } catch {
        // Fallback to clipboard if user cancels share
      }
    }
    await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
    showToast("መረጃው ተቀድቷል! (Copied to clipboard)");
  };

  const handleSaveToggle = () => {
    setSaved((prev) => !prev);
    showToast(!saved ? "በተቀመጡት ውስጥ ተጨምሯል (Saved to favorites)" : "ከተቀመጡት ውስጥ ተሰርዟል (Removed from favorites)");
  };

  return (
    <section id="location-info" className="scroll-mt-20 py-10 bg-white border-y border-black/10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Toast Alert */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 rounded-lg bg-mak-black px-4 py-3 text-sm text-white shadow-xl animate-hero-rise">
            {toastMessage}
          </div>
        )}

        {/* Card Header & Title */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs font-semibold text-mak-red mb-2">
              <span className="inline-block h-2 w-2 rounded-full bg-mak-red animate-ping" />
              Google Business Listing & Official Location
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-mak-black">
              Mak Pizza &amp; Burger | Kality Gebriel
            </h2>
            <p className="text-lg font-medium text-mak-muted">
              ማክ ፒዛና በርገር | ቃሊቲ ገብርኤል
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2">
              <svg className="h-5 w-5 text-amber-500 fill-amber-500" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              <div className="text-left">
                <span className="font-bold text-mak-black text-base leading-none block">4.3</span>
                <span className="text-xs text-mak-muted block">12 Google ክለሣዎች</span>
              </div>
            </div>
            <div className="rounded-lg bg-mak-cream border border-black/10 px-3 py-2 text-right">
              <span className="font-semibold text-mak-black text-sm block">ብር 800–1,000</span>
              <span className="text-xs text-mak-muted block">ምግብ ቤት (Restaurant)</span>
            </div>
          </div>
        </div>

        {/* Main Grid: Google Info & Interactive Actions */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column: Google Business Meta Card */}
          <div className="lg:col-span-2 rounded-xl border border-black/10 bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition">
            {/* Quick Action Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-6 border-b border-black/10 pb-5">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("WQ58+WCR, Addis Ababa")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-mak-cream hover:bg-mak-red hover:text-white transition group border border-black/5"
              >
                <svg className="h-5 w-5 text-mak-red group-hover:text-white transition mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 20l-5-3V4l5 3m0 13l6-3m-6 3V7m6 10l5 3V7l-5-3m0 13V4m0 0L9 7" />
                </svg>
                <span className="text-xs font-semibold">አቅጣጫዎች</span>
              </a>

              <a
                href="#reviews-section"
                className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-mak-cream hover:bg-mak-red hover:text-white transition group border border-black/5"
              >
                <svg className="h-5 w-5 text-mak-red group-hover:text-white transition mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                <span className="text-xs font-semibold">ግምገማዎች</span>
              </a>

              <button
                type="button"
                onClick={handleSaveToggle}
                className={`flex flex-col items-center justify-center p-2.5 rounded-lg transition border border-black/5 ${
                  saved ? "bg-mak-red text-white" : "bg-mak-cream hover:bg-mak-red hover:text-white"
                }`}
              >
                <svg className={`h-5 w-5 mb-1 ${saved ? "text-white fill-white" : "text-mak-red"}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                <span className="text-xs font-semibold">{saved ? "ተስቀምጧል" : "አስቀምጥ"}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-mak-cream hover:bg-mak-red hover:text-white transition group border border-black/5"
              >
                <svg className="h-5 w-5 text-mak-red group-hover:text-white transition mb-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 107.032-3.359 3 3 0 00-7.032 3.359m0 6a3 3 0 107.032 3.359 3 3 0 00-7.032-3.359" />
                </svg>
                <span className="text-xs font-semibold">አጋራ</span>
              </button>
            </div>

            {/* Structured Details */}
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-100 text-mak-red">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="font-semibold text-mak-black block">አድራሻ (Address)</span>
                  <p className="text-mak-muted font-medium">WQ58+WCR, አዲስ አበባ (Addis Ababa)</p>
                  <span className="inline-block mt-1 text-xs text-mak-red bg-red-50 px-2 py-0.5 rounded font-mono">Plus Code: WQ58+WCR</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <span className="font-semibold text-mak-black block">እዚያ ይድረሱ (Estimated Travel Time)</span>
                  <p className="text-mak-muted font-medium">23 ደቂቃ (23 minutes away)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <span className="font-semibold text-mak-black block">ሰዓቶች (Operating Hours)</span>
                  <p className="font-medium text-red-600 flex items-center gap-1.5 mt-0.5">
                    <span className="h-2 w-2 rounded-full bg-red-600 inline-block" />
                    ተዘግቷል · ጥዋት 9 ሰኞ ላይ ይከፈታል
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <span className="font-semibold text-mak-black block">ዋጋ በሰው (Price per person)</span>
                  <p className="text-mak-muted font-medium">ብር 800–1,000</p>
                  <span className="text-xs text-mak-muted block mt-0.5">(በ3 ሰዎች ሪፖርት ተደርጓል · Reported by 3 customers)</span>
                </div>
              </div>
            </div>

            {/* Interactive Edit & Owner Actions Bar */}
            <div className="mt-6 border-t border-black/10 pt-4 flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveModal("edit")}
                className="rounded border border-black/10 bg-mak-cream px-3 py-1.5 font-medium text-mak-black hover:bg-black hover:text-white transition"
              >
                ✏️ አርትዖት ይጠቁሙ · የዚህ ንግድ ባለቤት ነዎት?
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("missing")}
                className="rounded border border-black/10 bg-mak-cream px-3 py-1.5 font-medium text-mak-black hover:bg-black hover:text-white transition"
              >
                ➕ የጎደለ መረጃ ያክሉ
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("phone")}
                className="rounded border border-black/10 bg-mak-cream px-3 py-1.5 font-medium text-mak-black hover:bg-black hover:text-white transition"
              >
                📞 የስልክ ቁጥር ያክሉ
              </button>
              <button
                type="button"
                onClick={() => setActiveModal("website")}
                className="rounded border border-black/10 bg-mak-cream px-3 py-1.5 font-medium text-mak-black hover:bg-black hover:text-white transition"
              >
                🌐 ድር ጣቢያን ያክሉ
              </button>
            </div>
          </div>

          {/* Right Column: Google Maps Interactive Location Preview */}
          <div className="rounded-xl border border-black/10 bg-mak-cream p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-lg text-mak-black">Google Maps View</span>
                <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">Kality Gebriel</span>
              </div>
              <p className="text-xs text-mak-muted mb-4">
                Located near Kality Gebriel, Addis Ababa. Use directions to get live traffic &amp; route guidance.
              </p>

              {/* Map Graphic Box */}
              <div className="relative h-44 w-full rounded-lg bg-slate-200 border border-black/10 overflow-hidden flex items-center justify-center group shadow-inner">
                {/* Simulated map background grid */}
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
                    backgroundSize: "16px 16px",
                  }}
                />
                
                {/* Simulated route line */}
                <svg className="absolute inset-0 w-full h-full text-mak-red/50 stroke-current" strokeWidth="3" fill="none">
                  <path d="M 30 140 Q 90 90, 160 80 T 260 40" strokeDasharray="6 4" />
                </svg>

                {/* Map Pin Marker */}
                <div className="relative z-10 flex flex-col items-center animate-bounce">
                  <div className="rounded-full bg-mak-red px-3 py-1 text-white text-[11px] font-bold shadow-lg flex items-center gap-1">
                    <span>📍</span> Mak Pizza &amp; Burger
                  </div>
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-mak-red" />
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("WQ58+WCR, Addis Ababa")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-semibold text-sm opacity-0 group-hover:opacity-100 transition backdrop-blur-xs"
                >
                  Google Maps ላይ ክፈት (Open in Google Maps)
                </a>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-black/10">
              <div className="flex items-center justify-between text-xs text-mak-muted">
                <span>Google Reviews:</span>
                <span className="font-bold text-mak-black">4.3 ★ (12 Reviews)</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Mak Pizza & Burger Kality Gebriel Addis Ababa")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block w-full rounded bg-mak-black py-2.5 text-center text-xs font-semibold text-white hover:bg-mak-red transition"
              >
                በGoogle Maps አቅጣጫ አግኝ (Get Directions)
              </a>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div id="reviews-section" className="mt-8 rounded-xl border border-black/10 bg-white p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-black/10 pb-4 mb-4 gap-2">
            <div>
              <h3 className="font-display text-xl sm:text-2xl text-mak-black">
                ግምገማዎች (Google Reviews)
              </h3>
              <p className="text-xs text-mak-muted">
                4.312 Google ክለሣዎች · 4.3 Out of 5 Stars
              </p>
            </div>
            <div className="flex items-center gap-1 text-amber-500">
              {"★".repeat(4)}
              <span className="text-amber-300">★</span>
              <span className="ml-2 text-sm font-bold text-mak-black">4.3 / 5.0</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 text-sm">
            <div className="rounded-lg bg-mak-cream p-4 border border-black/5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-mak-black">Kebede A.</span>
                <span className="text-xs text-amber-500">★★★★★</span>
              </div>
              <p className="text-xs text-mak-muted leading-relaxed">
                "Great pizza in Kality Gebriel! Fast delivery and authentic hot toppings."
              </p>
            </div>
            <div className="rounded-lg bg-mak-cream p-4 border border-black/5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-mak-black">Bethlehem M.</span>
                <span className="text-xs text-amber-500">★★★★☆</span>
              </div>
              <p className="text-xs text-mak-muted leading-relaxed">
                "ለበርገርና ፒዛ በጣም ጥሩ ቦታ ነው! ቃሊቲ ገብርኤል አካባቢ ምርጥ ምርጫ።"
              </p>
            </div>
            <div className="rounded-lg bg-mak-cream p-4 border border-black/5">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-mak-black">Solomon K.</span>
                <span className="text-xs text-amber-500">★★★★★</span>
              </div>
              <p className="text-xs text-mak-muted leading-relaxed">
                "Special burger is amazing. Good prices between 800-1000 ETB for family order."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Edit / Phone / Website / Missing Info */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl animate-hero-rise">
            <div className="flex items-center justify-between border-b border-black/10 pb-3 mb-4">
              <h3 className="font-display text-xl text-mak-black">
                {activeModal === "edit" && "አርትዖት ይጠቁሙ (Suggest Edit)"}
                {activeModal === "phone" && "ስልክ ቁጥር ያክሉ (Add Phone Number)"}
                {activeModal === "website" && "ድር ጣቢያን ያክሉ (Add Website)"}
                {activeModal === "missing" && "የጎደለ መረጃ ያክሉ (Add Missing Info)"}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="text-mak-muted hover:text-mak-black font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {activeModal === "phone" && (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-mak-black block">የንግዱ ስልክ ቁጥር (Business Phone Number)</label>
                <input
                  type="text"
                  placeholder="+251 911 000 000"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full rounded border border-black/20 p-2.5 text-sm focus:border-mak-red focus:outline-none"
                />
              </div>
            )}

            {activeModal === "website" && (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-mak-black block">የድር ጣቢያ አድራሻ (Website URL)</label>
                <input
                  type="text"
                  placeholder="https://makpizza.et"
                  value={websiteInput}
                  onChange={(e) => setWebsiteInput(e.target.value)}
                  className="w-full rounded border border-black/20 p-2.5 text-sm focus:border-mak-red focus:outline-none"
                />
              </div>
            )}

            {activeModal === "missing" && (
              <div className="space-y-3">
                <label className="text-xs font-semibold text-mak-black block">የጎደለ መረጃ (Missing Details)</label>
                <textarea
                  rows={3}
                  placeholder="ተጨማሪ መረጃ እዚህ ያስገቡ..."
                  value={missingInfoInput}
                  onChange={(e) => setMissingInfoInput(e.target.value)}
                  className="w-full rounded border border-black/20 p-2.5 text-sm focus:border-mak-red focus:outline-none"
                />
              </div>
            )}

            {activeModal === "edit" && (
              <div className="space-y-3 text-xs text-mak-muted">
                <p>
                  የዚህ ንግድ ባለቤት ወይም ተወካይ ነዎት? የንግድ መረጃዎን ለማረጋጋጥ እና ለማዘመን ጥያቄዎን ይላኩ።
                </p>
                <input
                  type="text"
                  placeholder="የእርስዎ ስም / Name"
                  className="w-full rounded border border-black/20 p-2.5 text-sm text-mak-black focus:border-mak-red focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="ኢሜይል / Email"
                  className="w-full rounded border border-black/20 p-2.5 text-sm text-mak-black focus:border-mak-red focus:outline-none"
                />
              </div>
            )}

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-black/10 pt-4">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded border border-black/20 px-4 py-2 text-xs font-semibold text-mak-black hover:bg-gray-100"
              >
                ሰርዝ (Cancel)
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveModal(null);
                  showToast("መረጃው በተሳካ ሁኔታ ተልኳል! (Submitted successfully)");
                  setPhoneInput("");
                  setWebsiteInput("");
                  setMissingInfoInput("");
                }}
                className="rounded bg-mak-red px-4 py-2 text-xs font-semibold text-white hover:bg-mak-red-dark transition"
              >
                ላክ (Submit)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
