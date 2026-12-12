import React, { useEffect, useRef, useState, useCallback } from 'react';
import { FloralCorner, MedallionCrest, OrnamentalDivider } from './Ornaments';
import './ScratchCard.css';

const AUTO_REVEAL_THRESHOLD = 50;

export default function ScratchCard({ onComplete, onFirstInteract }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const lastSampleTimeRef = useRef(0);
  const hasScratchedRef = useRef(false);
  const hasRevealedRef = useRef(false);
  const autoAdvanceTimerRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const paintFoil = useCallback((canvas, width, height) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Rich brushed metallic silver gradient
    const baseGrad = ctx.createLinearGradient(0, 0, width, height);
    baseGrad.addColorStop(0, '#D7DAE0');
    baseGrad.addColorStop(0.28, '#C5C7CC');
    baseGrad.addColorStop(0.55, '#E2E5EA');
    baseGrad.addColorStop(0.8, '#B6BBC4');
    baseGrad.addColorStop(1, '#CED2D8');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic brushed sheen bands
    for (let i = -height; i < width + height; i += 6) {
      ctx.strokeStyle =
        i % 12 === 0 ? 'rgba(255, 255, 255, 0.18)' : 'rgba(130, 138, 150, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + height * 0.45, height);
      ctx.stroke();
    }

    // Subtle metallic micro-speckle texture
    for (let i = 0; i < 650; i += 1) {
      const rx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const ry = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const px = Math.abs(rx) * width;
      const py = Math.abs(ry) * height;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(255, 255, 255, 0.25)' : 'rgba(110, 118, 130, 0.16)';
      ctx.fillRect(px, py, 1.3, 1.3);
    }

    // Delicate Islamic diamond lattice etched on foil
    ctx.strokeStyle = 'rgba(250, 249, 246, 0.34)';
    ctx.lineWidth = 0.7;
    const step = 28;
    for (let x = 0; x <= width + step; x += step) {
      for (let y = 0; y <= height + step; y += step) {
        ctx.beginPath();
        ctx.moveTo(x, y - 9);
        ctx.lineTo(x + 9, y);
        ctx.lineTo(x, y + 9);
        ctx.lineTo(x - 9, y);
        ctx.closePath();
        ctx.stroke();
      }
    }

    // Inner foil border hairline
    ctx.strokeStyle = 'rgba(250, 249, 246, 0.65)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    // Subtle engraved instruction on silver foil
    ctx.fillStyle = 'rgba(38, 56, 77, 0.56)';
    ctx.font = '500 11px Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH SILVER FOIL', width / 2, height / 2 - 8);

    ctx.fillStyle = 'rgba(38, 56, 77, 0.42)';
    ctx.font = 'italic 15px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('to uncover our Nikah date', width / 2, height / 2 + 13);

    ctx.restore();
  }, []);

  const triggerProceed = useCallback(() => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setIsExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 520);
  }, [onComplete]);

  const triggerReveal = useCallback(() => {
    if (hasRevealedRef.current) return;
    hasRevealedRef.current = true;
    setProgress(100);
    setIsRevealed(true);

    autoAdvanceTimerRef.current = setTimeout(() => {
      triggerProceed();
    }, 2400);
  }, [triggerProceed]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const initSize = () => {
      if (hasRevealedRef.current || hasScratchedRef.current) return;
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        paintFoil(canvas, rect.width, rect.height);
      }
    };

    initSize();

    const observer = new ResizeObserver(() => {
      initSize();
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [paintFoil]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current) {
        clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  const calculateScratchedPercent = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || hasRevealedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imgData = ctx.getImageData(0, 0, width, height).data;
    const stride = 12; // sample every 12th pixel for instant performance
    let cleared = 0;
    let total = 0;

    for (let y = 0; y < height; y += stride) {
      for (let x = 0; x < width; x += stride) {
        const idx = (y * width + x) * 4 + 3;
        total += 1;
        if (imgData[idx] < 128) {
          cleared += 1;
        }
      }
    }

    const percent = total > 0 ? Math.min(100, Math.round((cleared / total) * 100)) : 0;
    setProgress(percent);

    if (percent >= AUTO_REVEAL_THRESHOLD) {
      triggerReveal();
    }
  }, [triggerReveal]);

  const getLocalCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratchPoint = (ctx, x, y, dpr) => {
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'destination-out';

    // Soft-feathered organic brush core
    const radius = 24;
    const grad = ctx.createRadialGradient(x, y, radius * 0.35, x, y, radius);
    grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
    grad.addColorStop(0.75, 'rgba(0, 0, 0, 0.92)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle micro-scuff offsets for realistic foil scratch texture
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.beginPath();
    ctx.arc(x + 6, y - 5, 7, 0, Math.PI * 2);
    ctx.arc(x - 7, y + 4, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  const drawScratchSegment = (from, to) => {
    const canvas = canvasRef.current;
    if (!canvas || hasRevealedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const steps = Math.max(1, Math.ceil(dist / 5));

    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      scratchPoint(ctx, from.x + dx * t, from.y + dy * t, dpr);
    }

    const now = performance.now();
    if (now - lastSampleTimeRef.current > 65) {
      lastSampleTimeRef.current = now;
      calculateScratchedPercent();
    }
  };

  const handlePointerDown = (e) => {
    if (hasRevealedRef.current) return;
    if (onFirstInteract) onFirstInteract();
    e.preventDefault();
    hasScratchedRef.current = true;
    const canvas = canvasRef.current;
    if (canvas && canvas.setPointerCapture) {
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }
    isDrawingRef.current = true;
    const pt = getLocalCoords(e);
    lastPointRef.current = pt;
    drawScratchSegment(pt, pt);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || hasRevealedRef.current) return;
    e.preventDefault();
    const pt = getLocalCoords(e);
    const prev = lastPointRef.current || pt;
    drawScratchSegment(prev, pt);
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    calculateScratchedPercent();
  };

  return (
    <section
      className={`scratch-scene ${isExiting ? 'scratch-exiting' : ''}`}
      aria-label="Scratch to Reveal Nikah Date"
    >
      <div className="scratch-header animate-soft-rise">
        <p className="scratch-kicker">Something Special Awaits...</p>
        <h2 className="scratch-title">Scratch to Reveal Our Special Date</h2>
      </div>

      <div className="scratch-card-outer cotton-card animate-soft-rise">
        <div className="scratch-double-border">
          <div className="sc-silver-inner-frame" aria-hidden="true" />
          <FloralCorner position="top-left" size={92} className="sc-corner sc-tl" />
          <FloralCorner position="top-right" size={92} className="sc-corner sc-tr" />
          <FloralCorner position="bottom-left" size={92} className="sc-corner sc-bl" />
          <FloralCorner position="bottom-right" size={92} className="sc-corner sc-br" />

          {/* Interactive Scratch Surface Area */}
          <div
            ref={containerRef}
            className={`scratch-surface-box ${isRevealed ? 'is-revealed' : ''}`}
          >
            {/* Hidden Date Underneath */}
            <div className="scratch-hidden-content" aria-live="polite">
              <MedallionCrest
                medallionSize={52}
                maxWidth={290}
                opacity={0.94}
                className="sc-medallion-crest"
              />
              <p className="revealed-eyebrow">Save The Blessed Date</p>
              <div className="revealed-date">25 DECEMBER 2026</div>
              <OrnamentalDivider maxWidth={180} />
              <div className="revealed-day">FRIDAY | NIKAH CEREMONY</div>
              <p className="revealed-place">In Sha Allah &middot; Kamptee</p>
            </div>

            {/* Real HTML Canvas Scratch Coating */}
            <canvas
              ref={canvasRef}
              className={`scratch-canvas ${isRevealed ? 'revealed-wipe' : ''}`}
              aria-label="Interactive silver scratch card surface. Drag with finger or mouse to reveal the wedding date."
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            />
          </div>
        </div>
      </div>

      {/* Subtle Progress & Continuation */}
      <div className="scratch-footer">
        <div className="scratch-progress-wrap" aria-label={`Scratched ${progress}%`}>
          <div className="scratch-progress-track">
            <div
              className="scratch-progress-fill"
              style={{ width: `${Math.min(100, isRevealed ? 100 : progress * 2)}%` }}
            />
          </div>
          <span className="scratch-progress-label">
            {isRevealed
              ? 'Date Revealed — Entering Invitation...'
              : `Revealed: ${progress}%`}
          </span>
        </div>

        {isRevealed && (
          <button
            type="button"
            className="luxury-btn luxury-btn-navy enter-inv-btn"
            onClick={triggerProceed}
          >
            Enter Invitation
          </button>
        )}
      </div>
    </section>
  );
}
