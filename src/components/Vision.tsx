"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const PILLARS = [
  {
    icon: "🧠",
    title: "AI at the Edge",
    body: "Intelligence shouldn't live only in the cloud. I build AI that runs on microcontrollers — fast, private, and available even where there's no signal.",
    glow: "#00d4ff",
  },
  {
    icon: "🛸",
    title: "Autonomous Systems",
    body: "Drones that navigate. Robots that think. Systems that act without waiting for human input. Autonomy is the next frontier.",
    glow: "#a855f7",
  },
  {
    icon: "🇮🇳",
    title: "Built in India, for the World",
    body: "The next wave of deep-tech innovation won't only come from Silicon Valley. It will come from engineers who solve real problems for real people.",
    glow: "#f59e0b",
  },
];

export default function Vision() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      id="vision"
      ref={sectionRef}
      className="relative py-28 md:py-44 px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{ background: "#060610" }}
    >
      {/* Parallax ambient glow */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "90vw",
            height: "80vh",
            background:
              "radial-gradient(ellipse at center, rgba(0,212,255,0.05) 0%, rgba(168,85,247,0.04) 40%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Star field dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              background: "rgba(255,255,255,0.15)",
              animation: `pulse ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: Math.random() * 3 + "s",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs tracking-[0.3em] uppercase font-mono mb-6"
          style={{ color: "rgba(0,212,255,0.5)" }}
        >
          The Vision
        </motion.p>

        {/* Main statement */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="text-white font-bold tracking-[-0.025em] leading-[1.05] mb-8"
          style={{ fontSize: "clamp(2.8rem, 8vw, 8rem)" }}
        >
          I am not here<br />
          to get a job.<br />
          <span
            style={{
              background: "linear-gradient(135deg, #00d4ff 0%, #a855f7 60%, #f43f5e 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            I am here to build<br />
            the future.
          </span>
        </motion.h2>

        {/* Supporting paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-white/45 text-lg md:text-xl leading-relaxed max-w-3xl mb-20"
        >
          In 10 years, I see intelligent embedded systems woven into the fabric of daily life
          across India and beyond — smart agriculture that feeds millions, medical drones that
          reach the unreachable, AI systems that understand every language and dialect. The
          technology exists. The will exists. All that&apos;s needed are engineers who refuse to wait.
        </motion.p>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 + idx * 0.1 }}
              className="group relative p-7 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at top left, ${pillar.glow}08 0%, transparent 60%)`,
                }}
              />
              <div className="relative">
                <span
                  className="text-3xl block mb-4"
                  style={{ filter: `drop-shadow(0 0 12px ${pillar.glow}60)` }}
                >
                  {pillar.icon}
                </span>
                <h3
                  className="text-white font-bold text-lg mb-3 leading-tight"
                >
                  {pillar.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">{pillar.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote line */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="mt-20 pt-10 border-t"
          style={{ borderColor: "rgba(0,212,255,0.1)" }}
        >
          <p
            className="text-2xl md:text-3xl font-semibold tracking-[-0.015em]"
            style={{ color: "rgba(255,255,255,0.15)" }}
          >
            &ldquo;The best way to predict the future is to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, rgba(0,212,255,0.6) 0%, rgba(168,85,247,0.6) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              build it.
            </span>&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
