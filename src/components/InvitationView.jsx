import React, { useState, useRef } from 'react';
import EnglishInvitation from './EnglishInvitation';
import UrduInvitation from './UrduInvitation';
import CountdownTimer from './CountdownTimer';

const DINNER_VENUE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Paradise+Celebration+Lawn+Kalamna+Road+Kamptee';
const NIKAH_MASJID_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Masjid+Dr+Sheikh+Bunkar+Colony+Kamptee';

export default function InvitationView({
  isMuted,
  onToggleMute,
  onReplay,
}) {
  const [cardFace, setCardFace] = useState('english'); // 'english' | 'urdu'
  const cardTopRef = useRef(null);

  const switchFace = (targetFace) => {
    setCardFace(targetFace);
    if (cardTopRef.current) {
      cardTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleFlip = () => {
    switchFace(cardFace === 'english' ? 'urdu' : 'english');
  };

  return (
    <div className="invitation-main-view">
      {/* Floating / Sticky Controls Toolbar */}
      <header className="controls-bar" aria-label="Invitation Controls">
        <div className="lang-segmented" role="tablist" aria-label="Invitation Language">
          <button
            type="button"
            role="tab"
            aria-selected={cardFace === 'english'}
            className={`lang-tab ${cardFace === 'english' ? 'active' : ''}`}
            onClick={() => switchFace('english')}
          >
            English
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={cardFace === 'urdu'}
            className={`lang-tab lang-tab-urdu ${cardFace === 'urdu' ? 'active' : ''}`}
            onClick={() => switchFace('urdu')}
          >
            اردو
          </button>
        </div>

        <div className="action-controls">
          <button
            type="button"
            className="control-pill flip-pill"
            onClick={handleFlip}
            aria-label="Flip between English and Urdu card"
            title="Flip Card"
          >
            <span className="pill-icon" aria-hidden="true">
              ↻
            </span>
            <span className="pill-text">Flip Card</span>
          </button>

          <button
            type="button"
            className={`control-pill music-pill ${!isMuted ? 'is-playing' : ''}`}
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            aria-pressed={!isMuted}
            title={isMuted ? 'Unmute Music' : 'Mute Music'}
          >
            <span className="music-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="pill-text">{isMuted ? 'Muted' : 'Music On'}</span>
          </button>

          <button
            type="button"
            className="control-pill replay-pill"
            onClick={onReplay}
            aria-label="Replay envelope opening animation"
            title="Replay Opening Animation"
          >
            <span className="pill-icon" aria-hidden="true">
              ↺
            </span>
            <span className="pill-text">Replay</span>
          </button>
        </div>
      </header>

      {/* 3D Flip Card Stage */}
      <main className="card-stage" ref={cardTopRef}>
        <div className="card-flip-perspective">
          <div
            className={`card-flipper ${
              cardFace === 'urdu' ? 'is-flipped' : ''
            }`}
          >
            <EnglishInvitation onFlipToUrdu={() => switchFace('urdu')} />
            <UrduInvitation onFlipToEnglish={() => switchFace('english')} />
          </div>
        </div>
      </main>

      {/* Countdown & Venue Utility Widgets */}
      <div className="widgets-stack">
        <CountdownTimer />

        <section className="venue-widget" aria-label="Venue Directions">
          <p className="widget-eyebrow">Venue &amp; Directions</p>
          <h3 className="widget-title">Kamptee, Maharashtra</h3>

          <div className="venue-cards-row">
            <div className="venue-mini-card">
              <p className="venue-mini-tag">Nikah Ceremony • 6:00 PM</p>
              <p className="venue-mini-name">Masjid Dr. Sheikh Bunkar Colony</p>
              <p className="venue-mini-city">Kamptee (After Namaz-e-Maghrib)</p>
              <a
                href={NIKAH_MASJID_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="map-btn map-btn-secondary"
              >
                <span aria-hidden="true">📍</span>
                <span>Nikah Masjid Map</span>
              </a>
            </div>

            <div className="venue-mini-card venue-mini-primary">
              <p className="venue-mini-tag">Dinner After Nikah • 7:30 PM Onwards</p>
              <p className="venue-mini-name">Paradise Celebration Lawn</p>
              <p className="venue-mini-city">Kalamna Road, Kamptee</p>
              <a
                href={DINNER_VENUE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="map-btn map-btn-primary"
              >
                <span aria-hidden="true">🗺️</span>
                <span>Open Venue in Google Maps</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Minimal Developer Credit Footer */}
      <footer className="developer-footer" aria-label="Developer Credit">
        <p className="dev-credit-line">
          Designed &amp; Developed by{' '}
          <span className="dev-name">Muneebur Rahman</span>
        </p>
        <div className="dev-links-row">
          <a href="tel:9021996784" className="dev-link">
            9021996784
          </a>
          <span className="dev-dot" aria-hidden="true">
            •
          </span>
          <a href="mailto:muneeburrahman0213@gmail.com" className="dev-link">
            muneeburrahman0213@gmail.com
          </a>
          <span className="dev-dot" aria-hidden="true">
            •
          </span>
          <a
            href="https://www.linkedin.com/in/muneebur-rahman-657658319/"
            target="_blank"
            rel="noopener noreferrer"
            className="dev-link"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
