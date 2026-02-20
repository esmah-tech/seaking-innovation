"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const TABS = [
  { label: "SaaS Products", image: "/mockups/saas.png" },
  { label: "Web Applications", image: "/mockups/webapps.png" },
  { label: "AI Agents", image: "/mockups/agents.png" },
  { label: "Workflow Automation", image: "/mockups/automation.png" },
  { label: "AI Chatbot", image: "/mockups/chatbots.png" },
];

export default function WorkTabs() {
  const [active, setActive] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  const container = containerRef.current;
  const indicator = indicatorRef.current;

  if (!container || !indicator) return;

  const buttons = container.querySelectorAll("button");
  const btn = buttons[active] as HTMLElement | undefined;

  if (!btn) return;

  indicator.style.width = `${btn.offsetWidth}px`;
  indicator.style.transform = `translateX(${btn.offsetLeft}px)`;
}, [active]);

  return (
    <section className="relative mt-24">
      {/* Liquid Glass Tabs */}
      <div className="relative mx-auto w-fit">
        <div
          ref={containerRef}
          className="
            relative flex items-center gap-1
            rounded-full
            bg-white/30
            backdrop-blur-2xl
            border border-white/40
            shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_20px_50px_rgba(71,37,117,0.25)]
            p-1
          "
        >
          {/* Active liquid pill */}
          <div
            ref={indicatorRef}
            className="
              absolute top-1 bottom-1 left-0
              rounded-full
              bg-white/60
              backdrop-blur-xl
              shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_8px_25px_rgba(71,37,117,0.25)]
              transition-all duration-300 ease-out
            "
          />

          {TABS.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setActive(i)}
              className={`
                relative z-10 px-4 py-2 text-sm font-medium
                transition-colors whitespace-nowrap
                ${
                  active === i
                    ? "text-[#472575]"
                    : "text-[#1f1230]/70 hover:text-[#472575]"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Screen */}
      <div className="relative mt-14 mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#472575]/15 bg-white/40 backdrop-blur-xl shadow-[0_30px_90px_rgba(71,37,117,0.25)]">
        <div key={active} className="animate-fade">
          <Image
            src={TABS[active].image}
            alt={TABS[active].label}
            width={1400}
            height={900}
            className="w-full object-contain p-6"
            priority
          />
        </div>
      </div>
    </section>
  );
}