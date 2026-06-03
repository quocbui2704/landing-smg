import { Check, Building2, Crown, Rocket, ServerCog } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/ year",
    desc: "For independent artists and small labels.",
    icon: Rocket,
    features: [
      "Up to 500 catalog assets",
      "Up to 10 artists",
      "1 label profile",
      "Global DSP distribution",
      "Spotify, Apple Music, YouTube Music, TikTok, Meta",
      "Basic analytics dashboard",
      "Smart links",
      "Standard support",
      "0% revenue share",
    ],
  },
  {
    name: "Professional",
    price: "$199",
    period: "/ month",
    desc: "For growing labels and management companies.",
    icon: Building2,
    features: [
      "Up to 5,000 catalog assets",
      "Up to 100 artists",
      "Up to 5 sub-labels",
      "Multi-artist management",
      "Team access",
      "Catalog management",
      "Advanced analytics",
      "Revenue tracking",
      "Priority support",
      "0% revenue share",
    ],
  },
  {
    name: "Business Infrastructure",
    price: "$5,000",
    period: " setup fee",
    desc: "For record labels, content networks and catalog owners.",
    icon: ServerCog,
    featured: true,
    features: [
      "Up to 50,000 catalog assets",
      "Up to 1,000 artists",
      "Up to 250 sub-labels",
      "DDEX delivery infrastructure",
      "Dedicated account manager",
      "Royalty reporting",
      "Revenue split management",
      "Automated statements",
      "Rights management",
      "Custom workflow",
      "Catalog migration",
      "Infrastructure onboarding",
      "API access",
      "Multi-label structure",
      "Negotiable revenue share",
    ],
  },
  {
    name: "Enterprise White Label",
    price: "$10,000",
    period: " setup fee",
    desc: "For large music companies, MCNs and media groups.",
    icon: Crown,
    features: [
      "100,000+ catalog assets",
      "Unlimited artists",
      "Unlimited sub-labels",
      "White-label distribution",
      "Custom domain",
      "Dedicated infrastructure",
      "Multi-team management",
      "CMS operations support",
      "Direct delivery integrations",
      "Advanced security & compliance",
      "Custom branding",
      "Dedicated database",
      "Infrastructure consulting",
      "SLA support",
    ],
  },
];

const services = [
  ["YouTube CMS Management", "Starting from 30%"],
  ["Revenue Collection & Rights Management", "Custom"],
  ["DDEX Integration & Delivery", "Custom"],
  ["Royalty Accounting / LUNA", "Starting from $99 / month"],
  ["Command Center Operations", "Starting from $149 / month"],
  ["Custom Infrastructure Development", "Quotation Required"],
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative overflow-hidden border-y border-white/10 bg-white/[0.018] px-6 py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,79,216,.14),transparent_42%)]" />

      <div className="relative mx-auto max-w-7xl">
        <p className="text-sm font-extrabold uppercase tracking-[.45em] text-pink-300">
          Music Infrastructure Pricing
        </p>

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="brand-font max-w-5xl text-5xl font-black leading-[.95] md:text-7xl">
            Infrastructure pricing
            <br />
            built for labels, distributors & media companies.
          </h2>

          <p className="max-w-md text-lg leading-8 text-white/55 lg:text-right">
            OMG provides music distribution, DDEX delivery, royalty accounting, CMS operations and enterprise infrastructure for modern music companies.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-4">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={`relative overflow-hidden rounded-[36px] border p-8 backdrop-blur-2xl transition hover:-translate-y-2 ${
                  plan.featured
                    ? "border-pink-300/45 bg-white/[0.1] shadow-[0_0_100px_rgba(216,52,180,.18)]"
                    : "border-white/10 bg-white/[0.045]"
                }`}
              >
                {plan.featured && (
                  <div className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[.18em] text-black">
                    Recommended
                  </div>
                )}

                <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-pink-200">
                  <Icon size={26} />
                </div>

                <h3 className="brand-font text-4xl font-black">{plan.name}</h3>
                <p className="mt-3 min-h-[52px] text-sm leading-6 text-white/52">{plan.desc}</p>

                <div className="mt-8 flex items-end gap-2">
                  <span className="brand-font text-5xl font-black">{plan.price}</span>
                  {plan.period && <span className="pb-2 text-white/40">{plan.period}</span>}
                </div>

                <div className="mt-8 space-y-4">
                  {plan.features.map((f) => (
                    <div key={f} className="flex gap-3 text-sm leading-6 text-white/62">
                      <Check size={18} className="mt-0.5 shrink-0 text-pink-200" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-24 rounded-[44px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[.4em] text-cyan-300">
                Enterprise Services
              </p>

              <h3 className="brand-font mt-4 text-5xl font-black leading-[.95]">
                Additional infrastructure modules.
              </h3>

              <p className="mt-6 text-lg leading-8 text-white/55">
                Built for companies that need more than release delivery: CMS operations, rights management, accounting infrastructure and custom music technology.
              </p>
            </div>

            <div className="grid gap-4">
              {services.map(([name, price]) => (
                <div
                  key={name}
                  className="grid gap-3 rounded-3xl border border-white/10 bg-black/25 p-5 md:grid-cols-[1fr_auto] md:items-center"
                >
                  <div className="font-extrabold text-white/82">{name}</div>
                  <div className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-black text-pink-200">
                    {price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 text-center text-sm leading-7 text-white/38">
          Pricing and limits may vary based on catalog size, artist volume, sub-label structure, territory, delivery volume, rights complexity and enterprise requirements.
        </div>
      </div>
    </section>
  );
}
