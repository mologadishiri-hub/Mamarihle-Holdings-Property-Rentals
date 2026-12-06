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
  colorRgb: string;
  twinkleSpeed: number;
  twinklePhase: number;
  canTwinkle: boolean;
}

interface WaterfallDrop {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  trailLength: number;
  alpha: number;
  colorRgb: string;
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
  isDepth: boolean;
}

// Champagne gold (#C6A56B), warm ivory (#F7F4EE), and muted gold tones
const PARTICLE_COLORS = [
  "198, 165, 107",
  "198, 165, 107",
  "247, 244, 238",
  "181, 148, 91",
  "223, 200, 154",
] as const;

const WATERFALL_STREAMS = [
  { left: "8%", duration: "11.5s", delay: "-2s", opacity: 0.28, width: "1.5px" },
  { left: "24%", duration: "14.5s", delay: "-6s", opacity: 0.22, width: "1px" },
  { left: "46%", duration: "12.8s", delay: "-4s", opacity: 0.26, width: "1.5px" },
  { left: "70%", duration: "11s", delay: "-8s", opacity: 0.24, width: "1px" },
  { left: "89%", duration: "13.8s", delay: "-3s", opacity: 0.28, width: "1.5px" },
] as const;

const pickColor = (idx: number): string => PARTICLE_COLORS[idx % PARTICLE_COLORS.length] ?? "198, 165, 107";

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
    let waterfallDrops: WaterfallDrop[] = [];
    let bubbles: Bubble[] = [];

    const createParticles = (w: number, h: number, count: number): Particle[] =>
      Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 1.4 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 9,
        vy: -(6 + Math.random() * 11),
        alpha: 0.34 + Math.random() * 0.34,
        pulseOffset: idx * 0.7,
        colorRgb: pickColor(idx),
        twinkleSpeed: 0.65 + Math.random() * 0.85,
        twinklePhase: idx * 1.9 + Math.random() * Math.PI * 2,
        canTwinkle: idx % 3 === 0,
      }));

    const createWaterfallDrops = (w: number, h: number, count: number): WaterfallDrop[] =>
      Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: 1.1 + Math.random() * 1.4,
        speedY: 16 + Math.random() * 20,
        driftPhase: idx * 1.1 + Math.random() * Math.PI * 2,
        trailLength: 9 + Math.random() * 11,
        alpha: 0.26 + Math.random() * 0.26,
        colorRgb: idx % 3 === 0 ? "247, 244, 238" : "198, 165, 107",
      }));

    const createBubbles = (w: number, h: number, count: number, depthCount: number): Bubble[] => {
      const smallBubbles: Bubble[] = Array.from({ length: count }, (_, idx) => ({
        baseX: Math.random() * w,
        y: Math.random() * h,
        radius: 4 + Math.random() * 6.5,
        speedY: 12 + Math.random() * 14,
        swayAmp: 6 + Math.random() * 13,
        swaySpeed: 0.48 + Math.random() * 0.55,
        phase: idx * 1.3 + Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.2,
        isDepth: false,
      }));
      const depthBubbles: Bubble[] = Array.from({ length: depthCount }, (_, idx) => ({
        baseX: Math.random() * w,
        y: Math.random() * h,
        radius: 14 + Math.random() * 12,
        speedY: 7 + Math.random() * 6,
        swayAmp: 10 + Math.random() * 14,
        swaySpeed: 0.3 + Math.random() * 0.3,
        phase: idx * 2.1 + Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.12,
        isDepth: true,
      }));
      return [...depthBubbles, ...smallBubbles];
    };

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
      const waterfallCount =
        width < 640
          ? Math.max(7, Math.floor(density * 0.32))
          : Math.max(10, Math.floor(density * 0.42));
      const bubbleCount =
        width < 640
          ? Math.max(6, Math.floor(density * 0.3))
          : Math.max(8, Math.floor(density * 0.36));
      const depthBubbleCount = width < 640 ? 2 : Math.max(3, Math.floor(density * 0.14));

      // Preserve motion across minor mobile address-bar height changes
      if (particles.length === particleCount && prevWidth > 0 && Math.abs(prevWidth - width) < 24) {
        const scaleY = prevHeight > 0 ? height / prevHeight : 1;
        for (const p of particles) {
          p.x = Math.min(width, Math.max(0, p.x));
          p.y = Math.min(height, Math.max(0, p.y * scaleY));
        }
        for (const d of waterfallDrops) {
          d.x = Math.min(width, Math.max(0, d.x));
          d.y = Math.min(height, Math.max(0, d.y * scaleY));
        }
        for (const b of bubbles) {
          b.baseX = Math.min(width, Math.max(0, b.baseX));
          b.y = Math.min(height, Math.max(0, b.y * scaleY));
        }
        return;
      }

      particles = createParticles(width, height, particleCount);
      waterfallDrops = createWaterfallDrops(width, height, waterfallCount);
      bubbles = createBubbles(width, height, bubbleCount, depthBubbleCount);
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

      // 1. Subtle downward waterfall-like particle droplets
      for (const d of waterfallDrops) {
        if (!reducedMotion) {
          d.y += d.speedY * dt;
          if (d.y > height + d.trailLength) {
            d.y = -d.trailLength;
            d.x = Math.random() * width;
          }
        }
        const swayX = reducedMotion ? 0 : Math.sin(seconds * 0.7 + d.driftPhase) * 3;
        const dx = d.x + swayX;
        const trailGrad = ctx.createLinearGradient(dx, d.y - d.trailLength, dx, d.y);
        trailGrad.addColorStop(0, `rgba(${d.colorRgb}, 0)`);
        trailGrad.addColorStop(1, `rgba(${d.colorRgb}, ${(d.alpha * 0.7).toFixed(3)})`);
        ctx.beginPath();
        ctx.moveTo(dx, d.y - d.trailLength);
        ctx.lineTo(dx, d.y);
        ctx.lineWidth = Math.max(0.8, d.radius * 0.7);
        ctx.strokeStyle = trailGrad;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(dx, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.colorRgb}, ${d.alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Champagne-gold, warm-ivory & muted-gold floating particles with occasional twinkling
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

        const shimmer = reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(seconds * 1.3 + p.pulseOffset);
        const twinkleWave =
          !reducedMotion && p.canTwinkle
            ? Math.pow(Math.max(0, Math.sin(seconds * p.twinkleSpeed + p.twinklePhase)), 10)
            : 0;
        const effectiveAlpha = Math.min(0.92, p.alpha * shimmer + twinkleWave * 0.35);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.colorRgb}, ${effectiveAlpha.toFixed(3)})`;
        ctx.fill();

        if (twinkleWave > 0.25) {
          const glintSize = p.radius * (2.2 + twinkleWave * 1.6);
          ctx.strokeStyle = `rgba(247, 244, 238, ${(twinkleWave * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(p.x - glintSize, p.y);
          ctx.lineTo(p.x + glintSize, p.y);
          ctx.moveTo(p.x, p.y - glintSize);
          ctx.lineTo(p.x, p.y + glintSize);
          ctx.stroke();
        }
      }

      // 3. Natural upward floating bubbles (including larger translucent depth bubbles)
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
        ctx.fillStyle = b.isDepth
          ? `rgba(247, 244, 238, ${(alpha * 0.22).toFixed(3)})`
          : `rgba(247, 244, 238, ${(alpha * 0.28).toFixed(3)})`;
        ctx.fill();
        ctx.lineWidth = b.isDepth ? 0.95 : 0.85;
        ctx.strokeStyle = b.isDepth
          ? `rgba(198, 165, 107, ${(alpha * 0.95).toFixed(3)})`
          : `rgba(198, 165, 107, ${(alpha * 1.2).toFixed(3)})`;
        ctx.stroke();

        // Soft specular highlight inside bubble
        ctx.beginPath();
        ctx.arc(
          bx - b.radius * 0.3,
          b.y - b.radius * 0.3,
          Math.max(0.9, b.radius * (b.isDepth ? 0.16 : 0.22)),
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = `rgba(247, 244, 238, ${(alpha * (b.isDepth ? 0.6 : 0.9)).toFixed(3)})`;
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
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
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