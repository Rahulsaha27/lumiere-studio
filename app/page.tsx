"use client";
import { useEffect, useRef, useState } from "react";

const works = [
  {
    cat: "Identity & Brand", name: "Solstice Atelier", bg: "work-bg-1",
    svg: (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="80" stroke="#c8a96e" strokeWidth="0.5"/>
        <circle cx="100" cy="100" r="50" stroke="#c8a96e" strokeWidth="0.5"/>
        <circle cx="100" cy="100" r="20" fill="rgba(200,169,110,0.15)" stroke="#c8a96e" strokeWidth="0.5"/>
        <line x1="20" y1="100" x2="180" y2="100" stroke="#c8a96e" strokeWidth="0.5"/>
        <line x1="100" y1="20" x2="100" y2="180" stroke="#c8a96e" strokeWidth="0.5"/>
        <line x1="43" y1="43" x2="157" y2="157" stroke="#c8a96e" strokeWidth="0.3"/>
        <line x1="157" y1="43" x2="43" y2="157" stroke="#c8a96e" strokeWidth="0.3"/>
      </svg>
    ),
  },
  {
    cat: "Editorial", name: "Vague Magazine", bg: "work-bg-2",
    svg: (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="30" width="140" height="140" stroke="#7aa8c8" strokeWidth="0.5"/>
        <rect x="50" y="50" width="100" height="100" stroke="#7aa8c8" strokeWidth="0.5" opacity="0.5"/>
        <rect x="70" y="70" width="60" height="60" fill="rgba(122,168,200,0.1)" stroke="#7aa8c8" strokeWidth="0.5"/>
        <line x1="30" y1="30" x2="170" y2="170" stroke="#7aa8c8" strokeWidth="0.3"/>
        <line x1="170" y1="30" x2="30" y2="170" stroke="#7aa8c8" strokeWidth="0.3"/>
      </svg>
    ),
  },
  {
    cat: "Film & Motion", name: "Ember Collective", bg: "work-bg-3",
    svg: (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="100,20 185,70 185,130 100,180 15,130 15,70" stroke="#c87a5a" strokeWidth="0.5"/>
        <polygon points="100,45 162,78 162,122 100,155 38,122 38,78" stroke="#c87a5a" strokeWidth="0.5" opacity="0.6"/>
        <polygon points="100,70 140,87 140,113 100,130 60,113 60,87" fill="rgba(200,122,90,0.1)" stroke="#c87a5a" strokeWidth="0.5"/>
      </svg>
    ),
  },
  {
    cat: "Installation", name: "Verdant Forms", bg: "work-bg-4",
    svg: (
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="100" rx="80" ry="40" stroke="#7ac87a" strokeWidth="0.5"/>
        <ellipse cx="100" cy="100" rx="40" ry="80" stroke="#7ac87a" strokeWidth="0.5"/>
        <ellipse cx="100" cy="100" rx="70" ry="70" stroke="#7ac87a" strokeWidth="0.3" opacity="0.4"/>
        <circle cx="100" cy="100" r="8" fill="rgba(122,200,122,0.2)" stroke="#7ac87a" strokeWidth="0.5"/>
      </svg>
    ),
  },
];

const marqueeItems = [
  "Visual Identity","Editorial Design","Motion Graphics","Art Direction",
  "Brand Strategy","Installation Art","Photography","Typography","Spatial Design",
  "Visual Identity","Editorial Design","Motion Graphics","Art Direction",
  "Brand Strategy","Installation Art","Photography","Typography","Spatial Design",
];

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).classList.add("revealed");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef   = useRef<HTMLDivElement>(null);
  const orbRef    = useRef<HTMLDivElement>(null);
  const navRef    = useRef<HTMLElement>(null);
  const statsRef  = useRef<HTMLDivElement>(null);
  const ctaBtnRef = useRef<HTMLAnchorElement>(null);
  const [pageReady, setPageReady] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const t = setTimeout(() => setPageReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    const ring   = ringRef.current;
    if (!cursor || !ring) return;
    let rx = 0, ry = 0, rafId: number;
    const onMove = (e: MouseEvent) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top  = e.clientY + "px";
    };
    const tick = () => {
      const cx = parseFloat(cursor.style.left) || 0;
      const cy = parseFloat(cursor.style.top)  || 0;
      rx += (cx - rx) * 0.1;
      ry += (cy - ry) * 0.1;
      ring.style.left = rx + "px";
      ring.style.top  = ry + "px";
      rafId = requestAnimationFrame(tick);
    };
    const grow = () => { cursor.classList.add("cursor--hover"); ring.classList.add("cursor--hover"); };
    const shrink = () => { cursor.classList.remove("cursor--hover"); ring.classList.remove("cursor--hover"); };
    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a,button").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });
    rafId = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(rafId); };
  }, []);

  // Parallax orb
  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;
    const onScroll = () => {
      orb.style.transform = `translate(-50%, calc(-50% + ${window.scrollY * 0.28}px))`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Nav on scroll
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("nav--scrolled", window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animated counters
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const targets = [200, 40, 12];
    const suffixes = ["+", "+", ""];
    const spans = el.querySelectorAll<HTMLElement>(".stat-num");
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      spans.forEach((span, i) => {
        const end = targets[i];
        const suf = suffixes[i];
        const dur = 1600;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - p, 4);
          span.textContent = Math.floor(ease * end) + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
      io.disconnect();
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Magnetic CTA
  useEffect(() => {
    const btn = ctaBtnRef.current;
    if (!btn) return;
    const onMove = (e: MouseEvent) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
      const dy = (e.clientY - (r.top  + r.height / 2)) * 0.35;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const onLeave = () => { btn.style.transform = ""; };
    btn.addEventListener("mousemove", onMove);
    btn.addEventListener("mouseleave", onLeave);
    return () => { btn.removeEventListener("mousemove", onMove); btn.removeEventListener("mouseleave", onLeave); };
  }, []);

  return (
    <>
      <div className={`curtain ${pageReady ? "curtain--gone" : ""}`}/>
      <div className="cursor" ref={cursorRef}/>
      <div className="cursor-ring" ref={ringRef}/>

      <nav ref={navRef}>
        <div className="nav-logo">Lumi<span>è</span>re</div>
        <ul className="nav-links">
          {["Work","Studio","Process","Contact"].map((item) => (
            <li key={item}><a href="#">{item}</a></li>
          ))}
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <p className="hero-eyebrow animate-fade-up delay-1">Est. 2016 — Paris & New York</p>
          <h1 className="hero-title animate-fade-up delay-2">
            Where<br/>
            <span className="gold-line">art breathes</span>
            Free
          </h1>
          <p className="hero-desc animate-fade-up delay-3">
            We craft visual experiences that linger—branding, editorial, film,
            and installation work for those who believe aesthetics are never incidental.
          </p>
          <div className="hero-cta animate-fade-up delay-4">
            <a href="#" className="btn-primary">View Our Work</a>
            <a href="#" className="btn-ghost">Our Story</a>
          </div>
        </div>

        <div className="hero-right animate-fade-in delay-3">
          <div className="hero-image-frame">
            <div className="hero-orb" ref={orbRef}>
              <div className="hero-orb-inner"/>
              <div className="hero-orb-ring"/>
            </div>
            <div className="hero-year">2026</div>
            {[...Array(7)].map((_, i) => (
              <div key={i} className={`particle particle-${i+1}`}/>
            ))}
          </div>
        </div>

        <div className="hero-scroll-hint animate-fade-up delay-5">
          <div className="scroll-line"/>
          <span>Scroll</span>
        </div>
      </section>

      <div className="marquee-bar">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              {item}<span className="marquee-dot"/>
            </span>
          ))}
        </div>
      </div>

      <section className="works">
        <div className="section-header" data-reveal>
          <div>
            <p className="section-label">Selected Works</p>
            <h2 className="section-title">Craft &amp; <em>Vision</em></h2>
          </div>
          <a href="#" className="section-link">All Projects →</a>
        </div>
        <div className="works-grid">
          {works.map((work, i) => (
            <div className="work-card" key={i} data-reveal style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="work-thumb">
                <div className={`work-bg ${work.bg}`}/>
                <div className="work-abstract">{work.svg}</div>
                <div className="work-overlay">
                  <p style={{ fontSize:"0.7rem", letterSpacing:"0.2em", color:"var(--gold)" }}>View Project →</p>
                </div>
              </div>
              <div className="work-meta">
                <p className="work-cat">{work.cat}</p>
                <p className="work-name">{work.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="studio">
        <div className="studio-visual" data-reveal>
          <div className="studio-box studio-box-2"/>
          <div className="studio-box studio-box-1">
            <div className="studio-number">12</div>
            <div className="studio-stat-row" ref={statsRef}>
              {[
                { num: "200+", label: "Projects" },
                { num: "40+",  label: "Clients"  },
                { num: "12",   label: "Awards"   },
              ].map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="studio-content" data-reveal>
          <p className="section-label">The Studio</p>
          <h2 className="section-title">A practice built<br/>on <em>intention</em></h2>
          <div className="gold-divider"/>
          <p className="studio-body">
            Lumière is an independent creative studio founded on the conviction
            that <strong>great design is a form of empathy</strong>. We work with
            artists, institutions, and forward-thinking brands to build visual
            languages that carry meaning across every medium.
          </p>
          <div className="studio-disciplines">
            {["Brand Identity","Art Direction","Editorial","Motion","Spatial","Photography"].map((d) => (
              <span className="discipline-tag" key={d}>{d}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial-section" data-reveal>
        <p className="testimonial-quote">
          Working with Lumière fundamentally changed how we think about
          our visual language—they don&apos;t design for you, they design with you.
        </p>
        <p className="testimonial-author">— Isabelle M., Creative Director, Maison Aube</p>
      </section>

      <section className="cta-section" data-reveal>
        <h2 className="cta-title">
          <span>Ready to create something</span>
          Unforgettable
        </h2>
        <p className="cta-sub">Let&apos;s talk about your next project.</p>
        <a href="mailto:hello@lumiere.studio" className="btn-primary btn-cta-large" ref={ctaBtnRef}>
          Begin a Conversation
        </a>
      </section>

      <footer>
        <div className="footer-logo">Lumière Studio</div>
        <p className="footer-copy">© 2026 Lumière Studio. All rights reserved.</p>
        <ul className="footer-links">
          {["Instagram","Behance","LinkedIn"].map((l) => (
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
      </footer>
    </>
  );
}
