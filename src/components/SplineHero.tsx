"use client";

export default function SplineHero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[calc(100vh-72px)] min-h-[560px] w-full overflow-hidden">
        <iframe
          src="https://my.spline.design/underwatertransition-Es9s40bKciMilqFUBay7XoM5/?v=2"
          frameBorder="0"
          className="absolute inset-0 w-full h-full"
        />
        
        {/* Solid overlay at bottom to completely hide watermark */}
        <div 
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: '200px',
            background: 'linear-gradient(to top, #d4dff7 0%, #d4dff7 15%, rgba(212, 223, 247, 0.95) 25%, rgba(212, 223, 247, 0.85) 35%, rgba(212, 223, 247, 0.7) 50%, rgba(212, 223, 247, 0.45) 65%, rgba(212, 223, 247, 0.25) 80%, rgba(212, 223, 247, 0.08) 92%, transparent 100%)'
          }}
        />
      </div>
    </section>
  );
}