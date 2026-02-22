"use client";

import { motion } from "framer-motion";

const lines = [
  "I chose Computer Science because I am deeply passionate about how technology shapes and transforms our world.",

  "From the moment we wake up to the time we sleep, technology surrounds us — powering innovation, improving lives, and driving progress.",

  "I aspire to become a developer who builds applications that create meaningful impact.",

  "As technology continues to evolve rapidly, I want to contribute by building solutions that solve real problems and positively influence society.",
  
  "My goal is not just to code, but to create systems that make a difference."
];

export default function About() {
  return (
    <section id="about" className="py-32">
      <div className="container">
        <h2 className="text-4xl font-bold mb-16">
          About <span className="text-blue-500">Me</span>
        </h2>

        <div className="space-y-8 max-w-4xl">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-lg text-gray-400 leading-relaxed"
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}