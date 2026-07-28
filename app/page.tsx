"use client";

import { FormEvent, useEffect, useState } from "react";

const weddingDate = new Date("2027-09-12T15:00:00");
const boothPhotos = [
  { src: "/photos/booth-1.jpeg", alt: "Charlotte and Ciaran laughing together" },
  { src: "/photos/booth-2.jpeg", alt: "Charlotte and Ciaran posing together" },
  { src: "/photos/booth-3.jpeg", alt: "Charlotte and Ciaran giving a thumbs up" },
  { src: "/photos/booth-4.jpeg", alt: "Charlotte and Ciaran smiling together" },
];

function PhotoBoothIntro({ onOpen }: { onOpen: () => void }) {
  const [animationKey, setAnimationKey] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const timer = window.setTimeout(() => setReady(true), 6700);
    return () => window.clearTimeout(timer);
  }, [animationKey]);

  return (
    <section className="booth-intro" aria-label="Animated save the date">
      <div className="intro-grain" />
      <button className="skip-intro" type="button" onClick={onOpen}>
        Skip animation
      </button>

      <header className="intro-heading">
        <p>We are getting married</p>
        <h1>Charlotte <i>&</i> Ciaran</h1>
      </header>

      <div className="booth-stage" key={animationKey}>
        <div className="booth-machine">
          <div className="booth-metal-top">
            <span className="booth-light" />
            <div className="booth-slot"><span /></div>
            <span className="booth-light" />
          </div>
          <div className="booth-chamber">
            <div className="feeding-strip" aria-label="Four-photo booth strip">
              {boothPhotos.map((photo) => (
                <div className="feeding-photo" key={photo.src}>
                  <img src={photo.src} alt={photo.alt} />
                </div>
              ))}
              <div className="feeding-caption">
                <b>C & C</b>
                <span>12 · 09 · 2027</span>
              </div>
            </div>
          </div>
          <div className="booth-metal-bottom">
            <small>MEMORIES IN THE MAKING</small>
          </div>
        </div>
      </div>

      <div className={`intro-actions ${ready ? "is-ready" : ""}`}>
        <p>12 · 09 · 2027</p>
        <button type="button" onClick={onOpen} disabled={!ready}>
          Open invitation <span>→</span>
        </button>
        <button
          className="replay-button"
          type="button"
          onClick={() => setAnimationKey((key) => key + 1)}
        >
          Replay the moment
        </button>
      </div>
    </section>
  );
}

function Countdown() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const remaining = Math.max(0, weddingDate.getTime() - Date.now());
      setTime({
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining / 3600000) % 24),
        minutes: Math.floor((remaining / 60000) % 60),
        seconds: Math.floor((remaining / 1000) % 60),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="countdown" aria-label={`${time.days} days until the wedding`}>
      {Object.entries(time).map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <span>{String(value).padStart(2, "0")}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [sent, setSent] = useState(false);
  const [invitationOpen, setInvitationOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = invitationOpen ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [invitationOpen]);

  function submitRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main>
      {!invitationOpen && (
        <PhotoBoothIntro onOpen={() => setInvitationOpen(true)} />
      )}
      <nav className="nav">
        <a className="monogram" href="#home" aria-label="Charlotte and Ciaran home">
          C <span>&</span> C
        </a>
        <div className="nav-links">
          <a href="#story">Our story</a>
          <a href="#details">Details</a>
          <a href="#rsvp">RSVP</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="grain" />
        <div className="hero-copy">
          <p className="eyebrow">Please save the date</p>
          <h1>
            Charlotte
            <i>&</i>
            Ciaran
          </h1>
          <p className="date-line">
            12 · 09 · 2027 <span>—</span> London
          </p>
          <a className="round-link" href="#details" aria-label="See wedding details">
            <span>Discover</span>
            ↓
          </a>
        </div>

        <div className="photo-strip" aria-label="A photo booth strip for Charlotte and Ciaran">
          <div className="tape tape-one" />
          <div className="tape tape-two" />
          {boothPhotos.map((photo) => (
            <div className="photo" key={`hero-${photo.src}`}>
              <img src={photo.src} alt={photo.alt} />
            </div>
          ))}
          <p className="strip-caption">FOREVER STARTS HERE · 12.09.27</p>
        </div>

        <p className="side-note">An invitation to celebrate love</p>
      </section>

      <section className="story ivory-section" id="story">
        <p className="section-number">01</p>
        <div className="story-inner">
          <p className="eyebrow burgundy-text">A little note from us</p>
          <h2>One beautiful day.<br />Our favourite people.</h2>
          <div className="flourish">❦</div>
          <p className="body-copy">
            We&apos;re getting married, and we couldn&apos;t imagine celebrating
            without you. Please keep the date free—we&apos;ll share the finer
            details very soon.
          </p>
        </div>
        <p className="section-number right">C + C</p>
      </section>

      <section className="details" id="details">
        <div className="details-heading">
          <p className="eyebrow">The beginning of forever</p>
          <h2>Save our date</h2>
          <p>Sunday, 12 September 2027</p>
        </div>
        <Countdown />
        <div className="detail-cards">
          <article>
            <span>01</span>
            <p className="eyebrow">The ceremony</p>
            <h3>Three o&apos;clock</h3>
            <p>Venue details to follow<br />London, United Kingdom</p>
          </article>
          <article>
            <span>02</span>
            <p className="eyebrow">The celebration</p>
            <h3>Dinner & dancing</h3>
            <p>Immediately afterwards<br />Dress to celebrate</p>
          </article>
        </div>
      </section>

      <section className="rsvp ivory-section" id="rsvp">
        <div>
          <p className="eyebrow burgundy-text">Kindly reply</p>
          <h2>Will you<br />join us?</h2>
          <p className="body-copy">
            Formal invitations will follow. For now, let us know if you&apos;re
            hoping to celebrate with us.
          </p>
        </div>

        {sent ? (
          <div className="thank-you" role="status">
            <span>❦</span>
            <h3>Thank you</h3>
            <p>Your reply has been noted. We can&apos;t wait to celebrate together.</p>
          </div>
        ) : (
          <form onSubmit={submitRsvp}>
            <label>
              Your name
              <input name="name" placeholder="Name(s)" required />
            </label>
            <label>
              Will you be joining us?
              <select name="attendance" required defaultValue="">
                <option value="" disabled>Select a reply</option>
                <option>Joyfully accepts</option>
                <option>Regretfully declines</option>
              </select>
            </label>
            <label>
              A note for the couple
              <textarea name="note" rows={3} placeholder="Optional" />
            </label>
            <button type="submit">Send our reply <span>→</span></button>
          </form>
        )}
      </section>

      <footer>
        <p>CHARLOTTE <i>&</i> CIARAN</p>
        <span>12 · 09 · 2027</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
