"use client";

import { useEffect, useRef } from "react";
import { wedding } from "@/lib/wedding";

type Tile = {
  tileId: string;
  scratchId: string;
  numId: string;
  value: string;
  isMonth: boolean;
};

function paintCover(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#FFFDF7");
  g.addColorStop(0.24, "#F9EEDC");
  g.addColorStop(0.52, "#EED8B8");
  g.addColorStop(0.78, "#D7B67F");
  g.addColorStop(1, "#B98238");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const radial = ctx.createRadialGradient(0.42 * w, 0.25 * h, 0, 0.42 * w, 0.25 * h, 0.82 * w);
  radial.addColorStop(0, "rgba(255,255,252,0.98)");
  radial.addColorStop(0.3, "rgba(255,247,229,0.58)");
  radial.addColorStop(0.67, "rgba(245,222,185,0.12)");
  radial.addColorStop(1, "rgba(245,222,185,0)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, w, h);

  ctx.globalAlpha = 0.085;
  for (let i = -h; i < w + h; i += 22) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 0.72 * h, h);
    ctx.strokeStyle = "#FFF9EC";
    ctx.lineWidth = 8;
    ctx.stroke();
  }
  ctx.globalAlpha = 0.045;
  for (let r = 11 - h; r < w + h; r += 22) {
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(r + 0.72 * h, h);
    ctx.strokeStyle = "#A66C20";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  (
    [
      [0.14 * w, 0.18 * h],
      [0.5 * w, 0.1 * h],
      [0.84 * w, 0.22 * h],
      [0.22 * w, 0.78 * h],
      [0.72 * w, 0.82 * h],
      [0.88 * w, 0.58 * h],
      [0.08 * w, 0.52 * h],
      [0.62 * w, 0.42 * h],
      [0.38 * w, 0.62 * h],
    ] as [number, number][]
  ).forEach(([n, o], a) => {
    const i = a % 3 === 0 ? 7 : 5;
    const spark = ctx.createRadialGradient(n, o, 0, n, o, i);
    spark.addColorStop(0, "rgba(255,255,250,1)");
    spark.addColorStop(0.4, "rgba(255,239,206,0.42)");
    spark.addColorStop(1, "rgba(255,230,183,0)");
    ctx.fillStyle = spark;
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    ctx.arc(n, o, i, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "rgba(255,253,246,0.88)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0.75, 0.75, w - 1.5, h - 1.5);
  ctx.strokeStyle = "rgba(171,108,29,0.22)";
  ctx.lineWidth = 1;
  ctx.strokeRect(2.25, 2.25, w - 4.5, h - 4.5);
}

function paintValue(
  canvas: HTMLCanvasElement,
  value: string,
  isMonth: boolean,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const r = canvas.clientWidth;
  const d = canvas.clientHeight;
  if (!r || !d) return;
  canvas.width = Math.round(r * dpr);
  canvas.height = Math.round(d * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, r, d);

  const clamp = (min: number, v: number, max: number) =>
    Math.max(min, Math.min(max, v));
  let h = isMonth
    ? clamp(14, 0.04 * window.innerWidth, 26)
    : clamp(28, 0.065 * window.innerWidth, 38);
  ctx.font = `400 ${h}px 'Rufina', serif`;
  if (isMonth) {
    while (h > 10 && ctx.measureText(value).width > r * 0.88) {
      h--;
      ctx.font = `400 ${h}px 'Rufina', serif`;
    }
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const c = r / 2;
  const s = d / 2;
  ctx.fillStyle = "rgba(255,244,218,0.40)";
  ctx.fillText(value, c, s + 1);
  const u = ctx.createLinearGradient(0, s - h / 2, 0, s + h / 2);
  u.addColorStop(0, "#D6A64E");
  u.addColorStop(0.48, "#B8781F");
  u.addColorStop(1, "#8C5715");
  ctx.fillStyle = u;
  ctx.fillText(value, c, s);
}

function runConfetti(canvas: HTMLCanvasElement) {
  const e = canvas.getContext("2d");
  if (!e) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = [
    "#B97820",
    "#D5A54D",
    "#E5C98F",
    "#F4E8D3",
    "#FFF9EF",
    "#C38A35",
    "rgba(183,120,32,0.58)",
    "rgba(255,243,221,0.78)",
    "#93601B",
    "#EAD8B8",
  ];
  const n = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: -15 - 160 * Math.random(),
    vy: 1.1 * Math.random() + 0.5,
    vx: 0.9 * (Math.random() - 0.5),
    w: 10 * Math.random() + 2.5,
    h: 3.5 * Math.random() + 1.2,
    rot: Math.random() * Math.PI * 2,
    rv: 0.055 * (Math.random() - 0.5),
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 0.6 * Math.random() + 0.38,
    drift: Math.random() * Math.PI * 2,
    ds: 0.016 * Math.random() + 0.007,
    shape: Math.random() > 0.45 ? 0 : 1,
  }));
  let o = 0;
  const i = 320;
  const frame = () => {
    e.clearRect(0, 0, canvas.width, canvas.height);
    const r = Math.max(0, 1 - o / i);
    n.forEach((a) => {
      e.save();
      e.globalAlpha = a.alpha * r;
      e.translate(a.x, a.y);
      e.rotate(a.rot);
      e.fillStyle = a.color;
      if (a.shape === 0) e.fillRect(-a.w / 2, -a.h / 2, a.w, a.h);
      else {
        e.beginPath();
        e.arc(0, 0, a.h, 0, Math.PI * 2);
        e.fill();
      }
      e.restore();
      a.y += a.vy;
      a.x += a.vx + 0.4 * Math.sin(a.drift);
      a.rot += a.rv;
      a.drift += a.ds;
      if (a.y > canvas.height + 20) {
        a.y = -15;
        a.x = Math.random() * canvas.width;
      }
    });
    if (++o < i) requestAnimationFrame(frame);
    else e.clearRect(0, 0, canvas.width, canvas.height);
  };
  frame();
}

export default function DateScratch() {
  const rootRef = useRef<HTMLDivElement>(null);
  const confettiRef = useRef<HTMLCanvasElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tiles: Tile[] = [
      {
        tileId: "tdr-tile-day",
        scratchId: "tdr-cvs-day",
        numId: "tdr-numcvs-day",
        value: wedding.date.day,
        isMonth: false,
      },
      {
        tileId: "tdr-tile-month",
        scratchId: "tdr-cvs-month",
        numId: "tdr-numcvs-month",
        value: wedding.date.month,
        isMonth: true,
      },
      {
        tileId: "tdr-tile-year",
        scratchId: "tdr-cvs-year",
        numId: "tdr-numcvs-year",
        value: wedding.date.year,
        isMonth: false,
      },
    ];

    let revealed = 0;
    let celebrated = false;
    const cleanups: Array<() => void> = [];

    tiles.forEach((t) => {
      const tile = document.getElementById(t.tileId);
      const scratch = document.getElementById(t.scratchId) as HTMLCanvasElement | null;
      const num = document.getElementById(t.numId) as HTMLCanvasElement | null;
      if (!tile || !scratch || !num) return;
      const h = scratch.getContext("2d");
      if (!h) return;

      let drawing = false;
      let done = false;

      const resize = () => {
        const a = tile.getBoundingClientRect();
        scratch.width = Math.round(a.width);
        scratch.height = Math.round(a.height);
        if (!done) paintCover(h, scratch.width, scratch.height);
        paintValue(num, t.value, t.isMonth);
      };

      const pos = (clientX: number, clientY: number) => {
        const a = scratch.getBoundingClientRect();
        return {
          x: (clientX - a.left) * (scratch.width / a.width),
          y: (clientY - a.top) * (scratch.height / a.height),
        };
      };

      const scratchAt = (x: number, y: number) => {
        if (done) return;
        h.globalCompositeOperation = "destination-out";
        h.beginPath();
        h.arc(x, y, 36, 0, Math.PI * 2);
        h.fillStyle = "rgba(0,0,0,1)";
        h.fill();
        h.globalCompositeOperation = "source-over";

        if (Math.random() > 0.12) return;
        const data = h.getImageData(0, 0, scratch.width, scratch.height).data;
        let opaque = 0;
        let samples = 0;
        for (let l = 3; l < data.length; l += 12) {
          samples++;
          if (data[l] > 10) opaque++;
        }
        if ((samples - opaque) / samples <= 0.4) return;

        done = true;
        let alpha = 1;
        const fade = setInterval(() => {
          alpha -= 0.055;
          if (alpha <= 0) {
            clearInterval(fade);
            scratch.style.display = "none";
          } else {
            h.clearRect(0, 0, scratch.width, scratch.height);
            h.globalAlpha = Math.max(0, alpha);
            paintCover(h, scratch.width, scratch.height);
            h.globalAlpha = 1;
          }
        }, 22);

        revealed += 1;
        if (revealed === 3 && !celebrated) {
          celebrated = true;
          setTimeout(() => {
            flashRef.current?.classList.add("tdr-go");
            if (confettiRef.current) runConfetti(confettiRef.current);
          }, 550);
        }
      };

      const onDown = (e: MouseEvent) => {
        drawing = true;
        const p = pos(e.clientX, e.clientY);
        scratchAt(p.x, p.y);
      };
      const onMove = (e: MouseEvent) => {
        if (!drawing) return;
        const p = pos(e.clientX, e.clientY);
        scratchAt(p.x, p.y);
      };
      const onUp = () => {
        drawing = false;
      };
      const onTouchStart = (e: TouchEvent) => {
        e.preventDefault();
        e.stopPropagation();
        drawing = true;
        const touch = e.touches[0];
        const p = pos(touch.clientX, touch.clientY);
        scratchAt(p.x, p.y);
      };
      const onTouchMove = (e: TouchEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!drawing) return;
        const touch = e.touches[0];
        const p = pos(touch.clientX, touch.clientY);
        scratchAt(p.x, p.y);
      };
      const onTouchEnd = (e: TouchEvent) => {
        e.preventDefault();
        drawing = false;
      };

      resize();
      window.addEventListener("resize", resize);
      const t1 = setTimeout(resize, 200);
      const t2 = setTimeout(resize, 600);
      scratch.addEventListener("mousedown", onDown);
      scratch.addEventListener("mousemove", onMove);
      scratch.addEventListener("mouseup", onUp);
      scratch.addEventListener("mouseleave", onUp);
      scratch.addEventListener("touchstart", onTouchStart, { passive: false });
      scratch.addEventListener("touchmove", onTouchMove, { passive: false });
      scratch.addEventListener("touchend", onTouchEnd, { passive: false });

      cleanups.push(() => {
        clearTimeout(t1);
        clearTimeout(t2);
        window.removeEventListener("resize", resize);
        scratch.removeEventListener("mousedown", onDown);
        scratch.removeEventListener("mousemove", onMove);
        scratch.removeEventListener("mouseup", onUp);
        scratch.removeEventListener("mouseleave", onUp);
        scratch.removeEventListener("touchstart", onTouchStart);
        scratch.removeEventListener("touchmove", onTouchMove);
        scratch.removeEventListener("touchend", onTouchEnd);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  const panels = [
    { id: "day", label: "Day" },
    { id: "month", label: "Month" },
    { id: "year", label: "Year" },
  ] as const;

  return (
    <div ref={rootRef} className="relative w-full">
      <canvas
        ref={confettiRef}
        id="tdr-confetti"
        className="pointer-events-none fixed inset-0 z-[9999] bg-transparent"
      />
      <div ref={flashRef} id="tdr-flash" className="tdr-flash pointer-events-none fixed inset-0 z-[9998] bg-transparent opacity-0" />

      <div className="flex w-full flex-col items-center bg-transparent px-4 py-6 font-[family-name:var(--font-rufina)]">
        <div
          className="flex w-[min(460px,96vw)] flex-col items-center opacity-0"
          style={{ animation: "tdrIn 1s cubic-bezier(0.16,1,0.3,1) forwards" }}
        >
          <div className="flex w-full gap-2 pb-5">
            {panels.map((p) => (
              <div key={p.id} className="flex flex-1 flex-col items-center gap-[11px]">
                <div
                  id={`tdr-tile-${p.id}`}
                  className="relative w-[90%] cursor-pointer overflow-hidden rounded-[12px] border border-[rgba(190,128,39,0.42)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),0_8px_24px_rgba(135,83,23,0.13),0_2px_6px_rgba(109,68,19,0.08)]"
                  style={{ aspectRatio: "1 / 1.15" }}
                >
                  <div className="absolute inset-0 flex items-center justify-center rounded-[12px] bg-[radial-gradient(circle_at_48%_32%,rgba(255,255,255,0.96)_0%,rgba(255,250,241,0.86)_34%,transparent_67%),linear-gradient(145deg,#FFFDF8_0%,#FAF1E5_48%,#EEDCC3_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.78),inset_0_-20px_32px_rgba(184,119,35,0.055)]">
                    <canvas
                      className="block h-full w-full"
                      id={`tdr-numcvs-${p.id}`}
                    />
                  </div>
                  <canvas
                    className="absolute inset-0 block h-full w-full cursor-pointer rounded-[12px] touch-none"
                    id={`tdr-cvs-${p.id}`}
                  />
                </div>
                <div className="text-center text-[clamp(9px,2vw,11px)] tracking-[4px] text-[#A96F1B] uppercase [text-shadow:0_1px_0_rgba(255,246,225,0.50)]">
                  {p.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
