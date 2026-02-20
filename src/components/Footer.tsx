
"use client";
import gsap from "gsap";
import { useEffect } from "react";

 


export default function Footer() {

  useEffect(() => {
    const text = document.querySelector(".seakingFill");

    gsap.to(text, {
      backgroundPosition: "100% 100%",
      duration: 2.4,
      ease: "power2.out",
      repeat: -1,
      yoyo: true
    });
  }, []);

  return (
    <footer className="relative mt-24 overflow-hidden">

      {/* FOOTER BACKGROUND (UNCHANGED / ORIGINAL FEEL) */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            linear-gradient(
              to bottom,
              rgb(239, 239, 239) 0%,
              rgba(230,234,255,0.85) 30%,
              rgba(230,234,255,1) 100%
            )
          `,
        }}
      />

      {/* TOP CONTENT */}
      <div className="px-6 pt-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4 text-sm text-[var(--muted)]">
            <span>Social</span>
            <span>IG</span>
            <span>IN</span>
            <span>X</span>
          </div>

          <div className="flex gap-2">
            {["Products", "Labs", "About", "Contact"].map((item) => (
              <span
                key={item}
                className="rounded-full bg-white/70 px-4 py-1.5 text-sm backdrop-blur"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="mt-10 border-t border-black/10" />

      {/* META */}
      <div className="px-6 py-6 flex justify-between text-sm text-[var(--muted)]">
        <span>© {new Date().getFullYear()} Seaking Innovation</span>
        <span>Terms · Privacy</span>
      </div>

      {/* FULL-BLEED BRAND */}
      <div className="seaking-brand">
  <h1 className="seakingFill">SEAKING</h1>
</div>

    </footer>
  );
}
