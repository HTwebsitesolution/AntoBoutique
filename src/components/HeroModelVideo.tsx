import { useCallback, useEffect, useRef, useState } from 'react';

const WEBM_SRC = '/videos/ANTO_bg.webm?v=4';
const MP4_SRC = '/videos/ANTO_bg.mp4';
/** Known clip length — WebM alpha exports can report wrong duration in browsers */
const CLIP_DURATION = 10;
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
  const [inFront, setInFront] = useState(false);
  const [ready, setReady] = useState(false);
  const [useMp4Fallback] = useState(() => !canPlayTransparentWebm());

  const onTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;

    // Some WebM alpha exports report a shorter duration and loop early.
    if (video.currentTime >= CLIP_DURATION - 0.034) {
      video.currentTime = 0;
      return;
    }

    const progress = video.currentTime / CLIP_DURATION;
    const scale = 0.76 + progress * 0.3;
    wrap.style.setProperty('--model-scale', scale.toFixed(3));
    setInFront(progress >= FRONT_START && progress <= FRONT_END);
  }, []);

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
      setInFront(false);
      video.currentTime = 0;
      video.play().catch(() => undefined);
    };

    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    if (video.readyState >= 2) onLoaded();
    play();

    return () => {
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };
  }, [reducedMotion, onLoaded, onTimeUpdate]);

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
