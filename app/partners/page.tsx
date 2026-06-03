const groups = [
  {
    title: "Strategic Partners",
    description: "Core business and regional growth partnerships.",
    partners: [
      { name: "VNG Corporation", image: "/partners/VNG.jpg" },
      { name: "POPS Worldwide", image: "/partners/pops.jpg.webp" },
      { name: "METUB Network", image: "/partners/metub.jpg.webp" },
      { name: "Vivi Media", image: "/partners/vivi.jpg" },
    ],
  },
  {
    title: "Distribution & Rights",
    description: "Distribution, rights management and licensing infrastructure.",
    partners: [
      { name: "Merlin", image: "/partners/merlin.png" },
      { name: "Bquate", image: "/partners/bquate.png" },
    ],
  },
  {
    title: "Technology Infrastructure",
    description: "Technology providers powering the ecosystem.",
    partners: [
      { name: "AWS", image: "/partners/aws.JPG" },
      { name: "Cloudflare", image: "/partners/cloudflare.jpg" },
      { name: "DDEX", image: "/partners/ddex.png" },
      { name: "ACRCloud", image: "/partners/acrcloud.png" },
    ],
  },
  {
    title: "Regional Network",
    description: "Regional technology, media, YouTube and music infrastructure network across Asia.",
    partners: [
      { name: "Google", image: "/partners/google.jpg" },
      { name: "GMM Music", image: "/partners/gmm.webp" },
      { name: "TVB / Music Nation", image: "/partners/tvb.png.webp" },
      { name: "DRM Network", image: "/partners/drm.jpeg" },
    ],
  },
];

export default function PartnersPage() {
  return (
    <main className="min-h-screen bg-[#050008] px-6 py-32 text-white">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="mb-16 inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-black text-white/70">
          ← Back to SMG
        </a>

        <p className="text-sm font-extrabold uppercase tracking-[.45em] text-pink-300">
          Global Partner Network
        </p>

        <h1 className="brand-font mt-5 text-6xl font-black leading-[.92] md:text-8xl">
          Strategic Partners
          <br />
          & Infrastructure Ecosystem
        </h1>

        <p className="mt-8 max-w-4xl text-lg leading-8 text-white/55">
          Soul Music Group Asia collaborates with technology providers,
          distribution companies, rights organizations, media groups and
          strategic partners across Southeast Asia and global markets.
        </p>

        <div className="mt-24 space-y-20">
          {groups.map((group) => (
            <section key={group.title}>
              <div className="mb-8">
                <h2 className="brand-font text-4xl font-black">{group.title}</h2>
                <p className="mt-3 text-white/45">{group.description}</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {group.partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-xl transition hover:-translate-y-2"
                  >
                    <div className="aspect-[16/10] bg-black/30">
                      <img src={partner.image} alt={partner.name} className="h-full w-full object-cover" />
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl font-black">{partner.name}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
