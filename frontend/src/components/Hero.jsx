import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, ArrowUpRight, Download } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import profileImage from "../assets/profile.png";
import HeroScene3D from "./three/HeroScene3D";
import TiltCard3D from "./ui/TiltCard3D";

// ─── Ticker tape items ───────────────────────────────────────────
const TICKER_ITEMS = [
  "React", "Three.js", "Node.js", "Full-Stack Dev", "Python", "Flask",
  "Tailwind CSS", "MongoDB", "Framer Motion", "TypeScript",
  "UI/UX Design", "REST APIs", "Git & GitHub", "Supabase", "Vite",
  "Product Thinking", "Open to Internships",
];

const TickerTape = () => {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i} className="ticker-item">
            {item} <span className="ticker-dot">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── Split word reveal ───────────────────────────────────────────
const SplitWord = ({ word, delay }) => (
  <span style={{ display: "inline-block", overflow: "hidden" }}>
    <motion.span
      style={{ display: "inline-block", willChange: "transform" }}
      initial={{ y: "120%", opacity: 0, rotateX: -45 }}
      animate={{ y: "0%", opacity: 1, rotateX: 0 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.215, 0.61, 0.355, 1],
      }}
    >
      {word}
    </motion.span>
  </span>
);

// ─── Typewriter ──────────────────────────────────────────────────
const Typewriter = () => {
  const roles = personalInfo.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const current = roles[roleIndex];
    let charIdx = 0;
    let resetTimeout;
    const timer = setInterval(() => {
      charIdx++;
      setTypedText(current.slice(0, charIdx));
      if (charIdx === current.length) {
        clearInterval(timer);
        resetTimeout = setTimeout(() => {
          setTypedText("");
          setRoleIndex((i) => (i + 1) % roles.length);
        }, 1800);
      }
    }, 45);
    return () => {
      clearInterval(timer);
      if (resetTimeout) clearTimeout(resetTimeout);
    };
  }, [roleIndex, roles]);

  return (
    <p className="hero-typewriter">
      {typedText}
      <span className="typewriter-cursor" />
    </p>
  );
};

// ─── Hero ────────────────────────────────────────────────────────
const Hero = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth scroll-driven 3D parallax exit
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const line1Words = ["Full", "Stack"];
  const line2Words = ["Developer"];

  return (
    <section id="home" ref={sectionRef} className="hero">
      {/* Ambient blobs */}
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="hero-blob hero-blob-3" />
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="container">
        <div className="hero-inner">
          {/* ── Left: text ── */}
          <motion.div
            className="hero-content"
            style={{ y: textY, opacity: heroOpacity }}
          >
            {/* Eyebrow */}
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="eyebrow-dot" />
              B.Tech CS Student &amp; 3D Web Builder
            </motion.div>

            {/* Big headline — split word 3D reveal */}
            <h1 className="hero-headline" style={{ perspective: "900px" }}>
              <div className="headline-line">
                {line1Words.map((w, i) => (
                  <SplitWord key={w} word={w} delay={0.35 + i * 0.09} />
                ))}
              </div>
              <div className="headline-line headline-accent">
                {line2Words.map((w, i) => (
                  <SplitWord key={w} word={w} delay={0.54 + i * 0.09} />
                ))}
              </div>
            </h1>

            {/* Description */}
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.78 }}
            >
              {personalInfo.heroDescription}
            </motion.p>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95 }}
            >
              <Typewriter />
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.05 }}
            >
              <motion.a
                href="#contact"
                className="btn-primary"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 36px rgba(255,107,44,0.48)" }}
                whileTap={{ scale: 0.96 }}
              >
                Hire Me <ArrowUpRight size={16} />
              </motion.a>
              <motion.a
                href={personalInfo.resume}
                className="btn-secondary"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                <Download size={15} /> Resume
              </motion.a>
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="btn-github-pill"
                aria-label="GitHub profile"
                whileHover={{ scale: 1.05, borderColor: "rgba(255,107,44,0.6)" }}
                whileTap={{ scale: 0.96 }}
              >
                <Github size={16} />
                <span>@Aniket29110</span>
              </motion.a>
            </motion.div>

            {/* Founder pillar pills */}
            <motion.div
              className="hero-pills"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.25, duration: 0.5 }}
            >
              {personalInfo.founderPillars.map((p, i) => (
                <motion.span
                  key={p}
                  className="hero-pill"
                  initial={{ opacity: 0, scale: 0.85, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 1.32 + i * 0.08 }}
                  whileHover={{ y: -2, backgroundColor: "rgba(255,107,44,0.18)" }}
                >
                  {p}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Interactive 3D orbital scene + 3D tilt portrait ── */}
          <div className="hero-visual">
            {/* Live Three.js WebGL orbital sculpture */}
            <HeroScene3D />

            <motion.div
              style={{ y: imgY, scale: imgScale, willChange: "transform" }}
              className="hero-3d-stage"
            >
              <TiltCard3D
                className="hero-photo-wrap"
                maxTilt={14}
                glare={false}
                perspective={1200}
              >
                {/* Decorative rotating rings in 3D space */}
                <div className="hero-ring" style={{ transform: "translateZ(-20px)" }} />
                <div className="hero-ring hero-ring-2" style={{ transform: "translateZ(-36px)" }} />

                {/* Portrait frame */}
                <motion.div
                  className="hero-photo-container"
                  style={{ transform: "translateZ(20px)" }}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.85, delay: 0.45, ease: [0.215, 0.61, 0.355, 1] }}
                >
                  <img
                    src={profileImage}
                    alt={personalInfo.name}
                    className="hero-photo-img"
                  />
                  <div className="hero-photo-rim" aria-hidden="true" />
                </motion.div>

                {/* Floating 3D-layered badge — Stack */}
                <motion.div
                  className="float-badge badge-stack"
                  style={{ transform: "translateZ(56px)" }}
                  initial={{ opacity: 0, x: 30, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                  transition={{
                    opacity: { delay: 1.15, duration: 0.6 },
                    x: { delay: 1.15, duration: 0.6 },
                    y: { delay: 1.6, duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <span className="badge-icon">⚡</span>
                  <div>
                    <div className="badge-label">Full-Stack &amp; 3D</div>
                    <div className="badge-sub">React · Three.js · AI</div>
                  </div>
                </motion.div>

                {/* Floating 3D-layered badge — Award */}
                <motion.div
                  className="float-badge badge-award"
                  style={{ transform: "translateZ(48px)" }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0, y: [0, 7, 0] }}
                  transition={{
                    opacity: { delay: 1.35, duration: 0.6 },
                    x: { delay: 1.35, duration: 0.6 },
                    y: { delay: 1.8, duration: 4.8, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <span className="badge-icon">🏆</span>
                  <div>
                    <div className="badge-label">Product Mindset</div>
                    <div className="badge-sub">Design → Ship</div>
                  </div>
                </motion.div>

                {/* Floating 3D-layered badge — Open */}
                <motion.div
                  className="float-badge badge-open"
                  style={{ transform: "translateZ(64px)" }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: [0, -6, 0] }}
                  transition={{
                    opacity: { delay: 1.5, duration: 0.6 },
                    y: { delay: 1.9, duration: 3.8, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <span className="badge-icon">🚀</span>
                  <div>
                    <div className="badge-label">Open to Work</div>
                    <div className="badge-sub">Internships &amp; Roles</div>
                  </div>
                </motion.div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Ticker tape at bottom */}
      <div className="hero-ticker">
        <TickerTape />
      </div>
    </section>
  );
};

export default Hero;
