import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm <span className="gradient-text">N. Harshith Reddy</span>
      </motion.h1>

      <h2>B.Tech CSE (Honors – Generative AI)</h2>

      <p>
        Full-Stack Developer | AI Enthusiast | Problem Solver
      </p>
      <p style={{ fontSize: "14px", opacity: 0.8 }}>
        Building innovative solutions with Java, Python, React, and Spring Boot
      </p>
    </section>
  );
}
