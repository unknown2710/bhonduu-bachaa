import { useCallback, useEffect, useRef, useState } from 'react';

interface BackgroundMusicProps {
  active: boolean;
}

interface TrackSpec {
  src: string;
  firstStartSeconds: number;
}

const PLAYLIST: readonly TrackSpec[] = [
  { src: '/dandelions.mp3', firstStartSeconds: 35 },
  { src: '/until-i-found-you.mp3', firstStartSeconds: 6 },
];

const SOFT_VOLUME = 0.35;

export function BackgroundMusic({ active }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndexRef = useRef(0);
  const consumedFirstOffsetRef = useRef<Set<number>>(new Set());
  const failedTracksRef = useRef<Set<number>>(new Set());
  const userPausedRef = useRef(false);
  const activeRef = useRef(active);
  const pendingStartPlayRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const applySoftVolume = useCallback((audio: HTMLAudioElement) => {
    try {
      audio.volume = SOFT_VOLUME;
    } catch {
      // Some mobile browsers treat audio.volume as read-only.
    }
  }, []);

  const applyStartOffsetIfNeeded = useCallback((audio: HTMLAudioElement, index: number) => {
    if (consumedFirstOffsetRef.current.has(index)) return;
    if (audio.readyState < 1) return;
    const startAt = PLAYLIST[index]?.firstStartSeconds ?? 0;
    try {
      audio.currentTime = startAt;
      consumedFirstOffsetRef.current.add(index);
    } catch {
      // Browser may reject seeking until more data is buffered; retried on canplay.
    }
  }, []);

  const switchToTrack = useCallback(
    (nextIndex: number, autoPlay: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;

      trackIndexRef.current = nextIndex;
      pendingStartPlayRef.current = autoPlay;
      audio.src = PLAYLIST[nextIndex].src;
      applySoftVolume(audio);
      audio.load();

      if (autoPlay && activeRef.current && !userPausedRef.current) {
        void audio
          .play()
          .then(() => {
            applyStartOffsetIfNeeded(audio, nextIndex);
            pendingStartPlayRef.current = false;
          })
          .catch(() => {
            // Browser may block autoplay until the next user gesture.
          });
      }
    },
    [applySoftVolume, applyStartOffsetIfNeeded],
  );

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !activeRef.current || userPausedRef.current) return;
    if (failedTracksRef.current.size >= PLAYLIST.length) return;

    applySoftVolume(audio);
    applyStartOffsetIfNeeded(audio, trackIndexRef.current);

    try {
      await audio.play();
      applyStartOffsetIfNeeded(audio, trackIndexRef.current);
      pendingStartPlayRef.current = false;
    } catch {
      // Autoplay blocked by browser until first user interaction.
    }
  }, [applySoftVolume, applyStartOffsetIfNeeded]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    applySoftVolume(audio);

    const handleLoadedMetadata = () => {
      if (activeRef.current || pendingStartPlayRef.current) {
        applyStartOffsetIfNeeded(audio, trackIndexRef.current);
      }
    };

    const handleCanPlay = () => {
      if (activeRef.current || pendingStartPlayRef.current) {
        applyStartOffsetIfNeeded(audio, trackIndexRef.current);
      }
      if (pendingStartPlayRef.current && activeRef.current && !userPausedRef.current && audio.paused) {
        void audio
          .play()
          .then(() => {
            applyStartOffsetIfNeeded(audio, trackIndexRef.current);
            pendingStartPlayRef.current = false;
          })
          .catch(() => {});
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      // Alternate infinitely between Song 1 and Song 2; after each song's first play,
      // subsequent loops start normally from 0:00.
      const currentIdx = trackIndexRef.current;
      consumedFirstOffsetRef.current.add(currentIdx);
      const nextIdx = (currentIdx + 1) % PLAYLIST.length;
      if (failedTracksRef.current.has(nextIdx)) {
        // If the other track failed to load, replay the current one from 0:00.
        try {
          audio.currentTime = 0;
        } catch {
          // Ignore seek errors.
        }
        if (!userPausedRef.current) {
          void audio.play().catch(() => {});
        }
        return;
      }
      switchToTrack(nextIdx, !userPausedRef.current);
    };

    const handleError = () => {
      const currentIdx = trackIndexRef.current;
      failedTracksRef.current.add(currentIdx);
      setIsPlaying(false);
      // Fail silently; try the other track once if it hasn't also failed.
      const fallbackIdx = (currentIdx + 1) % PLAYLIST.length;
      if (!failedTracksRef.current.has(fallbackIdx) && activeRef.current && !userPausedRef.current) {
        switchToTrack(fallbackIdx, true);
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [applySoftVolume, applyStartOffsetIfNeeded, switchToTrack]);

  // Start once when the New Year 2027 Intro / Wish Screen opens and never reset on navigation.
  useEffect(() => {
    if (!active) return;

    const audio = audioRef.current;
    if (!audio) return;

    pendingStartPlayRef.current = true;
    void attemptPlay();

    const handleInteraction = (event: Event) => {
      if (!activeRef.current || userPausedRef.current) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) return;
      if (audio.paused) {
        void attemptPlay();
      }
    };

    window.addEventListener('pointerdown', handleInteraction, { passive: true });
    window.addEventListener('keydown', handleInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, [active, attemptPlay]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (failedTracksRef.current.size >= PLAYLIST.length) return;

    if (audio.paused) {
      userPausedRef.current = false;
      applySoftVolume(audio);
      applyStartOffsetIfNeeded(audio, trackIndexRef.current);
      void audio
        .play()
        .then(() => {
          applyStartOffsetIfNeeded(audio, trackIndexRef.current);
          pendingStartPlayRef.current = false;
        })
        .catch(() => {});
    } else {
      userPausedRef.current = true;
      pendingStartPlayRef.current = false;
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src={PLAYLIST[0].src} preload="auto" playsInline />
      {active && (
        <button
          type="button"
          data-music-toggle="true"
          onClick={handleToggle}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isPlaying}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className={`fixed top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-[60] w-9 h-9 sm:w-10 sm:h-10 rounded-full border shadow-sm backdrop-blur-sm inline-flex items-center justify-center text-[15px] sm:text-[16px] leading-none active:scale-90 transition-[transform,background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer ${
            isPlaying
              ? 'bg-blush-pink/95 border-blush-border hover:bg-rose-tint'
              : 'bg-warm-cream/95 border-beige-border hover:bg-blush-pink/80'
          }`}
        >
          <span aria-hidden="true" className={isPlaying ? 'animate-soft-bob' : ''}>
            {isPlaying ? '🎵' : '🔇'}
          </span>
        </button>
      )}
    </>
  );
}
