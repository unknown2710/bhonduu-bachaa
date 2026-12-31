import { useState } from 'react';
import { BackgroundMusic } from './components/BackgroundMusic';
import { ClickHearts } from './components/ClickHearts';
import { FinalLoveSlide } from './components/FinalLoveSlide';
import { FloatingParticles } from './components/FloatingParticles';
import { LoadingScreen } from './components/LoadingScreen';
import { LockScreen } from './components/LockScreen';
import { NewYearIntro } from './components/NewYearIntro';
import { SafeSpace } from './components/SafeSpace';
import { WarmLetterModal } from './components/WarmLetterModal';
import { NOTES, type NoteKey } from './data/notes';

type ScreenStage = 'loading' | 'intro' | 'locked' | 'unlocked' | 'final';

export default function App() {
  const [stage, setStage] = useState<ScreenStage>('loading');
  const [hasEnteredIntro, setHasEnteredIntro] = useState(false);
  const [activeNoteKey, setActiveNoteKey] = useState<NoteKey | null>(null);

  const activeNote = activeNoteKey ? NOTES[activeNoteKey] : null;

  return (
    <>
      <FloatingParticles />
      <ClickHearts />
      <BackgroundMusic active={hasEnteredIntro} />

      {stage === 'loading' && (
        <LoadingScreen
          onComplete={() => {
            setHasEnteredIntro(true);
            setStage('intro');
          }}
        />
      )}

      {stage === 'intro' && <NewYearIntro onContinue={() => setStage('locked')} />}

      {stage === 'locked' && <LockScreen onUnlock={() => setStage('unlocked')} />}

      {stage === 'unlocked' && (
        <SafeSpace
          onOpenNote={(key) => setActiveNoteKey(key)}
          onOpenFinal={() => {
            setActiveNoteKey(null);
            setStage('final');
          }}
          onLock={() => {
            setActiveNoteKey(null);
            setStage('locked');
          }}
        />
      )}

      {stage === 'final' && (
        <FinalLoveSlide
          onBack={() => setStage('unlocked')}
          onReplay={() => {
            setActiveNoteKey(null);
            setStage('loading');
          }}
        />
      )}

      <WarmLetterModal note={activeNote} onClose={() => setActiveNoteKey(null)} />
    </>
  );
}
