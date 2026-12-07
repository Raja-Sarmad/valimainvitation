"use client";

import { useState, type ReactNode } from "react";
import { wedding } from "@/lib/wedding";
import EnvelopeOpening from "./EnvelopeOpening";
import HeroVideo from "./HeroVideo";
import DateScratch from "./DateScratch";
import Countdown from "./Countdown";
import RsvpModal from "./RsvpModal";
import { useReveal } from "@/hooks/useReveal";

function Divider({ src, className = "" }: { src: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" className={`mx-auto h-auto opacity-90 ${className}`} />
  );
}

function SectionShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <section ref={ref} className={`reveal relative mx-auto w-full max-w-[480px] px-4 ${className}`}>
      {children}
    </section>
  );
}

export default function InvitePage() {
  const [introDone, setIntroDone] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fdf4eb]">
      <EnvelopeOpening onIntroDone={() => setIntroDone(true)} />
      <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />

      <div className="mx-auto flex w-full max-w-[480px] flex-col items-center">
        <HeroVideo introDone={introDone} />

        {/* The Date */}
        <SectionShell className="pb-2 pt-8 text-center">
          <h2 className="font-[family-name:var(--font-display)] text-[41px] font-light text-[#806b43]">
            The Date
          </h2>
          <DateScratch />
          <p className="mt-1 font-[family-name:var(--font-serif)] text-[20px] font-semibold text-[#a68547]">
            ✦ Scratch to reveal the date ✦
          </p>
        </SectionShell>

        {/* Invitation card */}
        <SectionShell className="relative py-10 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/decor/floral-corner.png"
            alt=""
            className="pointer-events-none absolute top-0 left-1/2 w-[min(480px,100%)] -translate-x-1/2 opacity-80"
          />

          <div className="relative z-10 mx-auto max-w-[360px] pt-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/decor/invite-frame.png"
              alt=""
              className="mx-auto mb-6 w-[180px]"
            />

            <p className="mb-6 font-[family-name:var(--font-serif)] text-[15px] leading-relaxed text-[#806b43]">
              {wedding.intro}
            </p>

            <p className="mb-2 font-[family-name:var(--font-serif)] text-[13px] tracking-[0.18em] text-[#7d6332]">
              {wedding.hostsLabel}
            </p>

            <div className="mt-8 space-y-1">
              <p className="font-[family-name:var(--font-script)] text-[40px] leading-[1.15] text-[#a68547]">
                {wedding.bride.name}
              </p>
              <Divider src="/decor/divider-gold.png" className="w-[110px]" />
              <p className="pt-1 text-[12px] tracking-[0.22em] text-[#806b43]">
                {wedding.bride.relationLabel}
              </p>
              <p className="text-[14px] text-[#806b43]">{wedding.bride.parents}</p>
            </div>

            <p className="my-5 font-[family-name:var(--font-beau)] text-[26px] text-[#a68547]">
              With
            </p>

            <div className="space-y-1">
              <p className="font-[family-name:var(--font-script)] text-[40px] leading-[1.15] text-[#a68547]">
                {wedding.groom.name}
              </p>
              <Divider src="/decor/divider-gold.png" className="w-[110px]" />
              <p className="pt-1 text-[12px] tracking-[0.22em] text-[#806b43]">
                {wedding.groom.relationLabel}
              </p>
              <p className="text-[14px] text-[#806b43]">{wedding.groom.parents}</p>
            </div>

            <p className="mt-8 font-[family-name:var(--font-display)] text-[22px] text-[#806b43]">
              {wedding.greeting}
            </p>
            <p className="mt-3 font-[family-name:var(--font-serif)] text-[17px] font-bold text-[#806b43]">
              {wedding.verse.text}
            </p>
            <p className="mt-1 text-[14px] text-[#a68547]">{wedding.verse.citation}</p>
          </div>
        </SectionShell>

        {/* Timeline */}
        <SectionShell className="py-8 text-center">
          <Divider src="/decor/divider-flourish.png" className="mb-4 w-[160px]" />
          <h2 className="font-[family-name:var(--font-display)] text-[36px] font-light text-[#806b43]">
            Wedding Timeline
          </h2>
          <Divider src="/decor/timeline-frame.png" className="mt-3 mb-8 w-[220px]" />

          <div className="relative mx-auto max-w-[340px]">
            <div className="absolute top-3 bottom-3 left-1/2 w-px -translate-x-1/2 bg-[#cfab66]/50" />
            <ul className="relative space-y-8">
              {wedding.timeline.map((item) => (
                <li key={item.label} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <p className="text-right font-[family-name:var(--font-serif)] text-[18px] text-[#7d6332]">
                    {item.time}
                  </p>
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#fdf4eb]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.icon} alt="" className="h-10 w-10 object-contain" />
                  </div>
                  <p className="text-left font-[family-name:var(--font-serif)] text-[16px] text-[#806b43]">
                    {item.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </SectionShell>

        {/* Countdown */}
        <SectionShell className="py-4 text-center">
          <Divider src="/decor/divider-scroll.png" className="mb-2 w-[180px]" />
          <h2 className="font-[family-name:var(--font-display)] text-[34px] font-light text-[#806b43]">
            The Celebration Begins
          </h2>
          <Countdown />
        </SectionShell>

        {/* Location */}
        <SectionShell className="py-8 text-center">
          <div className="relative mx-auto max-w-[360px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/decor/floral-map.png"
              alt=""
              className="pointer-events-none absolute -top-8 -left-6 w-28 opacity-80"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/decor/map-ornament.png"
              alt=""
              className="pointer-events-none absolute -top-6 -right-4 w-24 opacity-80"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={wedding.location.cardImage}
              alt="Location"
              className="mx-auto w-full max-w-[320px] object-contain"
            />
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#cfab66]/40">
            <iframe
              title="Venue map"
              src={wedding.location.mapsEmbed}
              className="h-[220px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={wedding.location.mapsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-[20px] bg-[#cfab66] px-8 py-3 text-sm font-semibold text-white"
          >
            Open in Maps
          </a>
        </SectionShell>

        {/* Dress code */}
        <SectionShell className="py-10 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/decor/dress-ornament.png" alt="" className="mx-auto mb-4 w-28" />
          <h2 className="font-[family-name:var(--font-display)] text-[36px] font-light text-[#806b43]">
            {wedding.dressCode.title}
          </h2>
          <p className="mt-2 font-[family-name:var(--font-serif)] text-[20px] text-[#a68547]">
            {wedding.dressCode.attire}
          </p>
          <p className="mt-6 text-[16px] text-[#806b43]">{wedding.dressCode.inviteLine}</p>
          <p className="font-[family-name:var(--font-script)] text-[28px] text-[#a68547]">
            {wedding.dressCode.shadesLine}
          </p>
          <p className="mt-4 text-[14px] tracking-[0.16em] text-[#7d6332] uppercase">
            {wedding.dressCode.recommended}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={wedding.dressCode.illustration}
            alt="Recommended pastel shades"
            className="mx-auto mt-4 w-full max-w-[380px] object-contain"
          />
          <p className="mx-auto mt-6 max-w-[320px] text-[14px] leading-relaxed text-[#806b43]">
            {wedding.dressCode.note}
          </p>
          <Divider src="/decor/divider-wave.png" className="mt-8 w-[200px]" />
        </SectionShell>

        {/* Dua */}
        <SectionShell className="py-10 text-center">
          <div className="relative mx-auto max-w-[380px] px-6 py-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/decor/dua-frame.png"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-fill opacity-90"
            />
            <div className="relative z-10">
              <h2 className="font-[family-name:var(--font-display)] text-[34px] font-light text-[#806b43]">
                {wedding.dua.title}
              </h2>
              <p
                dir="rtl"
                lang="ar"
                className="mt-5 font-[family-name:var(--font-arabic)] text-[18px] leading-relaxed text-[#7d6332]"
              >
                {wedding.dua.arabic1}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-[#806b43]">
                {wedding.dua.english1}
              </p>
              <p className="mt-1 text-[13px] italic text-[#a68547]">{wedding.dua.citation1}</p>

              <p
                dir="rtl"
                lang="ar"
                className="mt-8 font-[family-name:var(--font-arabic)] text-[18px] leading-relaxed text-[#7d6332]"
              >
                {wedding.dua.arabic2}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-[#806b43]">
                {wedding.dua.english2}
              </p>
              <p className="mt-1 text-[13px] italic text-[#a68547]">{wedding.dua.citation2}</p>
            </div>
          </div>
        </SectionShell>

        {/* Contacts + RSVP */}
        <SectionShell className="py-8 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/decor/rsvp-ornament.png" alt="" className="mx-auto mb-4 w-40" />
          <div className="space-y-1 font-[family-name:var(--font-rufina)] text-[17px] leading-[1.7] text-[#7d6332]">
            {wedding.contacts.map((c) => (
              <p key={c.phone}>
                {c.name} — {c.phone}
              </p>
            ))}
          </div>

          <h2 className="mt-10 font-[family-name:var(--font-display)] text-[28px] font-light text-[#806b43]">
            {wedding.rsvp.confirmHeading}
          </h2>
          <button
            type="button"
            onClick={() => setRsvpOpen(true)}
            className="mt-5 rounded-[20px] bg-[#cfab66] px-12 py-3 text-base font-semibold tracking-wide text-white shadow-sm transition hover:opacity-90"
          >
            {wedding.rsvp.buttonLabel}
          </button>
        </SectionShell>

        {/* Footer */}
        <footer className="relative w-full px-4 pt-6 pb-16 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/decor/footer-ornament.png" alt="" className="mx-auto mb-6 w-48" />
          <p className="font-[family-name:var(--font-script)] text-[36px] text-[#a68547]">
            {wedding.title}
          </p>
          <p className="mt-3 font-[family-name:var(--font-display)] text-[25px] font-light text-[#be9667]">
            {wedding.footer.hope}
          </p>
          <p className="mt-8 text-[13px] tracking-[0.12em] text-[#a68547]/80 uppercase">
            {wedding.footer.credit}
          </p>
        </footer>
      </div>
    </main>
  );
}
