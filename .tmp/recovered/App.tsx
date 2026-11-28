import { FormEvent, useEffect, useState } from "react";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M5 12h14m-5-5 5 5-5 5"} />
  </svg>
);

const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m9 7 8 5-8 5V7Z" />
  </svg>
);

const Instagram = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

const Youtube = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12s0-4-1-5-4-1-8-1-7 0-8 1-1 5-1 5 0 4 1 5 4 1 8 1 7 0 8-1 1-5 1-5Z" />
    <path d="m10 9 5 3-5 3V9Z" />
  </svg>
);

const talents = [
  {
    number: "01",
    title: "Hindustani Vocal",
    copy: "A non-classical Visharad performer, trained to turn emotion into melody.",
  },
  {
    number: "02",
    title: "Keys & Composition",
    copy: "Over a decade with the electronic organ, rooted in Western instrumental music.",
  },
  {
    number: "03",
    title: "Dance & Movement",
    copy: "Bollywood freestyle and contemporary performances across district and state stages.",
  },
  {
    number: "04",
    title: "Fine Arts",
    copy: "Pencil sketching, portfolio photography, and a constant curiosity for visual expression.",
  },
];

const achievements = [
  {
    image: "/images/achievement-4.jpg",
    tag: "Music",
    year: "2023",
    title: "Visharad in Hindustani Vocal",
    wide: true,
  },
  {
    image: "/images/achievement-3.jpg",
    tag: "Leadership",
    year: "2022",
    title: "Rotary Youth Leadership Award",
  },
  {
    image: "/images/achievement-2.jpg",
    tag: "Performance",
    year: "2022",
    title: "District Instrumental Winner",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const composeEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const subject = String(form.get("subject") || "Portfolio enquiry");
    const message = String(form.get("message") || "");
    const body = [
      "Hello Aarav,",
      "",
      message,
      "",
      "──────────",
      `From: ${name}`,
      `Email: ${email}`,
    ].join("\n");

    window.location.href = `mailto:aaravkdash@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Aarav Kaushik home">
          AK<span>.</span>
        </a>
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
          {["About", "Craft", "Achievements", "Videos"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-contact" href="mailto:aaravkdash@gmail.com" onClick={closeMenu}>
            Let&apos;s talk <Arrow diagonal />
          </a>
        </nav>
        <button
          className={`menu-button ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-content">
          <p className="eyebrow hero-kicker">Performer · Musician · Creator</p>
          <h1>
            Turning rhythm
            <br />
            into <em>stories.</em>
          </h1>
          <p className="hero-intro">
            I&apos;m Aarav Kaushik, a multidisciplinary performing artist from Odisha,
            expressing life through music, movement, and art.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#craft">
              Explore my world <Arrow />
            </a>
            <a className="text-link" href="#videos">
              <span className="play-small"><Play /></span> Watch showreel
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="image-frame">
            <img src="/images/hero.jpg" alt="Aarav Kaushik performing on stage" />
          </div>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-note">
            <span>12+</span>
            years of performing
          </div>
          <p className="vertical-copy">Berhampur · Odisha · India</p>
        </div>
        <a className="scroll-cue" href="#about">
          Scroll to discover <span />
        </a>
      </section>

      <section className="manifesto" id="about">
        <div className="section-label" data-reveal>
          <span>01</span> The story
        </div>
        <div className="manifesto-copy" data-reveal>
          <p className="eyebrow">A life in performance</p>
          <h2>
            Born to <em>create.</em>
            <br />
            Raised to <em>perform.</em>
          </h2>
          <div className="story-grid">
            <p>
              Born in the Silk City of Odisha—Berhampur—in 2006, my journey into the
              performing arts began when I was just three. What started as childhood
              wonder grew into a life shaped by stages, studios, and sound.
            </p>
            <p>
              Music is my first language. Singing, keys, composition, dance, and fine
              art let me keep exploring new ways to connect with people and tell
              honest stories.
            </p>
          </div>
        </div>
        <div className="portrait-card" data-reveal>
          <img src="/images/portrait.jpg" alt="Portrait of Aarav Kaushik" />
          <div className="portrait-caption">
            <span>Artist portrait</span>
            <span>2024</span>
          </div>
        </div>
      </section>

      <section className="craft" id="craft">
        <div className="section-heading" data-reveal>
          <div className="section-label"><span>02</span> The craft</div>
          <h2>More than one way<br />to make you <em>feel.</em></h2>
        </div>
        <div className="talent-list">
          {talents.map((talent) => (
            <article className="talent-row" key={talent.number} data-reveal>
              <span className="talent-number">{talent.number}</span>
              <h3>{talent.title}</h3>
              <p>{talent.copy}</p>
              <span className="talent-arrow"><Arrow diagonal /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="achievements" id="achievements">
        <div className="section-heading compact" data-reveal>
          <div className="section-label"><span>03</span> Milestones</div>
          <h2>Moments that<br />made the <em>journey.</em></h2>
          <p>Every recognition is a reminder to stay curious and keep moving forward.</p>
        </div>
        <div className="achievement-grid">
          {achievements.map((item) => (
            <article className={item.wide ? "achievement-card wide" : "achievement-card"} key={item.title} data-reveal>
              <div className="achievement-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="card-meta">
                <span>{item.tag}</span><span>{item.year}</span>
              </div>
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="video-section" id="videos">
        <div className="video-copy" data-reveal>
          <div className="section-label light"><span>04</span> On stage</div>
          <h2>See the art<br />in <em>motion.</em></h2>
          <p>From live keys and vocals to movement—step into some of my favorite performances.</p>
          <a href="https://www.youtube.com/@ImperialXStudiosAaravKaushik" target="_blank" rel="noreferrer">
            Visit YouTube channel <Arrow diagonal />
          </a>
        </div>
        <a
          className="featured-video"
          href="https://www.youtube.com/watch?v=qfvEKAYhvCU"
          target="_blank"
          rel="noreferrer"
          data-reveal
          aria-label="Watch Aarav perform on YouTube"
        >
          <img src="/images/skills.jpg" alt="Aarav Kaushik at a performance" />
          <span className="video-play"><Play /></span>
          <span className="video-tag">Featured performance</span>
        </a>
      </section>

      <section className="contact" id="contact">
        <div className="contact-intro" data-reveal>
          <p className="eyebrow">Have a stage, a song, or an idea?</p>
          <h2>Let&apos;s make something<br /><em>unforgettable.</em></h2>
          <p className="contact-note">
            Share a little about your event or collaboration. Submit the form and
            your email app will open with everything ready to send.
          </p>
          <a className="direct-email" href="mailto:aaravkdash@gmail.com">
            aaravkdash@gmail.com <Arrow diagonal />
          </a>
        </div>
        <form className="contact-form" onSubmit={composeEmail} data-reveal>
          <div className="form-row">
            <label>
              <span>Your name</span>
              <input name="name" type="text" placeholder="Name" required />
            </label>
            <label>
              <span>Email address</span>
              <input name="email" type="email" placeholder="you@email.com" required />
            </label>
          </div>
          <label>
            <span>What&apos;s this about?</span>
            <input name="subject" type="text" placeholder="Event, collaboration, project..." required />
          </label>
          <label>
            <span>Your message</span>
            <textarea name="message" placeholder="Tell me a little about your idea..." rows={5} required />
          </label>
          <button className="submit-button" type="submit">
            Compose email <Arrow />
          </button>
        </form>
      </section>

      <footer>
        <a className="brand" href="#home">AK<span>.</span></a>
        <p>Musician · Performer · Creator</p>
        <div className="socials">
          <a href="https://www.instagram.com/invites/contact/?i=zp82qqyszco0&utm_content=rax9xun" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
          <a href="https://www.youtube.com/@ImperialXStudiosAaravKaushik" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Aarav Kaushik</p>
      </footer>
    </main>
  );
}
