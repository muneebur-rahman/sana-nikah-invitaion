import React, { useState, useEffect, useRef } from 'react';
import { FloralCorner, WaxSealSvg, OrnamentalDivider } from './Ornaments';
import './EnvelopeScene.css';

export default function EnvelopeScene({ onComplete, onFirstInteract }) {
  // stages: 'idle' | 'breaking' | 'opening' | 'sliding' | 'exiting'
  const [stage, setStage] = useState('idle');
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'idle') return;
    if (onFirstInteract) onFirstInteract();

    setStage('breaking');

    timersRef.current.push(
      setTimeout(() => setStage('opening'), 450),
      setTimeout(() => setStage('sliding'), 1250),
      setTimeout(() => setStage('exiting'), 2450),
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 2950)
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <section
      className={`envelope-scene stage-${stage}`}
      aria-label="Special Nikah Invitation Envelope"
    >
      <div className="envelope-ambient-glow" aria-hidden="true" />

      <div className="envelope-header">
        <p className="envelope-bismillah" lang="ar" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <h1 className="envelope-title">A Special Invitation</h1>
        <p className="envelope-subtitle">Sana Kausar &amp; Mohammad Zoheb Zaman</p>
      </div>

      <div className="envelope-stage">
        <div
          className="envelope-wrapper"
          role="button"
          tabIndex={stage === 'idle' ? 0 : -1}
          aria-label="Tap to open your Nikah invitation envelope"
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
        >
          {/* Back wall + powder-blue inner pocket lining */}
          <div className="envelope-back">
            <div className="envelope-inner-lining" />
          </div>

          {/* Top hinged 3D flap */}
          <div className="envelope-flap-pivot">
            <div className="flap-face flap-front">
              <svg
                className="flap-svg"
                viewBox="0 0 440 190"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="flapPearlGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="65%" stopColor="#FAF9F6" />
                    <stop offset="100%" stopColor="#EFEBE2" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 L440 0 L228 178 C223 182, 217 182, 212 178 Z"
                  fill="url(#flapPearlGrad)"
                />
                <path
                  d="M6 2 L212 175 C217 179, 223 179, 228 175 L434 2"
                  fill="none"
                  stroke="#C5C7CC"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Underside of top flap: Powder-blue geometric lining */}
            <div className="flap-face flap-lining">
              <svg
                className="flap-svg"
                viewBox="0 0 440 190"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="islamicLiningPattern"
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M18 0 L36 18 L18 36 L0 18 Z"
                      fill="none"
                      stroke="#FAF9F6"
                      strokeOpacity="0.28"
                      strokeWidth="0.7"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="5"
                      fill="none"
                      stroke="#E8DDC9"
                      strokeOpacity="0.32"
                      strokeWidth="0.6"
                    />
                  </pattern>
                  <linearGradient id="powderLiningGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C4D4E3" />
                    <stop offset="55%" stopColor="#B8CADB" />
                    <stop offset="100%" stopColor="#A5BACF" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 L440 0 L228 178 C223 182, 217 182, 212 178 Z"
                  fill="url(#powderLiningGrad)"
                />
                <path
                  d="M0 0 L440 0 L228 178 C223 182, 217 182, 212 178 Z"
                  fill="url(#islamicLiningPattern)"
                />
                <path
                  d="M10 3 L212 173 C217 177, 223 177, 228 173 L430 3"
                  fill="none"
                  stroke="#FAF9F6"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
              </svg>
            </div>
          </div>

          {/* Invitation Letter inside the envelope */}
          <div className="envelope-letter">
            <div className="letter-inner-frame">
              <FloralCorner position="top-left" size={62} className="letter-corner lc-tl" />
              <FloralCorner position="top-right" size={62} className="letter-corner lc-tr" />
              <span className="letter-kicker">In The Name Of Allah</span>
              <h2 className="letter-heading">Nikah Invitation</h2>
              <OrnamentalDivider maxWidth={160} />
              <p className="letter-names">Sana Kausar &amp; Mohammad Zoheb Zaman</p>
              <p className="letter-subnote">A cherished moment awaits your blessing...</p>
            </div>
          </div>

          {/* Front Pocket Flaps (Left, Right, Bottom) */}
          <div className="envelope-pocket-front">
            <svg
              className="pocket-svg"
              viewBox="0 0 440 300"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pocketSideLeft" x1="0%" y1="0%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#FAF9F6" />
                  <stop offset="100%" stopColor="#EFECE4" />
                </linearGradient>
                <linearGradient id="pocketSideRight" x1="100%" y1="0%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#FAF9F6" />
                  <stop offset="100%" stopColor="#ECE8DF" />
                </linearGradient>
                <linearGradient id="pocketBottom" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#FAF9F6" />
                  <stop offset="100%" stopColor="#EAE5DB" />
                </linearGradient>
              </defs>
              {/* Left fold */}
              <path d="M0 0 L220 156 L0 300 Z" fill="url(#pocketSideLeft)" />
              {/* Right fold */}
              <path d="M440 0 L220 156 L440 300 Z" fill="url(#pocketSideRight)" />
              {/* Bottom fold */}
              <path
                d="M0 300 L210 144 C216 140, 224 140, 230 144 L440 300 Z"
                fill="url(#pocketBottom)"
              />
              {/* Fine silver fold seams */}
              <path
                d="M0 300 L210 144 C216 140, 224 140, 230 144 L440 300"
                fill="none"
                stroke="#C5C7CC"
                strokeWidth="1.1"
              />
              <line x1="0" y1="0" x2="195" y2="138" stroke="#C5C7CC" strokeOpacity="0.55" strokeWidth="0.9" />
              <line x1="440" y1="0" x2="245" y2="138" stroke="#C5C7CC" strokeOpacity="0.55" strokeWidth="0.9" />
            </svg>

            {/* Delicate silver floral corners on front of envelope */}
            <FloralCorner position="bottom-left" size={88} className="env-corner ec-bl" />
            <FloralCorner position="bottom-right" size={88} className="env-corner ec-br" />
          </div>

          {/* Wax Seal S & Z */}
          <div className="wax-seal-anchor">
            <div className="wax-seal-halo" aria-hidden="true" />
            <WaxSealSvg size={88} className="wax-seal-svg" />
          </div>
        </div>
      </div>

      <div className="envelope-prompt">
        <button
          type="button"
          className="tap-to-open-btn"
          onClick={handleOpen}
          disabled={stage !== 'idle'}
        >
          <span className="tap-dot" aria-hidden="true" />
          <span>{stage === 'idle' ? 'Tap to Open' : 'Opening Invitation...'}</span>
        </button>
      </div>
    </section>
  );
}
