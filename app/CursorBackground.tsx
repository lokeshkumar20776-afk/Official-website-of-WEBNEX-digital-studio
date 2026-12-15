
"use client";

import { useEffect, useState } from "react";

const particles = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 19) % 100}%`,
  size: 2 + (i % 3),
  delay: `${(i % 10) * -1.2}s`,
  duration: `${12 + (i % 12)}s`,
}));

export default function CursorBackground() {
  const [position, setPosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMove = (event: MouseEvent | TouchEvent) => {
      const point =
        "touches" in event ? event.touches[0] : event;

      if (!point) return;

      setPosition({
        x: point.clientX,
        y: point.clientY,
      });
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
    };
  }, []);

  return (
    <div className="interactive-background">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="floating-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}

      <div
        className="cursor-glow"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </div>
  );
}
