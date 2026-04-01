"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  problem: string;
  solution: string;
  impact: string;
  tags: string[];
  accent: string;
  glowColor: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Energy Theft Detection",
    category: "AI / ML System",
    year: "2026",
    problem: "Power utilities lose billions annually to illegal energy tapping.",
    solution: "ML model that detects anomalous consumption patterns in real-time via ESP32 edge nodes.",
    impact: "Reduces detection time from weeks to milliseconds.",
    tags: ["Python", "TensorFlow", "ESP32", "MQTT", "Edge AI"],
    accent: "from-cyan-500/15 to-blue-600/10",
    glowColor: "#00d4ff",
  },
  {
    id: 2,
    title: "ESP32 Mini Drone",
    category: "Embedded / Drone",
    year: "2026",
    problem: "Commercial drones are expensive and locked black-boxes.",
    solution: "Custom ESP32-based flight controller with MPU6050 sensor fusion and PID stabilization.",
    impact: "Built at 10% of commercial cost with full source control.",
    tags: ["ESP32", "C++", "MPU6050", "PID", "PWM"],
    accent: "from-violet-500/15 to-purple-600/10",
    glowColor: "#a855f7",
  },
  {
    id: 3,
    title: "AI Gym SmartBand",
    category: "AI / Wearable",
    year: "2025",
    problem: "Personal trainers are expensive; most people train with poor form.",
    solution: "Wrist-worn band using IMU + AI to count reps, detect form, and track workout sessions.",
    impact: "Accurate to 94% rep count across 8 exercise types.",
    tags: ["Arduino", "MPU6050", "MediaPipe", "Python", "BLE"],
    accent: "from-emerald-500/15 to-teal-600/10",
    glowColor: "#10b981",
  },
  {
    id: 4,
    title: "Home Automation System",
    category: "IoT / Smart Home",
    year: "2025",
    problem: "Home electrical control is manual, wasteful, and inflexible.",
    solution: "ESP32-based full home automation with voice control, app dashboard, and auto-scheduling.",
    impact: "30% energy reduction in pilot deployment.",
    tags: ["ESP32", "MQTT", "Node-RED", "Alexa", "React"],
    accent: "from-amber-500/15 to-orange-600/10",
    glowColor: "#f59e0b",
  },
  {
    id: 5,
    title: "ESP32 AI Assistant",
    category: "Edge AI / Voice",
    year: "2025",
    problem: "Smart assistants require constant cloud connectivity and subscriptions.",
    solution: "On-device AI assistant running TensorFlow Lite on ESP32 — fully offline, sub-100ms response.",
    impact: "Zero cloud dependency. Privacy-first edge intelligence.",
    tags: ["ESP32", "TF Lite", "C++", "I2S Audio", "NLP"],
    accent: "from-rose-500/15 to-pink-600/10",
    glowColor: "#f43f5e",
  },
  {
    id: 6,
    title: "FPV Racing Drone",
    category: "Drone / Hardware",
    year: "2025",
    problem: "FPV drone racing requires expensive purpose-built hardware.",
    solution: "Custom 5-inch FPV drone with F4 flight controller, 45A ESC stack, and OSD telemetry.",
    impact: "Sub-100ms latency video feed. 120km/h top speed.",
    tags: ["Betaflight", "F4 FC", "FrSky", "OSD", "LiPo"],
    accent: "from-slate-400/15 to-gray-600/10",
    glowColor: "#94a3b8",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={cardVariants}
      className="group relative rounded-2xl overflow-hidden cursor-default"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Hover glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />
      {/* Glow border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{ boxShadow: `inset 0 0 0 1px ${project.glowColor}22` }}
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.glowColor}60, transparent)` }}
      />

      <div className="relative p-6 md:p-8 flex flex-col min-h-[300px]">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p
              className="text-xs tracking-[0.2em] uppercase font-mono mb-2"
              style={{ color: project.glowColor + "99" }}
            >
              {project.category}
            </p>
            <h3
              className="text-white text-xl md:text-2xl font-bold tracking-tight leading-tight"
            >
              {project.title}
            </h3>
          </div>
          <span className="text-white/20 text-sm font-mono shrink-0 ml-4">{project.year}</span>
        </div>

        {/* Problem / Solution / Impact */}
        <div className="flex flex-col gap-3 flex-1">
          <div>
            <span className="text-white/25 text-[10px] font-mono tracking-[0.2em] uppercase">Problem</span>
            <p className="text-white/50 text-sm leading-relaxed mt-1">{project.problem}</p>
          </div>
          <div>
            <span className="text-white/25 text-[10px] font-mono tracking-[0.2em] uppercase">Solution</span>
            <p className="text-white/65 text-sm leading-relaxed mt-1">{project.solution}</p>
          </div>
          <div>
            <span
              className="text-[10px] font-mono tracking-[0.2em] uppercase"
              style={{ color: project.glowColor + "80" }}
            >
              Impact
            </span>
            <p
              className="text-sm leading-relaxed mt-1 font-medium"
              style={{ color: project.glowColor + "cc" }}
            >
              {project.impact}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-mono transition-colors duration-300"
              style={{
                background: project.glowColor + "10",
                border: `1px solid ${project.glowColor}22`,
                color: "rgba(255,255,255,0.45)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path
              d="M4 16L16 4M16 4H7M16 4V13"
              stroke={project.glowColor}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 lg:px-20"
      style={{ background: "linear-gradient(180deg, #060610 0%, #080810 100%)" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "80vw",
          height: "60vh",
          background: "radial-gradient(ellipse, rgba(0,212,255,0.04) 0%, transparent 70%)",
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
            Selected Work
          </p>
          <h2
            className="text-white font-bold tracking-[-0.025em] leading-none"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
          >
            Projects
          </h2>
          <p className="text-white/40 text-lg mt-4 max-w-xl leading-relaxed">
            Real systems. Real impact. Built from scratch with no shortcuts.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
