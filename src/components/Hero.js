import React from "react";
import { motion } from "framer-motion";

const Hero = () => (
  <section className="hero">
    <motion.div
      className="container hero-content"
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1>Code. Connect. Conquer.</h1>
      <p>
        Innovating the future with quality, reliability, and excellence in tech solutions.
      </p>
      <a href="/services" className="btn-primary">
        Explore Our Services
      </a>
    </motion.div>
  </section>
);

export default Hero;
