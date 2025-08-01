import React from "react";
import { motion } from "framer-motion";

const About = () => (
  <main className="about">
    <div className="container">
      <motion.h1
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        About UTU Innovations
      </motion.h1>
      <p>
        <b>Mission:</b> Now give good and quality service, making some good brands.
      </p>
      <p>
        <b>Vision:</b> Soon we will get corporate level and make more branches.
      </p>
      <div className="about-text">
        <p>
          UTU Innovations is dedicated to delivering modern technology solutions that drive real results for our clients. We believe in quality, trust, and long-term partnerships. Our journey is fueled by a passion for innovation and a commitment to building a brand you can rely on.
        </p>
      </div>
    </div>
  </main>
);

export default About;
