import React, { useState } from 'react';
import InvitationFlipCard from './InvitationFlipCard';
import FamilySection from './FamilySection';
import CountdownSection from './CountdownSection';
import VenueSection from './VenueSection';
import Footer from './Footer';
import { FloralCorner, SideRoseGarland, SymmetricalRoseSwag } from './Ornaments';
import './MainInvitation.css';

export default function MainInvitation({
  onReplay,
  isMuted,
  isAudioActive,
  onToggleAudio,
}) {
  const [language, setLanguage] = useState('en');
  const isUrdu = language === 'ur';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (nextLang) => {
    setLanguage(nextLang);
    scrollToTop();
  };

  const musicLabel = isUrdu
    ? !isAudioActive || isMuted
      ? 'موسیقی بند'
      : 'موسیقی جاری'
    : !isAudioActive || isMuted
      ? 'Music Off'
      : 'Music On';

  return (
    <div className="main-invitation-page animate-soft-rise">
      {/* Cream Textured Paper & Symmetrical Muted Blue-Grey Rose Backdrop */}
      <div className="invitation-paper-stage" aria-hidden="true">
        <div className="paper-silver-frame" />
        <div className="paper-silver-frame-inner" />
        <FloralCorner position="top-left" size={142} className="bg-floral-corner bg-fc-tl" />
        <FloralCorner position="top-right" size={142} className="bg-floral-corner bg-fc-tr" />
        <FloralCorner position="bottom-left" size={142} className="bg-floral-corner bg-fc-bl" />
        <FloralCorner position="bottom-right" size={142} className="bg-floral-corner bg-fc-br" />
        <SideRoseGarland side="left" className="bg-side-garland bg-side-left" />
        <SideRoseGarland side="right" className="bg-side-garland bg-side-right" />
      </div>

      {/* Top Sticky Stationery Control Bar */}
      <header className="top-nav-bar">
        <nav className="top-nav-inner" aria-label="Invitation controls">
          <div className="lang-switcher" role="group" aria-label="Invitation language">
            <button
              type="button"
              className={`lang-btn ${language === 'en' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('en')}
              aria-pressed={language === 'en'}
            >
              ENGLISH
            </button>
            <span className="lang-divider" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              className={`lang-btn lang-btn-ur ${language === 'ur' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('ur')}
              aria-pressed={language === 'ur'}
            >
              اردو
            </button>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className={`nav-icon-btn ${isUrdu ? 'nav-icon-btn-ur' : ''}`}
              onClick={onToggleAudio}
              aria-label={
                !isAudioActive || isMuted
                  ? 'Unmute background music'
                  : 'Mute background music'
              }
              title={
                !isAudioActive || isMuted ? 'Play soft music' : 'Mute soft music'
              }
            >
              {!isAudioActive || isMuted ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              )}
              <span className="nav-btn-text">{musicLabel}</span>
            </button>

            <button
              type="button"
              className={`nav-icon-btn ${isUrdu ? 'nav-icon-btn-ur' : ''}`}
              onClick={onReplay}
              title="Replay envelope and scratch card"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
              </svg>
              {isUrdu ? (
                <span className="nav-btn-text-ur">دوبارہ دیکھیں</span>
              ) : (
                <>
                  <span className="nav-btn-text-desktop">Replay Invitation</span>
                  <span className="nav-btn-text-mobile">Replay</span>
                </>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content Flow */}
      <main className="invitation-main-flow">
        <SymmetricalRoseSwag maxWidth={350} className="flow-rose-swag flow-top-swag" />

        <InvitationFlipCard
          language={language}
          onToggleLanguage={handleLanguageChange}
        />

        <FamilySection language={language} />

        <CountdownSection language={language} />

        <VenueSection language={language} />

        <SymmetricalRoseSwag maxWidth={300} flipped className="flow-rose-swag flow-bottom-swag" />
      </main>

      <Footer language={language} />
    </div>
  );
}
