"use client";
import Tilt from "react-parallax-tilt";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Certificates() {
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState("All");

  const certificates = [
    // ===== TECHNICAL =====
    {
      title: "Blockchain Technology",
      org: "Certification",
      category: "Technical",
      image: "/certificates/blockchaintechnologycertificate.png",
      pdf: null,
    },
    {
      title: "Java Course Completion",
      org: "Certification",
      category: "Technical",
      image: "/certificates/javacoursecompletioncertificate.jpg",
      pdf: "/certificates/javacoursecompletioncertificate.pdf",
    },
    {
      title: "Foundations of Project Management",
      org: "Coursera",
      category: "Technical",
      image: "/certificates/Projectmanagement.jpg",
      pdf: "/certificates/projectmanagementcertificate.pdf",
    },
    {
      title: "Foundations of Cybersecurity",
      org: "Coursera",
      category: "Technical",
      image: "/certificates/Cybersecuritycertificate.jpg",
      pdf: "/certificates/cybersecuritycertificate.pdf",
    },

    // ===== INTERNSHIPS =====
    
    {
      title: "Web Development Internship",
      org: "Emberquest",
      category: "Internship",
      image: "/certificates/emberquest.jpg",
      pdf: null,
    },
    {
      title: "Social Media & Graphic Design Internship",
      org: "Grubwala",
      category: "Internship",
      image: "/certificates/grubwala.jpg",
      pdf: "/certificates/grubwala.pdf",
    },

    // ===== ACHIEVEMENTS =====
    {
      title: "Comedkares Research Paper Competition",
      org: "2nd Place Winner",
      category: "Achievements",
      image: "/certificates/comedkares.jpg",
      pdf: null,
    },
    {
      title: "Scholarship Award",
      org: "Academic Excellence",
      category: "Achievements",
      image: "/certificates/scholarshipawardcertificate.jpg",
      pdf: "/certificates/scholarshipawardcertificate.pdf",
    },
    {
      title: "Sparkathon WM 2025",
      org: "Walmart",
      category: "Achievements",
      image: "/certificates/walmart.jpg",
      pdf:  "/certificates/walmart.pdf",
    },
    {
      title: "Conference Participation",
      org: "Technical Conference",
      category: "Achievements",
      image: "/certificates/conference.jpg",
      pdf: null,
    },
    {
      title: "VTU Youth Festival",
      org: "VTU",
      category: "Achievements",
      image: "/certificates/vtuyouthfestival.jpg",
      pdf: null,
    },
    {
      title: "National level hackathon",
      org: "BMSIT",
      category: "Achievements",
      image: "/certificates/bmsit.jpg",
      pdf: null,
    },
    
    
  ];

  const categories = ["All", "Technical", "Internship", "Achievements"];

  const filtered =
    active === "All"
      ? certificates
      : certificates.filter((c) => c.category === active);

  return (
    <section id="certificates" style={{ position: "relative" }}>
      <div className="container">

        {/* Floating Background Glow */}
        <div style={floatingGlow}></div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ fontSize: "36px", marginBottom: "40px" }}
        >
          My <span style={{ color: "#3b82f6" }}>Certifications & Achievements</span>
        </motion.h2>

        {/* FILTERS */}
        <div style={filterWrapper}>
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              style={{
                ...filterBtn,
                background:
                  active === item
                    ? "linear-gradient(90deg,#2563eb,#3b82f6)"
                    : "transparent",
                color: active === item ? "#fff" : "#94a3b8",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div style={grid}>
          {filtered.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              style={card}
              onClick={() => setSelected(cert)}
            >
              <div style={glowBorder}></div>

              <div style={imageWrapper}>
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={imageStyle}
                />
              </div>

              <div style={{ padding: "15px" }}>
                <h3 style={{ fontSize: "16px" }}>{cert.title}</h3>
                <p style={{ fontSize: "14px", color: "#94a3b8" }}>
                  {cert.org}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* MODAL */}
        <AnimatePresence>
          {selected && (
            <motion.div
              style={overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                style={modal}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
              >
                <img
                  src={selected.image}
                  style={{
                    width: "100%",
                    maxHeight: "75vh",
                    objectFit: "contain",
                    borderRadius: "16px",
                  }}
                />

                {selected.pdf && (
                  <a
                    href={selected.pdf}
                    download
                    className="btn-primary"
                    style={{ marginTop: "15px", display: "block", textAlign: "center" }}
                  >
                    Download Certificate
                  </a>
                )}

                <button
                  className="btn-outline"
                  style={{ marginTop: "15px", width: "100%" }}
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

/* ===== STYLES ===== */

const floatingGlow = {
  position: "absolute",
  top: "20%",
  left: "10%",
  width: "450px",
  height: "450px",
  background:
    "radial-gradient(circle, rgba(59,130,246,0.25), transparent 70%)",
  filter: "blur(90px)",
  zIndex: -1,
};

const filterWrapper = {
  display: "flex",
  gap: "15px",
  marginBottom: "40px",
  flexWrap: "wrap",
};

const filterBtn = {
  padding: "8px 18px",
  borderRadius: "30px",
  border: "1px solid #334155",
  cursor: "pointer",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
  gap: "30px",
};

const card = {
  position: "relative",
  background: "rgba(15,23,42,0.7)",
  backdropFilter: "blur(12px)",
  borderRadius: "22px",
  overflow: "hidden",
  cursor: "pointer",
  border: "1px solid rgba(59,130,246,0.2)",
  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
};

const glowBorder = {
  position: "absolute",
  inset: 0,
  borderRadius: "22px",
  background:
    "linear-gradient(120deg,#2563eb,#3b82f6,#60a5fa)",
  opacity: 0.25,
  pointerEvents: "none",
};

const imageWrapper = {
  padding: "15px",
};

const imageStyle = {
  width: "100%",
  height: "220px",
  objectFit: "contain",
  borderRadius: "14px",
};

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.9)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 3000,
};

const modal = {
  background: "#0f172a",
  padding: "30px",
  borderRadius: "20px",
  width: "900px",
  maxWidth: "95%",
};