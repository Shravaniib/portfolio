import { motion, useScroll } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="
      fixed
      top-0
      left-0
      right-0
      h-1
      bg-gradient-to-r
      from-blue-500
      via-cyan-400
      to-blue-500
      origin-left
      z-[9999]
      "
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
};

export default ScrollProgress;