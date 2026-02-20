import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageShell({
  fullWidth,
  children,
}: {
  fullWidth?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />

      {/* FULL-BLEED HERO */}
      {fullWidth}

      {/* MAIN CONTENT — NO BACKGROUND, NO TOP GAP */}
      <main className="relative mx-auto w-full max-w-7xl px-4 pb-16">
        {children}
      </main>

      <Footer />
    </div>
  );
}

