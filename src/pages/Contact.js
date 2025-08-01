import React from "react";
import { motion } from "framer-motion";

const Contact = () => (
  <main className="contact">
    <div className="container">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Contact Us
      </motion.h1>
      <form
        className="contact-form"
        action="mailto:dancedprit@gmail.com"
        method="POST"
        encType="text/plain"
      >
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" rows="5" placeholder="Your Message" required />
        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>
      <div className="contact-info">
        <h2>Office Address</h2>
        <p>
          1/175B, Near OP Bus Stop, Thenkasi Road,
          <br />
          Sundaranachirapuram, Rajapalayam-626142
        </p>
        <p>Phone: 8940630155</p>
        <p>Email: Jeyaprakash.u@gmail.com</p>
      </div>
    </div>
  </main>
);

export default Contact;
