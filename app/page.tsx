'use client'

import { useState } from "react";

type ChevronDownProps = {
  open: boolean;
};

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="10" fill="#22C55E" />
    <path d="M6 10.5l2.5 2.5 5.5-5.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDown = ({ open }: ChevronDownProps) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
    <path d="M5 7.5l5 5 5-5" stroke="#6B7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WavyDividerWhite = () => (
  <div className="w-full overflow-hidden leading-none -mb-1">
    <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
      <path
        d="M0,30 C120,60 240,0 360,30 C480,60 600,0 720,30 C840,60 960,0 1080,30 C1200,60 1320,0 1440,30 L1440,60 L0,60 Z"
        fill="white"
      />
    </svg>
  </div>
);

const WavyDividerPeach = () => (
  <div className="w-full overflow-hidden leading-none -mb-1">
    <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
      <path
        d="M0,30 C120,60 240,0 360,30 C480,60 600,0 720,30 C840,60 960,0 1080,30 C1200,60 1320,0 1440,30 L1440,60 L0,60 Z"
        fill="#F5D9C2"
      />
    </svg>
  </div>
);

const features = [
  {
    title: "Lorem Ipsum is simply",
    desc: "Lorem Ipsum is simply dummy text of the printing and types",
  },
  {
    title: "Lorem Ipsum is simply",
    desc: "Lorem Ipsum is simply dummy text of the printing and types",
  },
  {
    title: "Lorem Ipsum is simply",
    desc: "Lorem Ipsum is simply dummy text of the printing and types",
  },
];

const faqs = [
  "Lorem Ipsum is simply dummy text of the printing and typesetting",
  "Lorem Ipsum is simply dummy text of the printing and typesetting",
  "Lorem Ipsum is simply dummy text of the printing and typesetting",
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen font-sans bg-white">
      <main>
        {/* ── HERO ── */}
        <section className="relative min-h-[480px] flex flex-col overflow-hidden">

          {/* Halftone dot background */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at 15% 60%, #00E5FF88 0%, transparent 45%), radial-gradient(ellipse at 50% 40%, #CC66FF66 0%, transparent 45%), radial-gradient(ellipse at 85% 30%, #FFEE5599 0%, transparent 45%), radial-gradient(ellipse at 70% 80%, #AA44FF55 0%, transparent 35%)",
              backgroundColor: "#e8f4f8",
            }}
          />

          {/* Dot grid overlay */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.18) 1px, transparent 1px)",
              backgroundSize: "10px 10px",
            }}
          />

          {/* Login button */}
          <div className="relative z-10 flex justify-end px-8 pt-6">
            <button className="flex items-center gap-1.5 rounded-full border-2 border-orange-500 bg-white px-5 py-1.5 text-sm font-semibold text-orange-500 hover:bg-orange-50 transition-colors cursor-pointer">
              Login
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Hero text */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-8 text-center">
            <h1 className="max-w-lg text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
              Lorem Ipsum is simply dummy<br />text of the printing
            </h1>
            <p className="mt-3 max-w-md text-sm text-gray-600">
              Lorem Ipsum is simply dummy text of the printing and typesetting
            </p>
            <button className="mt-6 flex items-center gap-2 rounded-full bg-orange-500 px-8 py-3 text-sm font-bold text-white shadow-md hover:bg-orange-600 transition-colors cursor-pointer">
              Button
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7 3l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Wavy bottom edge */}
          <div className="relative z-10">
            <WavyDividerWhite />
          </div>
        </section>

        {/* ── TRUST CARD ── */}
        <section className="relative z-10 -mt-2 px-4 pb-12">
          <div className="mx-auto max-w-xl rounded-3xl bg-white px-8 py-8 shadow-xl">
            <h2 className="text-center text-lg font-bold text-gray-900">
              Lorem Ipsum is simply
            </h2>
            <p className="mt-1.5 text-center text-sm text-gray-500">
              Lorem Ipsum is simply dummy text of the printing and
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              {["XYZ", "XYZ", "XYZ", "XYZ"].map((item, i) => (
                <span key={i} className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                  <CheckIcon />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="px-6 py-12">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Lorem Ipsum is simply dummy text
          </h2>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-3">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                {/* Yellow icon placeholder */}
                <div className="h-14 w-14 rounded-2xl bg-yellow-300" />
                <h3 className="mt-4 text-sm font-bold text-gray-900">{f.title}</h3>
                <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="px-6 py-12">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Frequently asked questions
          </h2>
          <div className="mx-auto mt-8 max-w-lg space-y-3">
            {faqs.map((q, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 bg-gray-50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <span>{q}</span>
                  <ChevronDown open={openFaq === i} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
      {/* ── FOOTER ── */}
      <div className="mt-8">
        <WavyDividerPeach />
        <footer className="bg-[#F5D9C2] px-8 py-8">
          <div className="mx-auto flex max-w-3xl items-center justify-between">
            <p className="text-sm text-gray-600">All Rights Reserved</p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-700 hover:text-gray-900 hover:underline transition-colors">
                Terms of Use
              </a>
              <a href="#" className="text-sm text-gray-700 hover:text-gray-900 hover:underline transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
