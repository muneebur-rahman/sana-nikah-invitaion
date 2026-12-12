import React, { useEffect, useState } from 'react';
import { FloralCorner, OrnamentalDivider } from './Ornaments';

// Friday, 25th December 2026 at 6:00 PM IST (After Namaz-e-Maghrib)
const NIKAH_TARGET_MS = new Date('2026-12-25T18:00:00+05:30').getTime();

function computeTimeRemaining() {
  const now = Date.now();
  const diff = Math.max(0, NIKAH_TARGET_MS - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, finished: diff === 0 };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export default function CountdownSection({ language = 'en' }) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeRemaining());
  const isUrdu = language === 'ur';

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = isUrdu
    ? [
        { key: 'days', label: 'دن', value: padTwo(timeLeft.days) },
        { key: 'hours', label: 'گھنٹے', value: padTwo(timeLeft.hours) },
        { key: 'minutes', label: 'منٹ', value: padTwo(timeLeft.minutes) },
        { key: 'seconds', label: 'سیکنڈ', value: padTwo(timeLeft.seconds) },
      ]
    : [
        { key: 'days', label: 'Days', value: padTwo(timeLeft.days) },
        { key: 'hours', label: 'Hours', value: padTwo(timeLeft.hours) },
        { key: 'minutes', label: 'Minutes', value: padTwo(timeLeft.minutes) },
        { key: 'seconds', label: 'Seconds', value: padTwo(timeLeft.seconds) },
      ];

  if (isUrdu) {
    return (
      <section
        className="detail-section is-urdu"
        aria-labelledby="countdown-heading-ur"
        dir="rtl"
        lang="ur"
      >
        <div className="detail-card cotton-card">
          <div className="detail-inner-border urdu-detail-border">
            <FloralCorner position="top-left" size={74} className="detail-corner dc-tl" />
            <FloralCorner position="top-right" size={74} className="detail-corner dc-tr" />
            <FloralCorner position="bottom-left" size={74} className="detail-corner dc-bl" />
            <FloralCorner position="bottom-right" size={74} className="detail-corner dc-br" />
            <p className="section-eyebrow urdu-eyebrow">ہر لمحہ مسرت کے قریب</p>
            <h2 id="countdown-heading-ur" className="section-heading urdu-section-heading">
              نکاح میں باقی وقت
            </h2>
            <p className="countdown-target-date urdu-target-date">
              25 دسمبر 2026 &middot; شام 6:00 بجے
            </p>
            <OrnamentalDivider maxWidth={180} className="section-divider" />

            {timeLeft.finished ? (
              <p className="countdown-completed urdu-countdown-completed">
                الحمدللہ — وہ بابرکت دن آ گیا
              </p>
            ) : (
              <div className="countdown-grid" role="timer" aria-live="off" dir="ltr">
                {units.map((unit) => (
                  <div key={unit.key} className="countdown-tile">
                    <span className="countdown-number">{unit.value}</span>
                    <span className="countdown-label urdu-countdown-label">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-section" aria-labelledby="countdown-heading">
      <div className="detail-card cotton-card">
        <div className="detail-inner-border">
          <FloralCorner position="top-left" size={74} className="detail-corner dc-tl" />
          <FloralCorner position="top-right" size={74} className="detail-corner dc-tr" />
          <FloralCorner position="bottom-left" size={74} className="detail-corner dc-bl" />
          <FloralCorner position="bottom-right" size={74} className="detail-corner dc-br" />
          <p className="section-eyebrow">Counting Every Moment</p>
          <h2 id="countdown-heading" className="section-heading">
            Countdown to Nikah
          </h2>
          <p className="countdown-target-date">25 December 2026 &middot; 6:00 PM</p>
          <OrnamentalDivider maxWidth={180} className="section-divider" />

          {timeLeft.finished ? (
            <p className="countdown-completed">
              Alhamdulillah — The Blessed Day Has Arrived
            </p>
          ) : (
            <div className="countdown-grid" role="timer" aria-live="off">
              {units.map((unit) => (
                <div key={unit.key} className="countdown-tile">
                  <span className="countdown-number">{unit.value}</span>
                  <span className="countdown-label">{unit.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
