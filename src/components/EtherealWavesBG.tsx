"use client";

import { useEffect } from "react";

export default function EtherealWavesBG() {
  useEffect(() => {
    function generateStars(count: number, opacity = 0.85) {
      const shadows: string[] = [];
      for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * 2000);
        const y = Math.floor(Math.random() * 2000);
        const starOpacity = opacity * (0.5 + Math.random() * 0.5);
        shadows.push(`${x}px ${y}px rgba(255, 255, 255, ${starOpacity})`);
      }
      return shadows.join(", ");
    }

    document.documentElement.style.setProperty("--stars-small", generateStars(700, 0.55));
    document.documentElement.style.setProperty("--stars-medium", generateStars(220, 0.65));
    document.documentElement.style.setProperty("--stars-big", generateStars(120, 0.75));
  }, []);

  return (
    <div className="ethereal-bg" aria-hidden="true">
      <div className="wave-container">
        <div className="flow-wave flow-wave-1" />
        <div className="flow-wave flow-wave-2" />
        <div className="flow-wave flow-wave-3" />
        <div className="flow-wave flow-wave-4" />
      </div>

      <div className="ambient-glow" />
      <div className="glass-overlay" />

      <div id="stars" />
      <div id="stars2" />
      <div id="stars3" />

      <div className="edge-fade" />
    </div>
  );
}
