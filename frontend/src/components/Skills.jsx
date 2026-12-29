import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolioData";
import TiltCard3D from "./ui/TiltCard3D";

// ─── All skills for dual-row marquee ─────────────────────────────
const ROW1 = [
  { name: "React", icon: "⚛️" },
  { name: "Three.js", icon: "🧊" },
  { name: "Node.js", icon: "🟢" },
  { name: "JavaScript", icon: "🟡" },
  { name: "TypeScript", icon: "🔷" },
  { name: "Tailwind CSS", icon: "🌊" },
  { name: "HTML / CSS", icon: "🎨" },
  { name: "Vite", icon: "⚡" },
  { name: "Framer Motion", icon: "🎭" },
];

const ROW2 = [
  { name: "Python", icon: "🐍" },
  { name: "Flask", icon: "🔥" },
  { name: "MongoDB", icon: "🍃" },
  { name: "SQL", icon: "🗄️" },
  { name: "MySQL", icon: "🐬" },
  { name: "Git & GitHub", icon: "🐙" },
  { name: "Supabase", icon: "⚡" },
  { name: "REST APIs", icon: "🔗" },
];

const MarqueeRow = ({ items, reverse = false }) => {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-row">
      <div className={`marquee-track${reverse ? " marquee-reverse" : ""}`}>
        {doubled.map((skill, i) => (
          <div key={`${skill.name}-${i}`} className="marquee-item">
            <span className="marquee-icon">{skill.icon}</span>
            <span className="marquee-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => (
  <section id="skills" className="section skills-section">
    <div className="container">
      <div className="section-header">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          04 / Skills
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          My <span>Tech</span> Toolkit
        </motion.h2>
        <motion.p
          className="section-desc"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          style={{ marginInline: "auto" }}
        >
          A carefully crafted toolkit shaped through hands-on projects, interactive 3D builds, and constant iteration.
        </motion.p>
      </div>
    </div>

    {/* Full-width CSS marquees (truly pause on hover) */}
    <div className="skills-marquee-container">
      <MarqueeRow items={ROW1} />
      <MarqueeRow items={ROW2} reverse />
    </div>

    {/* 3D proficiency category cards */}
    <div className="container">
      <div className="skills-category-grid">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.55, delay: idx * 0.09, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <TiltCard3D
              className="skill-cat-card"
              maxTilt={9}
              glareColor={idx % 2 === 0 ? "rgba(255,107,44,0.16)" : "rgba(124,77,255,0.18)"}
            >
              <div className="skill-cat-header" style={{ transform: "translateZ(26px)" }}>
                <span className="skill-cat-index">0{idx + 1}</span>
                <h3>{cat.title}</h3>
              </div>
              <p className="skill-cat-desc" style={{ transform: "translateZ(18px)" }}>
                {cat.description}
              </p>
              <div className="skill-bars" style={{ transform: "translateZ(22px)" }}>
                {cat.skills.map((sk, sIdx) => (
                  <div key={sk.name} className="skill-bar-item">
                    <div className="skill-bar-meta">
                      <span>{sk.name}</span>
                      <span className="skill-bar-pct">{sk.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: sk.level / 100 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.9,
                          delay: 0.15 + sIdx * 0.08,
                          ease: [0.215, 0.61, 0.355, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard3D>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
