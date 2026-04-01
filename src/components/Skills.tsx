"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ElectronicDecor from "@/components/ElectronicDecor";

interface SkillCategory {
  icon: string;
  name: string;
  glow: string;
  accent: string;
  skills: string[];
}

const CATEGORIES: SkillCategory[] = [
  {
    icon: "⚡",
    name: "Embedded Systems",
    glow: "#00d4ff",
    accent: "from-cyan-500/10 to-blue-500/5",
    skills: ["Arduino", "ESP32", "ESP8266", "Raspberry Pi", "STM32", "ATmega328"],
  },
  {
    icon: "🤖",
    name: "AI & Machine Learning",
    glow: "#a855f7",
    accent: "from-violet-500/10 to-purple-500/5",
    skills: ["Python", "TensorFlow", "OpenCV", "MediaPipe", "TF Lite", "YOLO"],
  },
  {
    icon: "📡",
    name: "IoT & Connectivity",
    glow: "#10b981",
    accent: "from-emerald-500/10 to-teal-500/5",
    skills: ["MQTT", "Node-RED", "Wi-Fi", "Bluetooth", "LoRa", "HTTP/REST"],
  },
  {
    icon: "💻",
    name: "Programming",
    glow: "#f59e0b",
    accent: "from-amber-500/10 to-orange-500/5",
    skills: ["C / C++", "Embedded C", "Python", "JavaScript", "Bash", "Arduino IDE"],
  },
  {
    icon: "🛸",
    name: "Drone & UAV",
    glow: "#f43f5e",
    accent: "from-rose-500/10 to-pink-500/5",
    skills: ["Betaflight", "ArduPilot", "PX4", "FPV Systems", "ESC Tuning", "Flight Controllers"],
  },
  {
    icon: "🎯",
    name: "Leadership & Comms",
    glow: "#94a3b8",
    accent: "from-slate-500/10 to-gray-500/5",
    skills: ["Public Speaking", "Teaching", "Team Leadership", "Content Creation", "Mentoring", "Community Building"],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

function SkillCard({ cat }: { cat: SkillCategory }) {
  return (
    <motion.div
      variants={cardVariants}
      className="group relative rounded-2xl p-6 md:p-7 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Hover gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${cat.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />
      {/* Glow line top */}
      <div
        className="absolute top-0 left-6 right-6 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${cat.glow}50, transparent)` }}
      />

      <div className="relative">
        {/* Icon + name */}
        <div className="flex items-center gap-3 mb-5">
          <span
            className="text-2xl w-10 h-10 flex items-center justify-center rounded-xl"
            style={{ background: cat.glow + "12", border: `1px solid ${cat.glow}20` }}
          >
            {cat.icon}
          </span>
          <h3 className="text-white font-bold text-base tracking-tight">{cat.name}</h3>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {cat.skills.map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.35, ease: "easeOut" }}
              className="px-3 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 group-hover:border-opacity-40"
              style={{
                background: cat.glow + "0e",
                border: `1px solid ${cat.glow}20`,
                color: "rgba(255,255,255,0.55)",
              }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 lg:px-20"
      style={{ background: "#050508" }}
    >
      <ElectronicDecor variant="skills" />
      {/* Background grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,255,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-20"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase font-mono mb-4"
            style={{ color: "rgba(0,212,255,0.5)" }}
          >
            Arsenal
          </p>
          <h2
            className="text-white font-bold tracking-[-0.025em] leading-none"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
          >
            Skills
          </h2>
          <p className="text-white/40 text-lg mt-4 max-w-xl leading-relaxed">
            Hardware meets software. Circuits meet algorithms. This is what I build with.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {CATEGORIES.map((cat) => (
            <SkillCard key={cat.name} cat={cat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
