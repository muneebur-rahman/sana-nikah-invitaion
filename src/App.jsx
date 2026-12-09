import React, { useState, useCallback } from 'react';
import EnvelopeStage from './components/EnvelopeStage';
import DateRevealStage from './components/DateRevealStage';
import InvitationView from './components/InvitationView';
import { FloatingPetals } from './components/FloralSVGs';
import { nikahAudio } from './utils/audioEngine';

export default function App() {
  // Stages: 'envelope' | 'dateReveal' | 'invitation'
  const [stage, setStage] = useState('envelope');
  const [isMuted, setIsMuted] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const handleStartOpen = useCallback(() => {
    if (!isMuted) {
      nikahAudio.setMuted(false);
      nikahAudio.start();
    }
  }, [isMuted]);

  const handleEnvelopeComplete = useCallback(() => {
    setStage('dateReveal');
  }, []);

  const handleDateRevealComplete = useCallback(() => {
    setStage('invitation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleMute = useCallback(() => {
    const nextMuted = nikahAudio.toggleMute();
    setIsMuted(nextMuted);
  }, []);

  const handleReplay = useCallback(() => {
    setReplayKey((k) => k + 1);
    setStage('envelope');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="app-shell">
      <div className="ambient-backdrop" aria-hidden="true" />
      <FloatingPetals />

      {/* Subtle corner audio button during intro stages */}
      {stage !== 'invitation' && (
        <button
          type="button"
          className={`floating-audio-btn ${!isMuted ? 'is-playing' : ''}`}
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          title={isMuted ? 'Unmute Music' : 'Mute Music'}
        >
          <span className="music-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>{isMuted ? 'Muted' : 'Sound'}</span>
        </button>
      )}

      {stage === 'envelope' && (
        <EnvelopeStage
          key={`env-${replayKey}`}
          onStartOpen={handleStartOpen}
          onOpenComplete={handleEnvelopeComplete}
        />
      )}

      {stage === 'dateReveal' && (
        <DateRevealStage
          key={`date-${replayKey}`}
          onRevealComplete={handleDateRevealComplete}
        />
      )}

      {stage === 'invitation' && (
        <InvitationView
          key={`inv-${replayKey}`}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onReplay={handleReplay}
        />
      )}
    </div>
  );
}
