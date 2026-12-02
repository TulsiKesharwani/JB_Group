import React, { useEffect, useState, useRef} from "react";
// import { ArrowUpRight, Menu, X, Mail, Phone } from "lucide-react";
import { services, servicePath, phoneNumbers } from "./servicesData";
import ServicePage, { WhyUs, ServicesCta } from "./ServicePage";
import { ArrowUpRight, Menu, X, Instagram, Mail, Phone, ChevronLeft, ChevronRight } from "lucide-react";

// Three highlight cards shown on the home page.
// Change the image/text here any time; each card links to its service page.
const highlights = [
  {
    number: "01",
    title: "Celebrations that people remember",
    category: "Events & Event Management",
    image: "/images/services/eventmimages/eventm02.png",
    description: "Weddings, social celebrations and live entertainment, planned and executed end to end.",
    slug: "event-management"
  },
  {
    number: "02",
    title: "Stages built for big moments",
    category: "Corporate events & launches",
    image: "/images/services/eventmimages/eventm01.png",
    description: "Award ceremonies, conferences and product launches with production, staging and branding in one place.",
    slug: "advertising-brand-promotions"
  },
  {
    number: "03",
    title: "Details that make it special",
    category: "Experiences & hospitality",
    image: "/images/detail.png",
    description: "Thoughtful décor, presentation and guest experience that make every occasion feel premium.",
    slug: "exhibitions-brand-activations"
  }
];

// The five services highlighted in the hero (text only, not links)
const heroServices = [
  "Events & Event Management",
  "Advertising & Brand Promotions",
  "Commercial Ads & Media Production",
  "Anchoring & Live Hosting",
  "Exhibitions & Brand Activations"
];

const heroStyles = `
.jb-hero {
  position: relative;
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  background: url("/images/services/eventmimages/eventm02.png") center right / cover no-repeat;
  color: #fff;
  overflow: hidden;
}
.jb-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(36,16,26,0.96) 0%, rgba(36,16,26,0.88) 42%, rgba(36,16,26,0.35) 75%, rgba(36,16,26,0.15) 100%);
}
.jb-hero-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 70px 6vw;
}
.jb-hero-content { max-width: 680px; }
.jb-hero-kicker {
  letter-spacing: 0.22em;
  font-size: 12px;
  font-weight: 600;
  color: #d8b26e;
  margin: 0 0 18px;
}
.jb-hero h1 {
  font-family: "Playfair Display", serif;
  font-size: clamp(42px, 6vw, 80px);
  line-height: 1.02;
  font-weight: 500;
  margin: 0 0 22px;
  color: #fff;
}
.jb-hero h1 em { color: #d8b26e; font-style: italic; }
.jb-hero-sub {
  font-size: clamp(18px, 2vw, 24px);
  font-weight: 500;
  margin: 0 0 14px;
  color: #fff;
}
.jb-hero-about {
  font-size: 16px;
  line-height: 1.7;
  color: rgba(255,255,255,0.82);
  margin: 0 0 28px;
}
.jb-hero-services {
  list-style: none;
  padding: 0;
  margin: 0 0 30px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 18px;
}
.jb-hero-services li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid rgba(216,178,110,0.35);
  border-radius: 12px;
  background: rgba(255,255,255,0.06);
  font-size: 15px;
  font-weight: 500;
}
.jb-hero-services li span {
  color: #d8b26e;
  font-weight: 700;
  font-size: 13px;
}
.jb-hero-actions { display: flex; flex-wrap: wrap; gap: 14px; }
.jb-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 26px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 15px;
  text-decoration: none;
}
.jb-btn-gold { background: #d8b26e; color: #24101a; }
.jb-btn-outline { border: 1px solid rgba(255,255,255,0.6); color: #fff; }
.jb-whatsapp {
  position: fixed;
  left: 22px;
  bottom: 22px;
  z-index: 50;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(0,0,0,0.25);
}
@media (max-width: 760px) {
  .jb-hero { background-position: center; }
  .jb-hero::before { background: rgba(36,16,26,0.86); }
  .jb-hero-services { grid-template-columns: 1fr; }
  .jb-hero-inner { padding: 50px 22px; }
}

`;



function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

   useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
    <header className="site-header">

      <a className="wordmark" href="#home" onClick={closeMenu} aria-label="JB Group home">
        <img src="/images/jb_flogo.png" alt="" />
        JB Group
      </a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#services" onClick={closeMenu}>Our services</a>
        <a href="#work" onClick={closeMenu}>Our work</a>
        <a href="#anchor" onClick={closeMenu}>Anchoring</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
      </nav>
    </header>
    {menuOpen && <div className="nav-backdrop" onClick={closeMenu} />}
    </>
  );
}

function Hero() {
  return (
    <section className="jb-hero" id="home">
      <style>{heroStyles}</style>
      <div className="jb-hero-inner">
        <div className="jb-hero-content">
          <p className="jb-hero-kicker">JB GROUP · RAIPUR, CHHATTISGARH</p>

          <h1>
            Events. Brands. Media.<br />
            <em>One creative group.</em>
          </h1>

          <p className="jb-hero-sub">From the stage to the screen to the street, JB Group covers it all.</p>

          <p className="jb-hero-about">
            JB Group is a Raipur-based creative company bringing events, advertising, media
            production, anchoring and brand activations under one roof. One team handles the idea,
            the planning and the execution, so you get one point of contact and one clear vision
            from start to finish.
          </p>

          <ul className="jb-hero-services">
            {heroServices.map((name, i) => (
              <li key={name}>
                <span>0{i + 1}</span>
                {name}
              </li>
            ))}
          </ul>

          <div className="jb-hero-actions">
            <a className="jb-btn jb-btn-gold" href="#contact">
              Get a free consultation <ArrowUpRight size={16} />
            </a>
            <a className="jb-btn jb-btn-outline" href={`tel:+91${phoneNumbers[0]}`}>
              <Phone size={16} /> Call us
            </a>
          </div>
        </div>
      </div>

      <a
        className="jb-whatsapp"
        href={`https://wa.me/91${phoneNumbers[0]}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with JB Group on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z" />
        </svg>
      </a>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro section-shell" id="about">
      <p className="eyebrow">ABOUT JB GROUP</p>
      <div className="intro-content">
        <h2>Creative ideas.<br />Complete execution.</h2>
        <div>
          <p className="intro-text">
            JB Group is a Raipur-based creative company working across events, advertising,
            media production, anchoring and brand activations. Instead of managing five different
            vendors, you work with one team that plans, creates and delivers everything, so your
            event or brand gets one clear vision from start to finish.
          </p>
          <a className="text-link" href="#services">See what we do <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-shell" id="services">
      <div className="services-heading">
        <p className="eyebrow">WHAT JB GROUP DOES</p>
        <h2>Everything your event<br /><em>and your brand</em> need.</h2>
      </div>
      <div className="service-list">
        {services.map(({ number, slug, title, description }) => (
          <a className="service-row" href={servicePath(slug)} key={slug}>
            <span className="service-number">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowUpRight className="service-arrow" size={19} />
          </a>
        ))}
      </div>
      <WhyUs />
      <ServicesCta />
    </section>
  );
}

function Highlights() {
  return (
    <section className="events section-shell" id="work">
      {highlights.map((item, index) => (
        <article className={`event-card event-card-${index + 1}`} key={item.number}>
          <div className="event-image image-frame">
            <img src={item.image} alt={item.title} loading="lazy" />
            <span className="event-number">{item.number}</span>
          </div>
          <div className="event-info">
            <div>
              <p className="eyebrow">{item.category}</p>
              <h3>{item.title}</h3>
              <p className="event-description">{item.description}</p>
            </div>
            <a className="round-link" href={servicePath(item.slug)} aria-label={`Learn more about ${item.category}`}>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}

function AnchorSection() {
  return (
    <section className="anchor-section section-shell" id="anchor">
      <div className="anchor-intro">
        <div>
          <p className="eyebrow">THE FACE OF JB GROUP</p>
          <h2>
            Every great event deserves
            <br />
            <em>a memorable host.</em>
          </h2>
        </div>

        <p className="anchor-intro-text">
          Bringing people together, creating energy, and making
          every occasion feel unforgettable.
        </p>
      </div>

      <div className="anchor-layout">
        <div className="anchor-image">
          <img src="/images/rahulrj.png" alt="RJ Rahul hosting an event" loading="lazy" />
          <span className="anchor-image-note">THE VOICE. THE ENERGY. THE EXPERIENCE.</span>
        </div>

        <div className="anchor-details">
          <p className="eyebrow">ANCHORING & LIVE HOSTING</p>
          <h3>RJ Rahul</h3>

          <p className="anchor-description">
            From weddings and award shows to corporate events, exhibitions and launches,
            RJ Rahul leads JB Group's anchoring and live hosting, keeping every audience engaged.
          </p>

          <div className="anchor-actions">
            <a
              className="button button-dark"
              href="https://www.instagram.com/rjrahulanchor/?hl=en"
              target="_blank"
              rel="noreferrer"
            >
              Explore Instagram ↗
            </a>

            <a className="text-link" href={servicePath("anchoring-live-hosting")}>
              Anchoring services ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// const videoTestimonials = [
//   { src: "/videos/testimonial1.mp4"},
//   { src: "/videos/testimonial2.mp4"},
//   { src: "/videos/testimonial3.mp4"},
//   { src: "/videos/testimonial4.mp4"},
//   { src: "/videos/testimonial5.mp4"},
//   { src: "/videos/testimonial6.mp4"},
// ];

const videoTestimonials = [
  { src: "/videos/testimonial1.mp4", poster: "/images/testimonials/testimonialp1.jpg" },
  { src: "/videos/testimonial2.mp4", poster: "/images/testimonials/testimonialp2.jpg" },
  { src: "/videos/testimonial3.mp4", poster: "/images/testimonials/testimonialp3.jpg" },
  { src: "/videos/testimonial4.mp4", poster: "/images/testimonials/testimonialp4.jpg" },
  { src: "/videos/testimonial5.mp4", poster: "/images/testimonials/testimonialp5.jpg" },
  { src: "/videos/testimonial6.mp4", poster: "/images/testimonials/testimonialp6.jpg" },
];

function Testimonials() {
  const gridRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateArrows = () => {
    const el = gridRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 5);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const slide = (dir) => {
    const el = gridRef.current;
    const card = el.querySelector(".video-card");
    const step = card ? card.offsetWidth + 18 : el.clientWidth / 2;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // When one video starts, pause the others
  const handlePlay = (e) => {
    gridRef.current
      ?.querySelectorAll("video")
      .forEach((v) => v !== e.target && v.pause());
  };

  return (
    <section className="testimonials section-shell" id="testimonials">
      <p className="eyebrow">Kind words</p>
      <h2>What our clients say</h2>

      <div className="video-slider">
        <button
          className="slider-arrow slider-arrow-left"
          onClick={() => slide(-1)}
          disabled={!canLeft}
          aria-label="Previous videos"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="video-grid" ref={gridRef} onScroll={updateArrows}>
          {videoTestimonials.map((t, i) => (
            <figure className="video-card" key={i}>
              <video
                src={t.src}
                poster={t.poster}
                controls
                playsInline
                preload="metadata"
                onPlay={handlePlay}
              />
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <button
          className="slider-arrow slider-arrow-right"
          onClick={() => slide(1)}
          disabled={!canRight}
          aria-label="Next videos"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}

// const videoTestimonials = [
//   { src: "/videos/testimonial1.mp4", poster: "/images/testimonial-1.jpg", name: "[Client name]", role: "[Event type]" },
//   { src: "/videos/testimonial2.mp4", poster: "/images/testimonial-2.jpg", name: "[Client name]", role: "[Event type]" },
//   { src: "/videos/testimonial3.mp4", poster: "/images/testimonial-3.jpg", name: "[Client name]", role: "[Event type]" },
//   { src: "/videos/testimonial4.mp4", poster: "/images/testimonial-4.jpg", name: "[Client name]", role: "[Event type]" },
//   { src: "/videos/testimonial5.mp4", poster: "/images/testimonial-5.jpg", name: "[Client name]", role: "[Event type]" },
//   { src: "/videos/testimonial6.mp4", poster: "/images/testimonial-6.jpg", name: "[Client name]", role: "[Event type]" },

// ];

// function Testimonials() {
//   const gridRef = useRef(null);

//   // When one video starts, pause the others
//   const handlePlay = (e) => {
//     gridRef.current
//       ?.querySelectorAll("video")
//       .forEach((v) => v !== e.target && v.pause());
//   };

//   return (
//     <section className="testimonials section-shell" id="testimonials">
//       <p className="eyebrow">Kind words</p>
//       <h2>What our clients say</h2>
//       <div className="video-grid" ref={gridRef}>
//         {videoTestimonials.map((t, i) => (
//           <figure className="video-card" key={i}>
//             <video
//               src={t.src}
//               poster={t.poster}
//               controls
//               playsInline
//               preload="metadata"
//               onPlay={handlePlay}
//             />
//             <figcaption>
//               <strong>{t.name}</strong>
//               <span>{t.role}</span>
//             </figcaption>
//           </figure>
//         ))}
//       </div>
//     </section>
//   );
// }


function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: services[0].title, date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = `JB Group enquiry from ${form.name}: ${form.service}`;

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Service: ${form.service}`,
      `Preferred date: ${form.date || "Not decided"}`,
      "",
      "Details:",
      form.message
    ].join("\n");

    const gmailUrl = new URL("https://mail.google.com/mail/");
    gmailUrl.searchParams.set("view", "cm");
    gmailUrl.searchParams.set("fs", "1");
    gmailUrl.searchParams.set("to", "rahul.janbandhu@gmail.com");
    gmailUrl.searchParams.set("su", subject);
    gmailUrl.searchParams.set("body", body);

    window.open(gmailUrl.toString(), "_blank");
    setSubmitted(true);
  }

  return (
    <section className="contact section-shell" id="contact">
      <div className="contact-copy">
        <p className="eyebrow">WORK WITH JB GROUP</p>
        <h2>Have a project<br />in mind?</h2>
        <p>An event, a campaign, a commercial or a launch: tell us what you need and we’ll take it from there.</p>
        <a className="contact-email" href="mailto:rahul.janbandhu@gmail.com"><Mail size={16} />rahul.janbandhu@gmail.com</a>
        {phoneNumbers.map((num) => (
          <a className="contact-email" href={`tel:+91${num}`} key={num}><Phone size={16} />+91 {num}</a>
        ))}
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Your name
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        </label>
        <label>
          Email address
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="email@gmail.com" required />
        </label>
        <div className="form-grid">
          <label>
            Service needed
            <select name="service" value={form.service} onChange={handleChange}>
              {services.map((s) => (
                <option key={s.slug}>{s.title}</option>
              ))}
              <option>Something else</option>
            </select>
          </label>
          <label>
            Preferred date
            <input type="date" name="date" value={form.date} onChange={handleChange} />
          </label>
        </div>
        <label>
          Tell us about your requirement
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="What you need, where, for how many people, budget..." rows="4" required />
        </label>
        <button className="button button-dark form-submit" type="submit">Send an enquiry <ArrowUpRight size={15} /></button>
        {submitted && <p className="form-note">Your email draft should open with your enquiry details. Please send it to complete your enquiry.</p>}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-shell">
      <a className="wordmark" href="#home"><img src="/images/jb_flogo.png" alt="JB Group logo" /></a>
      <span className="copyright">
        {/* {phoneNumbers.map((num, i) => (
          <React.Fragment key={num}>
            {i > 0 && " · "}
            <a href={`tel:+91${num}`}>+91 {num}</a>
          </React.Fragment>
        ))} */}
      </span>
      <span className="copyright">© {new Date().getFullYear()} JB Group · Made with <span className="footer-heart">&#9829;</span> in India</span>
    </footer>
  );
}

// Tiny hash router: "#/services/<slug>" opens a service page,
// any other hash ("#services", "#contact"...) shows the home page and scrolls there.
function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const serviceSlug = hash.startsWith("#/services/") ? hash.slice("#/services/".length) : null;

  useEffect(() => {
    if (serviceSlug) {
      window.scrollTo(0, 0);
      return;
    }
    // Scroll to the section, then once more after images above it have loaded and shifted the layout.
    const scrollToTarget = () => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
    };
    scrollToTarget();
    const timer = setTimeout(scrollToTarget, 400);
    return () => clearTimeout(timer);
  }, [hash, serviceSlug]);

  return (
    <>
      <Header />
      <main>
        {serviceSlug ? (
          <ServicePage slug={serviceSlug} />
        ) : (
          <>
            <Hero />
            <Intro />
            <Services />
            <Highlights />
            <AnchorSection />
            <Testimonials />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}