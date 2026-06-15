import React, { useState, useEffect, useRef } from "react";

/* ---------- Tooth logo ---------- */
const ToothLogo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill="#0ea5e9" d="M50 5C30 5 15 20 15 40c0 15 8 28 14 38 4 7 7 13 9 15 3 3 5-2 5-7 0-6 1-12 7-12s7 6 7 12c0 5 2 10 5 7 2-2 5-8 9-15 6-10 14-23 14-38C85 20 70 5 50 5z"/>
    <circle cx="38" cy="32" r="7" fill="#ffffff" opacity="0.85"/>
  </svg>
);

/* ---------- Scroll reveal wrapper ---------- */
const Reveal = ({ children, style = {} }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { setVisible(true); observer.unobserve(e.target); } }); },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transition: "opacity 0.7s ease, transform 0.7s ease", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", ...style }}>
      {children}
    </div>
  );
};

/* ---------- Data ---------- */
const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Locations", href: "#locations" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { icon: "🦷", title: "General Dentistry", desc: "Routine cleanings, exams, and preventive care to keep your smile healthy year-round." },
  { icon: "✨", title: "Cosmetic Dentistry", desc: "Veneers, whitening, and smile makeovers tailored to your goals and facial aesthetics." },
  { icon: "🦴", title: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth, including bone grafting." },
  { icon: "🧒", title: "Pediatric Dentistry", desc: "Gentle, kid-friendly care and sealants designed to make young patients feel at ease." },
  { icon: "📏", title: "Orthodontics & Invisalign", desc: "Traditional braces and clear aligners to straighten smiles at every age." },
  { icon: "😴", title: "Sleep Apnea & Laser", desc: "Advanced laser treatments and oral appliances for healthier sleep and recovery." },
];

const LOCATIONS = [
  { tag: "Location 1 · Adult & Specialty Care", name: "Upper East Smiles on 78th", address: "261 E. 78th St, 5th Floor, New York, NY 10075", note: "General Dentistry, Endodontics & Periodontics for all adult patients.", phone: "(646) 864-1808" },
  { tag: "Location 2 · Pediatric & Ortho", name: "Upper East Smiles on 2nd", address: "1502 2nd Avenue, New York, NY 10075", note: "Pediatric, Orthodontic, and General Dentistry patients welcome.", phone: "(646) 864-1808" },
];

const HOURS = [
  ["Monday", "9:00 am – 6:00 pm"],
  ["Tuesday", "9:00 am – 7:00 pm"],
  ["Wednesday", "9:00 am – 7:00 pm"],
  ["Thursday", "9:00 am – 7:00 pm"],
  ["Friday", "8:00 am – 6:00 pm"],
  ["Saturday", "9:00 am – 5:00 pm"],
  ["Sunday", "Closed"],
];

/* ---------- Styles object ---------- */
const S = {
  // Base
  root: { fontFamily: "'Manrope', 'Segoe UI', sans-serif", color: "#1e293b", background: "#fff", lineHeight: 1.6 },

  // Nav
  nav: { position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.93)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(15,23,42,0.1)" },
  navInner: { maxWidth: 1100, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  logo: { fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 18, textTransform: "uppercase", letterSpacing: "0.05em", color: "#0f172a", display: "flex", alignItems: "center", gap: 10, textDecoration: "none" },
  navLinks: { display: "flex", alignItems: "center", gap: 28 },
  navLink: { fontSize: 13, fontWeight: 600, color: "#0f172a", textDecoration: "none" },
  navCta: { background: "#0ea5e9", color: "#fff", fontWeight: 700, padding: "10px 22px", borderRadius: 100, fontSize: 13, textDecoration: "none", boxShadow: "0 4px 14px rgba(14,165,233,0.3)" },

  // Hero
  hero: { background: "#f0f9ff", padding: "80px 24px", overflow: "hidden" },
  heroInner: { maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" },
  badge: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#0369a1", background: "#e0f2fe", padding: "7px 16px", borderRadius: 100, marginBottom: 20 },
  badgeDot: { width: 7, height: 7, borderRadius: "50%", background: "#0ea5e9", flexShrink: 0 },
  h1: { fontFamily: "Georgia, serif", fontSize: 48, lineHeight: 1.1, fontWeight: 600, color: "#0f172a", marginBottom: 18 },
  heroP: { fontSize: 17, color: "#64748b", maxWidth: 420, marginBottom: 32 },
  heroBtns: { display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 44 },
  btnPrimary: { display: "inline-flex", alignItems: "center", gap: 8, background: "#0ea5e9", color: "#fff", fontWeight: 700, padding: "14px 30px", borderRadius: 100, fontSize: 13, textDecoration: "none", boxShadow: "0 8px 24px rgba(14,165,233,0.35)" },
  btnOutline: { display: "inline-flex", alignItems: "center", gap: 8, border: "2px solid #0f172a", color: "#0f172a", fontWeight: 700, padding: "13px 30px", borderRadius: 100, fontSize: 13, textDecoration: "none" },
  heroStats: { display: "flex", gap: 32 },
  statNum: { fontFamily: "Georgia, serif", fontSize: 30, color: "#0f172a", display: "block" },
  statLabel: { fontSize: 12, color: "#94a3b8" },
  heroImgWrap: { position: "relative" },
  heroImg: { background: "#fff", borderRadius: 16, boxShadow: "0 24px 64px rgba(15,23,42,0.18)", overflow: "hidden", transform: "rotate(2deg)" },
  heroImgEl: { width: "100%", height: 400, objectFit: "cover", display: "block" },
  heroFloatBadge: { position: "absolute", bottom: -20, left: -20, background: "#0f172a", color: "#fff", borderRadius: 16, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.25)" },
  heroFloatIcon: { width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 },

  // Section
  section: { padding: "80px 24px" },
  sectionInner: { maxWidth: 1100, margin: "0 auto" },
  sectionHead: { textAlign: "center", maxWidth: 640, margin: "0 auto 52px" },
  h2: { fontFamily: "Georgia, serif", fontSize: 36, color: "#0f172a", marginBottom: 10 },
  sectionP: { color: "#64748b", fontSize: 15 },

  // Services
  servicesGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 },
  serviceCard: { background: "#fff", border: "1px solid rgba(15,23,42,0.1)", borderRadius: 16, padding: 32, transition: "transform 0.3s, box-shadow 0.3s" },
  serviceIcon: { width: 52, height: 52, borderRadius: 14, background: "#e0f2fe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 18 },
  h3: { fontFamily: "Georgia, serif", fontSize: 19, color: "#0f172a", marginBottom: 8 },
  cardP: { fontSize: 13, color: "#64748b" },

  // About
  aboutBox: { background: "#0f172a", color: "#fff", borderRadius: 24, padding: 52, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" },
  aboutBadge: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#38bdf8", background: "rgba(14,165,233,0.15)", padding: "7px 16px", borderRadius: 100, marginBottom: 18 },
  aboutH2: { fontFamily: "Georgia, serif", fontSize: 34, color: "#fff", marginBottom: 14 },
  aboutP: { color: "#cbd5e1", fontSize: 15, marginBottom: 20 },
  aboutList: { display: "flex", flexDirection: "column", gap: 14, marginTop: 10 },
  aboutItem: { display: "flex", alignItems: "center", gap: 14, fontWeight: 600, fontSize: 13, color: "#fff" },
  aboutNum: { width: 32, height: 32, borderRadius: "50%", background: "rgba(14,165,233,0.2)", color: "#38bdf8", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif", fontSize: 13, flexShrink: 0 },
  aboutImg: { borderRadius: 16, overflow: "hidden", minHeight: 300 },
  aboutImgEl: { width: "100%", height: "100%", objectFit: "cover", minHeight: 300, display: "block" },

  // Locations
  locGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
  locCard: { background: "#fff", border: "1px solid rgba(15,23,42,0.1)", borderRadius: 16, padding: 32 },
  locTag: { display: "inline-block", fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#0369a1", background: "#e0f2fe", padding: "5px 12px", borderRadius: 100, marginBottom: 14 },
  locH3: { fontFamily: "Georgia, serif", fontSize: 20, color: "#0f172a", marginBottom: 6 },
  locAddr: { fontStyle: "normal", fontSize: 13, color: "#64748b", marginBottom: 6 },
  locNote: { fontSize: 13, color: "#64748b", marginBottom: 14 },
  locPhone: { color: "#0ea5e9", fontWeight: 700, fontSize: 13, textDecoration: "none" },

  // Hours + Testimonial
  bottomGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
  card: { background: "#fff", border: "1px solid rgba(15,23,42,0.1)", borderRadius: 16, padding: 36 },
  cardH3: { fontFamily: "Georgia, serif", fontSize: 20, color: "#0f172a", marginBottom: 20 },
  hourRow: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(15,23,42,0.08)", fontSize: 13 },
  hourDay: { fontWeight: 700, color: "#0f172a" },
  hourTime: { color: "#475569" },
  hourClosed: { color: "#0ea5e9", fontWeight: 700 },
  stars: { color: "#0ea5e9", fontSize: 20, marginBottom: 14 },
  quote: { fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 500, color: "#0f172a", lineHeight: 1.5, marginBottom: 20 },
  cite: { fontStyle: "normal", fontWeight: 700, fontSize: 13, color: "#0ea5e9" },

  // CTA
  ctaBox: { background: "linear-gradient(135deg, #0284c7 0%, #0f172a 100%)", borderRadius: 24, padding: "64px 48px", textAlign: "center", color: "#fff" },
  ctaH2: { fontFamily: "Georgia, serif", fontSize: 36, color: "#fff", marginBottom: 12 },
  ctaP: { color: "#cbd5e1", maxWidth: 480, margin: "0 auto 32px", fontSize: 15 },
  ctaBtns: { display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" },
  btnWa: { display: "inline-flex", alignItems: "center", gap: 8, background: "#0ea5e9", color: "#fff", fontWeight: 700, padding: "14px 30px", borderRadius: 100, fontSize: 13, textDecoration: "none", boxShadow: "0 8px 24px rgba(14,165,233,0.4)" },
  btnIg: { display: "inline-flex", alignItems: "center", gap: 8, border: "2px solid rgba(255,255,255,0.45)", color: "#fff", fontWeight: 700, padding: "13px 30px", borderRadius: 100, fontSize: 13, textDecoration: "none" },

  // Footer
  footer: { background: "#f0f9ff", padding: "56px 24px 28px" },
  footerInner: { maxWidth: 1100, margin: "0 auto" },
  footerGrid: { display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr", gap: 36, marginBottom: 40 },
  footerH4: { fontFamily: "Georgia, serif", fontSize: 15, color: "#0f172a", marginBottom: 16 },
  footerP: { fontSize: 13, color: "#64748b", marginBottom: 16 },
  footerUl: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 },
  footerLink: { fontSize: 13, color: "#64748b", textDecoration: "none" },
  socials: { display: "flex", gap: 10 },
  socialBtn: { width: 38, height: 38, borderRadius: "50%", background: "#fff", border: "1px solid rgba(15,23,42,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: "#0f172a", textDecoration: "none" },
  footerLocs: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 },
  footerLoc: { background: "#fff", border: "1px solid rgba(15,23,42,0.1)", borderRadius: 14, padding: 20 },
  footerLocH5: { fontFamily: "Georgia, serif", fontSize: 14, color: "#0f172a", margin: "8px 0 4px" },
  footerLocAddr: { fontStyle: "normal", fontSize: 12, color: "#64748b", marginBottom: 8 },
  footerBar: { borderTop: "1px solid rgba(15,23,42,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", fontSize: 12, color: "#94a3b8" },

  // Float
  floatCtas: { position: "fixed", bottom: 24, right: 24, zIndex: 999, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" },
  floatBtn: { width: 52, height: 52, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 6px 20px rgba(0,0,0,0.2)", textDecoration: "none" },
  floatWa: { background: "#0ea5e9", boxShadow: "0 6px 20px rgba(14,165,233,0.4)" },
  floatCall: { background: "#0f172a" },
};

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={S.root}>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulseRing {
          0% { box-shadow: 0 0 0 0 rgba(14,165,233,0.5); }
          70% { box-shadow: 0 0 0 14px rgba(14,165,233,0); }
          100% { box-shadow: 0 0 0 0 rgba(14,165,233,0); }
        }
        .ues-pulse { animation: pulseRing 2.5s infinite; }
        .ues-service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(15,23,42,0.12); border-color: transparent !important; }
        .ues-loc-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(15,23,42,0.12); }
        .ues-nav-link:hover { color: #0ea5e9 !important; }
        .ues-footer-link:hover { color: #0ea5e9 !important; }
        @media (max-width: 768px) {
          .ues-hero-inner { grid-template-columns: 1fr !important; }
          .ues-services-grid { grid-template-columns: 1fr !important; }
          .ues-about-box { grid-template-columns: 1fr !important; padding: 32px !important; }
          .ues-loc-grid { grid-template-columns: 1fr !important; }
          .ues-bottom-grid { grid-template-columns: 1fr !important; }
          .ues-footer-grid { grid-template-columns: 1fr 1fr !important; }
          .ues-footer-locs { grid-template-columns: 1fr !important; }
          .ues-nav-links { display: none !important; }
          .ues-hero-img-wrap { order: -1; }
          .ues-h1 { font-size: 34px !important; }
        }
      `}</style>

      {/* ── HEADER ── */}
      <header style={S.nav}>
        <nav style={S.navInner}>
          <a href="#top" style={S.logo}>
            <ToothLogo size={36} />
            UPPER EAST <span style={{ color: "#0ea5e9" }}>SMILES</span>
          </a>
          <div className="ues-nav-links" style={S.navLinks}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="ues-nav-link" style={S.navLink}>{l.label}</a>
            ))}
            <a href="#contact" style={S.navCta}>Book a Visit</a>
          </div>
        </nav>
      </header>

      {/* ── HERO ── */}
      <section id="top" style={S.hero}>
        <div className="ues-hero-inner" style={S.heroInner}>
          <div>
            <div style={S.badge}><span style={S.badgeDot}></span>Two Locations · Upper East Side, NY</div>
            <h1 className="ues-h1" style={S.h1}>
              Comprehensive dental care,{" "}
              <em style={{ fontStyle: "italic", color: "#0ea5e9", fontWeight: 500 }}>made simple</em> &amp; comfortable.
            </h1>
            <p style={S.heroP}>
              From general dentistry to orthodontics, implants, and pediatric care — our interdisciplinary team treats every patient under one trusted roof.
            </p>
            <div style={S.heroBtns}>
              <a href="#contact" style={S.btnPrimary}>📞 Book an Appointment</a>
              <a href="#services" style={S.btnOutline}>Explore Services</a>
            </div>
            <div style={S.heroStats}>
              <div><strong style={S.statNum}>2</strong><span style={S.statLabel}>NYC Locations</span></div>
              <div><strong style={S.statNum}>6+</strong><span style={S.statLabel}>Dental Specialties</span></div>
              <div><strong style={S.statNum}>All Ages</strong><span style={S.statLabel}>Pediatric to Adult</span></div>
            </div>
          </div>
          <div className="ues-hero-img-wrap" style={S.heroImgWrap}>
            <div style={S.heroImg}>
              <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop" alt="Modern dental clinic interior" style={S.heroImgEl} />
            </div>
            <div style={S.heroFloatBadge}>
              <div style={S.heroFloatIcon}>😊</div>
              <div>
                <strong style={{ fontFamily: "Georgia, serif", fontSize: 17, display: "block" }}>5.0 Rating</strong>
                <span style={{ fontSize: 11, opacity: 0.75 }}>Loved by our patients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={S.section}>
        <div style={S.sectionInner}>
          <Reveal style={S.sectionHead}>
            <div style={S.badge}><span style={S.badgeDot}></span>What We Offer</div>
            <h2 style={S.h2}>ADA-recognized specialties, all in one practice</h2>
            <p style={S.sectionP}>Our interdisciplinary model means your treatment plan is built by a team of specialists — not handed off between offices.</p>
          </Reveal>
          <div className="ues-services-grid" style={S.servicesGrid}>
            {SERVICES.map((s) => (
              <Reveal key={s.title}>
                <div className="ues-service-card" style={S.serviceCard}>
                  <div style={S.serviceIcon}>{s.icon}</div>
                  <h3 style={S.h3}>{s.title}</h3>
                  <p style={S.cardP}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ ...S.section, paddingTop: 0 }}>
        <div style={S.sectionInner}>
          <Reveal>
            <div className="ues-about-box" style={S.aboutBox}>
              <div>
                <div style={S.aboutBadge}><span style={{ ...S.badgeDot, background: "#38bdf8" }}></span>Our Approach</div>
                <h2 style={S.aboutH2}>An interdisciplinary model built around you</h2>
                <p style={S.aboutP}>Our highly educated general dentists and specialists work together — formulating a treatment plan that's unique to each patient, without referrals to outside offices.</p>
                <div style={S.aboutList}>
                  <div style={S.aboutItem}><span style={S.aboutNum}>01</span>One team, every specialty under one roof</div>
                  <div style={S.aboutItem}><span style={S.aboutNum}>02</span>Personalized treatment plans for all ages</div>
                  <div style={S.aboutItem}><span style={S.aboutNum}>03</span>Comfortable, stress-free environment</div>
                </div>
              </div>
              <div style={S.aboutImg}>
                <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=900&auto=format&fit=crop" alt="Dentist examining patient" style={S.aboutImgEl} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── LOCATIONS ── */}
      <section id="locations" style={S.section}>
        <div style={S.sectionInner}>
          <Reveal style={S.sectionHead}>
            <div style={S.badge}><span style={S.badgeDot}></span>Visit Us</div>
            <h2 style={S.h2}>Two convenient Upper East Side locations</h2>
            <p style={S.sectionP}>Choose the office that fits your care needs — both are just minutes apart.</p>
          </Reveal>
          <div className="ues-loc-grid" style={S.locGrid}>
            {LOCATIONS.map((loc) => (
              <Reveal key={loc.name}>
                <div className="ues-loc-card" style={S.locCard}>
                  <span style={S.locTag}>{loc.tag}</span>
                  <h3 style={S.locH3}>📍 {loc.name}</h3>
                  <address style={S.locAddr}>{loc.address}</address>
                  <p style={S.locNote}>{loc.note}</p>
                  <a href={`tel:${loc.phone.replace(/[^\d+]/g, "")}`} style={S.locPhone}>{loc.phone} →</a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOURS + TESTIMONIAL ── */}
      <section id="testimonials" style={{ ...S.section, paddingTop: 0 }}>
        <div style={S.sectionInner}>
          <div className="ues-bottom-grid" style={S.bottomGrid}>
            <Reveal>
              <div style={S.card}>
                <h3 style={S.cardH3}>🕒 Hours of Operation</h3>
                {HOURS.map(([day, time], i) => (
                  <div key={day} style={{ ...S.hourRow, borderBottom: i === HOURS.length - 1 ? "none" : "1px solid rgba(15,23,42,0.08)" }}>
                    <span style={S.hourDay}>{day}</span>
                    <span style={time === "Closed" ? S.hourClosed : S.hourTime}>{time}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div style={{ ...S.card, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <h3 style={S.cardH3}>What Our Patients Say</h3>
                  <div style={S.stars}>★★★★★</div>
                  <blockquote style={S.quote}>"Dr. Chung, with his great knowledge and soft touch, has given me and my family more reasons to smile."</blockquote>
                </div>
                <cite style={S.cite}>— Joy L., Patient</cite>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" style={{ ...S.section, paddingTop: 0 }}>
        <div style={S.sectionInner}>
          <Reveal>
            <div style={S.ctaBox}>
              <h2 style={S.ctaH2}>Ready to start your smile journey?</h2>
              <p style={S.ctaP}>Reach out via WhatsApp, social media, or visit us in person — our team is ready to welcome you and your family.</p>
              <div style={S.ctaBtns}>
                <a href="https://wa.me/16468641808" target="_blank" rel="noopener noreferrer" style={S.btnWa}>💬 Message on WhatsApp</a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" style={S.btnIg}>Follow on Instagram</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={S.footer}>
        <div style={S.footerInner}>
          <div className="ues-footer-grid" style={S.footerGrid}>
            <div>
              <a href="#top" style={{ ...S.logo, marginBottom: 12, display: "inline-flex" }}>
                <ToothLogo size={34} />
                UPPER EAST <span style={{ color: "#0ea5e9" }}>SMILES</span>
              </a>
              <p style={S.footerP}>Comprehensive, interdisciplinary dental care for patients of all ages on New York's Upper East Side.</p>
              <div style={S.socials}>
                {[["📷", "https://www.instagram.com/", "Instagram"], ["📘", "https://www.facebook.com/", "Facebook"], ["🐦", "https://twitter.com/", "Twitter"], ["💬", "https://wa.me/16468641808", "WhatsApp"]].map(([icon, href, label]) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={S.socialBtn}>{icon}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={S.footerH4}>Explore</h4>
              <ul style={S.footerUl}>
                {[["Services", "#services"], ["Our Approach", "#about"], ["Locations", "#locations"], ["Reviews", "#testimonials"]].map(([label, href]) => (
                  <li key={href}><a href={href} className="ues-footer-link" style={S.footerLink}>{label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={S.footerH4}>Specialties</h4>
              <ul style={S.footerUl}>
                {["Cosmetic Dentistry", "Dental Implants", "Orthodontics", "Pediatric Dentistry"].map((s) => (
                  <li key={s}><a href="#services" className="ues-footer-link" style={S.footerLink}>{s}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={S.footerH4}>Get in Touch</h4>
              <ul style={S.footerUl}>
                <li><a href="tel:+16468641808" className="ues-footer-link" style={S.footerLink}>📞 (646) 864-1808</a></li>
                <li><a href="#locations" className="ues-footer-link" style={S.footerLink}>📍 Two locations on the Upper East Side</a></li>
              </ul>
            </div>
          </div>

          <div className="ues-footer-locs" style={S.footerLocs}>
            {LOCATIONS.map((loc) => (
              <div key={loc.name} style={S.footerLoc}>
                <span style={S.locTag}>{loc.tag}</span>
                <h5 style={S.footerLocH5}>{loc.name}</h5>
                <address style={S.footerLocAddr}>{loc.address}</address>
                <a href={`tel:${loc.phone.replace(/[^\d+]/g, "")}`} style={S.locPhone}>📞 {loc.phone}</a>
              </div>
            ))}
          </div>

          <div style={S.footerBar}>
            <span>© 2026 Upper East Smiles. Demo landing page concept.</span>
            <a href="#top" style={{ color: "#94a3b8", textDecoration: "none" }}>Back to top ↑</a>
          </div>
        </div>
      </footer>

      {/* ── FLOATING CTAs ── */}
      <div style={S.floatCtas}>
        <a href="https://wa.me/16468641808" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="ues-pulse" style={{ ...S.floatBtn, ...S.floatWa }}>💬</a>
        <a href="tel:+16468641808" aria-label="Call" style={{ ...S.floatBtn, ...S.floatCall }}>📞</a>
      </div>
    </div>
  );
}