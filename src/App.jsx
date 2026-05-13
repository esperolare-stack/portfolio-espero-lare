import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["À propos", "Compétences", "Projets", "Contact"];

const SKILLS = {
  "Langages": ["HTML", "CSS", "PHP", "JavaScript", "Python", "Java (Swing)", "Dart"],
  "Bases de données": ["MySQL", "Firebase", "Oracle"],
  "Frameworks & Outils": ["Laravel", "React", "Flutter", "Bootstrap", "WordPress"],
  "Design & Bureautique": ["Figma", "Canva", "Word", "Excel", "PowerPoint"],
};

const PROJECTS = [
  {
    title: "ZiakFood",
    year: "2025",
    desc: "Application web de commande de repas en ligne conçue pour simplifier la commande et le paiement. Interface React responsive, backend Laravel, gestion des menus, suivi des commandes et tableau de bord pour le restaurant.",
    tags: ["React", "Laravel", "Tailwind CSS", "MySQL"],
    color: "#f97316",
  },
  {
    title: "Gestion de Bibliothèque",
    year: "2025",
    desc: "Système de gestion de bibliothèque pour les étudiants et le personnel, avec emprunts, retours, réservations et profils utilisateurs. Authentification sécurisée, rôles et recherche avancée.",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    color: "#7c3aed",
  },
  {
    title: "Site WordPress École",
    year: "2025",
    desc: "Site institutionnel moderne pour une école, conçu sur WordPress avec pages d'accueil, actualités, équipe et contact. Design responsive, contenus faciles à mettre à jour et optimisation pour la visibilité.",
    tags: ["WordPress", "CSS", "Design"],
    color: "#06b6d4",
  },
  {
    title: "Application Quincaillerie",
    year: "2024",
    desc: "Application desktop Java Swing pour gérer stocks, ventes, facturation et utilisateurs dans une quincaillerie. Base MySQL, interface simple et rapports de suivi pour améliorer l'organisation.",
    tags: ["Java", "Swing", "MySQL"],
    color: "#10b981",
  },
];

const EXPERIENCES = [
  {
    company: "Technologie Réseaux Télécom (TRT)",
    location: "Lomé",
    period: "Mai – Septembre 2025",
    tasks: [
      "Maintenance Informatique et Réseau",
      "Sertissage MIKROTIK (Hotspot, Wifi zone, accès distant)",
      "Mise en réseau Fibre Optique (Étude et Réalisation)",
      "Contrôle d'accès Vidéo, Surveillance, Automatisation de porte, Alarme",
    ],
    color: "#f97316",
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("À propos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState({});
  const [imageError, setImageError] = useState(false);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible((v) => ({ ...v, [e.target.id]: true }));
            setActiveSection(e.target.dataset.nav || activeSection);
          }
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll("[data-nav]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const sectionAnimation = (id) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0)" : "translateY(20px)",
    transition: "opacity .8s ease, transform .8s ease",
  });

  return (
    <div style={{ background: "#09090f", color: "#f0efe8", fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}>
      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(9,9,15,0.85)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 2rem", display: "flex", alignItems: "center",
        justifyContent: "space-between", height: "64px",
      }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-.02em", color: "#f0efe8" }}>
          LARE ESPERO
        </span>
        {/* Desktop links */}
        <div style={{ display: "flex", gap: "2rem" }} className="desktop-nav">
          {NAV_LINKS.map((l) => {
            const id = l.toLowerCase().replace(/\s/g, "-").replace("à", "a");
            return (
              <button key={l} onClick={() => scrollTo(id)} style={{
                background: "none", border: "none", color: activeSection === l ? "#7c3aed" : "#888",
                fontFamily: "'DM Sans', sans-serif", fontSize: ".9rem", cursor: "pointer",
                transition: "color .2s", fontWeight: activeSection === l ? 500 : 400,
              }}>{l}</button>
            );
          })}
        </div>
        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "none", color: "#f0efe8",
          fontSize: "1.5rem", cursor: "pointer",
        }} className="hamburger">☰</button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", top: "64px", left: 0, right: 0, zIndex: 99,
          background: "#13131a", borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex", flexDirection: "column", padding: "1rem",
        }}>
          {NAV_LINKS.map((l) => {
            const id = l.toLowerCase().replace(/\s/g, "-").replace("à", "a");
            return (
              <button key={l} onClick={() => scrollTo(id)} style={{
                background: "none", border: "none", color: "#f0efe8",
                fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", padding: "12px 0",
                textAlign: "left", cursor: "pointer", borderBottom: "1px solid rgba(255,255,255,0.05)",
              }}>{l}</button>
            );
          })}
        </div>
      )}

      {/* HERO */}
      <section id="a-propos" data-nav="À propos" style={{
        ...sectionAnimation("a-propos"),
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: "6rem 3rem 4rem",
        position: "relative", overflow: "hidden", maxWidth: "1000px", margin: "0 auto",
      }}>
        {/* BG blobs */}
        <div style={{ position: "absolute", top: "10%", right: "-10%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(124,58,237,.2) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", left: "-5%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(249,115,22,.15) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem", flexWrap: "wrap" }}>
          {/* Avatar */}
          <div style={{
            width: "130px", height: "130px", borderRadius: "50%", flexShrink: 0,
            background: "linear-gradient(135deg, #7c3aed, #f97316)",
            padding: "3px", boxShadow: "0 0 40px rgba(124,58,237,.4)",
            animation: "float 7s ease-in-out infinite",
          }}>
            <div style={{
              width: "100%", height: "100%", borderRadius: "50%",
              background: "#13131a", overflow: "hidden",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {!imageError ? (
                <img
                  src="/photo.jpeg"
                  alt="Photo de LARE"
                  onError={() => setImageError(true)}
                  style={{
                    width: "100%", height: "100%", objectFit: "cover",
                    display: "block",
                  }}
                />
              ) : (
                <div style={{
                  width: "100%", height: "100%", display: "flex", alignItems: "center",
                  justifyContent: "center", color: "#f0efe8",
                }} />
              )}
            </div>
          </div>

          <div>
            <div style={{
              display: "inline-block", fontSize: "11px", letterSpacing: ".18em", textTransform: "uppercase",
              color: "#06b6d4", border: "1px solid rgba(6,182,212,.3)", padding: "5px 14px",
              borderRadius: "100px", marginBottom: "1rem", fontFamily: "'DM Sans', sans-serif",
            }}>Disponible · Lomé, Togo</div>
            <h1 style={{
              fontFamily: "'Syne', sans-serif", fontSize: "clamp(2.2rem,6vw,4rem)",
              fontWeight: 800, lineHeight: 1.05, letterSpacing: "-.03em", marginBottom: ".5rem", color: "#f0efe8"
            }}>
              LARE PAK-YENDU<br />
              ESPERO
            </h1>
            <p style={{ fontSize: "1rem", color: "#888", marginBottom: ".25rem" }}>
              Étudiant en Licence 3 Informatique · <span style={{ color: "#7c3aed" }}>UCAO-UUT</span>
            </p>
          </div>
        </div>

        <p style={{ fontSize: "1.05rem", color: "#a0a0b0", lineHeight: 1.8, maxWidth: "620px", margin: "2rem 0" }}>
          Passionné par le développement d'applications et les nouvelles technologies, je conçois des expériences numériques claires, performantes et adaptées aux besoins des utilisateurs. Je suis attentif à l'ergonomie, à la fluidité et à la qualité du code pour livrer des solutions fiables et faciles à maintenir.
        </p>
        <p style={{ fontSize: "1.05rem", color: "#a0a0b0", lineHeight: 1.8, maxWidth: "620px", marginBottom: "2rem" }}>
          Mon parcours combine des projets web, des applications métier et des interfaces sur mesure. J'aime transformer des idées concrètes en produits fonctionnels avec rigueur, curiosité et une attention particulière au rendu visuel et à l'expérience utilisateur.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button onClick={() => scrollTo("projets")} style={{
            background: "linear-gradient(135deg, #7c3aed, #9333ea)", color: "#fff",
            padding: "13px 26px", borderRadius: "10px", border: "none",
            fontFamily: "'DM Sans', sans-serif", fontSize: ".95rem", fontWeight: 500,
            cursor: "pointer", transition: ".2s",
          }}
            onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.target.style.transform = "translateY(0)"}
          >Voir mes projets</button>
          <button onClick={() => scrollTo("contact")} style={{
            background: "transparent", color: "#f0efe8", padding: "13px 26px",
            borderRadius: "10px", border: "1px solid rgba(255,255,255,.15)",
            fontFamily: "'DM Sans', sans-serif", fontSize: ".95rem", cursor: "pointer", transition: ".2s",
          }}
            onMouseEnter={e => e.target.style.background = "rgba(255,255,255,.06)"}
            onMouseLeave={e => e.target.style.background = "transparent"}
          >Me contacter</button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: "2rem", marginTop: "3rem", flexWrap: "wrap" }}>
          {[["3+", "ans de formation"], ["4+", "projets réalisés"], ["7+", "technologies"]].map(([n, l]) => (
            <div key={n}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 800, color: "#7c3aed" }}>{n}</div>
              <div style={{ fontSize: ".8rem", color: "#666", textTransform: "uppercase", letterSpacing: ".1em" }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="competences" data-nav="Compétences" style={{ ...sectionAnimation("competences"), padding: "5rem 3rem", maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", color: "#f97316", marginBottom: ".5rem" }}>Mes outils</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem,4vw,2.5rem)", fontWeight: 700, marginBottom: "3rem", letterSpacing: "-.02em" }}>Compétences techniques</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} style={{
              background: "#13131a", borderRadius: "16px", padding: "1.5rem",
              border: "1px solid rgba(255,255,255,.06)", transition: ".3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.border = "1px solid rgba(124,58,237,.3)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: ".75rem", letterSpacing: ".15em", textTransform: "uppercase", color: "#7c3aed", marginBottom: "1rem" }}>{cat}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {items.map((s) => (
                  <span key={s} style={{
                    fontSize: ".8rem", padding: "5px 12px", borderRadius: "100px",
                    background: "rgba(255,255,255,.05)", color: "#c0bfd8", border: "1px solid rgba(255,255,255,.08)",
                  }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projets" data-nav="Projets" style={{ ...sectionAnimation("projets"), padding: "5rem 3rem", maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", color: "#06b6d4", marginBottom: ".5rem" }}>Ce que j'ai construit</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem,4vw,2.5rem)", fontWeight: 700, marginBottom: "3rem", letterSpacing: "-.02em" }}>Projets</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {PROJECTS.map((p) => (
            <div key={p.title} style={{
              background: "#13131a", borderRadius: "16px", padding: "1.75rem",
              border: "1px solid rgba(255,255,255,.06)", transition: ".3s", position: "relative", overflow: "hidden",
            }}
              onMouseEnter={e => { e.currentTarget.style.border = `1px solid ${p.color}44`; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "3px",
                background: `linear-gradient(90deg, ${p.color}, transparent)`,
              }} />
              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", marginBottom: "1rem" }}>
                <span style={{ fontSize: ".75rem", color: "#555", fontFamily: "'DM Sans', sans-serif" }}>{p.year}</span>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.15rem", fontWeight: 700, marginBottom: ".75rem", color: p.color }}>{p.title}</h3>
              <p style={{ fontSize: ".88rem", color: "#888", lineHeight: 1.7, marginBottom: "1.25rem" }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {p.tags.map((t) => (
                  <span key={t} style={{
                    fontSize: ".75rem", padding: "4px 10px", borderRadius: "100px",
                    background: `${p.color}18`, color: p.color, border: `1px solid ${p.color}30`,
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div style={{ marginTop: "4rem" }}>
          <div style={{ fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", color: "#f97316", marginBottom: ".5rem" }}>Terrain</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.8rem", fontWeight: 700, marginBottom: "2rem", letterSpacing: "-.02em" }}>Expérience professionnelle</h2>
          {EXPERIENCES.map((e) => (
            <div key={e.company} style={{
              background: "#13131a", borderRadius: "16px", padding: "2rem",
              border: "1px solid rgba(249,115,22,.2)", borderLeft: "3px solid #f97316",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "1rem" }}>
                <div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#f97316" }}>{e.company}</h3>
                  <p style={{ fontSize: ".85rem", color: "#666" }}>{e.location}</p>
                </div>
                <span style={{
                  fontSize: ".8rem", padding: "5px 14px", borderRadius: "100px",
                  background: "rgba(249,115,22,.12)", color: "#f97316", border: "1px solid rgba(249,115,22,.2)",
                  height: "fit-content",
                }}>{e.period}</span>
              </div>
              <ul style={{ paddingLeft: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
                {e.tasks.map((t) => (
                  <li key={t} style={{ fontSize: ".92rem", color: "#c0c0c8", lineHeight: 1.7 }}>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" data-nav="Contact" style={{ ...sectionAnimation("contact"), padding: "5rem 3rem 8rem", maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", color: "#7c3aed", marginBottom: ".5rem" }}>Travaillons ensemble</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(1.8rem,4vw,2.5rem)", fontWeight: 700, marginBottom: "1rem", letterSpacing: "-.02em" }}>Contact</h2>
        <p style={{ color: "#888", marginBottom: "3rem", maxWidth: "480px", lineHeight: 1.7 }}>
          Ouvert aux opportunités de stage, de collaboration sur des projets ou de formation. N'hésitez pas à me contacter !
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
          {[
            { label: "Email", value: "esperolare@gmail.com", link: "mailto:esperolare@gmail.com", color: "#7c3aed" },
            { label: "Téléphone", value: "+228 70033822", link: "tel:+22870033822", color: "#f97316" },
            { label: "Localisation", value: "Zanguera, Lomé – Togo", link: null, color: "#06b6d4" },
          ].map((c) => (
            <div key={c.label} style={{
              background: "#13131a", borderRadius: "14px", padding: "1.5rem",
              border: "1px solid rgba(255,255,255,.06)", transition: ".3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.border = `1px solid ${c.color}44`; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: ".75rem", color: c.color, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: ".5rem" }}>{c.label}</div>
              {c.link ? (
                <a href={c.link} style={{ fontSize: ".9rem", color: "#f0efe8", textDecoration: "none" }}>{c.value}</a>
              ) : (
                <p style={{ fontSize: ".9rem", color: "#f0efe8", margin: 0 }}>{c.value}</p>
              )}
            </div>
          ))}
        </div>

        <div style={{
          marginTop: "3rem", textAlign: "center", padding: "2rem",
          borderTop: "1px solid rgba(255,255,255,.06)",
        }}>
          <p style={{ fontSize: ".8rem", color: "#444" }}>
            © 2025 LARE PAK-YENDU ESPERO · Développé avec React · Hébergé sur Vercel
          </p>
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}
