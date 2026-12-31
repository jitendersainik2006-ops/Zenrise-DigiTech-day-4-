import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Orbit, RotateCcw, Wind, Square, Sparkles } from 'lucide-react';
import { InkReveal } from '../vfx/VfxPrimitives';

interface GravityToken {
  id: string;
  label: string;
  sub: string;
  accent?: boolean;
}

const GRAVITY_TOKENS: GravityToken[] = [
  { id: 'g1', label: 'Info@ZenriseDigitech.com', sub: 'Official Desk', accent: true },
  { id: 'g2', label: '+91 8431241600', sub: 'Direct Line' },
  { id: 'g3', label: '+91 7981496591', sub: 'WhatsApp', accent: true },
  { id: 'g4', label: 'Web Engineering', sub: 'React · TypeScript' },
  { id: 'g5', label: 'UI/UX Design', sub: 'Design Systems' },
  { id: 'g6', label: 'Digital Marketing', sub: 'Growth Strategy' },
  { id: 'g7', label: 'Google & Meta Ads', sub: 'Performance' },
  { id: 'g8', label: 'SEO & Lead Gen', sub: 'Organic Scale' },
];

const WIND_WORDS = [
  { id: 'w1', text: 'ZENRISE', weight: 1.0, accent: true },
  { id: 'w2', text: 'STRATEGY', weight: 1.15 },
  { id: 'w3', text: 'DESIGN', weight: 0.9 },
  { id: 'w4', text: 'PHYSICS', weight: 1.25, accent: true },
  { id: 'w5', text: 'GROWTH', weight: 1.05 },
  { id: 'w6', text: 'CONNECT', weight: 0.95 },
  { id: 'w7', text: 'DIGITAL', weight: 1.1 },
  { id: 'w8', text: 'LAUNCH', weight: 1.2, accent: true },
  { id: 'w9', text: 'IMPACT', weight: 1.0 },
];

interface PhysicsWindStudioProps {
  reducedMotion: boolean;
  gravityTriggerSignal: number;
  windTriggerSignal: number;
}

export const PhysicsWindStudio: React.FC<PhysicsWindStudioProps> = ({
  reducedMotion,
  gravityTriggerSignal,
  windTriggerSignal,
}) => {
  /* ========================================================
     A. GOOGLE GRAVITY PHYSICS STATE & ENGINE
     ======================================================== */
  const gravityAreaRef = useRef<HTMLDivElement>(null);
  const tokenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [gravityPhase, setGravityPhase] = useState<'idle' | 'falling' | 'restoring'>('idle');
  const gravityRafRef = useRef<number>(0);
  const gravityTimerRef = useRef<number>(0);

  const restoreGravity = useCallback(() => {
    cancelAnimationFrame(gravityRafRef.current);
    window.clearTimeout(gravityTimerRef.current);
    setGravityPhase('restoring');
    tokenRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transition = 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg)';
    });
    window.setTimeout(() => {
      setGravityPhase('idle');
      tokenRefs.current.forEach((el) => {
        if (el) el.style.transition = '';
      });
    }, 880);
  }, []);

  const activateGravity = useCallback(() => {
    if (gravityPhase === 'falling') {
      restoreGravity();
      return;
    }
    if (reducedMotion) {
      setGravityPhase('falling');
      window.setTimeout(() => setGravityPhase('idle'), 1400);
      return;
    }

    const container = gravityAreaRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();

    interface Body {
      el: HTMLDivElement;
      x: number;
      y: number;
      vx: number;
      vy: number;
      angle: number;
      vr: number;
      maxDrop: number;
      minX: number;
      maxX: number;
    }

    const bodies: Body[] = [];
    tokenRefs.current.forEach((el, idx) => {
      if (!el) return;
      el.style.transition = 'none';
      const rect = el.getBoundingClientRect();
      const maxDrop = Math.max(24, cRect.bottom - rect.bottom - 14);
      const minX = -(rect.left - cRect.left - 10);
      const maxX = Math.max(0, cRect.right - rect.right - 10);
      bodies.push({
        el,
        x: 0,
        y: 0,
        vx: (idx % 2 === 0 ? -1 : 1) * (1.2 + Math.random() * 2.4),
        vy: -2.2 - Math.random() * 2.0,
        angle: 0,
        vr: (Math.random() - 0.5) * 5.2,
        maxDrop,
        minX,
        maxX,
      });
    });

    setGravityPhase('falling');
    const gravity = 0.62;
    const restitution = 0.56;
    const friction = 0.985;

    const step = () => {
      for (const b of bodies) {
        b.vy += gravity;
        b.vx *= friction;
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vr;
        b.vr *= 0.985;

        if (b.y >= b.maxDrop) {
          b.y = b.maxDrop;
          if (Math.abs(b.vy) > 1.3) {
            b.vy = -b.vy * restitution;
            b.vr = b.vx * 0.9;
          } else {
            b.vy = 0;
            b.vx *= 0.88;
            b.vr *= 0.85;
          }
        }
        if (b.x < b.minX) {
          b.x = b.minX;
          b.vx = Math.abs(b.vx) * 0.7;
        } else if (b.x > b.maxX) {
          b.x = b.maxX;
          b.vx = -Math.abs(b.vx) * 0.7;
        }

        b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg)`;
      }
      gravityRafRef.current = requestAnimationFrame(step);
    };

    gravityRafRef.current = requestAnimationFrame(step);
    window.clearTimeout(gravityTimerRef.current);
    gravityTimerRef.current = window.setTimeout(() => {
      restoreGravity();
    }, 4300);
  }, [gravityPhase, reducedMotion, restoreGravity]);

  useEffect(() => {
    if (gravityTriggerSignal > 0) activateGravity();
  }, [gravityTriggerSignal]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ========================================================
     B. SIGNATURE WIND / FAN INTERACTIVE EXPERIENCE
     ======================================================== */
  const windCanvasRef = useRef<HTMLCanvasElement>(null);
  const fanRotorRef = useRef<SVGGElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [windState, setWindState] = useState<'off' | 'active' | 'restoring'>('off');
  const windRafRef = useRef<number>(0);
  const windStopTimerRef = useRef<number>(0);

  const stopAndRestoreWind = useCallback(() => {
    cancelAnimationFrame(windRafRef.current);
    window.clearTimeout(windStopTimerRef.current);
    setWindState('restoring');

    wordRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transition = 'transform 1.05s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease';
      el.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg) scale(1)';
      el.style.opacity = '1';
    });

    const canvas = windCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }

    window.setTimeout(() => {
      setWindState('off');
      wordRefs.current.forEach((el) => {
        if (el) el.style.transition = '';
      });
    }, 1080);
  }, []);

  const triggerWindFan = useCallback(() => {
    if (windState === 'active') {
      stopAndRestoreWind();
      return;
    }

    if (reducedMotion) {
      setWindState('active');
      window.setTimeout(() => setWindState('off'), 1200);
      return;
    }

    setWindState('active');
    const startTime = performance.now();
    const totalDuration = 5000; // 5s automatic cycle

    const canvas = windCanvasRef.current;
    const ctx = canvas?.getContext('2d') || null;
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    interface WindParticle {
      x: number;
      y: number;
      len: number;
      speed: number;
      alpha: number;
      orange: boolean;
    }

    const particles: WindParticle[] = Array.from({ length: 46 }, () => ({
      x: Math.random() * (canvas?.width || 600),
      y: Math.random() * (canvas?.height || 260),
      len: 18 + Math.random() * 44,
      speed: 4 + Math.random() * 7,
      alpha: 0.2 + Math.random() * 0.55,
      orange: Math.random() > 0.55,
    }));

    // Precompute scatter vectors for each word (bounded so pills stay readable inside stage)
    const wordVectors = WIND_WORDS.map((w, i) => ({
      dx: (36 + Math.random() * 68) * w.weight,
      dy: ((i % 2 === 0 ? -1 : 1) * (14 + Math.random() * 32)) * w.weight,
      rot: (i % 2 === 0 ? 1 : -1) * (4 + Math.random() * 10),
    }));

    wordRefs.current.forEach((el) => {
      if (el) el.style.transition = 'none';
    });

    let bladeAngle = 0;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalDuration);

      // Smooth wind envelope: ramp up 0->0.3, sustain, taper 0.7->1.0
      const strength =
        t < 0.25
          ? t / 0.25
          : t > 0.72
          ? Math.max(0, 1 - (t - 0.72) / 0.28)
          : 1;

      // Spin fan blades
      bladeAngle = (bladeAngle + 2.5 + strength * 19) % 360;
      if (fanRotorRef.current) {
        fanRotorRef.current.setAttribute('transform', `rotate(${bladeAngle.toFixed(1)} 60 60)`);
      }

      // Move words with aerodynamic turbulence
      wordRefs.current.forEach((el, idx) => {
        if (!el) return;
        const vec = wordVectors[idx];
        const flutter = Math.sin(elapsed * 0.012 + idx) * 8 * strength;
        const tx = vec.dx * strength;
        const ty = vec.dy * strength + flutter;
        const rot = vec.rot * strength;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
      });

      // Render wind airflow trails & particles
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) {
          p.x += p.speed * (0.4 + strength * 1.45);
          p.y += Math.sin(elapsed * 0.004 + p.x * 0.02) * 0.8;
          if (p.x > canvas.width + 40) {
            p.x = -p.len - 10;
            p.y = Math.random() * canvas.height;
          }
          ctx.beginPath();
          ctx.strokeStyle = p.orange
            ? `rgba(255, 82, 42, ${(p.alpha * strength).toFixed(2)})`
            : `rgba(255, 255, 255, ${(p.alpha * 0.55 * strength).toFixed(2)})`;
          ctx.lineWidth = p.orange ? 2 : 1.25;
          ctx.lineCap = 'round';
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.len * (0.5 + strength * 0.7), p.y);
          ctx.stroke();
        }
      }

      if (t < 1) {
        windRafRef.current = requestAnimationFrame(animate);
      } else {
        stopAndRestoreWind();
      }
    };

    windRafRef.current = requestAnimationFrame(animate);
  }, [reducedMotion, stopAndRestoreWind, windState]);

  useEffect(() => {
    if (windTriggerSignal > 0) triggerWindFan();
  }, [windTriggerSignal]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      cancelAnimationFrame(gravityRafRef.current);
      cancelAnimationFrame(windRafRef.current);
      window.clearTimeout(gravityTimerRef.current);
      window.clearTimeout(windStopTimerRef.current);
    };
  }, []);

  return (
    <section id="physics-studio" className="studio-section">
      <div className="container">
        <InkReveal reducedMotion={reducedMotion}>
          <div className="section-header-dark">
            <span className="section-kicker">INTERACTIVE PHYSICS &amp; BFX STUDIO</span>
            <h2 className="section-title-dark">
              Play with <span className="text-accent">Gravity</span> &amp;{' '}
              <span className="text-accent">Aerodynamic Wind</span>
            </h2>
            <p className="section-lead-dark">
              Designated interactive stages built with deterministic physics. Trigger either
              experience below — both automatically restore every element to its exact origin.
            </p>
          </div>
        </InkReveal>

        <div className="studio-two-col">
          {/* LEFT: GOOGLE GRAVITY PLAYGROUND */}
          <div className="studio-panel">
            <div className="studio-panel-header">
              <div>
                <span className="panel-badge">01 · GOOGLE GRAVITY PHYSICS</span>
                <h3>Gravity Drop Playground</h3>
              </div>
              <div className="panel-controls">
                <button
                  type="button"
                  className={`studio-action-btn ${gravityPhase === 'falling' ? 'is-active' : ''}`}
                  onClick={activateGravity}
                >
                  <Orbit size={16} />
                  <span>{gravityPhase === 'falling' ? 'Restore Now' : 'Activate Gravity'}</span>
                </button>
                {gravityPhase !== 'idle' && (
                  <button
                    type="button"
                    className="studio-reset-btn"
                    onClick={restoreGravity}
                    aria-label="Reset gravity layout"
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
              </div>
            </div>

            <div
              ref={gravityAreaRef}
              className="gravity-playground"
              aria-live="polite"
            >
              <div className="gravity-status-bar">
                <span className={`status-dot ${gravityPhase !== 'idle' ? 'is-live' : ''}`} />
                <span>
                  {gravityPhase === 'idle' && 'Ready · Click Activate Gravity to drop tokens'}
                  {gravityPhase === 'falling' && 'Gravity Active · Auto-restoring in moments...'}
                  {gravityPhase === 'restoring' && 'Restoring exact layout...'}
                </span>
              </div>

              <div className="gravity-tokens-grid">
                {GRAVITY_TOKENS.map((token, idx) => (
                  <div
                    key={token.id}
                    ref={(el) => {
                      tokenRefs.current[idx] = el;
                    }}
                    className={`gravity-token ${token.accent ? 'is-accent' : ''}`}
                  >
                    <strong>{token.label}</strong>
                    <span>{token.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: SIGNATURE WIND / FAN STUDIO */}
          <div className="studio-panel">
            <div className="studio-panel-header">
              <div>
                <span className="panel-badge">02 · SIGNATURE WIND &amp; FAN FX</span>
                <h3>Aerodynamic Wind Stage</h3>
              </div>
              <div className="panel-controls">
                <button
                  type="button"
                  className={`studio-action-btn ${windState === 'active' ? 'is-active' : ''}`}
                  onClick={triggerWindFan}
                >
                  <Wind size={16} />
                  <span>{windState === 'active' ? 'Stop Fan' : 'Start Wind Fan'}</span>
                </button>
                {windState !== 'off' && (
                  <button
                    type="button"
                    className="studio-reset-btn"
                    onClick={stopAndRestoreWind}
                    aria-label="Stop fan and restore words"
                  >
                    <Square size={14} />
                  </button>
                )}
              </div>
            </div>

            <div className="wind-stage" aria-live="polite">
              <canvas ref={windCanvasRef} className="wind-canvas" aria-hidden="true" />

              <div className="wind-stage-inner">
                {/* Interactive Fan Control */}
                <button
                  type="button"
                  className={`fan-control-unit ${windState === 'active' ? 'is-blowing' : ''}`}
                  onClick={triggerWindFan}
                  aria-label={
                    windState === 'active'
                      ? 'Turn off interactive studio fan'
                      : 'Turn on interactive studio fan'
                  }
                  aria-pressed={windState === 'active'}
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="fan-svg"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="rgba(20,20,20,0.9)"
                      stroke={windState === 'active' ? '#FF522A' : 'rgba(255,255,255,0.2)'}
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <g ref={fanRotorRef}>
                      {[0, 72, 144, 216, 288].map((deg) => (
                        <path
                          key={deg}
                          d="M60 60 C52 42, 48 20, 62 16 C73 14, 74 36, 60 60 Z"
                          fill={windState === 'active' ? '#FF522A' : '#E4E4E7'}
                          opacity="0.92"
                          transform={`rotate(${deg} 60 60)`}
                        />
                      ))}
                    </g>
                    <circle cx="60" cy="60" r="10" fill="#141414" stroke="#FF522A" strokeWidth="2.5" />
                  </svg>
                  <span className="fan-caption">
                    <Sparkles size={13} />
                    {windState === 'active' ? 'Wind Blowing' : 'Click Fan'}
                  </span>
                </button>

                {/* Scattered / Floating Words */}
                <div className="wind-words-cloud">
                  {WIND_WORDS.map((word, idx) => (
                    <span
                      key={word.id}
                      ref={(el) => {
                        wordRefs.current[idx] = el;
                      }}
                      className={`wind-word ${word.accent ? 'is-accent' : ''}`}
                    >
                      {word.text}
                    </span>
                  ))}
                </div>
              </div>

              <div className="gravity-status-bar">
                <span className={`status-dot ${windState !== 'off' ? 'is-live' : ''}`} />
                <span>
                  {windState === 'off' && 'Fan Idle · Click the fan to trigger wind & scatter words'}
                  {windState === 'active' && 'Wind Active · Auto-settling & restoring smoothly...'}
                  {windState === 'restoring' && 'Restoring exact word positions...'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
