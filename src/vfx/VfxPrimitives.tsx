import React, { useEffect, useRef, useState } from 'react';

interface RippleItem {
  id: number;
  x: number;
  y: number;
}

/* ==========================================================
   1. Silk Page Transition + Sunset Scroll Driver
   ========================================================== */
export const SilkPageLayer: React.FC<{ reducedMotion: boolean }> = ({ reducedMotion }) => {
  const [done, setDone] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), 520);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty('--sunset-progress', progress.toFixed(3));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return (
    <>
      <div className="sunset-scroll-bar" aria-hidden="true" />
      <div className="sunset-ambient-glow" aria-hidden="true" />
      {!reducedMotion && (
        <div className={`silk-curtain ${done ? 'is-done' : ''}`} aria-hidden="true">
          <div className="silk-curtain-sheen" />
        </div>
      )}
    </>
  );
};

/* ==========================================================
   2. Interactive Cursor Aura
   ========================================================== */
export const CursorAuraLayer: React.FC<{ disabled: boolean }> = ({ disabled }) => {
  const [pos, setPos] = useState({ x: -500, y: -500, visible: false });

  useEffect(() => {
    if (disabled) return;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((prev) => ({ ...prev, visible: false }));
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      className="cursor-aura"
      aria-hidden="true"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        opacity: pos.visible ? 1 : 0,
      }}
    />
  );
};

/* ==========================================================
   3. Flashlight Interaction Stage
   ========================================================== */
export const FlashlightStage: React.FC<{
  children: React.ReactNode;
  className?: string;
  reducedMotion: boolean;
}> = ({ children, className = '', reducedMotion }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.setProperty('--fx-x', `${x}%`);
    ref.current.style.setProperty('--fx-y', `${y}%`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`flashlight-stage ${className}`}
    >
      {!reducedMotion && <div className="flashlight-beam" aria-hidden="true" />}
      {children}
    </div>
  );
};

/* ==========================================================
   4. Liquid Glass UI + 3D Tilt Card + Pond Ripple
   ========================================================== */
export const LiquidGlassCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  reducedMotion: boolean;
}> = ({ children, className = '', reducedMotion }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 9;
    const rotX = (0.5 - py) * 9;
    cardRef.current.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
    cardRef.current.style.setProperty('--tilt-x', `${px * 100}%`);
    cardRef.current.style.setProperty('--tilt-y', `${py * 100}%`);
  };

  const handleLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 820);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      className={`liquid-glass-card ${className}`}
    >
      <div className="liquid-glass-specular" aria-hidden="true" />
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pond-ripple-dot"
          style={{ left: r.x, top: r.y }}
          aria-hidden="true"
        />
      ))}
      {children}
    </div>
  );
};

/* ==========================================================
   5. Magnetic Button
   ========================================================== */
export const MagneticButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    reducedMotion?: boolean;
    asLinkHref?: string;
    target?: string;
    rel?: string;
  }
> = ({ children, className = '', reducedMotion = false, asLinkHref, target, rel, ...rest }) => {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    ref.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  if (asLinkHref) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={asLinkHref}
        target={target}
        rel={rel}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={`magnetic-btn ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`magnetic-btn ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

/* ==========================================================
   6. Ink Reveal (Scroll-triggered)
   ========================================================== */
export const InkReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  reducedMotion: boolean;
}> = ({ children, className = '', reducedMotion }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={ref} className={`ink-reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
};

/* ==========================================================
   7. Paper Burn Reveal Card
   ========================================================== */
export const PaperBurnCard: React.FC<{
  title: string;
  coverLabel: string;
  children: React.ReactNode;
  className?: string;
}> = ({ title, coverLabel, children, className = '' }) => {
  const [burned, setBurned] = useState(false);

  return (
    <div className={`paper-burn-card ${burned ? 'is-burned' : ''} ${className}`}>
      <div className="paper-burn-ember" aria-hidden="true" />
      {!burned && (
        <div className="paper-burn-overlay">
          <span className="vfx-chip-tag">Paper Burn Reveal</span>
          <strong style={{ color: '#fff', fontSize: '1.05rem' }}>{title}</strong>
          <button
            type="button"
            className="btn-secondary-sm"
            onClick={() => setBurned(true)}
          >
            {coverLabel}
          </button>
        </div>
      )}
      {children}
    </div>
  );
};

/* ==========================================================
   8. Glass Shatter Transition Card
   ========================================================== */
export const GlassShatterCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  reducedMotion: boolean;
}> = ({ children, className = '', reducedMotion }) => {
  const [shattered, setShattered] = useState(reducedMotion);

  return (
    <div
      className={`glass-shatter-card ${shattered ? 'is-shattered' : ''} ${className}`}
      onMouseEnter={() => setShattered(true)}
      onFocus={() => setShattered(true)}
      onClick={() => setShattered(true)}
    >
      {!reducedMotion && (
        <div className="glass-shatter-shards" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="glass-shard" />
          ))}
        </div>
      )}
      {children}
    </div>
  );
};

/* ==========================================================
   9. Particle Text & Particle Dispersion Canvas
   ========================================================== */
export const ParticleTextBadge: React.FC<{
  text: string;
  reducedMotion: boolean;
}> = ({ text, reducedMotion }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 340;
    const h = 48;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    interface Pt {
      ox: number;
      oy: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      c: string;
    }

    // Sample text pixels
    ctx.clearRect(0, 0, w, h);
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 4, h / 2);

    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const pts: Pt[] = [];
    const step = 2 * dpr;

    for (let py = 0; py < canvas.height; py += step) {
      for (let px = 0; px < canvas.width; px += step) {
        const idx = (py * canvas.width + px) * 4;
        if (img[idx + 3] > 120) {
          const x = px / dpr;
          const y = py / dpr;
          pts.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            c: x > w * 0.56 ? '#FF522A' : '#FFFFFF',
          });
        }
      }
    }

    let pointer = { x: -999, y: -999 };
    let raf = 0;

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reducedMotion) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 42 && dist > 0) {
            const force = (42 - dist) / 42;
            p.vx += (dx / dist) * force * 2.2;
            p.vy += (dy / dist) * force * 2.2;
          }
          p.vx += (p.ox - p.x) * 0.12;
          p.vy += (p.oy - p.y) * 0.12;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }
        ctx.fillStyle = p.c;
        ctx.fillRect(p.x, p.y, 2.0, 2.0);
      }
      if (!reducedMotion) {
        raf = requestAnimationFrame(render);
      }
    };

    render();

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      pointer = { x: -999, y: -999 };
    };

    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [text, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-text-canvas"
      aria-label={text}
      role="img"
      style={{ width: 340, height: 48, maxWidth: '100%' }}
    />
  );
};
