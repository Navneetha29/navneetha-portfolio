"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      setWidth((scrollTop / height) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={barContainer}>
      <div style={{ ...bar, width: `${width}%` }} />
    </div>
  );
}

const barContainer = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "4px",
  zIndex: 2000,
};

const bar = {
  height: "100%",
  background: "linear-gradient(90deg,#2563eb,#3b82f6)",
  transition: "0.1s",
};