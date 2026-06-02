"use client";

import { useState } from "react";
import { Brain, Globe2, ShieldCheck, Workflow, RadioTower, Database, X } from "lucide-react";

export default function EnterpriseExpansion() {
  const [open, setOpen] = useState(false);

  const timeline = [
    ["2023","SMG Founded"],
    ["2024","Distribution Infrastructure"],
    ["2025","Rights & CMS"],
    ["2026","OMG • LUNA • CMD"],
    ["2027+","SEA Expansion"],
  ];

  const stack: [string, any][] = [
    ["Global Distribution", Globe2],
    ["YouTube CMS", ShieldCheck],
    ["Royalty Infrastructure", Database],
    ["Internal Operations", Workflow],
    ["DDEX Delivery", RadioTower],
    ["AI Automation", Brain],
  ];

  return (
    <>
      <section className="px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-extrabold uppercase tracking-[.4em] text-cyan-300">Infrastructure Evolution</p>
          <h2 className="brand-font mt-4 text-6xl font-black md:text-8xl">
            Building The Infrastructure<br />Of The Music Economy
          </h2>

          <div className="mt-16 grid gap-6 md:grid-cols-5">
            {timeline.map(([year,title]) => (
              <div key={year} className="rounded-[36px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
                <div className="text-5xl font-black text-cyan-300">{year}</div>
                <div className="mt-4 text-xl font-bold">{title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-32 border-y border-white/10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-extrabold uppercase tracking-[.4em] text-pink-300">Why SMG</p>
          <h2 className="brand-font mt-4 text-6xl font-black md:text-8xl">More Than Distribution.</h2>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {stack.map(([title,Icon]) => (
              <div key={String(title)} className="rounded-[36px] border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-2">
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.06]">
                  <Icon size={24}/>
                </div>
                <h3 className="text-2xl font-black">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-40">
        <div className="mx-auto max-w-7xl rounded-[48px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,90,220,.15),transparent_60%)] p-20 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[.45em] text-cyan-300">Partnership</p>

          <h2 className="brand-font mt-6 text-6xl font-black md:text-8xl">
            Ready To Build<br />The Next Music Company?
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl text-white/55">
            Distribution. Rights Management. Royalty Infrastructure. Internal Operations. AI Automation.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <button
              onClick={() => setOpen(true)}
              className="rounded-full bg-white px-8 py-4 font-black text-black"
            >
              Book Partnership Call
            </button>

            <a
              href="mailto:info@soulmusic.asia?subject=SMG%20Infrastructure%20Partnership%20Inquiry"
              className="rounded-full border border-white/15 px-8 py-4 font-black"
            >
              Contact Infrastructure Team
            </a>
          </div>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-[999] grid place-items-center bg-black/70 px-6 backdrop-blur-xl">
          <div className="relative w-full max-w-2xl rounded-[36px] border border-white/12 bg-[#0b0710] p-8 shadow-[0_40px_160px_rgba(0,0,0,.65)]">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.05]"
            >
              <X size={18} />
            </button>

            <p className="text-sm font-extrabold uppercase tracking-[.4em] text-pink-300">Partnership Request</p>
            <h3 className="brand-font mt-3 text-5xl font-black">Book a call with SMG</h3>
            <p className="mt-4 text-white/55">
              Submit your partnership information. Our infrastructure team will review and contact you.
            </p>

            <form
              className="mt-8 grid gap-4"
              action="mailto:info@soulmusic.asia"
              method="post"
              encType="text/plain"
            >
              <input name="Full Name" placeholder="Full name" className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 outline-none" required />
              <input name="Company" placeholder="Company / Organization" className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 outline-none" required />
              <input name="Email" type="email" placeholder="Business email" className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 outline-none" required />
              <select name="Partnership Type" className="rounded-2xl border border-white/10 bg-[#120b18] px-5 py-4 outline-none">
                <option>Music Distribution</option>
                <option>YouTube CMS / Rights Management</option>
                <option>Royalty & Accounting Infrastructure</option>
                <option>Technology / API Partnership</option>
                <option>Strategic Partnership</option>
              </select>
              <textarea name="Message" placeholder="Tell us about your catalog, channels, territory and expected volume..." rows={5} className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 outline-none" />
              <button className="mt-2 rounded-full bg-white px-8 py-4 font-black text-black">
                Submit Partnership Request
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
