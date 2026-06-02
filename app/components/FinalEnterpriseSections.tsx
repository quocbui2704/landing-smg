"use client";

import { Activity, Globe2, Network, RadioTower, ShieldCheck, TrendingUp } from "lucide-react";
import FloatingGlassScreen from "./FloatingGlassScreen";

const metrics = [
  ["100K+", "Catalog Assets"],
  ["500+", "YouTube Channels"],
  ["400+", "Weekly Deliveries"],
  ["100M+", "Monthly Streams"],
  ["15+", "Global Territories"],
];

const hubs = [
  ["Vietnam HQ", "Central Infrastructure Core"],
  ["Singapore Hub", "Regional Business Gateway"],
  ["Thailand Network", "Southeast Asia Operations"],
  ["Indonesia Network", "Emerging Market Growth"],
  ["Malaysia Network", "Regional Partner Layer"],
  ["Philippines Network", "Creator & Media Expansion"],
];

const products = [
  {
    name: "OMG",
    title: "Global Music Distribution Infrastructure",
    desc: "Release management, DDEX delivery, DSP routing, catalog operations and analytics.",
    image: "/showcase/omg.png",
  },
  {
    name: "LUNA",
    title: "Royalty & Accounting Operating System",
    desc: "Revenue tracking, royalty statements, split automation, payout reporting and finance workflow.",
    image: "/showcase/luna.png",
  },
  {
    name: "CMD",
    title: "Operations & Workflow Command Center",
    desc: "Internal command system for contracts, payments, tasks, CMS operations and team workflow.",
    image: "/showcase/cmd.png",
  },
];

export default function FinalEnterpriseSections() {
  return (
    <>
      <section className="border-y border-white/10 bg-white/[0.018] px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-5">
          {metrics.map(([num, label]) => (
            <div key={label} className="silicon-card rounded-[28px] p-7 text-center">
              <div className="brand-font text-5xl font-black">{num}</div>
              <p className="mt-3 text-sm font-extrabold uppercase tracking-[.22em] text-white/45">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="sea-map" className="px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-extrabold uppercase tracking-[.45em] text-cyan-300">
            Southeast Asia Infrastructure
          </p>

          <h2 className="brand-font mt-5 max-w-5xl text-5xl font-black leading-[.95] md:text-7xl">
            Built in Vietnam.
            <br />
            Connected across Southeast Asia.
          </h2>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {hubs.map(([name, desc], i) => (
              <div key={name} className="sea-node-card">
                <div className="mb-8 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-pink-200">
                    {i === 0 ? <Globe2 /> : i % 2 ? <Network /> : <RadioTower />}
                  </div>
                  <span className="text-xs font-black uppercase tracking-[.24em] text-white/30">
                    Node 0{i + 1}
                  </span>
                </div>

                <h3 className="brand-font text-4xl font-black">{name}</h3>
                <p className="mt-4 leading-7 text-white/52">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ecosystem-showcase" className="px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-extrabold uppercase tracking-[.45em] text-pink-300">
            The SMG Ecosystem
          </p>

          <h2 className="brand-font mt-5 max-w-5xl text-5xl font-black leading-[.95] md:text-7xl">
            Three platforms.
            <br />
            One digital music infrastructure.
          </h2>

          <div className="mt-20 space-y-16">
            {products.map((p, i) => (
              <div
                key={p.name}
                className={`grid items-center gap-10 rounded-[44px] border border-white/10 bg-white/[0.035] p-8 backdrop-blur-2xl md:grid-cols-2 ${
                  i % 2 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-black text-pink-200">
                    {i === 0 ? <TrendingUp size={16} /> : i === 1 ? <Activity size={16} /> : <ShieldCheck size={16} />}
                    {p.name}
                  </div>

                  <h3 className="brand-font text-5xl font-black leading-[.95]">{p.title}</h3>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-white/58">{p.desc}</p>
                </div>

                <FloatingGlassScreen
                  src={p.image}
                  alt={`${p.name} dashboard`}
                  label={`${p.name} / SMG Infrastructure Console`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
