import { useEffect, useRef } from "react";

/** Event-driven canvas: no ongoing loop, one small layer, no React updates on pointer move. */
export function MagnetGrid({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const host = el?.parentElement;
    const ctx = el?.getContext("2d");
    if (!el || !host || !ctx) return;
    let width = 0, height = 0, frame = 0;
    let point: { x: number; y: number } | null = null;
    let touchReset: number | undefined;
    const draw = () => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      const spacing = width < 600 ? 29 : 37;
      const radius = width < 600 ? 99 : 143;
      for (let y = 12; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          // Keep the busy texture towards the edges, not directly behind the copy.
          const edge = .52 + .48 * Math.abs((x / width - .5) * 2);
          const dx = point ? point.x - x : 0, dy = point ? point.y - y : 0;
          const distance = Math.hypot(dx, dy);
          const weight = point ? Math.max(0, 1 - distance / radius) : 0;
          const pull = weight * .19;
          ctx.beginPath();
          ctx.arc(x + dx * pull, y + dy * pull, 1 + weight * 2.35, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(73, 185, 255, ${edge * .24 + weight * .65})`;
          ctx.fill();
        }
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      el.width = Math.ceil(width * ratio); el.height = Math.ceil(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      schedule();
    };
    const update = (event: PointerEvent) => {
      if (paused) return;
      const rect = host.getBoundingClientRect();
      point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      schedule();
    };
    const move = (e: PointerEvent) => { if (e.pointerType !== "touch") update(e); };
    const clear = () => { point = null; schedule(); };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      update(e);
      window.clearTimeout(touchReset);
      touchReset = window.setTimeout(clear, 550);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host); resize();
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerdown", down, { passive: true });
    host.addEventListener("pointerleave", clear);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame); window.clearTimeout(touchReset);
      host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointerleave", clear);
    };
  }, [paused]);
  return <canvas className="hero-magnet-grid" ref={canvas} aria-hidden="true"/>;
}
