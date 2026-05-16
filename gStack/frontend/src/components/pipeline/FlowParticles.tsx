"use client";

import { useEffect, useRef } from "react";

interface Props {
  activeStage?: string | null;
  narrativeColor?: string;
}

export function FlowParticles({ activeStage, narrativeColor }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; speed: number; col: number; opacity: number; size: number }[] = [];
    const COLS = 3; // 3 gutters between 4 columns
    const COLORS = ["#f59e0b", "#94a3b8", "#eab308"]; // raw→silver, silver→gold, gold→consumption

    // Spawn particles
    const spawn = () => {
      if (particles.length < 30) {
        const col = Math.floor(Math.random() * COLS);
        particles.push({
          x: 0,
          y: -10 - Math.random() * 40,
          speed: 0.8 + Math.random() * 1.2,
          col,
          opacity: 0.3 + Math.random() * 0.5,
          size: 2 + Math.random() * 2,
        });
      }
    };

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      spawn();

      const colWidth = w / 4;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.speed;

        // Position in gutter between columns
        const gutterX = colWidth * (p.col + 1);
        const drawX = gutterX + Math.sin(p.y * 0.02) * 3;

        // Fade in/out
        let alpha = p.opacity;
        if (p.y < 20) alpha *= p.y / 20;
        if (p.y > h - 20) alpha *= (h - p.y) / 20;

        const color = narrativeColor || COLORS[p.col];
        ctx.beginPath();
        ctx.arc(drawX, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color + Math.round(alpha * 255).toString(16).padStart(2, "0");
        ctx.fill();

        // Trail
        ctx.beginPath();
        ctx.moveTo(drawX, p.y);
        ctx.lineTo(drawX, p.y - 8);
        ctx.strokeStyle = color + Math.round(alpha * 0.3 * 255).toString(16).padStart(2, "0");
        ctx.lineWidth = 1;
        ctx.stroke();

        if (p.y > h + 10) particles.splice(i, 1);
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [narrativeColor]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      style={{ opacity: 0.8 }}
    />
  );
}
