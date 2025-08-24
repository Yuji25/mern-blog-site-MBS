import { useEffect, useState } from "react";

export default function ReadingProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY; // how much user has scrolled
      const docHeight = document.documentElement.scrollHeight - window.innerHeight; // total scrollable height
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollProgress(scrollPercent);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: `${scrollProgress}%`,
        height: "5px",
        backgroundColor: "#6366f1", // Indigo (Tailwind default)
        zIndex: 9999,
        transition: "width 0.2s ease-out",
      }}
    />
  );
}