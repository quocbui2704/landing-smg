import InfraCore3D from "./components/InfraCore3D";
import InfrastructureLayers from "./components/InfrastructureLayers";
import FinalEnterpriseSections from "./components/FinalEnterpriseSections";
import EnterpriseExpansion from "./components/EnterpriseExpansion";
import PricingSection from "./components/PricingSection";

import {
  ArrowRight,
  BrainCircuit,
  CircleDollarSign,
  Cpu,
  DatabaseZap,
  Globe2,
  Layers3,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const modules = ["OMG", "LUNA", "CMD", "CMS", "AI", "DDEX"];

const layers: [string, string, any][] = [
  ["AI Intelligence", "AI QC, fraud detection, metadata validation and revenue intelligence.", BrainCircuit],
  ["Rights Management", "CMS ownership, claim control, asset protection and monetization.", ShieldCheck],
  ["Operations", "Contracts, payments, task management and internal company workflow.", Workflow],
  ["Distribution", "DDEX delivery, catalog operations, DSP management and analytics.", DatabaseZap],
  ["Financial System", "Royalty accounting, statements, splits and payout tracking.", CircleDollarSign],
  ["SMG Core", "The central infrastructure powering the entire music ecosystem.", Layers3],
];

const regions = ["Vietnam", "Singapore", "Thailand", "Indonesia", "Malaysia", "Philippines"];

const partners = [
  "Spotify", "Apple Music", "YouTube Music", "TikTok", "Meta", "Amazon Music", "Deezer",
  "Zing MP3", "Tencent", "Yandex", "Zvuk", "Kion", "Virgin Music", "Merlin", "VEVO",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050008] text-white">
      <div className="fixed inset-0 -z-10 noise" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.08),transparent_36%)]" />

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-2xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="https://soulmusic.asia" className="flex items-center gap-3 text-lg font-black tracking-[-.04em]">
            <div className="h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] shadow-[0_0_35px_rgba(255,255,255,.18)]">
              <img src="/brand/smg-logo.jpg" alt="SMG" className="h-full w-full object-cover" />
            </div>
            SOUL MUSIC GROUP
          </a>

          <div className="hidden gap-8 text-sm font-semibold text-white/58 md:flex">
            <a href="#layers">Infrastructure</a>
            <a href="#partners">SEA Network</a>
            <a href="#stack">Stack</a>
            <a href="#pricing">Pricing</a>
            <a href="/partners">Partners</a>
          </div>

          <a
            href="https://app.omgmusic.asia"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-5 py-2 text-sm font-extrabold text-black"
          >
            Partner Access
          </a>
        </div>
      </nav>

      <section className="relative flex min-h-screen items-center px-6 pt-24">
        <div className="relative z-10 mx-auto grid max-w-[1500px] items-center gap-12 xl:grid-cols-[0.95fr_1.15fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-300/25 bg-pink-500/10 px-5 py-2 text-sm font-bold text-pink-100">
              <Sparkles size={16} />
              #1 Music Technology Infrastructure in Vietnam
            </div>

            <p className="mb-7 text-sm font-extrabold uppercase tracking-[0.35em] text-fuchsia-300/80">
              Leading Southeast Asia&apos;s Digital Music Infrastructure
            </p>

            <h1 className="brand-font text-6xl font-black leading-[0.84] md:text-8xl">
              The Infrastructure
              <br />
              Behind
              <br />
              Southeast Asia&apos;s
              <br />
              <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
                Music Economy
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg font-medium leading-8 text-white/62">
              Soul Music Group Asia builds the operating layer for music distribution,
              rights management, royalty automation, internal operations and AI-powered growth.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#layers" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-7 py-4 font-extrabold shadow-[0_0_55px_rgba(216,52,180,.38)]">
                Explore Infrastructure <ArrowRight size={18} />
              </a>
              <a href="#partners" className="rounded-full border border-white/13 bg-white/[.035] px-7 py-4 font-extrabold text-white/82 backdrop-blur">
                SEA Network
              </a>
            </div>
          </div>

          <div className="relative mx-auto h-[720px] w-full max-w-[820px]">
            <div className="absolute inset-0 rounded-full bg-fuchsia-500/10 blur-3xl" />
            <InfraCore3D />
          </div>
        </div>
      </section>

      <FinalEnterpriseSections />

      <InfrastructureLayers />

      <section id="sea" className="px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-4xl">
            <p className="text-sm font-extrabold uppercase tracking-[.45em] text-cyan-300">
              Southeast Asia Network
            </p>
            <h2 className="brand-font mt-5 text-5xl font-black leading-[0.95] md:text-7xl">
              Built from Vietnam.
              <br />
              Expanding across Southeast Asia.
            </h2>
          </div>

          <div className="sea-map rounded-[44px] p-10">
            <div className="grid gap-6 md:grid-cols-3">
              {regions.map((r, i) => (
                <div key={r} className="region-node rounded-3xl p-8">
                  <div className="mb-8 h-3 w-3 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,.9)]" />
                  <h3 className="brand-font text-4xl font-black">{r}</h3>
                  <p className="mt-3 text-white/55">
                    Digital music infrastructure node #{i + 1}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="stack" className="px-6 py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-extrabold uppercase tracking-[.45em] text-pink-300">
            Technology Stack
          </p>
          <h2 className="brand-font mt-5 max-w-5xl text-5xl font-black leading-[0.95] md:text-7xl">
            Built like infrastructure.
            <br />
            Not like a traditional label.
          </h2>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              ["DDEX", "Automated delivery protocol for global music supply chain."],
              ["CMS", "Rights control, ownership and claim management."],
              ["ACR / QC", "Audio recognition and quality control workflow."],
              ["Royalty OS", "Statements, accounting and partner settlement."],
              ["Analytics", "Revenue, stream and catalog intelligence."],
              ["AI Automation", "Operational intelligence for scalable music companies."],
            ].map(([name, desc], i) => (
              <div key={name} className="silicon-card rounded-[2rem] p-8">
                <div className="mb-8 text-pink-200">
                  {i % 3 === 0 ? <Cpu size={34} /> : i % 3 === 1 ? <ShieldCheck size={34} /> : <Zap size={34} />}
                </div>
                <h3 className="brand-font text-3xl font-black">{name}</h3>
                <p className="mt-4 leading-7 text-white/55">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partners" className="relative overflow-hidden border-y border-white/10 bg-white/[0.018] px-6 py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(216,52,180,.14),transparent_38%)]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-extrabold uppercase tracking-[.45em] text-pink-300">
            Partner Network
          </p>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="brand-font max-w-3xl text-5xl font-black leading-[0.95] md:text-6xl">
              Connected to the global music economy.
            </h2>

            <p className="max-w-md text-right text-lg leading-8 text-white/52">
              DSPs, CMS networks, regional platforms and strategic infrastructure partners across global markets.
            </p>
          </div>

          <a
            href="/partners"
            className="mt-8 inline-flex rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-black text-white/80 hover:bg-white/[0.08]"
          >
            View Full Partner Network
          </a>

          <div className="partner-wall mt-16">
            {partners.map((p) => (
              <div key={p} className="partner-tile">
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative px-6 py-40 text-center">
        <Globe2 className="mx-auto mb-8 text-pink-200" size={58} />
        <h2 className="brand-font mx-auto max-w-5xl text-5xl font-black leading-[0.95] md:text-7xl">
          Ready to scale your music business?
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-lg font-medium leading-8 text-white/58">
          Join the infrastructure powering the next generation of music companies across Asia and global markets.
        </p>
        <button className="mt-10 rounded-full bg-white px-10 py-5 font-black text-black">
          Contact SMG Asia
        </button>
      </section>
    
      <PricingSection />

      <EnterpriseExpansion />

      <footer className="border-t border-white/10 bg-[#08050b] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <img src="/brand/smg-logo.jpg" alt="SMG" className="h-10 w-10 rounded-xl object-cover" />
              <div className="text-3xl font-black tracking-[-.06em]">SMG</div>
            </div>

            <p className="max-w-sm text-white/58">
              SMG HOLDING — Music, technology and media infrastructure ecosystem.
            </p>

            <p className="mt-6 font-bold text-white/72">
              SOUL MUSIC WORLDWIDE CO., LTD
            </p>

            <p className="mt-5 max-w-sm leading-7 text-white/55">
              <span className="font-bold italic text-white/75">Headquartered:</span> Tower A, Happy One Central,
              Thu Dau Mot, Ho Chi Minh.
            </p>

            <p className="mt-5 max-w-sm leading-7 text-white/55">
              101 Thomson Road, #06-01/06 United Square, Singapore, 307591, SGP
            </p>

            <p className="mt-5 max-w-sm leading-7 text-white/55">
              20th Fl, United Business Centre II (UBCII), 591 Sukhumvit Rd,
              North Klongton, Wattana, Bangkok 10110
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-black">Infrastructure</h4>
            <div className="space-y-3 text-white/55">
              <p>OMG Distribution</p>
              <p>LUNA Accounting</p>
              <p>OMG Command Center</p>
              <p>YouTube CMS</p>
              <p>DDEX Delivery</p>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-black">Company</h4>
            <div className="space-y-3 text-white/55">
              <p>Home</p>
              <p>About</p>
              <p>Technology Stack</p>
              <p>Partner Network</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-black">Socials</h4>
            <div className="space-y-3 text-white/55">
              <p>Instagram</p>
              <p>Facebook</p>
              <p>LinkedIn</p>
              <p>Twitter</p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-7xl justify-between border-t border-white/10 pt-8 text-sm text-white/45">
          <p>Powered by SMG</p>
          <p>© All rights reserved</p>
        </div>
      </footer>

    </main>
  );
}
