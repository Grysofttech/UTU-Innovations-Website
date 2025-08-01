import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png"; // You can replace with your project images

const projects = [
  {
    image: logo,
    name: "Project Name 1",
    description: "Short description of this awesome project.",
  },
  {
    image: logo,
    name: "Project Name 2",
    description: "Short description of another great project.",
  },
];

const Portfolio = () => (
  <main className="portfolio">
    <div className="container">
      <motion.h1
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        Our Portfolio
      </motion.h1>
      <p>Check out some of our recent projects and collaborations.</p>
      <div className="portfolio-grid">
        {projects.map((project, i) => (
          <motion.div
            className="portfolio-card"
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 * i }}
          >
            <img src={project.image} alt={project.name} />
            <h2>{project.name}</h2>
            <p>{project.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </main>
);

export default Portfolio;
