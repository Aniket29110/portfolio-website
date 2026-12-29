import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo, navigationItems } from "../data/portfolioData";

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const Footer = () => {
  const footerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["-8%", "6%"]);

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer-inner">
        {/* Parallax watermark */}
        <motion.div
          className="footer-watermark"
          aria-hidden="true"
          style={{ x: watermarkX }}
        >
          AKS
        </motion.div>

        <div className="container">
          <div className="footer-content">
            {/* Logo & tagline */}
            <div className="footer-brand">
              <div className="footer-logo">
                Mr<span>.</span>Aniket Kumar
              </div>
              <p className="footer-tagline">
                Building ambitious products with startup speed, 3D craft, and engineering discipline.
              </p>
              <div className="footer-socials">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-btn"
                  aria-label="GitHub"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Github size={17} />
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-btn"
                  aria-label="LinkedIn"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Linkedin size={17} />
                </motion.a>
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  className="footer-social-btn"
                  aria-label="Email"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <Mail size={17} />
                </motion.a>
              </div>
            </div>

            {/* Nav links */}
            <nav className="footer-nav">
              {navigationItems.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className="footer-link"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ color: "var(--orange)", x: 4 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Bottom bar */}
          <div className="footer-bottom">
            <p className="footer-copy">
              © {new Date().getFullYear()} {personalInfo.name}. Crafted with ❤️ &amp; lots of coffee.
            </p>

            {/* Back to top */}
            <motion.button
              className="back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <motion.span
                className="btt-arrow"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                ↑
              </motion.span>
              Top
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
