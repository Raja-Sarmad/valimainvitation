"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

type Props = {
  onIntroDone: () => void;
};

export default function EnvelopeOpening({ onIntroDone }: Props) {
  const [opened, setOpened] = useState(false);
  const [showVideo, setShowVideo] = useState(true);
  const [videoClass, setVideoClass] = useState("");
  const [audioVisible, setAudioVisible] = useState(false);
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const openedRef = useRef(false);

  useEffect(() => {
    document.body.classList.add("invite-locked");
    return () => document.body.classList.remove("invite-locked");
  }, []);

  useEffect(() => {
    if (!opened) return;
    document.body.classList.remove("invite-locked");
  }, [opened]);

  const openInvite = () => {
    if (openedRef.current) return;
    openedRef.current = true;
    setOpened(true);
    setAudioVisible(true);

    const audio = audioRef.current;
    if (audio) {
      audio.volume = 1;
      audio.play().catch(() => {});
      setPlaying(true);
    }

    const playEnvelope = () => {
      setVideoClass("wei-video-in");
      requestAnimationFrame(() => {
        videoRef.current?.play().catch(() => {});
      });
    };

    const v = videoRef.current;
    if (v && v.readyState >= 2) playEnvelope();
    else {
      v?.addEventListener("loadeddata", playEnvelope, { once: true });
      v?.load();
    }
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onTime = () => {
      if (!v.duration || v.currentTime < v.duration - 0.8 || v.dataset.fading)
        return;
      v.dataset.fading = "1";
      setVideoClass("wei-video-out");
      onIntroDone();
      window.dispatchEvent(new Event("webgencyIntroDone"));
      setTimeout(() => setShowVideo(false), 1400);
    };

    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, [onIntroDone]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} loop src={wedding.assets.bgMusic} preload="auto" />

      {!opened && (
        <button
          type="button"
          onClick={openInvite}
          onTouchStart={openInvite}
          className="fixed inset-0 z-[99999] flex cursor-pointer flex-col items-center justify-center bg-[#F9F0E0] select-none"
          aria-label="Open your invitation"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={wedding.assets.envelope}
            alt="Open your invitation"
            draggable={false}
            className="block w-full max-w-[440px] object-contain"
          />
          <div
            className="absolute bottom-[30%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-[7px]"
            style={{ animation: "weiTapIn 1.2s 0.8s both" }}
          >
            <div
              className="h-[10px] w-[10px] border-t-[1.5px] border-r-[1.5px] border-[rgba(140,100,60,0.6)]"
              style={{ animation: "weiChevron 2.4s 1.9s ease-in-out infinite" }}
            />
            <div
              className="font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.26em] whitespace-nowrap uppercase text-[rgba(140,100,60,0.75)]"
              style={{ animation: "weiPulse 2.4s 1.6s ease-in-out infinite" }}
            >
              Tap to open
            </div>
          </div>
        </button>
      )}

      {showVideo && (
        <div
          className={`pointer-events-none fixed inset-0 z-[100000] flex items-center justify-center bg-[#F9F0E0] opacity-0 transition-opacity duration-800 ${videoClass}`}
        >
          <video
            ref={videoRef}
            src={wedding.assets.envelopeVideo}
            muted
            playsInline
            preload="auto"
            className="block w-full max-w-[440px] object-contain"
          />
        </div>
      )}

      <button
        type="button"
        onClick={toggleAudio}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed right-5 bottom-5 z-[100001] flex h-[60px] w-[60px] cursor-pointer items-center justify-center rounded-full bg-[#CFAB66] shadow-[0_4px_6px_rgba(0,0,0,0.1)] transition-opacity duration-300"
        style={{
          visibility: audioVisible ? "visible" : "hidden",
          opacity: audioVisible ? 1 : 0,
        }}
      >
        {playing ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-[30px] w-[30px] fill-white">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-[30px] w-[30px] fill-white">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        )}
      </button>
    </>
  );
}
