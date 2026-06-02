"use client";

import { useState } from "react";
import FloatingGlassScreen from "./FloatingGlassScreen";
import {
  BrainCircuit,
  ShieldCheck,
  Workflow,
  DatabaseZap,
  CircleDollarSign,
  Layers3,
} from "lucide-react";

const layers = [
  {
    name: "AI Intelligence",
    tag: "Layer 01",
    desc: "AI QC, fraud detection, metadata validation and revenue intelligence.",
    detail:
      "SMG uses AI as an operational intelligence layer to monitor catalog quality, metadata consistency, ownership signals and revenue anomalies across the ecosystem.",
    icon: BrainCircuit,
  },
  {
    name: "Rights Management",
    tag: "Layer 02",
    desc: "CMS ownership, claim control, asset protection and monetization.",
    detail:
      "The rights layer manages content ownership, YouTube CMS operations, asset monitoring, claim workflow and monetization control across digital platforms.",
    icon: ShieldCheck,
  },
  {
    name: "Operations",
    tag: "Layer 03",
    desc: "Contracts, payments, task management and internal company workflow.",
    detail:
      "OMG Command Center centralizes team workflow, contracts, payments, task assignment and operational control for the internal SMG ecosystem.",
    icon: Workflow,
    image: "/showcase/cmd.png",
    link: "https://ops.omgmusic.asia",
  },
  {
    name: "Distribution",
    tag: "Layer 04",
    desc: "DDEX delivery, catalog operations, DSP management and analytics.",
    detail:
      "OMG Distribution Dashboard powers release management, catalog operations, delivery workflow, store routing, QC and analytics for global music distribution.",
    icon: DatabaseZap,
    image: "/showcase/omg.png",
    link: "https://app.omgmusic.asia",
  },
  {
    name: "Financial System",
    tag: "Layer 05",
    desc: "Royalty accounting, statements, splits and payout tracking.",
    detail:
      "LUNA Accounting manages revenue reports, royalty splits, artist statements, payout obligations and financial reporting for music businesses.",
    icon: CircleDollarSign,
    image: "/showcase/luna.png",
    link: "https://luna.omgmusic.asia",
  },
  {
    name: "SMG Core",
    tag: "Layer 06",
    desc: "The central infrastructure powering the entire music ecosystem.",
    detail:
      "SMG Core connects distribution, rights, finance, operations, label services and AI intelligence into one digital music infrastructure system.",
    icon: Layers3,
  },
];

export default function InfrastructureLayers() {
  const [active, setActive] = useState(2);
  const item = layers[active];
  const Icon = item.icon;

  return (
    <section id="layers" className="px-6 py-36">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-extrabold uppercase tracking-[.45em] text-pink-300">
          Infrastructure Layers
        </p>

        <h2 className="brand-font mt-5 max-w-5xl text-5xl font-black leading-[0.95] md:text-7xl">
          One ecosystem.
          <br />
          Multiple technology layers.
        </h2>

        <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-4">
            {layers.map((layer, i) => {
              const LayerIcon = layer.icon;
              const selected = active === i;

              return (
                <button
                  key={layer.name}
                  onClick={() => setActive(i)}
                  className={`group w-full rounded-[30px] border p-6 text-left backdrop-blur-2xl transition duration-300 ${
                    selected
                      ? "border-pink-300/45 bg-white/[0.12] shadow-[0_0_80px_rgba(216,52,180,.18)]"
                      : "border-white/10 bg-white/[0.045] hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="grid gap-5 md:grid-cols-[56px_1fr] md:items-center">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/[0.08] text-cyan-200">
                      <LayerIcon size={25} />
                    </div>

                    <div>
                      <p className="text-[11px] font-black uppercase tracking-[.35em] text-pink-200/80">
                        {layer.tag}
                      </p>
                      <h3 className="brand-font mt-1 text-3xl font-black">
                        {layer.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/52">
                        {layer.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="sticky top-28 h-fit rounded-[40px] border border-white/12 bg-white/[0.06] p-7 backdrop-blur-2xl shadow-[0_40px_140px_rgba(0,0,0,.45)]">
            <div className="mb-7 flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-white/[0.09] text-cyan-200">
                <Icon size={30} />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[.35em] text-pink-200">
                  {item.tag}
                </p>
                <h3 className="brand-font text-4xl font-black">{item.name}</h3>
              </div>
            </div>

            <p className="text-lg leading-8 text-white/62">{item.detail}</p>

            <div className="mt-8 overflow-hidden rounded-[28px] border border-white/10 bg-black/40">
              {item.image ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="block">
                  <FloatingGlassScreen
                    src={item.image}
                    alt={`${item.name} dashboard preview`}
                    label={`${item.name} / SMG Infrastructure Console`}
                  />
                </a>
              ) : (
                <div className="grid h-[330px] place-items-center bg-[radial-gradient(circle_at_center,rgba(255,79,216,.18),transparent_45%),linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.02))]">
                  <div className="text-center">
                    <p className="brand-font text-5xl font-black">SMG</p>
                    <p className="mt-3 text-xs font-black uppercase tracking-[.35em] text-white/45">
                      Infrastructure Layer
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs font-black uppercase tracking-[.18em] text-white/52">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">System</div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">Data</div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">Control</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
