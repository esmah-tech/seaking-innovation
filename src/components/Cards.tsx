export default function Card({
  title,
  desc,
  tag,
}: {
  title: string;
  desc: string;
  tag?: string;
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
      {tag ? (
        <p className="mb-3 inline-flex rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70">
          {tag}
        </p>
      ) : null}

      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-white/70">{desc}</p>

      <div className="mt-6 h-px w-full bg-white/10 opacity-0 transition group-hover:opacity-100" />
    </div>
  );
}
