import { useCallback, useEffect, useRef, useState } from 'react';

const WEBM_SRC = '/videos/ANTO.webm';
const MP4_SRC = '/videos/ANTO.mp4';
/** When the model crosses in front of the headline (0–1 of clip progress) */
const FRONT_START = 0.28;
const FRONT_END = 0.95;

type Props = {
  reducedMotion: boolean;
};

export default function HeroModelVideo({ reducedMotion }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inFront, setInFront] = useState(false);
  const [ready, setReady] = useState(false);
  const [useBlendFallback, setUseBlendFallback] = useState(false);

  const onTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap || !video.duration) return;

    const progress = video.currentTime / video.duration;
    const scale = 0.76 + progress * 0.3;
    wrap.style.setProperty('--model-scale', scale.toFixed(3));
    setInFront(progress >= FRONT_START && progress <= FRONT_END);
  }, []);

  const onLoaded = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setReady(true);
    // Safari and others without WebM alpha fall back to MP4 + blend mode
    setUseBlendFallback(video.currentSrc.includes('.mp4'));
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const play = () => {
      video.play().catch(() => undefined);
    };

    const onEnded = () => setInFront(false);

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
      className={`hero-model-wrap${inFront ? ' hero-model-front' : ''}${ready ? ' hero-model-ready' : ''}${useBlendFallback ? ' hero-model-blend' : ''}`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        className="hero-model-video"
        muted
        playsInline
        autoPlay
        loop
        preload="auto"
      >
        <source src={WEBM_SRC} type="video/webm" />
        <source src={MP4_SRC} type="video/mp4" />
      </video>
    </div>
  );
}
