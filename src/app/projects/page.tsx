import PageShell from "@/components/PageShell";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Cards";

const projects = [
  {
    tag: "Brand Website",
    title: "Seaking Innovation",
    desc: "Futuristic brand site built with Next.js + Tailwind with a premium UI foundation.",
  },
  {
    tag: "Automation",
    title: "n8n Screenshot → Notion Agent",
    desc: "Workflow that turns screenshots + notes into structured tasks and logs automatically.",
  },
  {
    tag: "Marketing",
    title: "Seaking Marketing Case System",
    desc: "Positioning + content engine structure built to support lead-gen and brand clarity.",
  },
  {
    tag: "Prototype",
    title: "AI Offer Builder MVP",
    desc: "Prototype that generates landing copy and offer structure from a short input form.",
  },
];

export default function Projects() {
  return (
    <PageShell>
      <PageHeader
        title="Projects"
        subtitle="A selection of shipped work — websites, MVPs, and automation systems."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <Card key={p.title} title={p.title} desc={p.desc} tag={p.tag} />
        ))}
      </div>
    </PageShell>
  );
}
