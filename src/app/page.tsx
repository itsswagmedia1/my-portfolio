"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import ContentCreator from "@/components/ContentCreator";
import Vision from "@/components/Vision";
import ElectronicDecor from "@/components/ElectronicDecor";

const ScrollyCanvas  = dynamic(() => import("@/components/ScrollyCanvas"),  { ssr: false });
const Overlay        = dynamic(() => import("@/components/Overlay"),        { ssr: false });
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), { ssr: false });

// ─── UPDATE YOUR SOCIAL LINKS HERE ─────────────────────────────────────────
const SOCIALS = [
  { label: "YouTube",     href: "https://www.youtube.com/@tejas_sonone"                              },
  { label: "LinkedIn",    href: "https://www.linkedin.com/in/tejas-sonone-patil-a093561a6/"          },
  { label: "Instagram",   href: "https://www.instagram.com/tejas_sononepatil/"                       },
  { label: "X / Twitter", href: "https://x.com/tejas__sonone"                                        },
  { label: "GitHub",      href: "https://github.com/tejassonone"                                      },
];
const EMAIL = "tejassspatil1@gmail.com";
// ────────────────────────────────────────────────────────────────────────────

// ── About Section ──────────────────────────────────────────────────────────
function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const paragraphs: { text: string; highlight?: boolean }[] = [
    {
      text: "Born in Amravati, Maharashtra — where engineers are built from necessity, not privilege. I grew up fascinated by how things work, taking apart electronics long before I knew what I was doing.",
    },
    {
      text: "Three years in, I've built drones that fly, trained AI models on microcontrollers, automated homes with IoT systems, and taught over 200 students how to bring ideas to life with a soldering iron and code.",
    },
    {
      text: "I'm a final year Electronics & Telecommunication Engineering student by day — drone builder, AI developer, robotics trainer, and content creator by night. My real education happened in the workshop, not the classroom.",
    },
    {
      text: "I'm not chasing a placement offer. I'm building toward something bigger — systems that solve real problems, products that matter, and a legacy that starts from this side of India.",
      highlight: true,
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{ background: "#0a0a12" }}
    >
      <ElectronicDecor variant="about" />

      {/* Left glow */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none"
        style={{
          width: "40vw",
          height: "70vh",
          background: "radial-gradient(ellipse at left, rgba(0,212,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — headline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="text-xs tracking-[0.3em] uppercase font-mono mb-5"
              style={{ color: "rgba(0,212,255,0.5)" }}
            >
              The Story
            </p>
            <h2
              className="text-white font-bold tracking-[-0.025em] leading-[1.0]"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5.5rem)" }}
            >
              Engineer.<br />
              Creator.<br />
              <span
                style={{
                  background: "linear-gradient(135deg, #00d4ff 0%, #a855f7 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Innovator.
              </span>
            </h2>

            {/* Stat chips */}
            <div className="flex flex-wrap gap-3 mt-10">
              {[
                { val: "2+",   label: "Years building"   },
                { val: "200+", label: "Students trained" },
                { val: "6+",   label: "Live projects"    },
              ].map(({ val, label }) => (
                <div
                  key={label}
                  className="px-5 py-3 rounded-xl"
                  style={{
                    background: "rgba(0,212,255,0.05)",
                    border: "1px solid rgba(0,212,255,0.12)",
                  }}
                >
                  <p
                    className="text-2xl font-bold leading-none"
                    style={{ color: "#00d4ff" }}
                  >
                    {val}
                  </p>
                  <p className="text-white/35 text-xs font-mono mt-1">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — story */}
          <div className="flex flex-col gap-5">
            {paragraphs.map(({ text, highlight }, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 22 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.09 }}
                className="leading-relaxed"
                style={{
                  color: highlight ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.45)",
                  fontSize: highlight ? "1.08rem" : "1rem",
                  fontWeight: highlight ? 500 : 400,
                  borderLeft: highlight ? "2px solid rgba(0,212,255,0.3)" : undefined,
                  paddingLeft: highlight ? "1rem" : undefined,
                }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Contact Section ─────────────────────────────────────────────────────────
function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{ background: "#050508" }}
    >
      {/* Bottom glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "80vw",
          height: "50vh",
          background:
            "radial-gradient(ellipse at bottom, rgba(0,212,255,0.06) 0%, rgba(168,85,247,0.04) 40%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative">

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-20"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase font-mono mb-5"
            style={{ color: "rgba(0,212,255,0.5)" }}
          >
            Get In Touch
          </p>
          <h2
            className="text-white font-bold tracking-[-0.025em] leading-[0.96]"
            style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
          >
            Let&apos;s Build<br />
            <span
              style={{
                background: "linear-gradient(135deg, #00d4ff 0%, #a855f7 60%, #f43f5e 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Something
            </span><br />
            <span style={{ color: "rgba(255,255,255,0.18)" }}>Impactful.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left — email */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <p className="text-white/40 text-base leading-relaxed mb-8 max-w-md">
              Whether you want to collaborate on a project, invite me to a hackathon, or just talk
              about the future of AI and embedded systems — I&apos;m always open.
            </p>
            <motion.a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-3 px-7 py-4 rounded-full font-mono font-semibold text-sm transition-all duration-300"
              style={{
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
                color: "#00d4ff",
              }}
              whileHover={{
                background: "rgba(0,212,255,0.14)",
                borderColor: "rgba(0,212,255,0.5)",
                scale: 1.03,
              }}
              whileTap={{ scale: 0.97 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              {EMAIL}
            </motion.a>
          </motion.div>

          {/* Right — socials */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="flex flex-col gap-2.5"
          >
            <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase mb-3">
              Find me on
            </p>
            {SOCIALS.map(({ label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-5 py-3.5 rounded-xl transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
                whileHover={{
                  background: "rgba(0,212,255,0.05)",
                  borderColor: "rgba(0,212,255,0.18)",
                }}
              >
                <span className="text-white/55 text-sm font-mono group-hover:text-white/90 transition-colors duration-300">
                  {label}
                </span>
                <svg width="13" height="13" viewBox="0 0 20 20" fill="none" className="text-white/18 group-hover:text-white/45 transition-colors duration-300">
                  <path d="M4 16L16 4M16 4H7M16 4V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-white/18 text-sm font-mono">
            © 2025 Tejas Sanjay Sonone. Built with ambition.
          </p>
          <p className="text-sm font-mono" style={{ color: "rgba(0,212,255,0.35)" }}>
            Amravati, Maharashtra, India
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function Home() {
  const scrollZoneRef = useRef<HTMLDivElement>(null);

  return (
    <main className="relative bg-[#050508]">
      <ScrollProgress />
      <Navbar />

      {/* ── Hero — Canvas Sequence ── */}
      <div ref={scrollZoneRef} className="relative" style={{ height: "500vh" }}>
        <ScrollyCanvas containerRef={scrollZoneRef} />
        <Overlay containerRef={scrollZoneRef} />
      </div>

      <About />
      <Skills />
      <Projects />
      <Experience />
      <ContentCreator />
      <Vision />
      <Contact />
    </main>
  );
}
