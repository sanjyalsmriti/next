import Image from "next/image";

const dishes = [
  {
    name: "Momos",
    price: "€ 8,50",
    image:
      "https://plus.unsplash.com/premium_photo-1673769108070-580fe90b8de7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Butter Chicken",
    price: "€ 14,50",
    image:
      "https://images.unsplash.com/photo-1728910107534-e04e261768ae?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Chicken Biryani",
    price: "€ 13,50",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Garlic Naan",
    price: "€ 3,00",
    image:
      "https://images.unsplash.com/photo-1756821752957-00bfcadc3748?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const features = [
  {
    title: "Authentische Küche",
    text: "Traditionelle Rezepte aus Nepal und Indien.",
    icon: "⟡",
  },
  {
    title: "Frische Zutaten",
    text: "Nur beste Produkte und aromatische Gewürze.",
    icon: "❀",
  },
  {
    title: "Warme Gastfreundschaft",
    text: "Persönlicher Service mit viel Herz.",
    icon: "◌",
  },
  {
    title: "Scharf & Aromatisch",
    text: "Perfekt gewürzt für ein intensives Geschmackserlebnis.",
    icon: "༄",
  },
];

export default function Home() {
  return (
    <main className="page-shell min-h-screen overflow-hidden text-[#2a140f]">
      <div className="bg-[#3d3f43] px-4 py-2 text-[11px] tracking-[0.22em] text-[#e8dcc1] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <p>01/2031010</p>
          <p>Di-Sa: 11:30-14:30 & 18:00-22:30</p>
          <p>Mo: Ruhetag</p>
          <div className="flex gap-4 text-sm text-[#f6f0e2]">
            <span>f</span>
            <span>◎</span>
            <span>✽</span>
          </div>
        </div>
      </div>

      <header className="border-b border-[#9f7e4f]/20 bg-[#f5ebd8]/96 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3 leading-none">
            <div className="flex h-12 w-12 items-center justify-center rounded-[0.65rem] bg-[#8a1a22] text-xl text-[#f6ebd8] shadow-[0_10px_24px_rgba(138,26,34,0.28)]">
              ⛰
            </div>
            <div>
              <p className="heading-font text-[2rem] font-bold text-[#5e161a] sm:text-[2.55rem]">
                The Everest
              </p>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#7f4f2c]">
                Restaurant
              </p>
              <p className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-[#7f4f2c]">
                Nepalese & Indian Cuisine
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#573428] lg:flex">
            <a href="#home" className="border-b-2 border-[#8a1a22] pb-1 text-[#8a1a22]">
              Home
            </a>
            <a href="#about">About Us</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-sm bg-[#8a1a22] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#f7eedf] shadow-[0_12px_30px_rgba(138,26,34,0.24)] transition-transform hover:-translate-y-0.5"
          >
            Reservieren
          </a>
        </div>
      </header>

      <section id="home" className="relative">
        <div className="hero-panel relative min-h-[820px] overflow-hidden">
          <div className="pattern-overlay absolute inset-0 opacity-25" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,25,39,0.12)_0%,rgba(16,25,39,0.08)_45%,rgba(245,235,216,0)_72%,rgba(245,235,216,0.88)_100%)]" />
          <div className="absolute left-0 top-0 hidden h-72 w-72 rounded-br-[10rem] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent_68%)] opacity-60 lg:block" />

          <div className="mx-auto flex min-h-[820px] max-w-7xl items-center px-4 py-10 sm:px-6">
            <div className="grid w-full items-center gap-8 lg:grid-cols-[1.12fr_0.88fr]">
              <div className="relative z-10 max-w-3xl text-[#f7efe0]">
                <h1 className="heading-font max-w-2xl text-[3.6rem] font-bold leading-[0.92] sm:text-[5.7rem] lg:text-[5.2rem]">
                  <span className="block text-[#1d1d1d] drop-shadow-[0_2px_0_rgba(255,255,255,0.28)]">
                    Namaste und
                  </span>
                  <span className="block text-[#1c1c1c] drop-shadow-[0_2px_0_rgba(255,255,255,0.26)]">
                    Herzlich Willkommen
                  </span>
                </h1>

                <div className="mt-5 flex items-center gap-3 text-[#423630]">
                  <span className="h-px w-24 bg-[#7b6653]" />
                  <span className="heading-font text-3xl">im</span>
                  <span className="h-px w-24 bg-[#7b6653]" />
                </div>

                <p className="heading-font mt-3 max-w-2xl text-[2.4rem] font-bold leading-[1.05] text-[#7a1520] sm:text-[3.6rem] lg:text-[3.3rem]">
                  The Everest Restaurant
                </p>

                <div className="mt-6 inline-flex bg-[#8a1a22] px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#f7efd9] shadow-[0_12px_28px_rgba(138,26,34,0.32)]">
                  Authentische nepalesische & indische Küche
                </div>

                <div className="mt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 rounded-full bg-[#8a1a22] px-7 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white shadow-[0_16px_34px_rgba(138,26,34,0.38)] transition-transform hover:-translate-y-0.5"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/45 text-[10px] leading-none">
                      ⌂
                    </span>
                    Tisch reservieren
                  </a>
                </div>
              </div>

              <div className="relative hidden min-h-[560px] items-end justify-end lg:flex">
                <div className="absolute right-2 top-0 h-44 w-44 rounded-full border border-white/18 bg-white/8 blur-2xl" />
                <div className="relative h-[520px] w-[340px] overflow-hidden rounded-[1.6rem] border border-white/20 bg-[#1e140f]/20 shadow-[0_24px_40px_rgba(25,12,8,0.32)]">
                  <Image
                    src="https://images.unsplash.com/photo-1560185008-b033106af56a?auto=format&fit=crop&w=1200&q=80"
                    alt="Temple tower"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#201610]/45 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-[-6%] bottom-[-20px] h-36 bg-[#f5ebd8] curve-top shadow-[0_-10px_30px_rgba(79,54,32,0.08)]" />
        </div>

        <div className="-mt-8 bg-[#f5ebd8] pt-10 sm:-mt-16 sm:pt-14">
          <section id="about" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
            <div className="grid items-center gap-8 rounded-[2rem] border border-[#9f7e4f]/15 bg-[#f7f0e2] p-5 shadow-[0_20px_60px_rgba(91,55,38,0.08)] lg:grid-cols-[1.06fr_0.94fr] lg:p-7">
              <div className="overflow-hidden rounded-[1.75rem] card-shadow">
                <Image
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                  alt="Restaurant interior"
                  width={1200}
                  height={800}
                  className="h-[320px] w-full object-cover sm:h-[380px]"
                />
              </div>
              <div className="py-2 lg:pr-4">
                <p className="heading-font text-4xl font-bold text-[#6a161d] sm:text-5xl">Über Uns</p>
                <div className="mt-3 h-px w-24 bg-[#8a1a22]" />
                <p className="mt-5 max-w-xl text-sm leading-7 text-[#4d352d] sm:text-base">
                  Willkommen im The Everest Restaurant, wo die authentischen Aromen Nepals und Indiens auf den Tisch bringen. Unsere Gerichte werden mit frischen Zutaten und traditionellen Gewürzen zubereitet.
                </p>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#4d352d] sm:text-base">
                  Genießen Sie eine warme Gastfreundschaft und ein elegantes Ambiente mit viel Textur, kräftigen Farbakzenten und einer hochwertigen, einladenden Stimmung.
                </p>
                <a
                  href="#menu"
                  className="mt-7 inline-flex rounded-sm bg-[#8a1a22] px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white transition-transform hover:-translate-y-0.5"
                >
                  Mehr Erfahren
                </a>
              </div>
            </div>
          </section>

          <section id="menu" className="mt-8 bg-[#971724] py-12 text-[#f8efdf] sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="text-center">
                <p className="heading-font text-4xl font-bold sm:text-[3.4rem]">Unsere Beliebten Gerichte</p>
                <div className="mx-auto mt-3 h-px w-32 bg-[#d8b46a]" />
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {dishes.map((dish) => (
                  <article
                    key={dish.name}
                    className="rounded-[1.3rem] border border-[#f7ecd3]/80 bg-[#f4ead8] p-3 text-[#5b1d1f] shadow-[0_18px_36px_rgba(52,12,16,0.18)]"
                  >
                    <div className="rounded-[1rem] border border-[#d2b58b]/35 bg-[#fffaf2] p-3">
                      <p className="heading-font text-center text-3xl font-bold">{dish.name}</p>
                      <div className="mt-3 overflow-hidden rounded-[0.9rem]">
                        <Image
                          src={dish.image}
                          alt={dish.name}
                          width={900}
                          height={600}
                          className="h-44 w-full object-cover"
                        />
                      </div>
                      <p className="mt-4 text-center text-lg font-semibold text-[#4f241f]">{dish.price}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="soft-border rounded-[1.4rem] bg-[#f8efe0]/80 p-6 text-center shadow-[0_18px_44px_rgba(86,53,32,0.08)]"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#8a1a22]/20 bg-[#fff8ec] text-2xl text-[#8a1a22]">
                    {feature.icon}
                  </div>
                  <p className="heading-font mt-4 text-2xl font-bold uppercase tracking-[0.08em] text-[#5f0e16]">
                    {feature.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#5d4035]">{feature.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="gallery" className="bg-[#79111e] px-4 py-12 text-[#f7eedf] sm:px-6">
            <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr_1fr_1fr]">
              <div id="contact" className="rounded-[1.4rem] border border-white/15 bg-[#f5e8d2]/8 p-6">
                <p className="heading-font text-3xl font-bold">Kontakt</p>
                <div className="mt-4 space-y-3 text-sm leading-6 text-[#f5ebd8]">
                  <p>Adresse: Beispielstraße 123, 1230 Wien, Österreich</p>
                  <p>01/2031010</p>
                  <p>info@everestrestaurant.at</p>
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-white/15 bg-[#f5e8d2]/8 p-6">
                <p className="heading-font text-3xl font-bold">Öffnungszeiten</p>
                <div className="mt-4 space-y-3 text-sm leading-6 text-[#f5ebd8]">
                  <p>Di - So: 11:30 - 14:30 & 18:00 - 22:30</p>
                  <p>Mo: Ruhetag</p>
                </div>
                <a
                  href="tel:+4312031010"
                  className="mt-6 inline-flex rounded-sm bg-[#f5ebd8] px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#79111e]"
                >
                  Anrufen
                </a>
              </div>

              <div className="rounded-[1.4rem] border border-white/15 bg-[#f5e8d2]/8 p-6 lg:col-span-1">
                <p className="heading-font text-3xl font-bold">Standort</p>
                <div className="mt-4 overflow-hidden rounded-[1rem] border border-white/15 bg-[#efe5d1] p-4 text-[#7b5a44]">
                  <div className="relative h-40 rounded-[0.8rem] bg-[radial-gradient(circle_at_25%_30%,rgba(138,26,34,0.12),transparent_20%),radial-gradient(circle_at_70%_60%,rgba(216,180,106,0.22),transparent_14%),linear-gradient(135deg,#f6f0e5,#ead9bd)]">
                    <div className="absolute left-[48%] top-[44%] flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#8a1a22] text-xl text-white shadow-lg">
                      •
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.4rem] border border-white/15 bg-[#f5e8d2]/8 p-6">
                <p className="heading-font text-3xl font-bold">Folgen Sie uns</p>
                <div className="mt-5 flex gap-3 text-sm">
                  <span className="rounded-full bg-[#f5ebd8] px-4 py-3 font-semibold text-[#79111e]">f</span>
                  <span className="rounded-full bg-[#f5ebd8] px-4 py-3 font-semibold text-[#79111e]">◎</span>
                  <span className="rounded-full bg-[#f5ebd8] px-4 py-3 font-semibold text-[#79111e]">🗲</span>
                </div>
                <p className="mt-8 text-sm leading-7 text-[#f5ebd8]">
                  Das Layout ist für Desktop und Mobile aufgebaut und setzt auf die gleichen roten, cremefarbenen und goldenen Akzente wie die Vorlage.
                </p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
