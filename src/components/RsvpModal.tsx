"use client";

import { FormEvent, useState } from "react";
import { wedding } from "@/lib/wedding";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function RsvpModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [coming, setComing] = useState<"yes" | "no" | "">("");
  const [guests, setGuests] = useState("1");
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !coming) return;
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-[200000] flex items-center justify-center bg-black/55 p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-[#fdf4eb] p-6 shadow-xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#cfab66] text-white"
        >
          ✕
        </button>

        <div className="mb-6 text-center">
          <h3 className="font-[family-name:var(--font-display)] text-[22px] font-semibold text-[#7d6332]">
            {wedding.rsvp.title}
          </h3>
          <p className="mt-2 text-[16px] text-[#806b43]">{wedding.rsvp.deadline}</p>
        </div>

        {sent ? (
          <p className="py-8 text-center font-[family-name:var(--font-script)] text-3xl text-[#a68547]">
            Thank you!
          </p>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <label className="block text-sm text-[#7d6332]">
              Your Full Name
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#cfab66]/60 bg-white px-3 py-2.5 outline-none focus:border-[#cfab66]"
              />
            </label>

            <fieldset className="text-sm text-[#7d6332]">
              <legend className="mb-2">Will you come?</legend>
              <label className="mb-2 flex items-center gap-2">
                <input
                  type="radio"
                  name="coming"
                  required
                  checked={coming === "yes"}
                  onChange={() => setComing("yes")}
                />
                Yes, I will
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="coming"
                  checked={coming === "no"}
                  onChange={() => setComing("no")}
                />
                Unfortunately, I cant
              </label>
            </fieldset>

            {coming === "yes" && (
              <label className="block text-sm text-[#7d6332]">
                Number of guests attending
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#cfab66]/60 bg-white px-3 py-2.5 outline-none focus:border-[#cfab66]"
                />
              </label>
            )}

            <button
              type="submit"
              className="mt-2 rounded-[20px] bg-[#cfab66] px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
