"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown() {
  const [parts, setParts] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });
  const [ended, setEnded] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [flip, setFlip] = useState<Record<string, "out" | "in" | null>>({});
  const prev = useRef(parts);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => {
      const diff = wedding.date.eventAt.getTime() - Date.now();
      if (diff < 0) {
        setEnded(true);
        return;
      }
      const next = {
        days: String(Math.floor(diff / 86400000)),
        hours: pad(Math.floor((diff % 86400000) / 3600000)),
        minutes: pad(Math.floor((diff % 3600000) / 60000)),
        seconds: pad(Math.floor((diff % 60000) / 1000)),
      };

      (["days", "hours", "minutes", "seconds"] as const).forEach((key) => {
        if (prev.current[key] !== next[key]) {
          setFlip((f) => ({ ...f, [key]: "out" }));
          setTimeout(() => {
            setParts((p) => ({ ...p, [key]: next[key] }));
            setFlip((f) => ({ ...f, [key]: "in" }));
            setTimeout(() => setFlip((f) => ({ ...f, [key]: null })), 30);
          }, 520);
        }
      });
      prev.current = next;
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (ended) {
    return (
      <div className="mx-5 my-20 text-center font-[family-name:var(--font-ovo)] text-2xl text-[#B48C3D]">
        See you there!
      </div>
    );
  }

  const blocks = [
    { id: "days", key: "days" as const, label: "Days" },
    { id: "hours", key: "hours" as const, label: "Hours" },
    { id: "mins", key: "minutes" as const, label: "Minutes" },
    { id: "secs", key: "seconds" as const, label: "Seconds" },
  ];

  return (
    <div
      ref={rootRef}
      id="wcbContainer"
      className="mx-5 my-20 flex items-center justify-center gap-1.5"
    >
      {blocks.map((b, i) => (
        <div key={b.id} className="contents">
          <div id={`wcb-${b.id}`} className="text-center">
            <div className="flex h-14 items-center justify-center overflow-hidden">
              <span
                className={`wcb-number block font-[family-name:var(--font-ovo)] text-[45px] leading-[1.2] whitespace-nowrap ${
                  revealed ? "wcb-revealed" : ""
                } ${flip[b.key] === "out" ? "wcb-flip-out" : ""} ${
                  flip[b.key] === "in" ? "wcb-flip-in" : ""
                }`}
              >
                {parts[b.key]}
              </span>
            </div>
            <div
              className={`wcb-label mt-2 font-[family-name:var(--font-ovo)] text-[19px] font-normal text-[#B48C3D] ${
                revealed ? "wcb-revealed" : ""
              }`}
            >
              {b.label}
            </div>
          </div>
          {i < blocks.length - 1 && (
            <div
              className={`wcb-separator wcb-sep${i + 1} -mt-10 font-[family-name:var(--font-ovo)] text-[52px] leading-none text-[#B48C3D] ${
                revealed ? "wcb-revealed" : ""
              }`}
            >
              :
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
