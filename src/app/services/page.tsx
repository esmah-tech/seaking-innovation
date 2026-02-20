import PageShell from "@/components/PageShell"; 
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Cards";

const services = [
  {
    tag: "Strategy → Build",
    title: "AI Product MVP",
    desc: "From idea to working MVP with clean UX, fast iterations, and real user flows.",
  },
  {
    tag: "Agents",
    title: "AI Agent Workflows",
    desc: "Task-specific agents that draft, summarize, route decisions, and execute actions.",
  },
  {
    tag: "Automation",
    title: "Systems + Integrations",
    desc: "Notion, Sheets, email, CRMs — connected into one smooth execution pipeline.",
  },
  {
    tag: "Web",
    title: "Premium Websites",
    desc: "High-end landing pages with modern UI, motion, and conversion-first structure.",
  },
  {
    tag: "UX",
    title: "UI/UX Refinement",
    desc: "Make your product feel expensive: spacing, typography, hierarchy, and micro-interactions.",
  },
  {
    tag: "Support",
    title: "Iteration + Maintenance",
    desc: "Ship updates fast, fix issues, and continuously improve performance and clarity.",
  },
];

export default function Services() {
  return (
    <PageShell>
      <PageHeader
        title="Services"
        subtitle="We build AI products, automation systems, and premium web experiences — with speed and polish."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((s) => (
          <Card key={s.title} title={s.title} desc={s.desc} tag={s.tag} />
        ))}
      </div>
    </PageShell>
  );
}
