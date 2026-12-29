import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const TiltCard3D = ({
  children,
  className = "",
  style = {},
  maxTilt = 10,
  glare = true,
  glareColor = "rgba(255, 107, 44, 0.16)",
  perspective = 1100,
  onMouseEnter,
  onMouseLeave,
  ...rest
}) => {
  const ref = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const isHovered = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(isHovered, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);

  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, ${glareColor}, transparent 68%)`;

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleEnter = (e) => {
    isHovered.set(1);
    onMouseEnter?.(e);
  };

  const handleLeave = (e) => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    isHovered.set(0);
    onMouseLeave?.(e);
  };

  return (
    <div style={{ perspective: `${perspective}px` }} className="tilt-3d-wrapper">
      <motion.div
        ref={ref}
        className={`tilt-3d-card ${className}`}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          willChange: "transform",
          ...style,
        }}
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        {...rest}
      >
        {children}
        {glare && (
          <motion.div
            className="tilt-3d-glare"
            style={{
              background: glareBg,
              opacity: smoothHover,
            }}
            aria-hidden="true"
          />
        )}
      </motion.div>
    </div>
  );
};

export default TiltCard3D;

