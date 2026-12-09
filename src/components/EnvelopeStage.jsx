import React, { useState, useEffect, useRef } from 'react';
import {
  CornerFloral,
  WaxSeal,
  EnvelopeFloralLining,
  IslamicArchHeader,
} from './FloralSVGs';

export default function EnvelopeStage({ onStartOpen, onOpenComplete }) {
  // Phases: 'idle' | 'unsealing' | 'flapOpen' | 'letterSlide'
  const [phase, setPhase] = useState('idle');
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleOpen = () => {
    if (phase !== 'idle') return;
    if (onStartOpen) onStartOpen();

    setPhase('unsealing');

    const t1 = setTimeout(() => setPhase('flapOpen'), 420);
    const t2 = setTimeout(() => setPhase('letterSlide'), 1050);
    const t3 = setTimeout(() => {
      if (onOpenComplete) onOpenComplete();
    }, 2450);

    timersRef.current = [t1, t2, t3];
  };

  const isUnsealingOrLater = phase !== 'idle';
  const isFlapOpenOrLater = phase === 'flapOpen' || phase === 'letterSlide';
  const isLetterSliding = phase === 'letterSlide';

  return (
    <section
      className={`stage-container envelope-stage ${
        isLetterSliding ? 'envelope-stage-exiting' : ''
      }`}
      aria-label="Wedding Invitation Envelope"
    >
      <div className="envelope-intro-header">
        <p className="bismillah-top-whisper" lang="ar" dir="rtl">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>
        <p className="envelope-prelude">You are cordially invited to the Nikah of</p>
        <h1 className="envelope-couple-preview">Sana &amp; Zoheb</h1>
      </div>

      <div className="envelope-scene">
        <div
          className={`envelope-wrapper phase-${phase}`}
          onClick={phase === 'idle' ? handleOpen : undefined}
          role={phase === 'idle' ? 'button' : undefined}
          tabIndex={phase === 'idle' ? 0 : undefined}
          onKeyDown={(e) => {
            if (phase === 'idle' && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              handleOpen();
            }
          }}
          aria-label="Tap to Open Invitation Envelope"
        >
          {/* Envelope Back Interior */}
          <div className="envelope-back">
            <EnvelopeFloralLining />
          </div>

          {/* Inner Invitation Letter (slides out on open) */}
          <div
            className={`envelope-letter-sheet ${
              isLetterSliding ? 'letter-sliding-out' : ''
            }`}
            aria-hidden={!isLetterSliding}
          >
            <div className="letter-sheet-inner paper-texture">
              <CornerFloral position="top-left" className="mini-corner" />
              <CornerFloral position="top-right" className="mini-corner" />
              <IslamicArchHeader className="letter-arch-preview" />
              <p className="letter-peek-bismillah" lang="ar" dir="rtl">
                بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
              </p>
              <p className="letter-peek-label">Nikah Invitation</p>
              <h2 className="letter-peek-names">Sana Kausar &amp; Mohammad Zoheb Zaman</h2>
              <div className="letter-peek-line" />
              <p className="letter-peek-sub">Save the Date</p>
            </div>
          </div>

          {/* Envelope Front Pocket Flaps */}
          <div className="envelope-pocket-left" />
          <div className="envelope-pocket-right" />
          <div className="envelope-pocket-bottom">
            <div className="envelope-pocket-florals">
              <CornerFloral position="bottom-left" className="env-floral-bl" />
              <CornerFloral position="bottom-right" className="env-floral-br" />
            </div>
            <div className="envelope-bottom-trim" />
          </div>

          {/* Envelope Top Triangular Flap */}
          <div
            className={`envelope-top-flap ${
              isFlapOpenOrLater ? 'flap-is-open' : ''
            }`}
          >
            <div className="flap-outer-face">
              <div className="flap-silver-border" />
              <CornerFloral position="top-left" className="flap-floral-left" />
              <CornerFloral position="top-right" className="flap-floral-right" />
            </div>
            <div className="flap-inner-face">
              <EnvelopeFloralLining />
            </div>
          </div>

          {/* Decorative Silver-Blue Wax Seal */}
          <div
            className={`wax-seal-holder ${
              isUnsealingOrLater ? 'seal-opening' : ''
            }`}
          >
            <WaxSeal cracked={isUnsealingOrLater} />
          </div>
        </div>
      </div>

      <div className="envelope-cta-area">
        <button
          type="button"
          className={`open-invitation-btn ${
            phase !== 'idle' ? 'btn-fading' : ''
          }`}
          onClick={handleOpen}
          disabled={phase !== 'idle'}
        >
          <span className="btn-shimmer" aria-hidden="true" />
          <span className="btn-icon" aria-hidden="true">
            ✦
          </span>
          <span>Tap to Open Invitation</span>
          <span className="btn-icon" aria-hidden="true">
            ✦
          </span>
        </button>
        <p className="envelope-hint">
          {phase === 'idle'
            ? 'Touch the seal or button above to unseal your invitation'
            : 'Unsealing your invitation...'}
        </p>
      </div>
    </section>
  );
}
