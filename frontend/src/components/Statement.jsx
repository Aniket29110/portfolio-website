import { motion } from "framer-motion";
import TiltCard3D from "./ui/TiltCard3D";

const SERVICES = [
  {
    icon: "💻",
    color: "rgba(255,107,44,0.12)",
    borderColor: "rgba(255,107,44,0.3)",
    glare: "rgba(255,107,44,0.22)",
    title: "Full-Stack Development",
    desc: "Building end-to-end web apps with React, Node.js, and modern databases — from auth to deployment.",
  },
  {
    icon: "🧊",
    color: "rgba(124,77,255,0.12)",
    borderColor: "rgba(124,77,255,0.32)",
    glare: "rgba(124,77,255,0.24)",
    title: "Interactive 3D & Motion",
    desc: "Crafting memorable WebGL scenes, smooth scroll choreography, and responsive 3D micro-interactions.",
  },
  {
    icon: "🤖",
    color: "rgba(34,197,94,0.12)",
    borderColor: "rgba(34,197,94,0.28)",
    glare: "rgba(34,197,94,0.2)",
    title: "AI / ML Integration",
    desc: "Adding intelligent features — prediction models, NLP, or AI APIs — to products that need smarter behavior.",
  },
  {
    icon: "📱",
    color: "rgba(59,130,246,0.12)",
    borderColor: "rgba(59,130,246,0.28)",
    glare: "rgba(59,130,246,0.22)",
    title: "Responsive Interfaces",
    desc: "Pixel-perfect, device-agnostic layouts that work beautifully from mobile to widescreen.",
  },
  {
    icon: "🚀",
    color: "rgba(255,209,92,0.12)",
    borderColor: "rgba(255,209,92,0.28)",
    glare: "rgba(255,209,92,0.18)",
    title: "Product Prototyping",
    desc: "From idea to working prototype fast — validating assumptions before committing to the full build.",
  },
  {
    icon: "🔧",
    color: "rgba(239,68,68,0.1)",
    borderColor: "rgba(239,68,68,0.26)",
    glare: "rgba(239,68,68,0.2)",
    title: "Debug & Optimize",
    desc: "Performance audits, code reviews, and fixes that bring sluggish or broken products back to life.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, rotateX: 12 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.65,
      ease: [0.215, 0.61, 0.355, 1],
    },
  }),
};

const Statement = () => (
  <section id="services" className="section services-section">
    <div className="container">
      {/* Heading */}
      <div className="section-header">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          02 / Services
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          What I <span>Build</span> &amp; Deliver
        </motion.h2>
        <motion.p
          className="section-desc"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          style={{ marginInline: "auto" }}
        >
          End-to-end product capability across interface design, interactive 3D motion, full-stack engineering, and AI integration.
        </motion.p>
      </div>

      {/* Cards grid with 3D tilt */}
      <div className="services-grid">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-5% 0px" }}
            style={{ perspective: "900px" }}
          >
            <TiltCard3D
              className="service-card"
              maxTilt={11}
              glareColor={s.glare}
              style={{
                "--card-accent-bg": s.color,
                "--card-accent-border": s.borderColor,
              }}
            >
              <div className="service-icon" style={{ transform: "translateZ(34px)" }}>
                {s.icon}
              </div>
              <h3 style={{ transform: "translateZ(22px)" }}>{s.title}</h3>
              <p style={{ transform: "translateZ(14px)" }}>{s.desc}</p>
              <div className="service-card-line" aria-hidden="true" />
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Statement;
