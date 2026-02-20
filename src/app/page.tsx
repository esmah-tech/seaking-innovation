import Link from "next/link";
import PageShell from "@/components/PageShell";
import SplineHero from "@/components/SplineHero";
import EtherealWavesBG from "@/components/EtherealWavesBG";
import WorkTabs from "@/components/WorkTabs";

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#472575]/12 bg-white/55 p-6 backdrop-blur-xl shadow-[0_12px_30px_rgba(71,37,117,0.10)] transition hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(71,37,117,0.16)]">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(120%_90%_at_15%_10%,rgba(210,142,255,0.22),transparent_55%),radial-gradient(120%_90%_at_90%_20%,rgba(122,164,238,0.22),transparent_55%)]" />

      <h3 className="relative text-lg font-semibold text-[#472575]">
        {title}
      </h3>
      <p className="relative mt-2 text-[#1f1230]/70">
        {desc}
      </p>

      <div className="relative mt-4 h-[2px] w-16 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#7AA4EE] via-[#D28EFF] to-[#472575] transition group-hover:scale-x-100" />
    </div>
  );
}

export default function Home() {
  return (
    <PageShell fullWidth={<SplineHero />}>
      {/* AFTER HERO — SAME LIVE BACKGROUND */}
      <section className="relative left-1/2 w-screen -ml-[50vw] py-24 overflow-hidden">
  {/* Underwater depth overlay (NEW) */}
  <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-[#1f1230]/20 to-[#1f1230]/40" />
        {/* Animated background */}
        <EtherealWavesBG />

        
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-6xl px-4">
          

          {/* Heading */}
          <div className="mt-4 text-center">
  <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
    <span className="text-[#1f1230]">Redefining Tech</span>{" "}
    <span className="bg-gradient-to-r from-[#472575] via-[#D28EFF] to-[#7AA4EE] bg-clip-text text-transparent">
      Innovations
    </span>
    <span className="text-[#1f1230]">
      {" "}— with precision and speed.
    </span>
  </h1>

  <p className="mt-4 max-w-2xl mx-auto text-[#1f1230]/70">
    We build high-end AI tools and modern web experiences
    that reduce friction and increase execution speed.
  </p>
</div>

          {/* ✅ WORK TABS — IMMEDIATELY AFTER COPY */}
          <WorkTabs />

          {/* CTAs */}
<div className="mt-20 flex flex-col items-center justify-center gap-3 sm:flex-row">
  <Link
    href="/projects"
    className="rounded-full bg-[#472575] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_40px_rgba(71,37,117,0.25)] hover:opacity-95"
  >
    See projects
  </Link>

  <Link
    href="/services"
    className="rounded-full border border-[#472575]/20 bg-white/70 px-5 py-3 text-sm font-medium text-[#472575] backdrop-blur hover:bg-white"
  >
    Explore services
  </Link>
</div>

          {/* WHAT WE DO */}
          <div className="mt-24">
            <h2 className="text-2xl font-semibold text-[#472575]">
              What we do
            </h2>
            <p className="mt-2 max-w-2xl text-[#1f1230]/70">
              Practical innovation that saves time, improves clarity, and upgrades outcomes.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <Card
                title="AI Agents"
                desc="Task-focused agents that draft, summarize, route, and execute workflows."
              />
              <Card
                title="Workflow Automation"
                desc="Connect tools to remove repetitive work and speed up execution."
              />
              <Card
                title="Product + UI"
                desc="Premium dashboards and applications with modern UX and motion."
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
