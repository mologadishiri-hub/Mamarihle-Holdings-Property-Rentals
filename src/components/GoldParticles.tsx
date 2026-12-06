import { useEffect, useRef, type CSSProperties } from "react";

interface GoldParticlesProps {
  density?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  pulseOffset: number;
}

interface Bubble {
  baseX: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
}

const WATERFALL_STREAMS = [
  { left: "8%", duration: "11s", delay: "-2s", opacity: 0.26, width: "1.5px" },
  { left: "24%", duration: "14s", delay: "-6s", opacity: 0.2, width: "1px" },
  { left: "46%", duration: "12.5s", delay: "-4s", opacity: 0.24, width: "1.5px" },
  { left: "70%", duration: "10.5s", delay: "-8s", opacity: 0.22, width: "1px" },
  { left: "89%", duration: "13.5s", delay: "-3s", opacity: 0.26, width: "1.5px" },
] as const;

export function GoldParticles({ density = 26, className = "" }: GoldParticlesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;
    let lastTime = 0;
    let particles: Particle[] = [];
    let bubbles: Bubble[] = [];

    const createParticles = (w: number, h: number, count: number): Particle[] =>
      Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 1 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 10,
        vy: -(5 + Math.random() * 11),
        alpha: 0.18 + Math.random() * 0.3,
        pulseOffset: idx * 0.7,
      }));

    const createBubbles = (w: number, h: number, count: number): Bubble[] =>
      Array.from({ length: count }, (_, idx) => ({
        baseX: Math.random() * w,
        y: Math.random() * h,
        radius: 3.5 + Math.random() * 6.5,
        speedY: 14 + Math.random() * 18,
        swayAmp: 6 + Math.random() * 14,
        swaySpeed: 0.55 + Math.random() * 0.65,
        phase: idx * 1.3 + Math.random() * Math.PI * 2,
        alpha: 0.14 + Math.random() * 0.22,
      }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(0, rect.width);
      const nextHeight = Math.max(0, rect.height);
      if (nextWidth < 1 || nextHeight < 1) return;

      const prevWidth = width;
      const prevHeight = height;
      const dpr = Math.min(window.devicePixelRatio || 1, nextWidth < 640 ? 1.5 : 2);

      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const particleCount = width < 640 ? Math.max(14, Math.floor(density * 0.65)) : density;
      const bubbleCount =
        width < 640
          ? Math.max(5, Math.floor(density * 0.28))
          : Math.max(7, Math.floor(density * 0.34));

      // Preserve motion across minor mobile address-bar height changes
      if (particles.length === particleCount && prevWidth > 0 && Math.abs(prevWidth - width) < 24) {
        const scaleY = prevHeight > 0 ? height / prevHeight : 1;
        for (const p of particles) {
          p.x = Math.min(width, Math.max(0, p.x));
          p.y = Math.min(height, Math.max(0, p.y * scaleY));
        }
        for (const b of bubbles) {
          b.baseX = Math.min(width, Math.max(0, b.baseX));
          b.y = Math.min(height, Math.max(0, b.y * scaleY));
        }
        return;
      }

      particles = createParticles(width, height, particleCount);
      bubbles = createBubbles(width, height, bubbleCount);
    };

    const drawFrame = (time: number) => {
      if (width < 1 || height < 1) {
        if (!reducedMotion && isVisible) {
          animationFrameId = window.requestAnimationFrame(drawFrame);
        }
        return;
      }

      const dt = lastTime > 0 ? Math.min(0.05, (time - lastTime) / 1000) : 0.016;
      lastTime = time;
      const seconds = time * 0.001;

      ctx.clearRect(0, 0, width, height);

      // 1. Champagne-gold floating background particles
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }

        const shimmer = reducedMotion ? 1 : 0.68 + 0.32 * Math.sin(seconds * 1.4 + p.pulseOffset);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(198, 165, 107, ${(p.alpha * shimmer).toFixed(3)})`;
        ctx.fill();
      }

      // 2. Natural upward floating gold-and-ivory bubbles
      for (const b of bubbles) {
        if (!reducedMotion) {
          b.y -= b.speedY * dt;
          if (b.y < -b.radius * 2) {
            b.y = height + b.radius * 2;
            b.baseX = Math.random() * width;
          }
        }

        const sway = reducedMotion ? 0 : Math.sin(seconds * b.swaySpeed + b.phase) * b.swayAmp;
        const bx = b.baseX + sway;
        const progress = Math.min(1, Math.max(0, b.y / Math.max(1, height)));
        const edgeFade = Math.min(1, progress * 4.5, (1 - progress) * 4.5);
        const alpha = b.alpha * Math.max(0.15, edgeFade);

        ctx.beginPath();
        ctx.arc(bx, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 244, 238, ${(alpha * 0.24).toFixed(3)})`;
        ctx.fill();
        ctx.lineWidth = 0.85;
        ctx.strokeStyle = `rgba(198, 165, 107, ${(alpha * 1.15).toFixed(3)})`;
        ctx.stroke();

        // Soft specular highlight inside bubble
        ctx.beginPath();
        ctx.arc(bx - b.radius * 0.3, b.y - b.radius * 0.3, Math.max(0.8, b.radius * 0.22), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 244, 238, ${(alpha * 0.85).toFixed(3)})`;
        ctx.fill();
      }

      if (!reducedMotion && isVisible && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const startLoop = () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
      lastTime = 0;
      if (reducedMotion) {
        drawFrame(0);
        return;
      }
      if (isVisible && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      startLoop();
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && isVisible && !reducedMotion) {
        startLoop();
      } else if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(0);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible && !reducedMotion && !document.hidden) {
          if (!animationFrameId) startLoop();
        } else if (!isVisible && animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    resize();
    startLoop();
    motionQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [density]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Continuous champagne-gold & warm-ivory waterfall shimmer streams */}
      <div className="absolute inset-0">
        {WATERFALL_STREAMS.map((stream) => (
          <span
            key={stream.left}
            className="mh-waterfall-stream"
            style={
              {
                left: stream.left,
                width: stream.width,
                opacity: stream.opacity,
                "--mh-wf-duration": stream.duration,
                "--mh-wf-delay": stream.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}