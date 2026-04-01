"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ─── UPDATE YOUR CHANNEL DETAILS HERE ──────────────────────────────────────
const YOUTUBE_CHANNEL = "https://www.youtube.com/@tejas_sonone";
const CHANNEL_HANDLE  = "@tejas_sonone";
// ────────────────────────────────────────────────────────────────────────────

const VIDEOS = [
  {
    id: 1,
    title: "Building an ESP32 Drone from Scratch",
    description: "Complete build log — from PCB to first flight.",
    category: "Drone Build",
    accent: "#00d4ff",
  },
  {
    id: 2,
    title: "AI Gym Tracker: Making Hardware Think",
    description: "How I trained an AI model to count your reps.",
    category: "AI Project",
    accent: "#a855f7",
  },
  {
    id: 3,
    title: "The Life of an Engineering Student in India",
    description: "Storytelling + hustle + building things that matter.",
    category: "Vlog",
    accent: "#10b981",
  },
];

function VideoCard({ video, index }: { video: typeof VIDEOS[0]; index: number }) {
  return (
    <motion.a
      href={YOUTUBE_CHANNEL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer block"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Thumbnail placeholder */}
      <div
        className="relative h-44 overflow-hidden flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${video.accent}15 0%, rgba(0,0,0,0.6) 100%)` }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(${video.accent} 1px, transparent 1px),
              linear-gradient(90deg, ${video.accent} 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />
        {/* Play button */}
        <motion.div
          className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: video.accent + "20",
            border: `1.5px solid ${video.accent}50`,
          }}
          whileHover={{ scale: 1.1 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={video.accent}>
            <path d="M8 5v14l11-7z" />
          </svg>
        </motion.div>
        {/* Category badge */}
        <span
          className="absolute top-3 left-3 text-[10px] font-mono tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
          style={{
            background: video.accent + "18",
            border: `1px solid ${video.accent}30`,
            color: video.accent,
          }}
        >
          {video.category}
        </span>
        {/* YouTube logo top right */}
        <div className="absolute top-3 right-3 opacity-30 group-hover:opacity-70 transition-opacity duration-300">
          <svg width="18" height="13" viewBox="0 0 24 17" fill="#ff0000">
            <path d="M23.498 2.641a3.016 3.016 0 0 0-2.122-2.136C19.505 0 12 0 12 0S4.495 0 2.622.505A3.017 3.017 0 0 0 .502 2.641C0 4.524 0 8.455 0 8.455s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 17 12 17 12 17s7.505 0 9.377-.595a3.015 3.015 0 0 0 2.122-2.136C24 12.385 24 8.455 24 8.455s0-3.931-.502-5.814zM9.545 12.023V4.886l6.273 3.568-6.273 3.569z"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h4 className="text-white font-bold text-sm leading-snug mb-2 group-hover:text-white transition-colors">
          {video.title}
        </h4>
        <p className="text-white/40 text-xs leading-relaxed">{video.description}</p>
      </div>
    </motion.a>
  );
}

export default function ContentCreator() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="creator"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{ background: "#050508" }}
    >
      {/* Red YouTube glow — subtle */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: "50vw",
          height: "60vh",
          background: "radial-gradient(ellipse at top right, rgba(255,0,0,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 md:mb-16"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase font-mono mb-4"
            style={{ color: "rgba(255,80,80,0.7)" }}
          >
            Content Creator
          </p>
          <h2
            className="text-white font-bold tracking-[-0.025em] leading-none mb-6"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
          >
            I Tell Stories<br />
            <span
              style={{
                background: "linear-gradient(135deg, #ff4444 0%, #ff8800 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Through Engineering.
            </span>
          </h2>
          <p className="text-white/45 text-lg leading-relaxed max-w-2xl">
            I don&apos;t just build systems — I document the journey. From first solder joint to
            final demo, every project becomes a story worth telling. Engineering is cinematic
            when you see it the right way.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="flex flex-wrap gap-8 mb-14"
        >
          {[
            { label: "YouTube Channel", value: CHANNEL_HANDLE },
            { label: "Content Type", value: "Engineering Stories" },
            { label: "Focus", value: "AI · Drones · IoT · Life" },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase mb-1">{label}</p>
              <p className="text-white font-bold text-base">{value}</p>
            </div>
          ))}
        </motion.div>

        {/* Video grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-12">
          {VIDEOS.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="flex items-center gap-4"
        >
          <motion.a
            href={YOUTUBE_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-mono font-bold text-sm transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, rgba(255,0,0,0.15) 0%, rgba(255,80,0,0.1) 100%)",
              border: "1px solid rgba(255,60,60,0.35)",
              color: "#ff6060",
            }}
            whileHover={{
              scale: 1.04,
              background: "linear-gradient(135deg, rgba(255,0,0,0.22) 0%, rgba(255,80,0,0.15) 100%)",
              borderColor: "rgba(255,60,60,0.6)",
            }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 17" fill="currentColor">
              <path d="M23.498 2.641a3.016 3.016 0 0 0-2.122-2.136C19.505 0 12 0 12 0S4.495 0 2.622.505A3.017 3.017 0 0 0 .502 2.641C0 4.524 0 8.455 0 8.455s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 17 12 17 12 17s7.505 0 9.377-.595a3.015 3.015 0 0 0 2.122-2.136C24 12.385 24 8.455 24 8.455s0-3.931-.502-5.814zM9.545 12.023V4.886l6.273 3.568-6.273 3.569z"/>
            </svg>
            Watch My Journey
          </motion.a>
          <span className="text-white/25 text-sm font-mono">Engineering, documented.</span>
        </motion.div>
      </div>
    </section>
  );
}
