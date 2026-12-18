import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = { className?: string; intensity?: number };

/**
 * The signature visual: a 3D wave surface drawn as flowing signal lines with travelling nodes.
 * Purely decorative. It pauses off screen and draws a single still frame for reduced motion.
 */
export function WaveField({ className, intensity = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(canvas);
    const electric = styles.getPropertyValue("--electric").trim() || "blue";
    const cyan = styles.getPropertyValue("--cyan").trim() || "cyan";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const rows = 26;
    const cols = 64;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const point = (r: number, c: number, t: number) => {
      const depth = r / (rows - 1); // 0 = far, 1 = near
      const x = c / (cols - 1) - 0.5;
      const scale = 0.45 + depth * 1.1;
      const wave =
        Math.sin(x * 7 + t * 0.9 + depth * 3.2) * 0.55 +
        Math.sin(x * 3.1 - t * 0.6 + depth * 6) * 0.45 +
        Math.cos(depth * 9 + t * 0.5) * 0.25;
      const px = width * 0.5 + x * width * 1.5 * scale;
      const py = height * (0.34 + depth * depth * 0.62) + wave * height * 0.05 * scale * intensity;
      return [px, py] as const;
    };

    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, width, height);
      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1);
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const [x, y] = point(r, c, t);
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = r % 4 === 0 ? cyan : electric;
        ctx.globalAlpha = 0.08 + depth * 0.42;
        ctx.lineWidth = 0.6 + depth * 1.1;
        ctx.stroke();
      }
      // travelling signal nodes
      for (let i = 0; i < 9; i++) {
        const r = (i * 5 + 3) % rows;
        const progress = (t * (0.035 + i * 0.006) + i * 0.137) % 1;
        const [x, y] = point(r, progress * (cols - 1), t);
        const depth = r / (rows - 1);
        ctx.globalAlpha = 0.35 + depth * 0.65;
        ctx.fillStyle = cyan;
        ctx.beginPath();
        ctx.arc(x, y, 1.4 + depth * 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.12 + depth * 0.14;
        ctx.beginPath();
        ctx.arc(x, y, 6 + depth * 10, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      frame = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(4000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    if (reduce) draw(4000);
    else frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [intensity]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none block size-full", className)} />;
}
