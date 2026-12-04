import Image from "next/image";
import BackgroundAudio from "@/components/BackgroundAudio";
// import ContactForm from "@/components/ContactForm";

const ArrowUpRight = ({ className = "size-4" }: { className?: string }) => (
  <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
    <path
      d="M7 17 17 7M8 7h9v9"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
  </svg>
);

const ArrowRight = ({ className = "size-4" }: { className?: string }) => (
  <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
    <path
      d="M5 12h14m-5-5 5 5-5 5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
  </svg>
);

const Play = () => (
  <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
    <path d="m9 7 8 5-8 5V7Z" fill="currentColor" />
  </svg>
);

const Spotify = () => (
  <svg
    aria-hidden="true"
    className="size-4"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.85.2c-2.33-1.43-5.27-1.75-8.73-.96a.62.62 0 1 1-.28-1.2c3.79-.87 7.04-.5 9.66 1.1.3.18.39.57.2.86Zm1.22-2.72a.77.77 0 0 1-1.06.25c-2.67-1.64-6.74-2.11-9.9-1.16a.77.77 0 1 1-.45-1.48c3.6-1.09 8.09-.56 11.16 1.33.36.22.47.7.25 1.06Zm.1-2.84C14.7 8.96 9.42 8.78 6.37 9.7a.93.93 0 1 1-.54-1.78c3.5-1.06 9.34-.84 13.02 1.34a.93.93 0 0 1-.95 1.6Z" />
  </svg>
);

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/_arrravvv?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@ImperialXStudiosAaravKaushik",
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/2hKUTFwRgbjywEhmkEQV8a",
  },
];

const disciplines = [
  [
    "01",
    "Vocal",
    "Hindustani and non-classical singing shaped by years of formal training.",
  ],
  [
    "02",
    "Keys",
    "More than a decade of expression through electronic organ and keyboard.",
  ],
  [
    "03",
    "Movement",
    "Bollywood freestyle and contemporary dance across district and state stages.",
  ],
  [
    "04",
    "Live Performer",
    "Trained live singer, musician, keyboardist with a stage experience of over 18 years.",
  ],
];

const photos = [
  {
    src: "/images/singing_photo.jpg",
    alt: "Aarav Kaushik singing",
    label: "Performance",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/singing_photo2.jpg",
    alt: "Aarav Kaushik singing",
    label: "Performance",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/singing_photo3.jpg",
    alt: "Aarav Kaushik singing",
    label: "Performance",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/singing_photo5.jpg",
    alt: "Aarav Kaushik singing",
    label: "Performance",
    ratio: "aspect-[4/5]",
  },
];

const videos = [
  {
    src: "https://i.ytimg.com/vi/FiroKYld0wU/hqdefault.jpg",
    title: "Powerhouse Performance",
    eyebrow: "Live experience",
    href: "https://youtube.com/shorts/FiroKYld0wU?si=KBzm5KFOz-qEU19T",
  },
  {
    src: "https://i.ytimg.com/vi/mXLTaFda2Fo/hqdefault.jpg",
    title: "A voice in motion",
    eyebrow: "Live performance",
    href: "https://youtu.be/mXLTaFda2Fo?si=U1a7kzv8REYQrP3K",
  },

  {
    src: "https://i.ytimg.com/vi/0PV3RvsT4FU/hqdefault.jpg",
    title: "Performance highlights",
    eyebrow: "Live show",
    href: "https://youtu.be/0PV3RvsT4FU?si=qM6_YHdh66uR06Ww&t=238",
  },
  {
    src: "https://i.ytimg.com/vi/ka_9o12Ebzc/hqdefault.jpg",
    title: "Vocals, Emotion, Stage",
    eyebrow: "Live performance",
    href: "https://youtu.be/ka_9o12Ebzc?si=OsEzmJGAlUu6xKRU",
  },
  {
    src: "https://i.ytimg.com/vi/zqgfPQwWejk/hqdefault.jpg",
    title: "Under the stage lights",
    eyebrow: "Showcase",
    href: "https://youtube.com/shorts/zqgfPQwWejk?si=5uflS46tiFMjZP1D",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#12110e] text-[#eee8dc]">
      <BackgroundAudio />

      <header className="fixed left-3 right-3 top-3 z-50 mx-auto flex h-14 max-w-[1312px] items-center justify-between rounded-full border border-white/10 bg-[#171511]/80 px-4 shadow-[0_12px_40px_rgba(0,0,0,.28)] backdrop-blur-xl md:left-6 md:right-6 md:top-5 md:h-16 md:px-6">
        <a
          className="font-display text-2xl tracking-[-0.06em]"
          href="#home"
          aria-label="Aarav Kaushik home"
        >
          A<span className="text-[#b89b63]">K</span>
        </a>
        <nav className="hidden items-center gap-7 text-[10px] uppercase tracking-[0.16em] text-[#aaa397] md:flex">
          <a className="transition-colors hover:text-[#d7c7aa]" href="#about">
            About
          </a>
          <a className="transition-colors hover:text-[#d7c7aa]" href="#music">
            Music
          </a>
          <a className="transition-colors hover:text-[#d7c7aa]" href="#gallery">
            Gallery
          </a>
          <a className="transition-colors hover:text-[#d7c7aa]" href="#contact">
            Contact
          </a>
        </nav>
        <a
          className="group flex items-center gap-2 rounded-full border border-[#b89b63]/45 px-3 py-2 text-[9px] uppercase tracking-[0.13em] text-[#d7c7aa] transition hover:border-[#b89b63] hover:bg-[#b89b63] hover:text-[#12110e] md:px-4"
          href="#contact"
        >
          Start a conversation
          <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
        </a>
      </header>

      <section
        className="relative mx-auto grid min-h-[760px] max-w-[1440px] items-center gap-10 px-5 pb-16 pt-28 md:min-h-screen md:grid-cols-[1.05fr_.95fr] md:px-10 md:pb-20 md:pt-32 xl:px-16"
        id="home"
      >
        <div className="pointer-events-none absolute left-[8%] top-[20%] h-72 w-72 rounded-full bg-[#8e6f35]/10 blur-[120px]" />
        <div className="relative z-10 max-w-3xl">
          <p className="mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#b89b63] animate-rise">
            <span className="h-px w-8 bg-[#b89b63]" />
            Vocalist · Musician · Performer
          </p>
          <h1 className="text-[clamp(4.4rem,10vw,9.5rem)] font-light leading-[0.76] tracking-[-0.075em] animate-rise-delay">
            Aarav
            <br />
            <span className="font-display italic text-[#d7c7aa]">Kaushik.</span>
          </h1>
          <div className="mt-10 flex max-w-xl flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-sm font-light leading-7 text-[#9e978b] md:text-base">
              A creative soul with the heart of a vocalist, the mind of a sound
              engineer, and the energy of a performer.
            </p>
            <a
              className="group flex size-14 shrink-0 items-center justify-center rounded-full bg-[#b89b63] text-[#12110e] transition duration-300 hover:scale-105 hover:bg-[#d3b777]"
              href="#about"
              aria-label="Discover Aarav's story"
            >
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto h-[440px] w-full max-w-[500px] md:h-[min(68vw,680px)]">
          <div className="absolute inset-x-[5%] inset-y-0 overflow-hidden rounded-[44%_44%_1.5rem_1.5rem] border border-white/10 animate-image-reveal">
            <Image
              alt="Aarav Kaushik performing on stage"
              className="object-cover object-center grayscale-[15%] transition duration-1000 hover:scale-[1.025]"
              fill
              loading="eager"
              priority
              sizes="(max-width: 768px) 90vw, 42vw"
              src="/images/pose1.jpg"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12110e]/55 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-5 left-0 z-10 border border-white/10 bg-[#191713]/85 px-5 py-4 backdrop-blur-xl md:-left-8">
            <p className="font-display text-3xl italic text-[#d7c7aa]">
              Since 3
            </p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#8f887e]">
              Living the stage
            </p>
          </div>
          {/* <p className="absolute -right-8 top-1/2 hidden rotate-90 text-[9px] uppercase tracking-[0.26em] text-[#5f5a52] lg:block">
            · Odisha · India
          </p> */}
        </div>
      </section>

      <section className="border-y border-white/8 bg-[#171511] px-5 py-8 md:px-10 xl:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.18em] text-[#817a70] md:justify-between">
          <span>Visharad in Hindustani vocal</span>
          <span className="text-[#b89b63]">✦</span>
          <span>Trinity certified Grade 8 keyboardist</span>
          <span className="text-[#b89b63]">✦</span>
          <span>Sound Engineer</span>
          <span className="text-[#b89b63]">✦</span>
          <span>Live Musician</span>
        </div>
      </section>

      <section
        className="relative border-t border-white/8 bg-[#12110e] px-5 py-20 md:px-10 md:py-28 xl:px-16"
        id="about"
      >
        <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-[#8e6f35]/8 blur-[140px]" />
        <div className="relative mx-auto max-w-[1312px]">
          <div className="mb-12 flex items-center justify-between border-b border-white/10 pb-5 text-[10px] uppercase tracking-[0.2em] text-[#8f887e]">
            <span>
              <b className="mr-3 text-[#b89b63]">01</b> The artist
            </span>
            <span>Est. 2006</span>
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#1a1814]">
              <Image
                alt="Portrait of Aarav Kaushik"
                className="object-cover grayscale-[12%]"
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                src="/images/pose5.jpg"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12110e]/70 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.2em] text-[#d7c7aa]">
                Artist portrait · Odisha
              </span>
            </div>
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.22em] text-[#b89b63]">
                My story
              </p>
              <h2 className="max-w-3xl text-[clamp(3.2rem,6vw,6.5rem)] font-light leading-[0.9] tracking-[-0.065em] text-[#eee8dc]">
                The artist behind
                <br />
                <span className="font-display italic text-[#d7c7aa]">
                  the sound.
                </span>
              </h2>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Vocalist", "Keyboardist", "Performer", "Musician"].map(
                  (role) => (
                    <span
                      className="rounded-full border border-white/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-[#aaa397]"
                      key={role}
                    >
                      {role}
                    </span>
                  ),
                )}
              </div>
              <p className="mt-8 max-w-2xl text-sm leading-7 text-[#aaa397] md:text-base md:leading-8">
                Born in the Silk City of Odisha in 2006, Aarav stepped into the
                performing arts at the age of three. Today, music remains his
                first language—sung through Hindustani vocals, played through
                keys, and translated into movement on stage.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#aaa397] md:text-base md:leading-8">
                A Visharad trained vocalist and a long time Trinity certified
                grade 8 Keyboardist, he works as a sound engineer, musician,
                through Z-trakz Studios and imperialX Studios composing Music
                leads and creating space for promising performances to
                experiment, collaborate, and be heard.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    className="group flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-[10px] uppercase tracking-[0.13em] text-[#eee8dc] transition hover:border-[#b89b63] hover:bg-[#b89b63] hover:text-[#12110e]"
                    href={link.href}
                    key={link.label}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3 transition-transform group-hover:rotate-45" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative bg-[#0d0e0c] px-5 py-20 md:px-10 md:py-28 xl:px-16"
        id="music"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 bg-[#31505a]/10 blur-[150px]" />
        <div className="relative mx-auto max-w-[1312px]">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#b89b63]">
                02 · Selected releases
              </p>
              <h2 className="mt-5 text-5xl font-light tracking-[-0.06em] md:text-7xl">
                Songs with{" "}
                <span className="font-display italic text-[#d7c7aa]">
                  a soul.
                </span>
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-6 text-[#77756f]">
              Two collaborations, two distinct worlds. Select a release to
              listen on Spotify.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <a
              className="group relative overflow-hidden rounded-[1.4rem] border border-[#a37c48]/35 bg-[#1a1814] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#b89b63]"
              href="https://open.spotify.com/track/2nWamSVYu3weD7SMcC1eST"
              rel="noreferrer"
              target="_blank"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1rem]">
                <Image
                  alt="Kaajal album artwork"
                  className="object-cover transition duration-700 group-hover:scale-[1.025]"
                  fill
                  sizes="(max-width: 768px) 95vw, 48vw"
                  src="/images/album-kaajal.jpg"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <span className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-[#1ed760] text-[#08150c] shadow-xl transition group-hover:scale-110">
                  <Spotify />
                </span>
              </div>
              <div className="flex items-end justify-between gap-5 px-2 pb-3 pt-5">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">
                    Kaajal
                  </h3>
                  <p className="mt-1 text-[11px] text-[#77736c]">
                    Rangreza · Aarav Kaushik · Veeryy
                  </p>
                </div>
                <span className="font-display text-5xl italic text-[#b89b63]/35">
                  01
                </span>
              </div>
            </a>

            <a
              className="group relative overflow-hidden rounded-[1.4rem] border border-[#557e92]/45 bg-[#111921] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#6d9bb0]"
              href="https://open.spotify.com/track/1jsrKOM08jYLHSXkODmFJ4"
              rel="noreferrer"
              target="_blank"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1rem]">
                <Image
                  alt="Saawan album artwork"
                  className="object-cover transition duration-700 group-hover:scale-[1.025]"
                  fill
                  sizes="(max-width: 768px) 95vw, 48vw"
                  src="/images/album-saawan.jpg"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <span className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-[#1ed760] text-[#08150c] shadow-xl transition group-hover:scale-110">
                  <Spotify />
                </span>
              </div>
              <div className="flex items-end justify-between gap-5 px-2 pb-3 pt-5">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">
                    Saawan
                  </h3>
                  <p className="mt-1 text-[11px] text-[#788892]">
                    Rangreza · Aarav Kaushik · Ekum
                  </p>
                </div>
                <span className="font-display text-5xl italic text-[#62869a]/35">
                  02
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#12110e] px-5 py-20 md:px-10 md:py-28 xl:px-16">
        <div className="mx-auto max-w-[1312px]">
          <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#b89b63]">
                03 · The practice
              </p>
              <h2 className="mt-7 font-display text-5xl italic leading-none text-[#d7c7aa] md:text-7xl">
                Many forms.
                <br />
                One feeling.
              </h2>
            </div>
            <div className="border-t border-white/12">
              {disciplines.map(([number, title, description]) => (
                <article
                  className="group grid gap-3 border-b border-white/12 py-7 sm:grid-cols-[60px_1fr_1.2fr] sm:items-center"
                  key={number}
                >
                  <span className="font-display text-lg italic text-[#b89b63]">
                    {number}
                  </span>
                  <h3 className="text-xl font-light tracking-[-0.03em] md:text-2xl">
                    {title}
                  </h3>
                  <p className="text-xs leading-6 text-[#8f887e]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <section
        className="relative bg-[#0d0e0c] px-5 py-20 md:px-10 md:py-28 xl:px-16"
        id="music"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 bg-[#31505a]/10 blur-[150px]" />
        <div className="relative mx-auto max-w-[1312px]">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#b89b63]">
                03 · Selected releases
              </p>
              <h2 className="mt-5 text-5xl font-light tracking-[-0.06em] md:text-7xl">
                Songs with{" "}
                <span className="font-display italic text-[#d7c7aa]">
                  a soul.
                </span>
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-6 text-[#77756f]">
              Two collaborations, two distinct worlds. Select a release to
              listen on Spotify.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <a
              className="group relative overflow-hidden rounded-[1.4rem] border border-[#a37c48]/35 bg-[#1a1814] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#b89b63]"
              href="https://open.spotify.com/track/2nWamSVYu3weD7SMcC1eST"
              rel="noreferrer"
              target="_blank"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1rem]">
                <Image
                  alt="Kaajal album artwork"
                  className="object-cover transition duration-700 group-hover:scale-[1.025]"
                  fill
                  sizes="(max-width: 768px) 95vw, 48vw"
                  src="/images/album-kaajal.jpg"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <span className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-[#1ed760] text-[#08150c] shadow-xl transition group-hover:scale-110">
                  <Spotify />
                </span>
              </div>
              <div className="flex items-end justify-between gap-5 px-2 pb-3 pt-5">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">
                    Kaajal
                  </h3>
                  <p className="mt-1 text-[11px] text-[#77736c]">
                    Rangreza · Aarav Kaushik · Veeryy
                  </p>
                </div>
                <span className="font-display text-5xl italic text-[#b89b63]/35">
                  01
                </span>
              </div>
            </a>

            <a
              className="group relative overflow-hidden rounded-[1.4rem] border border-[#557e92]/45 bg-[#111921] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#6d9bb0]"
              href="https://open.spotify.com/track/1jsrKOM08jYLHSXkODmFJ4"
              rel="noreferrer"
              target="_blank"
            >
              <div className="relative aspect-square overflow-hidden rounded-[1rem]">
                <Image
                  alt="Saawan album artwork"
                  className="object-cover transition duration-700 group-hover:scale-[1.025]"
                  fill
                  sizes="(max-width: 768px) 95vw, 48vw"
                  src="/images/album-saawan.jpg"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <span className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-[#1ed760] text-[#08150c] shadow-xl transition group-hover:scale-110">
                  <Spotify />
                </span>
              </div>
              <div className="flex items-end justify-between gap-5 px-2 pb-3 pt-5">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">
                    Saawan
                  </h3>
                  <p className="mt-1 text-[11px] text-[#788892]">
                    Rangreza · Aarav Kaushik · Ekum
                  </p>
                </div>
                <span className="font-display text-5xl italic text-[#62869a]/35">
                  02
                </span>
              </div>
            </a>
          </div>
        </div>
      </section> */}

      <section
        className="bg-[#e8e0d2] py-20 text-[#181611] md:py-28"
        id="gallery"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex items-end justify-between px-5 md:px-10 xl:px-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#8b713f]">
                04 · Frames
              </p>
              <h2 className="mt-5 text-5xl font-light tracking-[-0.06em] md:text-7xl">
                Life, <span className="font-display italic">still.</span>
              </h2>
            </div>
            <p className="hidden text-[10px] uppercase tracking-[0.18em] text-[#776f64] sm:block">
              Swipe to explore →
            </p>
          </div>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:gap-5 md:px-10 xl:px-16">
            {photos.map((photo, index) => (
              <figure
                className="w-[76vw] max-w-[380px] shrink-0 snap-start"
                key={photo.src}
              >
                <div
                  className={`relative ${photo.ratio} overflow-hidden rounded-[1.1rem] bg-[#d5cbbb]`}
                >
                  <Image
                    alt={photo.alt}
                    className="object-cover grayscale-[10%] transition duration-700 hover:scale-[1.03] hover:grayscale-0"
                    fill
                    sizes="(max-width: 768px) 76vw, 380px"
                    src={photo.src}
                    unoptimized
                  />
                </div>
                <figcaption className="mt-3 flex justify-between text-[9px] uppercase tracking-[0.16em] text-[#766f64]">
                  <span>{photo.label}</span>
                  <span>0{index + 1}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#181713] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 px-5 md:px-10 xl:px-16">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#b89b63]">
              05 · In motion
            </p>
            <h2 className="mt-5 text-5xl font-light tracking-[-0.06em] md:text-7xl">
              Watch the{" "}
              <span className="font-display italic text-[#d7c7aa]">
                energy.
              </span>
            </h2>
          </div>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:gap-5 md:px-10 xl:px-16">
            {videos.map((video) => (
              <a
                className="group w-[84vw] max-w-[560px] shrink-0 snap-start"
                href={video.href}
                key={video.href}
                rel="noreferrer"
                target="_blank"
              >
                <div className="relative aspect-video overflow-hidden rounded-[1.1rem] bg-[#24211b]">
                  <Image
                    alt={video.title}
                    className="object-cover grayscale-[18%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                    fill
                    sizes="(max-width: 768px) 84vw, 560px"
                    src={video.src}
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e8e0d2] text-[#181611] transition group-hover:scale-110">
                    <Play />
                  </span>
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="text-[9px] uppercase tracking-[0.18em] text-[#c6b99f]">
                      {video.eyebrow}
                    </p>
                    <h3 className="mt-1 text-xl font-light">{video.title}</h3>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-[#d8cdb9] px-5 py-20 text-[#181611] md:px-10 md:py-28 xl:px-16"
        id="contact"
      >
        <div className="absolute -right-24 -top-24 size-72 rounded-full border border-[#181611]/8" />
        <div className="absolute -right-10 -top-10 size-44 rounded-full border border-[#181611]/8" />

        <div className="relative mx-auto grid max-w-[1312px] items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8b713f]">
              06 · Contact
            </p>
            <h2 className="mt-6 max-w-3xl text-5xl font-light leading-[.95] tracking-[-0.06em] md:text-7xl">
              Let&apos;s make
              <br />
              <span className="font-display italic">something felt.</span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-7 text-[#675f54] md:text-base">
              For performances, collaborations, studio work, or a thoughtful
              hello—email Aarav directly.
            </p>
          </div>

          <a
            className="group relative flex min-h-52 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-[#181611]/15 bg-[#ede5d5]/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-[#8b713f]/50 hover:bg-[#eee6d7] md:p-9"
            href="mailto:aaravkdash@gmail.com"
          >
            <div className="flex items-start justify-between">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#8b713f]">
                Email Aarav
              </span>
              <span className="flex size-12 items-center justify-center rounded-full border border-[#181611]/20 transition duration-300 group-hover:rotate-45 group-hover:border-[#8b713f] group-hover:bg-[#8b713f] group-hover:text-[#f4eddf]">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#817761]">
                Available for conversations
              </span>
              <span className="mt-3 block text-xl font-medium tracking-[-0.03em] sm:text-2xl">
                aaravkdash@gmail.com
              </span>
            </div>
          </a>
        </div>
      </section>

      <footer className="bg-[#0d0d0b] px-5 py-9 md:px-10 xl:px-16">
        <div className="mx-auto flex max-w-[1312px] flex-col gap-6 text-[9px] uppercase tracking-[0.18em] text-[#6e6960] sm:flex-row sm:items-center sm:justify-between">
          <a
            className="font-display text-2xl normal-case tracking-[-0.06em] text-[#eee8dc]"
            href="#home"
          >
            A<span className="text-[#b89b63]">K</span>
          </a>

          <p>Developed by @paniankita2001@gmail.com</p>
          <div className="flex gap-5">
            {socialLinks.map((link) => (
              <a
                className="transition hover:text-white"
                href={link.href}
                key={link.label}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p>© Aarav Kaushik</p>
        </div>
      </footer>
    </main>
  );
}
