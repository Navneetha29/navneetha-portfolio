"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const images = [
    "/scan.jpg",
    "/welcome.jpg",
    "/signinpage.jpg",
    "/info.jpg",
    "/healthprofile.jpg",
  ];

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % images.length);

  const prevSlide = () =>
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <section id="projects">
      <div className="container">

        <h2 style={{ fontSize: "34px", marginBottom: "60px" }}>
          Featured <span style={{ color: "#3b82f6" }}>Project</span>
        </h2>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          style={projectCard}
        >
          <div style={gridLayout}>

            {/* LEFT SIDE */}
            <div>
              <h3 style={titleStyle}>NutriScan</h3>

              <p style={descStyle}>
                AI-powered food analysis app that scans packaged
                products, detects harmful ingredients, and provides
                personalized health insights.
              </p>

              <ul style={listStyle}>
                <li>✔ Ingredient Risk Detection</li>
                <li>✔ Age-Based Recommendations</li>
                <li>✔ Expiry Tracking</li>
                <li>✔ Health Profile Integration</li>
              </ul>

              <div style={{ display: "flex", gap: "15px" }}>
                <button
                  className="btn-primary"
                  onClick={() => setOpen(true)}
                >
                  View Gallery
                </button>

                <a
                  href="https://github.com/Navneetha29/nutriscan-"
                  target="_blank"
                  className="btn-outline"
                >
                  View Code
                </a>
              </div>
            </div>

            {/* RIGHT SIDE PREVIEW */}
            <div style={{ overflow: "hidden", borderRadius: "20px" }}>
              <img
                src={images[0]}
                alt="Preview"
                style={{
                  width: "100%",
                  maxHeight: "420px",
                  objectFit: "cover",
                  borderRadius: "20px",
                  transition: "0.5s",
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* MODAL */}
        <AnimatePresence>
          {open && (
            <motion.div
              style={overlayStyle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                style={modalStyle}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
              >

                {/* MAIN IMAGE */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current}
                    src={images[current]}
                    alt="Screenshot"
                    onClick={() => setZoomed(true)}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      width: "100%",
                      maxHeight: "65vh",
                      objectFit: "contain",
                      borderRadius: "16px",
                      cursor: "zoom-in",
                    }}
                  />
                </AnimatePresence>

                {/* THUMBNAILS */}
                <div style={thumbnailStrip}>
                  {images.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      onClick={() => setCurrent(index)}
                      style={{
                        height: "70px",
                        width: "90px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        cursor: "pointer",
                        border:
                          current === index
                            ? "2px solid #3b82f6"
                            : "2px solid transparent",
                      }}
                    />
                  ))}
                </div>

                {/* DOT INDICATORS */}
                <div style={dotContainer}>
                  {images.map((_, index) => (
                    <div
                      key={index}
                      onClick={() => setCurrent(index)}
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background:
                          current === index
                            ? "#3b82f6"
                            : "#334155",
                        cursor: "pointer",
                      }}
                    />
                  ))}
                </div>

                {/* NAVIGATION */}
                <div style={navButtons}>
                  <button onClick={prevSlide} className="btn-outline">
                    ← Prev
                  </button>
                  <button onClick={nextSlide} className="btn-outline">
                    Next →
                  </button>
                </div>

                <button
                  className="btn-primary"
                  style={{ marginTop: "20px", width: "100%" }}
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>

              </motion.div>

              {/* ZOOM OVERLAY */}
              {zoomed && (
                <div
                  style={zoomOverlay}
                  onClick={() => setZoomed(false)}
                >
                  <img
                    src={images[current]}
                    style={{
                      maxWidth: "95%",
                      maxHeight: "95%",
                      objectFit: "contain",
                    }}
                  />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

/* ================= STYLES ================= */

const projectCard = {
  background: "linear-gradient(135deg, #111827, #0f172a)",
  borderRadius: "24px",
  padding: "50px",
  boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
};

const gridLayout = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "50px",
  alignItems: "center",
};

const titleStyle = {
  fontSize: "28px",
  marginBottom: "15px",
  color: "#3b82f6",
};

const descStyle = {
  color: "#94a3b8",
  marginBottom: "20px",
  lineHeight: "1.7",
};

const listStyle = {
  color: "#94a3b8",
  marginBottom: "25px",
  lineHeight: "1.8",
};

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.9)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 2000,
};

const modalStyle = {
  background: "#0f172a",
  padding: "30px",
  borderRadius: "20px",
  width: "900px",
  maxWidth: "95%",
  maxHeight: "90vh",
  overflowY: "auto",
};

const thumbnailStrip = {
  display: "flex",
  gap: "10px",
  marginTop: "20px",
  flexWrap: "wrap",
};

const dotContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "8px",
  marginTop: "15px",
};

const navButtons = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "20px",
};

const zoomOverlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.95)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 3000,
};