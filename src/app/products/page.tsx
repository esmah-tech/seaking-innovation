import PageShell from "@/components/PageShell";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Cards";

const products = [
  {
    tag: "Marketing",
    title: "Content Repurpose Agent",
    desc: "Turn one idea into LinkedIn posts, reels scripts, carousels, and hooks in minutes.",
  },
  {
    tag: "Conversion",
    title: "Offer + Landing Copy Generator",
    desc: "Generate a complete landing page outline, headlines, FAQs, and objections — instantly.",
  },
  {
    tag: "Automation",
    title: "Workflow Copilot",
    desc: "Daily execution assistant that turns goals into actionable steps and reminders.",
  },
  {
    tag: "Insights",
    title: "Audience Signal Scanner",
    desc: "Identify patterns in comments/DMs and turn them into content angles and offers.",
  },
];

export default function Products() {
  return (
    <PageShell>
      <PageHeader
        title="Products"
        subtitle="AI products designed for real day-to-day execution — practical, fast, and brand-aligned."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <Card key={p.title} title={p.title} desc={p.desc} tag={p.tag} />
        ))}
      </div>
    </PageShell>
  );
}
