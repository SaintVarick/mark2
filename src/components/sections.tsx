import { FormEvent, useState } from "react";
import { Reveal } from "./Reveal";
import {
  ChestIcon,
  ExpertCash,
  FlowerLaptop,
  GrowthPlant,
  GrowthStairs,
  HappinessGuaranteed,
  HighFiveScreens,
  NoContract,
  ProcessChair,
  ShirtFriends,
  WorldCreative,
} from "./Illustrations";

const brands = ["GRAZA", "arey", "BOKA", "REVIVE", "canopy", "material", "SALT & STONE", "HAPPY"];

// GitHub Pages: https://saintvarick.github.io/mark2/
// BASE_URL автоматически будет "/mark2/"
const imagePath = (filename: string) =>
  `${import.meta.env.BASE_URL}images/${filename}`;

const portfolio = [
  {
    title: "Stay fit as the frost sets in",
    brand: "Happy Viking",
    image:
      "https://images.pexels.com/photos/16255104/pexels-photo-16255104.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tone: "from-emerald-800 to-emerald-600",
  },
  {
    title: "Prep like a pro",
    brand: "Material",
    image:
      "https://images.pexels.com/photos/29986521/pexels-photo-29986521.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tone: "from-stone-900 to-stone-700",
  },
  {
    title: "Safe & soothing",
    brand: "Salt & Stone",
    image:
      "https://images.pexels.com/photos/7270666/pexels-photo-7270666.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tone: "from-stone-100 to-white",
  },
  {
    title: "Soft rituals",
    brand: "Canopy",
    image:
      "https://images.pexels.com/photos/19147423/pexels-photo-19147423.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    tone: "from-violet-200 to-fuchsia-100",
  },
];

const storyBeats = [
  {
    id: "closed",
    eyebrow: "Chapter I",
    title: "Every brand holds a locked chest",
    body: "Inside sit unsent stories, half-written offers, and revenue waiting for the right key. We begin where most agencies never look—at the treasure you already own.",
    image: imagePath("chest-closed.jpg"),
    alt: "A closed ornate treasure chest",
  },
  {
    id: "key",
    eyebrow: "Chapter II",
    title: "The key is thoughtful communication",
    body: "Email and SMS are not noise—they’re the golden key. Crafted with care, they open doors to loyalty, repeat purchases, and relationships that compound.",
    image: imagePath("golden-key.jpg"),
    alt: "An ornate golden key",
  },
  {
    id: "open",
    eyebrow: "Chapter III",
    title: "Open it—and light pours out",
    body: "When the chest opens, campaigns glow. Customers lean in. Revenue becomes predictable because every message feels like a gift, not a pitch.",
    image: imagePath("chest-open.jpg"),
    alt: "An open treasure chest glowing with light",
  },
  {
    id: "book",
    eyebrow: "Chapter IV",
    title: "Your brand becomes a living book",
    body: "We author chapters your audience wants to finish—sequences, launches, and love notes that turn first-time buyers into lifelong fans.",
    image: imagePath("ancient-book.jpg"),
    alt: "An open ancient leather-bound book",
  },
  {
    id: "map",
    eyebrow: "Chapter V",
    title: "A map to consistent growth",
    body: "No guesswork. A clear route from welcome to win-back, measured in revenue, retention, and the quiet thrill of a full inbox that people actually open.",
    image: imagePath("treasure-map.jpg"),
    alt: "A parchment treasure map with a compass",
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden px-5 pb-16 pt-28 md:px-8 md:pt-32"
    >
      <div className="pointer-events-none absolute -right-20 top-40 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-20 h-64 w-64 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="mb-6 animate-float">
          <HighFiveScreens className="h-16 w-20 text-ink md:h-20 md:w-24" />
        </div>

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-ink/60">
          done-for-you storytelling
        </p>

        <h1 className="max-w-5xl font-serif text-[clamp(3.2rem,10vw,7.5rem)] leading-[0.92] tracking-tight text-ink">
          chests, chapters
          <br />
          <span className="italic">&amp; campaigns</span>
        </h1>

        <p className="mt-8 max-w-xl font-serif text-xl italic leading-relaxed text-ink/80 md:text-2xl">
          generate consistent, profitable revenue—easier and faster than ever before.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#waitlist"
            className="btn-fill rounded-full border-2 border-ink bg-transparent px-10 py-4 text-lg font-medium text-ink"
          >
            join the waitlist
          </a>

          <a
            href="#story"
            className="text-base font-medium text-ink/70 underline-offset-4 hover:underline"
          >
            scroll to open the chest ↓
          </a>
        </div>

        <div className="relative mt-14 w-full max-w-2xl">
          <div className="animate-pulse-glow absolute inset-8 rounded-full bg-amber-200/30 blur-2xl" />

          <img
            src={imagePath("chest-closed.jpg")}
            alt="Ornate closed treasure chest — the beginning of the story"
            className="chest-hero-img relative z-10 mx-auto w-full max-w-lg rounded-[2rem] border border-ink/10 object-cover shadow-2xl shadow-ink/20"
          />

          <div className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-ink/55">
            <ChestIcon className="h-5 w-5" />
            <span>the first photo is the beginning — keep scrolling</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BrandMarquee() {
  const row = [...brands, ...brands];

  return (
    <section className="border-y border-ink/20 py-8">
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-16 px-8">
          {row.map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="font-serif text-3xl tracking-tight text-ink/80 md:text-4xl"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StoryChapters() {
  return (
    <section id="story" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16 max-w-3xl md:mb-24">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ink/55">
            the vault
          </p>

          <h2 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
            scroll down — pictures appear like pages turning
          </h2>

          <p className="mt-5 max-w-xl text-lg text-ink/70">
            Each image is a chapter. The closed chest starts the tale; the open vault, the key, the book, and the map
            reveal how we grow brands with email &amp; SMS.
          </p>
        </Reveal>

        <div className="space-y-28 md:space-y-40">
          {storyBeats.map((beat, index) => {
            const reverse = index % 2 === 1;

            return (
              <article
                key={beat.id}
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                  reverse ? "md:[&>figure]:order-2" : ""
                }`}
              >
                <Reveal variant="story-image" className="relative">
                  <figure className="relative">
                    <div
                      className={`absolute -inset-3 rounded-[2rem] bg-ink/5 ${
                        reverse ? "rotate-2" : "-rotate-2"
                      }`}
                    />

                    <img
                      src={beat.image}
                      alt={beat.alt}
                      className="relative z-10 aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-xl shadow-ink/15"
                      loading="lazy"
                    />

                    <figcaption className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">
                      {beat.eyebrow}
                    </figcaption>
                  </figure>
                </Reveal>

                <Reveal
                  delay={1}
                  className={reverse ? "md:order-1" : ""}
                >
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-ink/50">
                    {beat.eyebrow}
                  </p>

                  <h3 className="font-serif text-4xl leading-tight tracking-tight md:text-5xl">
                    {beat.title}
                  </h3>

                  <p className="mt-5 text-lg leading-relaxed text-ink/75">
                    {beat.body}
                  </p>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ValueProps() {
  const items = [
    {
      title: "turn views into customers",
      body: "with ad costs rising, it’s extra important to turn your website traffic into first-time purchasers.",
      Icon: FlowerLaptop,
    },
    {
      title: "keep them coming back for more",
      body: "bring your customers back again and again, making each customer worth more.",
      Icon: ShirtFriends,
    },
    {
      title: "another profitable channel",
      body: "pour into your most reliable and predictable audience.",
      Icon: GrowthPlant,
    },
  ];

  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-3 md:gap-10">
        {items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={(i + 1) as 1 | 2 | 3}
            className="text-center md:text-left"
          >
            <div className="mb-6 flex justify-center md:justify-start">
              <item.Icon className="h-32 w-36 text-ink" />
            </div>

            <h3 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">
              {item.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-ink/70">
              {item.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function BrandComm() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-5xl font-serif text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95] tracking-tight">
            brand communication that engages all senses
          </h2>

          <p className="mt-6 font-serif text-xl italic text-ink/70 md:text-2xl">
            put simply, when you look good, we look good ✨
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Portfolio() {
  return (
    <section id="work" className="px-5 pb-10 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl tracking-tight md:text-5xl">
            work that opens wallets
          </h2>

          <span className="hidden text-sm font-medium text-ink/50 md:block">
            drag your eyes across →
          </span>
        </Reveal>

        <div className="flex gap-5 overflow-x-auto pb-6 pt-2 [scrollbar-width:thin]">
          {portfolio.map((card, i) => (
            <Reveal
              key={card.title}
              delay={Math.min(i, 4) as 0 | 1 | 2 | 3 | 4}
              className="shrink-0"
            >
              <article className="portfolio-card w-[280px] overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-lg shadow-ink/10 md:w-[320px]">
                <div
                  className={`relative h-[420px] bg-gradient-to-b ${card.tone}`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5 pt-16 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                      {card.brand}
                    </p>

                    <h3 className="mt-1 font-serif text-2xl leading-snug">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Benefits() {
  const row1 = [
    { title: "work with experts in their craft", Icon: ExpertCash },
    { title: "world-class creative that sells more", Icon: WorldCreative },
    { title: "create predictable revenue growth", Icon: GrowthStairs },
  ];

  const row2 = [
    { title: "a proven process to save time", Icon: ProcessChair },
    { title: "no long-term contracts", Icon: NoContract },
    { title: "& happiness guaranteed", Icon: HappinessGuaranteed },
  ];

  return (
    <section className="px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl space-y-20">
        <div className="grid gap-14 md:grid-cols-3 md:gap-10">
          {row1.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i + 1) as 1 | 2 | 3}
              className="text-center"
            >
              <div className="mb-5 flex justify-center">
                <item.Icon className="h-28 w-28 text-ink" />
              </div>

              <h3 className="font-serif text-2xl leading-snug tracking-tight md:text-3xl">
                {item.title}
              </h3>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-14 md:grid-cols-3 md:gap-10">
          {row2.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i + 1) as 1 | 2 | 3}
              className="text-center"
            >
              <div className="mb-5 flex justify-center">
                <item.Icon className="h-28 w-28 text-ink" />
              </div>

              <h3 className="font-serif text-2xl leading-snug tracking-tight md:text-3xl">
                {item.title}
              </h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LoveAffair() {
  return (
    <section id="love" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16 text-center">
          <h2 className="font-serif text-[clamp(3rem,9vw,6.5rem)] leading-none tracking-tight">
            it&apos;s a love affair
          </h2>

          <p className="mt-4 font-serif text-xl italic text-ink/70">
            never prompted, always appreciated 🙏
          </p>
        </Reveal>

        <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-12 md:gap-5">
          <Reveal className="md:col-span-4 md:mt-16">
            <div className="testimonial-card rounded-2xl bg-white p-5 shadow-lg shadow-ink/10">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-ink/40">
                From Lucas · To Sam
              </p>

              <p className="text-sm leading-relaxed text-ink/80">
                Sam, Sean and his team are excellent and have driven amazing results for Canopy. We should&apos;ve
                worked with them since day 1.
              </p>
            </div>
          </Reveal>

          <Reveal delay={1} className="md:col-span-5">
            <div className="testimonial-card rounded-2xl bg-white p-6 shadow-xl shadow-ink/10">
              <div className="mb-4 space-y-1 text-[11px] text-ink/45">
                <p>
                  <span className="inline-block w-8">From</span> Charlotte Palermino
                </p>

                <p>
                  <span className="inline-block w-8">To</span> Sean Donovan
                </p>

                <p>
                  <span className="inline-block w-8">Cc</span> Marta Freedman
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-ink/85">
                You should really be proud of your team. Don&apos;t think I&apos;ve ever worked with an agency that&apos;s
                this delightful, diligent and fun. Thank you!!
              </p>

              <div className="mt-8 flex justify-end">
                <span className="font-serif text-2xl italic text-ink/30">
                  xo
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={2} className="md:col-span-3 md:mt-8">
            <div className="testimonial-card overflow-hidden rounded-2xl bg-white shadow-lg shadow-ink/10">
              <div className="border-b border-ink/5 p-4">
                <p className="text-sm font-semibold">Jess Meher</p>
                <p className="text-xs text-ink/45">@Jessicameher</p>
              </div>

              <p className="p-4 text-sm leading-relaxed text-ink/80">
                who is designing @curiebed&apos;s emails cause they are gorgeous?!
              </p>

              <div className="space-y-3 border-t border-ink/5 p-4 text-xs text-ink/65">
                <p>
                  <span className="font-semibold text-ink">Sarah</span> — Thank you!! We work with the amazing team at
                  Chestbook ❤️
                </p>

                <p>
                  <span className="font-semibold text-ink">erica</span> — Same question!
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Elevate() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12">
          <h2 className="max-w-4xl font-serif text-[clamp(2.8rem,8vw,6rem)] leading-[0.95] tracking-tight">
            elevate your brand to a higher state
          </h2>

          <p className="mt-5 font-serif text-xl italic text-ink/70">
            growth beyond your wildest dreams awaits ☁️
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal variant="story-image">
            <img
              src="https://images.pexels.com/photos/3616980/pexels-photo-3616980.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
              alt="Colorful wellness products"
              className="aspect-[16/10] w-full rounded-3xl object-cover shadow-xl shadow-ink/15"
              loading="lazy"
            />
          </Reveal>

          <Reveal variant="story-image" delay={1}>
            <img
              src="https://images.pexels.com/photos/6724510/pexels-photo-6724510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200"
              alt="Serene beauty lifestyle moment"
              className="aspect-[16/10] w-full rounded-3xl object-cover shadow-xl shadow-ink/15"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CaseStudy() {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal
          variant="story-image"
          className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/20"
        >
          <img
            src="https://images.pexels.com/photos/34939754/pexels-photo-34939754.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
            alt="Luxury wellness product on a bedside table"
            className="aspect-[16/9] w-full object-cover"
            loading="lazy"
          />

          <div className="absolute bottom-6 left-6 max-w-md rounded-2xl bg-ink/55 p-6 text-white backdrop-blur-md md:bottom-10 md:left-10 md:p-8">
            <h3 className="font-serif text-3xl tracking-tight md:text-4xl">
              a skin &amp; hair glow-up
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">
              canopy is dedicated to enriching your home-based beauty and wellness routines.
            </p>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <p className="mt-6 font-serif text-xl text-ink md:text-2xl">
            a brand new wellness routine:{" "}
            <span className="italic">280% revenue growth</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!email.trim()) return;

    setDone(true);
  };

  return (
    <section id="waitlist" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="mb-6 flex justify-center">
            <img
              src={imagePath("chest-open.jpg")}
              alt="Open treasure chest"
              className="h-40 w-40 rounded-3xl object-cover shadow-xl shadow-ink/20 md:h-48 md:w-48"
            />
          </div>

          <h2 className="font-serif text-5xl tracking-tight md:text-6xl">
            ready to open yours?
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-lg text-ink/70">
            Join the waitlist for done-for-you email &amp; SMS that feels like finding treasure in your inbox.
          </p>
        </Reveal>

        <Reveal delay={1} className="mt-10">
          {done ? (
            <div className="rounded-3xl border-2 border-ink/20 bg-white/40 px-8 py-10">
              <p className="font-serif text-3xl">
                you&apos;re on the list ✨
              </p>

              <p className="mt-2 text-ink/70">
                We&apos;ll send the key when it&apos;s your turn.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center"
            >
              <label htmlFor="email" className="sr-only">
                Email
              </label>

              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full flex-1 rounded-full border-2 border-ink bg-white/50 px-6 py-4 text-base text-ink outline-none placeholder:text-ink/40 focus:bg-white"
              />

              <button
                type="submit"
                className="btn-fill shrink-0 rounded-full border-2 border-ink bg-ink px-8 py-4 text-base font-medium text-lavender"
              >
                open the chest
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-ink/15 px-5 py-12 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <ChestIcon className="h-6 w-6" />
          <span className="font-serif text-xl">chestbook</span>
        </div>

        <p className="text-sm text-ink/55">
          © {new Date().getFullYear()} Chestbook — stories that sell.
        </p>

        <div className="flex gap-5 text-sm font-medium text-ink/70">
          <a href="#story" className="hover:text-ink">
            vault
          </a>

          <a href="#work" className="hover:text-ink">
            work
          </a>

          <a href="#waitlist" className="hover:text-ink">
            waitlist
          </a>
        </div>
      </div>
    </footer>
  );
}
