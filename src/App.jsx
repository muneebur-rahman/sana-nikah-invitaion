import React, { useState, useCallback } from 'react';
import EnvelopeScene from './components/EnvelopeScene';
import ScratchCard from './components/ScratchCard';
import MainInvitation from './components/MainInvitation';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  // 'envelope' | 'scratch' | 'invitation'
  const [screen, setScreen] = useState('envelope');
  const [replayKey, setReplayKey] = useState(0);
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleFirstInteract = useCallback(async () => {
    if (!isAudioActive && !isMuted) {
      const started = await audioEngine.start();
      if (started) {
        setIsAudioActive(true);
        setIsMuted(false);
      }
    }
  }, [isAudioActive, isMuted]);

  const handleToggleAudio = useCallback(async () => {
    if (!isAudioActive) {
      const started = await audioEngine.start();
      if (started) {
        setIsAudioActive(true);
        setIsMuted(false);
      }
      return;
    }
    const nextMuted = await audioEngine.toggleMute();
    setIsMuted(nextMuted);
  }, [isAudioActive]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setReplayKey((prev) => prev + 1);
    setScreen('envelope');
  }, []);

  return (
    <div className="app-shell">
      <div className="luxury-backdrop" aria-hidden="true" />
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* Floating audio control during Envelope & Scratch screens once audio started */}
      {screen !== 'invitation' && isAudioActive && (
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          style={{
            position: 'fixed',
            top: '14px',
            right: '14px',
            zIndex: 60,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.45rem 0.8rem',
            border: '1px solid rgba(197, 199, 204, 0.85)',
            borderRadius: '999px',
            background: 'rgba(250, 249, 246, 0.88)',
            color: '#26384D',
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.64rem',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 12px rgba(38, 56, 77, 0.08)',
          }}
        >
          {isMuted ? 'Music Off' : 'Music On'}
        </button>
      )}

      {screen === 'envelope' && (
        <EnvelopeScene
          key={`env-${replayKey}`}
          onFirstInteract={handleFirstInteract}
          onComplete={() => setScreen('scratch')}
        />
      )}

      {screen === 'scratch' && (
        <ScratchCard
          key={`scr-${replayKey}`}
          onFirstInteract={handleFirstInteract}
          onComplete={() => setScreen('invitation')}
        />
      )}

      {screen === 'invitation' && (
        <MainInvitation
          key={`inv-${replayKey}`}
          onReplay={handleReplay}
          isMuted={isMuted}
          isAudioActive={isAudioActive}
          onToggleAudio={handleToggleAudio}
        />
      )}
    </div>
  );
}
