import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Software Development",
    description: "Powerful, scalable software for your business.",
  },
  {
    title: "Web Design",
    description: "Modern, responsive websites for a strong digital presence.",
  },
  {
    title: "Data Analytics",
    description: "Turning data into actionable insights.",
  },
  {
    title: "Data Entry",
    description: "Accurate and efficient data entry services.",
  },
  {
    title: "Excel Automation",
    description: "Smart automation for your business processes.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.2 + i * 0.15, duration: 0.5 },
  }),
};

const Services = () => (
  <section className="services">
    <div className="container">
      <h2>Our Services</h2>
      <div className="services-list">
        {services.map((service, i) => (
          <motion.div
            className="service-card"
            key={service.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
          >
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
