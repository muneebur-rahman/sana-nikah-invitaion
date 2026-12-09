import React, { useState, useEffect } from 'react';
import {
  CornerFloral,
  FloralDivider,
  IslamicArchHeader,
} from './FloralSVGs';

const DAY_DIGITS = ['2', '5'];
const MONTH_LETTERS = ['D', 'E', 'C', 'E', 'M', 'B', 'E', 'R'];
const YEAR_DIGITS = ['2', '0', '2', '6'];

export default function DateRevealStage({ onRevealComplete }) {
  // Sequence steps:
  // 0: Letter settles into center
  // 1: "Save the Date" appears
  // 2: Short pause, then digit-by-digit / unfolding date reveal starts
  // 3: "Friday | Nikah Ceremony" reveals below
  // 4: Subtle exit transition to main invitation
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t0 = setTimeout(() => setStep(1), 220);
    const t1 = setTimeout(() => setStep(2), 1350);
    const t2 = setTimeout(() => setStep(3), 3150);
    const t3 = setTimeout(() => setStep(4), 5150);
    const t4 = setTimeout(() => {
      if (onRevealComplete) onRevealComplete();
    }, 5750);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onRevealComplete]);

  return (
    <section
      className={`stage-container date-reveal-stage ${
        step >= 4 ? 'date-stage-exiting' : ''
      }`}
      aria-label="Save the Date Reveal"
    >
      <div className="date-letter-card paper-texture">
        <div className="card-inner-silver-frame" />
        <CornerFloral position="top-left" />
        <CornerFloral position="top-right" />
        <CornerFloral position="bottom-left" />
        <CornerFloral position="bottom-right" />

        <div className="date-reveal-content">
          <IslamicArchHeader className="reveal-arch" />

          <p className="reveal-couple-names">
            Sana Kausar <span className="amp-silver">&amp;</span> Mohammad Zoheb Zaman
          </p>

          <h2 className={`save-the-date-title ${step >= 1 ? 'is-visible' : ''}`}>
            Save the Date
          </h2>

          <FloralDivider
            className={`reveal-divider ${step >= 1 ? 'is-visible' : ''}`}
          />

          {/* Cinematic Date Reveal: 25 DECEMBER 2026 */}
          <div
            className={`date-unfold-group ${step >= 2 ? 'date-active' : ''}`}
            aria-label="25 December 2026"
          >
            <div className="date-row-day-month">
              <div className="date-digits-pair" aria-hidden="true">
                {DAY_DIGITS.map((digit, i) => (
                  <span
                    key={`day-${i}`}
                    className="flip-tile flip-tile-day"
                    style={{ transitionDelay: `${i * 140}ms` }}
                  >
                    {digit}
                  </span>
                ))}
              </div>

              <div className="date-month-word" aria-hidden="true">
                {MONTH_LETTERS.map((ch, i) => (
                  <span
                    key={`mon-${i}`}
                    className="unfold-letter"
                    style={{ transitionDelay: `${280 + i * 75}ms` }}
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>

            <div className="date-year-row" aria-hidden="true">
              {YEAR_DIGITS.map((digit, i) => (
                <span
                  key={`yr-${i}`}
                  className="flip-tile flip-tile-year"
                  style={{ transitionDelay: `${920 + i * 130}ms` }}
                >
                  {digit}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`ceremony-subtitle-wrap ${step >= 3 ? 'is-visible' : ''}`}
          >
            <p className="ceremony-subtitle">Friday | Nikah Ceremony</p>
            <p className="ceremony-location-whisper">Kamptee • In Sha Allah</p>
          </div>

          <button
            type="button"
            className={`skip-to-card-btn ${step >= 2 ? 'is-visible' : ''}`}
            onClick={() => onRevealComplete && onRevealComplete()}
          >
            Open Full Invitation →
          </button>
        </div>
      </div>
    </section>
  );
}
