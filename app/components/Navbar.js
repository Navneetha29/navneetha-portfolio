"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => sections.forEach((sec) => observer.unobserve(sec));
  }, []);

  const navItems = ["hero", "projects", "certificates", "contact"];

  return (
    <nav className="navbar">
      <div className="nav-container">

        <div className="logo">Navneetha</div>

        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} className="nav-item">
              {item.charAt(0).toUpperCase() + item.slice(1)}

              {active === item && (
                <motion.div
                  layoutId="underline"
                  className="nav-underline"
                />
              )}
            </a>
          ))}
        </div>

      </div>
    </nav>
  );
}