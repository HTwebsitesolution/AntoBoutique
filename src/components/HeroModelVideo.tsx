import { useCallback, useEffect, useRef, useState } from 'react';

const WEBM_SRC = '/videos/ANTO_bg.webm?v=4';
const MP4_SRC = '/videos/ANTO_bg.mp4';
/** Known clip length — WebM alpha exports can report wrong duration in browsers */
const CLIP_DURATION = 10;
/** Pause on the final frame before replaying */
const LOOP_DELAY = 2;
/** When the model crosses in front of the headline (0–1 of clip progress) */
const FRONT_START = 0.28;
const FRONT_END = 0.95;

type Props = {
  reducedMotion: boolean;
};

function canPlayTransparentWebm(): boolean {
  if (typeof document === 'undefined') return true;
  const video = document.createElement('video');
  return (
    video.canPlayType('video/webm; codecs="vp9"') !== '' ||
    video.canPlayType('video/webm; codecs="vp8"') !== ''
  );
}

export default function HeroModelVideo({ reducedMotion }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const loopDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHoldingRef = useRef(false);
  const [inFront, setInFront] = useState(false);
  const [ready, setReady] = useState(false);
  const [useMp4Fallback] = useState(() => !canPlayTransparentWebm());

  const clearLoopDelay = useCallback(() => {
    if (loopDelayRef.current) {
      clearTimeout(loopDelayRef.current);
      loopDelayRef.current = null;
    }
    isHoldingRef.current = false;
  }, []);

  const beginLoopHold = useCallback(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap || isHoldingRef.current) return;

    isHoldingRef.current = true;
    video.pause();
    video.currentTime = CLIP_DURATION - 0.034;
    wrap.style.setProperty('--model-scale', '1.060');
    setInFront(false);

    loopDelayRef.current = setTimeout(() => {
      isHoldingRef.current = false;
      loopDelayRef.current = null;
      video.currentTime = 0;
      video.play().catch(() => undefined);
    }, LOOP_DELAY * 1000);
  }, []);

  const onTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap || isHoldingRef.current) return;

    if (video.currentTime >= CLIP_DURATION - 0.034) {
      beginLoopHold();
      return;
    }

    const progress = video.currentTime / CLIP_DURATION;
    const scale = 0.76 + progress * 0.3;
    wrap.style.setProperty('--model-scale', scale.toFixed(3));
    setInFront(progress >= FRONT_START && progress <= FRONT_END);
  }, [beginLoopHold]);

  const onLoaded = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const play = () => {
      video.play().catch(() => undefined);
    };

    const onEnded = () => {
      beginLoopHold();
    };

    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    if (video.readyState >= 2) onLoaded();
    play();

    return () => {
      clearLoopDelay();
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };
  }, [reducedMotion, onLoaded, onTimeUpdate, beginLoopHold, clearLoopDelay]);

  if (reducedMotion) return null;

  return (
    <div
      ref={wrapRef}
      className={`hero-model-wrap${inFront ? ' hero-model-front' : ''}${ready ? ' hero-model-ready' : ''}${useMp4Fallback ? ' hero-model-fallback' : ''}`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        className="hero-model-video"
        muted
        playsInline
        autoPlay
        preload="auto"
      >
        {!useMp4Fallback && <source src={WEBM_SRC} type="video/webm" />}
        <source src={MP4_SRC} type="video/mp4" />
      </video>
    </div>
  );
}
