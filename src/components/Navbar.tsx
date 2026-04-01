"use client";

import { motion, useScroll, useTransform } from "framer-motion";

// ─── UPDATE YOUR SOCIAL HANDLES HERE ───────────────────────────────────────
const YOUTUBE_URL  = "https://www.youtube.com/@tejas_sonone";
// ────────────────────────────────────────────────────────────────────────────

const NAV_LINKS: { label: string; href: string }[] = [
  { label: "About",   href: "#about"   },
  { label: "Skills",  href: "#skills"  },
  { label: "Work",    href: "#projects"},
  { label: "Vision",  href: "#vision"  },
  { label: "Contact", href: "#contact" },
];

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 60], [0, 1]);
  const navY      = useTransform(scrollY, [0, 300], [0, -6]);

  return (
    <motion.header
      style={{ y: navY }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-20 py-5"
    >
      {/* Glass background */}
      <motion.div
        className="absolute inset-0 backdrop-blur-xl"
        style={{
          opacity: bgOpacity,
          background: "rgba(5,5,8,0.88)",
          borderBottom: "1px solid rgba(0,212,255,0.08)",
        }}
      />

      <div className="relative max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <motion.a
          href="/"
          className="font-mono text-sm font-black tracking-[0.22em] uppercase select-none"
          style={{ color: "#ffffff" }}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          whileHover={{ color: "#00d4ff" }}
        >
          Tejas<span style={{ color: "#00d4ff" }}>.</span>
        </motion.a>

        {/* Nav links */}
        <motion.nav
          className="hidden md:flex items-center gap-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          {NAV_LINKS.map(({ label, href }, i) => (
            <motion.button
              key={label}
              onClick={() => scrollTo(href)}
              className="text-[15px] font-semibold font-mono tracking-wide bg-transparent border-none cursor-pointer transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.5)" }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.15 + i * 0.06,
              }}
              whileHover={{ y: -1, color: "#00d4ff" }}
              whileTap={{ y: 1 }}
            >
              {label}
            </motion.button>
          ))}
        </motion.nav>

        {/* YouTube CTA */}
        <motion.a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono font-bold rounded-full px-5 py-2 transition-all duration-300 cursor-pointer"
          style={{
            color: "rgba(255,255,255,0.8)",
            border: "1px solid rgba(0,212,255,0.3)",
            background: "rgba(0,212,255,0.06)",
          }}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
          whileHover={{
            scale: 1.04,
            y: -1,
            background: "rgba(0,212,255,0.12)",
            borderColor: "rgba(0,212,255,0.6)",
          }}
          whileTap={{ scale: 0.97 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#00d4ff">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          Watch My Work
        </motion.a>

      </div>
    </motion.header>
  );
}
