"use client";

import { useEffect, useRef, useState } from "react";

export default function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = false;

    const playAudio = () => {
      void audio.play().catch(() => undefined);
    };

    playAudio();

    // Browsers that block autoplay will unlock the already-playing audio
    // on the user's first interaction.
    const unlockAudio = () => {
      playAudio();
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };

    window.addEventListener("pointerdown", unlockAudio);
    window.addEventListener("keydown", unlockAudio);

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio.muted = false;
      await audio.play().catch(() => undefined);
      setIsMuted(false);
    } else {
      audio.pause();
      setIsMuted(true);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        autoPlay
        loop
        preload="auto"
        src="/images/pashmina.wav"
      />
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute background song" : "Mute background song"}
        aria-pressed={!isMuted}
        className="fixed bottom-5 right-5 z-[60] flex h-12 items-center gap-2 rounded-full border border-[#b89b63]/45 bg-[#171511]/90 px-4 text-[9px] uppercase tracking-[0.14em] text-[#d7c7aa] shadow-[0_12px_40px_rgba(0,0,0,.35)] backdrop-blur-xl transition hover:border-[#b89b63] hover:bg-[#b89b63] hover:text-[#12110e]"
      >
        <span className="flex h-5 items-center gap-[3px]" aria-hidden="true">
          {isMuted ? (
            <>
              <span className="h-1.5 w-[2px] bg-current" />
              <span className="h-2.5 w-[2px] bg-current" />
              <span className="h-1.5 w-[2px] bg-current" />
            </>
          ) : (
            <>
              <span className="h-2.5 w-[2px] animate-pulse bg-current" />
              <span className="h-4 w-[2px] animate-pulse bg-current [animation-delay:150ms]" />
              <span className="h-3 w-[2px] animate-pulse bg-current [animation-delay:300ms]" />
            </>
          )}
        </span>
        {isMuted ? "Unmute" : "Mute"}
      </button>
    </>
  );
}
