"use client";

import { useState, useEffect } from "react";

const BREEDS = ["Small Coat", "Medium Coat", "Large Coat"];
const SERVICES = [
  { name: "Full Groom", desc: "Wash, cut, nails & ears", time: "1h 45m", price: "$85" },
  { name: "Spa Treatment", desc: "Furminator, blueberry facial & paw soak", time: "2h 15m", price: "$120" },
];

const CALENDAR_DAYS = Array.from({ length: 28 }, (_, i) => i + 1);

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/60 bg-white/[0.02] backdrop-blur-xl">
      <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border-b border-white/[0.06]">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 mx-4">
          <div className="flex items-center justify-center gap-2 bg-white/[0.04] rounded-md px-3 py-1.5 text-xs text-neutral-500 font-mono">
            <svg className="w-3.5 h-3.5 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
            <span className="text-neutral-400">groomengine.io</span>
            <span className="text-neutral-700">/demo</span>
          </div>
        </div>
        <div className="w-5" />
      </div>
      <div className="flex min-h-[420px]">
        <div className="hidden sm:flex flex-col items-center gap-3 w-14 border-r border-white/[0.06] py-4 bg-white/[0.01]">
          {[
            { icon: "grid", label: "Dashboard" },
            { icon: "calendar", label: "Bookings" },
            { icon: "user", label: "Clients" },
            { icon: "settings", label: "Settings" },
          ].map((item) => (
            <button
              key={item.label}
              className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.06] transition-all group relative"
              title={item.label}
            >
              {item.icon === "grid" && (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                </svg>
              )}
              {item.icon === "calendar" && (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                </svg>
              )}
              {item.icon === "user" && (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
              )}
              {item.icon === "settings" && (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
              )}
            </button>
          ))}
        </div>
        <div className="flex-1 p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

function StepIndicator({ current, steps }: { current: number; steps: string[] }) {
  return (
    <div className="flex items-center gap-2 pb-5 mb-5 border-b border-white/[0.06]">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full text-[11px] font-semibold flex items-center justify-center transition-all ${
                i <= current
                  ? "bg-white text-neutral-950"
                  : "bg-white/[0.05] text-neutral-600 border border-white/[0.08]"
              }`}
            >
              {i < current ? (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              ) : (
                i + 1
              )}
            </span>
            <span className={`text-xs ${i <= current ? "text-neutral-300" : "text-neutral-600"}`}>
              {label}
            </span>
          </div>
          {i < steps.length - 1 && <span className="w-6 h-px bg-white/[0.06]" />}
        </div>
      ))}
    </div>
  );
}

function AnimatedCheckmark() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 400);
    return () => clearTimeout(t);
  }, []);
  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-400/20 transition-all duration-500 ease-out ${
        show ? "opacity-100 scale-100" : "opacity-0 scale-50"
      }`}
    >
      <svg className="w-3 h-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
    </span>
  );
}

export default function Home() {
  const [step, setStep] = useState<"breed" | "services" | "calendar" | "checkout">("breed");
  const [selectedBreed, setSelectedBreed] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [checkoutAnim, setCheckoutAnim] = useState(false);

  function handleBookNow() {
    setCheckoutAnim(true);
    setTimeout(() => setStep("checkout"), 600);
  }

  function reset() {
    setStep("breed");
    setSelectedBreed(null);
    setSelectedServices([]);
    setSelectedDate(null);
    setCheckoutAnim(false);
  }

  const canProceedToServices = selectedBreed !== null;
  const canProceedToCalendar = selectedServices.length > 0;
  const canBook = selectedDate !== null;

  const stepIndex = step === "breed" ? 0 : step === "services" ? 1 : step === "calendar" ? 2 : 3;

  return (
    <main className="bg-gradient-to-b from-neutral-950 to-neutral-900 min-h-screen text-white font-['Inter',system-ui,sans-serif] relative">
      {/* ───────── Ambient background glows ───────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/25 via-transparent to-transparent blur-3xl" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/15 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/10 via-transparent to-transparent blur-3xl" />
      </div>

      {/* ───────── Hero ───────── */}
      <section className="relative">
        <div className="max-w-6xl mx-auto px-5 pt-10 pb-20 sm:pt-14 sm:pb-28">
          <nav className="flex items-center justify-between mb-20 sm:mb-28">
            <span className="text-lg font-semibold tracking-tight text-white">NextReach Studio</span>
            <span className="text-xs text-neutral-600 tracking-widest uppercase">B2B · Demo</span>
          </nav>

          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/[0.08] text-xs text-neutral-500 tracking-wide mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 animate-pulse" />
              Engineered for luxury grooming salons
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-white">
              A Premium Booking Experience for Elite Pet Care.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-neutral-500 leading-relaxed max-w-2xl mx-auto">
              Frictionless 24/7 client intake engineered for luxury grooming salons holding clippers, not laptops.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => document.getElementById("widget")?.scrollIntoView({ behavior: "smooth" })}
                className="group relative px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide text-white overflow-hidden transition-all duration-300"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-neutral-300 via-white to-neutral-300 opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="absolute inset-0 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-400 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                <span className="relative text-neutral-950">Launch Booking Demo</span>
              </button>
              <button className="px-8 py-3.5 rounded-xl border border-white/[0.08] text-sm text-neutral-400 hover:bg-white/[0.03] transition-colors">
                Watch Overview →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Revenue Leak ───────── */}
      <section className="relative max-w-5xl mx-auto px-5 pb-24 sm:pb-32">
        <div className="text-center mb-14">
          <span className="text-xs text-neutral-600 tracking-[0.2em] uppercase">The Friction Audit</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Every minute offline is revenue lost.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="group p-7 sm:p-8 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.12] transition-all shadow-2xl shadow-black/40">
            <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Hands in the Salon?</h3>
            <p className="text-neutral-500 leading-relaxed text-sm">
              You can&apos;t answer DMs or pick up the phone while styling a pet. Every missed ping is a booking that walks to the competitor down the street.
            </p>
          </div>
          <div className="group p-7 sm:p-8 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] hover:border-white/[0.12] transition-all shadow-2xl shadow-black/40">
            <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Frictionless Checkout</h3>
            <p className="text-neutral-500 leading-relaxed text-sm">
              Eliminate drop-offs. Give pet owners a sub-1.5 second booking experience instead of making them wait for a manual text reply.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Booking Widget ───────── */}
      <section id="widget" className="relative max-w-4xl mx-auto px-5 pb-24 sm:pb-32 scroll-mt-16">
        <div className="text-center mb-12">
          <span className="text-xs text-neutral-600 tracking-[0.2em] uppercase">Live Demo</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">See it in action.</h2>
        </div>

        <BrowserFrame>
          {step !== "checkout" && (
            <StepIndicator
              current={stepIndex}
              steps={["Coat Type", "Services", "Date & Time"]}
            />
          )}

          {step === "breed" && (
            <div className="space-y-5">
              <p className="text-sm font-medium text-neutral-400 tracking-wide">Select your pet&apos;s coat type</p>
              <div className="grid grid-cols-3 gap-3">
                {BREEDS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBreed(b)}
                    className={`p-5 rounded-xl border text-sm font-medium transition-all ${
                      selectedBreed === b
                        ? "border-white/30 bg-white/10 text-white shadow-[0_0_24px_-8px_rgba(255,255,255,0.15)]"
                        : "border-white/[0.06] bg-white/[0.02] text-neutral-500 hover:border-white/20 hover:text-neutral-300 hover:bg-white/[0.04]"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <button
                disabled={!canProceedToServices}
                onClick={() => setStep("services")}
                className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                  canProceedToServices
                    ? "bg-white text-neutral-950 hover:bg-neutral-200"
                    : "bg-white/[0.03] text-neutral-700 cursor-not-allowed border border-white/[0.06]"
                }`}
              >
                Continue
              </button>
            </div>
          )}

          {step === "services" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                <button onClick={() => setStep("breed")} className="hover:text-neutral-300 transition-colors">&larr; Back</button>
                <span className="text-neutral-700">|</span>
                <span className="text-neutral-400 font-medium">Add services</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {SERVICES.map((s) => {
                  const active = selectedServices.includes(s.name);
                  return (
                    <button
                      key={s.name}
                      onClick={() =>
                        setSelectedServices((p) =>
                          p.includes(s.name) ? p.filter((x) => x !== s.name) : [...p, s.name]
                        )
                      }
                      className={`w-full flex flex-col items-start gap-3 p-5 rounded-xl border text-left transition-all ${
                        active
                          ? "border-white/25 bg-white/10 shadow-[0_0_20px_-10px_rgba(255,255,255,0.1)]"
                          : "border-white/[0.06] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-start gap-3 w-full">
                        <span
                          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                            active ? "bg-white border-white" : "border-white/20"
                          }`}
                        >
                          {active && (
                            <svg className="w-3 h-3 text-neutral-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                          )}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-white">{s.name}</p>
                          <p className="text-xs text-neutral-500 mt-1">{s.desc}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 ml-8 text-xs text-neutral-500">
                        <span className="flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                          </svg>
                          {s.time}
                        </span>
                        <span className="text-white/60 font-semibold">{s.price}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                disabled={!canProceedToCalendar}
                onClick={() => setStep("calendar")}
                className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                  canProceedToCalendar
                    ? "bg-white text-neutral-950 hover:bg-neutral-200"
                    : "bg-white/[0.03] text-neutral-700 cursor-not-allowed border border-white/[0.06]"
                }`}
              >
                Continue
              </button>
            </div>
          )}

          {step === "calendar" && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                <button onClick={() => setStep("services")} className="hover:text-neutral-300 transition-colors">&larr; Back</button>
                <span className="text-neutral-700">|</span>
                <span className="text-neutral-400 font-medium">Pick a date</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-400 font-medium">July 2026</span>
                <div className="flex gap-2">
                  <button className="w-7 h-7 rounded-md bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-500 hover:text-white transition-colors">&larr;</button>
                  <button className="w-7 h-7 rounded-md bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-500 hover:text-white transition-colors">&rarr;</button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                  <span key={d} className="text-center text-xs text-neutral-700 py-1">{d}</span>
                ))}
                {Array.from({ length: 3 }, (_, i) => (
                  <div key={`pad-${i}`} />
                ))}
                {CALENDAR_DAYS.map((day) => {
                  const disabled = day <= 12;
                  return (
                    <button
                      key={day}
                      disabled={disabled}
                      onClick={() => setSelectedDate(day)}
                      className={`aspect-square rounded-lg text-sm font-medium flex items-center justify-center transition-all ${
                        disabled
                          ? "text-neutral-800 cursor-not-allowed"
                          : selectedDate === day
                            ? "bg-white text-neutral-950 shadow-[0_0_20px_-8px_rgba(255,255,255,0.25)]"
                            : "text-neutral-400 bg-white/[0.02] border border-white/[0.05] hover:border-white/20 hover:bg-white/[0.04]"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-3 pt-1">
                <button
                  onClick={handleBookNow}
                  disabled={!canBook}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                    canBook
                      ? "bg-white text-neutral-950 hover:bg-neutral-200"
                      : "bg-white/[0.03] text-neutral-700 cursor-not-allowed border border-white/[0.06]"
                  }`}
                >
                  Complete Booking
                </button>
                <button
                  onClick={reset}
                  className="px-5 py-3 rounded-xl border border-white/[0.08] text-sm text-neutral-500 hover:text-neutral-300 hover:bg-white/[0.03] transition-all"
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          {step === "checkout" && (
            <div className="text-center py-14 space-y-6">
              <div className="flex justify-center">
                <span className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-400/10 border border-emerald-400/20 shadow-[0_0_40px_-12px_rgba(52,211,153,0.2)] transition-all duration-700 ${checkoutAnim ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}>
                  <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </span>
              </div>
              <div className={`transition-all duration-700 delay-200 ${checkoutAnim ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <h3 className="text-xl font-semibold text-white mb-2">Booking Confirmed</h3>
                <p className="text-sm text-neutral-500">
                  {selectedBreed} &middot; {selectedServices.join(" + ")} &middot; July {selectedDate}, 2026
                </p>
              </div>
              <div className={`flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-neutral-500 transition-all duration-700 delay-[400ms] ${checkoutAnim ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <span className="flex items-center gap-2"><AnimatedCheckmark /> Instant confirmation</span>
                <span className="flex items-center gap-2"><AnimatedCheckmark /> Auto-synced to calendar</span>
                <span className="flex items-center gap-2"><AnimatedCheckmark /> Reminder scheduled</span>
              </div>
              <button
                onClick={reset}
                className={`mt-4 px-6 py-2.5 rounded-xl border border-white/[0.08] text-sm text-neutral-500 hover:text-white hover:bg-white/[0.03] transition-all duration-700 delay-[600ms] ${
                  checkoutAnim ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                Start Over
              </button>
            </div>
          )}
        </BrowserFrame>
      </section>

      {/* ───────── Integration Layer ───────── */}
      <section className="relative max-w-4xl mx-auto px-5 pb-24 sm:pb-32">
        <div className="p-8 sm:p-10 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] text-center shadow-2xl shadow-black/40">
          <div className="flex items-center justify-center gap-3 mb-4">
            <svg className="w-5 h-5 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
            <span className="text-xs text-neutral-600 tracking-[0.15em] uppercase">Integration Layer</span>
          </div>
          <p className="text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug">
            Zero Operational Friction. Plugs seamlessly directly into MoeGo, Vagaro, and Groomer.io dashboards without data migration.
          </p>
        </div>
      </section>

      {/* ───────── Footer CTA ───────── */}
      <footer className="relative max-w-3xl mx-auto px-5 pb-20 sm:pb-28 text-center">
        <div className="p-8 sm:p-10 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.06] shadow-2xl shadow-black/40">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            Ready to claim your 48-Hour Risk-Free Pilot?
          </h2>
          <p className="text-neutral-500 leading-relaxed mb-8">
            Drop a DM with the word <span className="text-white font-semibold tracking-wide">&lsquo;PILOT&rsquo;</span> on Instagram to deploy this interface for your salon.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group relative px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide text-white overflow-hidden transition-all duration-300">
              <span className="absolute inset-0 bg-gradient-to-r from-neutral-300 via-white to-neutral-300 opacity-90 group-hover:opacity-100 transition-opacity" />
              <span className="absolute inset-0 bg-gradient-to-r from-neutral-400 via-neutral-200 to-neutral-400 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
              <span className="relative text-neutral-950">DM &ldquo;PILOT&rdquo; on Instagram</span>
            </button>
            <span className="text-xs text-neutral-700">or visit groomengine.io</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
