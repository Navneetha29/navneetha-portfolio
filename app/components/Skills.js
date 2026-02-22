"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Java", level: 90 },
  { name: "Python", level: 60 },
  { name: "DSA", level: 70 },
  { name: "React", level: 50 },
  { name: "SQL", level: 50 },
  { name: "Node.js", level: 30 },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <h2 style={{ fontSize: "32px", marginBottom: "60px" }}>
          My <span style={{ color: "#3b82f6" }}>Skills</span>
        </h2>

        <div style={{ display: "grid", gap: "30px" }}>
          {skills.map((skill, index) => (
            <div key={index}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>

              <div
                style={{
                  background: "#1e293b",
                  height: "8px",
                  borderRadius: "10px",
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                  viewport={{ once: true }}
                  style={{
                    height: "8px",
                    borderRadius: "10px",
                    background: "#3b82f6",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}