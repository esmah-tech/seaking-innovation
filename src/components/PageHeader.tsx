export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="mb-10">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-white/70">{subtitle}</p>
      <div className="mt-6 h-px w-full bg-white/10" />
    </header>
  );
}
