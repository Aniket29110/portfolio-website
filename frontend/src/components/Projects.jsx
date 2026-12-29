import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Link2, ArrowUpRight } from "lucide-react";
import { projectFilters, projects } from "../data/portfolioData";
import TiltCard3D from "./ui/TiltCard3D";

// ─── Theme colors (dark-tuned) ───────────────────────────────────
const THEME_COLORS = {
  analytics: { primary: "#10b981", glare: "rgba(16,185,129,0.22)", tagBg: "rgba(16,185,129,0.14)", hover: "#059669" },
  realestate: { primary: "#f59e0b", glare: "rgba(245,158,11,0.24)", tagBg: "rgba(245,158,11,0.15)", hover: "#d97706" },
  commerce: { primary: "#ff6b2c", glare: "rgba(255,107,44,0.22)", tagBg: "rgba(255,107,44,0.15)", hover: "#e55b1e" },
  operations: { primary: "#38bdf8", glare: "rgba(56,189,248,0.22)", tagBg: "rgba(56,189,248,0.14)", hover: "#0284c7" },
};
const getTC = (theme, type) => THEME_COLORS[theme]?.[type] || THEME_COLORS.analytics[type];

// ─── Browser frame ───────────────────────────────────────────────
const BrowserFrame = ({ children, url }) => (
  <div className="browser-mockup-frame">
    <div className="browser-header">
      <div className="browser-dots">
        <span className="dot dot-red" />
        <span className="dot dot-yellow" />
        <span className="dot dot-green" />
      </div>
      <div className="browser-address-bar">{url}</div>
    </div>
    <div className="browser-viewport">{children}</div>
  </div>
);

// ─── Mock UIs ────────────────────────────────────────────────────
const DropoutPredictionMock = () => (
  <div className="mock-dashboard">
    <div className="mock-dash-top">
      <div className="mock-dash-logo">
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
        Dropout Predictor
      </div>
      <div className="mock-dash-avatar" />
    </div>
    <div className="mock-dash-grid">
      <div className="mock-dash-card"><span className="mock-dash-label">Overall Risk Rate</span><span className="mock-dash-val" style={{ color: "#ef4444" }}>12.4%</span></div>
      <div className="mock-dash-card"><span className="mock-dash-label">Alert Count</span><span className="mock-dash-val" style={{ color: "#f59e0b" }}>8 Students</span></div>
      <div className="mock-dash-card"><span className="mock-dash-label">Model Accuracy</span><span className="mock-dash-val" style={{ color: "#10b981" }}>94.2%</span></div>
    </div>
    <div className="mock-dash-chart-container">
      <span className="mock-dash-label">Weekly Risk Inflow</span>
      <div className="mock-dash-chart">
        {[40, 65, 35, 85, 55, 70].map((h, i) => (
          <motion.div
            key={i}
            className="mock-dash-bar"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
            style={{ height: `${h}%`, width: "12%", transformOrigin: "bottom", "--theme-primary": "#10b981" }}
          />
        ))}
      </div>
    </div>
  </div>
);

const RealEstateMock = () => (
  <div className="mock-realestate">
    <div className="mock-re-nav">
      <span className="mock-re-logo">ESTATE<span>.</span></span>
      <div className="mock-re-links">
        <span>Villas</span>
        <span>Map</span>
        <span>Compare</span>
      </div>
      <span className="mock-re-pill">AI Advisor</span>
    </div>
    <div className="mock-re-body">
      <div className="mock-re-listings">
        {[
          { bg: "linear-gradient(135deg, #f59e0b, #7c4dff)", name: "Skyline Villa", meta: "4 BHK · Pool", price: "₹3.4 Cr" },
          { bg: "linear-gradient(135deg, #0ea5e9, #10b981)", name: "Azure Heights", meta: "3 BHK · Terrace", price: "₹1.8 Cr" },
        ].map((home) => (
          <div key={home.name} className="mock-re-card">
            <div className="mock-re-thumb" style={{ background: home.bg }} />
            <div className="mock-re-info">
              <span className="mock-re-name">{home.name}</span>
              <span className="mock-re-meta">{home.meta}</span>
              <span className="mock-re-price">{home.price}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mock-re-map">
        <div className="mock-re-map-grid" />
        <span className="mock-re-pin pin-1">₹3.4Cr</span>
        <span className="mock-re-pin pin-2">₹1.8Cr</span>
        <span className="mock-re-badge">5Y CAGR +11.4%</span>
      </div>
    </div>
  </div>
);

const ClothCoutureMock = () => (
  <div className="mock-shop">
    <div className="mock-shop-header"><span className="mock-shop-logo">COUTURE.</span><div className="mock-shop-nav"><span>Men</span><span>Women</span><span>Drops</span></div></div>
    <div className="mock-shop-hero"><h4>Summer Drop 2026</h4><p>Curated lookbooks &amp; editorial products.</p></div>
    <div className="mock-shop-grid">
      {[
        { bg: "linear-gradient(135deg, #fbcfe8, #fda4af)", name: "Linen Shirt", price: "$89.00" },
        { bg: "linear-gradient(135deg, #fed7aa, #ff8c5a)", name: "Cargo Pants", price: "$110.00" },
        { bg: "linear-gradient(135deg, #ddd6fe, #c4b5fd)", name: "Silk Blouse", price: "$130.00" },
      ].map((item) => (
        <div key={item.name} className="mock-shop-item">
          <div className="mock-shop-img" style={{ background: item.bg }} />
          <span className="mock-shop-name">{item.name}</span>
          <span className="mock-shop-price" style={{ "--theme-primary": "#ff6b2c" }}>{item.price}</span>
        </div>
      ))}
    </div>
  </div>
);

const FixifyMock = () => (
  <div className="mock-kanban">
    <div className="mock-kb-header">
      <div className="mock-kb-title"><span style={{ width: 10, height: 10, background: "#3b82f6", borderRadius: "50%", display: "inline-block" }} /> Fixify Kanban Board</div>
      <span style={{ opacity: 0.6 }}>Active Board</span>
    </div>
    <div className="mock-kb-columns">
      {[
        { title: "Triage", cards: [{ text: "Database Lag", badge: "Critical", cls: "red" }] },
        { title: "Active", cards: [{ text: "Setup Clerk Auth", badge: "Medium", cls: "orange" }] },
        { title: "Done", cards: [{ text: "Theme Toggle", badge: "Low", cls: "green" }] },
      ].map((col) => (
        <div key={col.title} className="mock-kb-col">
          <span className="mock-kb-col-title">{col.title}</span>
          {col.cards.map((c) => (
            <div key={c.text} className="mock-kb-card">
              <span className="mock-kb-card-text">{c.text}</span>
              <span className={`mock-kb-badge ${c.cls}`}>{c.badge}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const DisasterPredictionMock = () => (
  <div className="mock-map">
    <div className="mock-map-canvas">
      <div className="mock-map-grid" />
      <div className="mock-map-radar" />
      <div className="mock-map-threat" />
      <div style={{ position: "absolute", bottom: 8, left: 8, fontSize: "0.5rem", background: "rgba(0,0,0,0.7)", padding: "0.2rem 0.4rem", borderRadius: 4 }}>Live Geospatial Grid</div>
    </div>
    <div className="mock-map-sidebar">
      <span className="mock-map-title">Risk Watch</span>
      <div className="mock-map-alert">
        <span className="mock-map-alert-title">Region Zone 3B</span>
        <span className="mock-map-alert-desc">Flood threat elevated to 87%.</span>
      </div>
      <div style={{ display: "flex", gap: "0.2rem", alignItems: "center", marginTop: "auto" }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444" }} />
        <span style={{ fontSize: "0.45rem", color: "#94a3b8" }}>Monitoring...</span>
      </div>
    </div>
  </div>
);

const MOCKS = {
  "dropout-prediction": <DropoutPredictionMock />,
  "real-estate": <RealEstateMock />,
  "cloth-couture": <ClothCoutureMock />,
  "fixify": <FixifyMock />,
  "ai-disaster-prediction": <DisasterPredictionMock />,
};
const MOCK_URLS = {
  "dropout-prediction": "dropout-prediction.edu",
  "real-estate": "real-estate-omega-gules.vercel.app",
  "cloth-couture": "clothcouture.shop",
  "fixify": "fixify.workspace",
  "ai-disaster-prediction": "threat-predict.ai",
};

// ─── 3D perspective project card ─────────────────────────────────
const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);
  const isReversed = index % 2 !== 0;

  const primaryColor = getTC(project.preview.theme, "primary");
  const glareColor = getTC(project.preview.theme, "glare");
  const tagBgColor = getTC(project.preview.theme, "tagBg");

  return (
    <motion.div
      initial={{ opacity: 0, y: 55, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.08, 0.24), ease: [0.215, 0.61, 0.355, 1] }}
      style={{ perspective: "1200px" }}
    >
      <TiltCard3D
        className={`project-row-card project-card${isReversed ? " row-reversed" : ""}`}
        maxTilt={6.5}
        glareColor={glareColor}
        style={{
          "--theme-primary": primaryColor,
          "--theme-tag-bg": tagBgColor,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Visual Preview floating forward in Z-space */}
        <div
          className="project-row-visual"
          style={{
            overflow: "hidden",
            position: "relative",
            transform: "translateZ(36px)",
            boxShadow: hovered ? `0 24px 54px -16px ${glareColor}` : "0 14px 30px -12px rgba(0,0,0,0.6)",
            transition: "box-shadow 0.35s ease",
          }}
        >
          <motion.div
            animate={{ scale: hovered ? 1.035 : 1 }}
            transition={{ duration: 0.38, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <BrowserFrame url={MOCK_URLS[project.id] || "localhost:3000"}>
              {MOCKS[project.id] || <DropoutPredictionMock />}
            </BrowserFrame>
          </motion.div>

          {/* Hover overlay showing tech stack */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="project-hover-overlay"
                initial={{ y: "100%", opacity: 0.6 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "100%", opacity: 0.6 }}
                transition={{ duration: 0.32, ease: [0.215, 0.61, 0.355, 1] }}
              >
                <p className="overlay-label">Tech Stack</p>
                <div className="overlay-tags">
                  {project.stack.map((t) => (
                    <span key={t} className="overlay-tag">{t}</span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content floating mid-layer in Z-space */}
        <div className="project-row-content" style={{ transform: "translateZ(24px)" }}>
          <div className="project-row-meta">
            <span className="project-row-category">{project.preview.eyebrow}</span>
            {project.featuredLabel && (
              <span className="project-row-badge">{project.featuredLabel}</span>
            )}
          </div>
          <h3 className="project-row-title">{project.title}</h3>
          <p className="project-row-desc">{project.tagline}</p>

          {/* Tags */}
          <div className="project-row-tags">
            {project.stack.map((t, i) => (
              <motion.span
                key={t}
                className="project-row-tag"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 + i * 0.05 }}
              >
                {t}
              </motion.span>
            ))}
          </div>

          {/* Links */}
          <div className="project-row-links">
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-row-primary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <Github size={14} /> GitHub <ArrowUpRight size={13} />
              </motion.a>
            )}
            {project.live && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="btn-row-secondary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link2 size={13} /> Live Preview
              </motion.a>
            )}
          </div>
        </div>
      </TiltCard3D>
    </motion.div>
  );
};

// ─── Projects section ─────────────────────────────────────────────
const Projects = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <motion.div
            className="section-label"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            03 / Projects
          </motion.div>

          <div className="projects-title-wrap">
            {["Featured", "Projects"].map((word, i) => (
              <span key={word} style={{ overflow: "hidden", display: "inline-block", marginRight: "0.35em" }}>
                <motion.span
                  style={{ display: "inline-block" }}
                  className={`section-title${i === 1 ? " text-accent" : ""}`}
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.08 + i * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          <motion.p
            className="section-desc"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            style={{ marginInline: "auto" }}
          >
            A selection of real products, tools, and experiments — each framed around the problem it solves.
          </motion.p>
        </div>

        {/* Filter buttons with animated shared layout pill */}
        <div className="projects-filters">
          {projectFilters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                className={`filter-btn${isActive ? " active" : ""}`}
                onClick={() => setActive(f)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    className="filter-btn-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="filter-btn-label">{f}</span>
              </button>
            );
          })}
        </div>

        {/* Keyed wrapper fixes AnimatePresence mode="wait" */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="projects-list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.215, 0.61, 0.355, 1] }}
          >
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
