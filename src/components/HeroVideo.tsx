"use client";

import { useEffect, useRef } from "react";
import { wedding } from "@/lib/wedding";

type Props = {
  introDone: boolean;
};

export default function HeroVideo({ introDone }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const played = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !introDone || played.current) return;

    const tryPlay = () => {
      if (played.current) return;
      played.current = true;
      video.play().catch(() => {
        const once = () => {
          video.play().catch(() => {});
          document.removeEventListener("touchstart", once);
        };
        document.addEventListener("touchstart", once, { once: true });
      });
    };

    tryPlay();
  }, [introDone]);

  return (
    <section className="relative mx-auto w-full max-w-[440px] overflow-hidden bg-[#fdf4eb]">
      <div className="relative w-full overflow-hidden">
        <video
          ref={videoRef}
          muted
          playsInline
          loop
          preload="auto"
          className="block h-auto w-full object-cover"
        >
          <source src={wedding.assets.bgVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={wedding.assets.welcomeNames}
            alt={wedding.title}
            className="w-[80%] max-w-[350px] object-contain drop-shadow-lg"
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 py-6">
        <div className="animate-float text-[#a68547]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/decor/up-arrow.png"
            alt=""
            className="h-6 w-auto rotate-180 opacity-70"
          />
        </div>
        <p className="font-[family-name:var(--font-display)] text-[32px] font-light tracking-wide text-[#806b43]">
          Scroll down
        </p>
      </div>
    </section>
  );
}
