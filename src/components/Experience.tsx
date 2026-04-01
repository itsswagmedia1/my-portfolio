"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  accent: string;
  glow: string;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Drone & IoT Engineer",
    company: "MDB Electrosoft",
    period: "2023 – Present",
    type: "Industry",
    description:
      "Designed and deployed drone systems and IoT solutions for real-world industrial applications. Led hardware integration, sensor fusion, and field testing of autonomous systems.",
    highlights: [
      "ESP32-based automation deployments",
      "Flight controller integration & tuning",
      "Sensor fusion systems for navigation",
      "Client-facing drone demos & training",
    ],
    accent: "from-cyan-500/10 to-blue-500/5",
    glow: "#00d4ff",
  },
  {
    role: "Robotics & Electronics Trainer",
    company: "Atal Tinkering Lab",
    period: "2022 – Present",
    type: "Education",
    description:
      "Trained school and college students in robotics, electronics fundamentals, Arduino programming, and creative problem-solving. Sparked the next generation of Indian engineers.",
    highlights: [
      "Trained 200+ students in robotics",
      "Designed hands-on curriculum",
      "Arduino & microcontroller workshops",
      "Project mentorship & competitions",
    ],
    accent: "from-violet-500/10 to-purple-500/5",
    glow: "#a855f7",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-12 lg:px-20"
      style={{ background: "linear-gradient(180deg, #060610 0%, #050508 100%)" }}
    >
      <div className="max-w-7xl mx-auto">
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
            Where I&apos;ve Worked
          </p>
          <h2
            className="text-white font-bold tracking-[-0.025em] leading-none"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6.5rem)" }}
          >
            Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="absolute left-0 top-0 bottom-0 w-px origin-top hidden md:block"
            style={{ background: "linear-gradient(180deg, #00d4ff30, #a855f730, transparent)" }}
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 + idx * 0.15 }}
                className="relative md:pl-12"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-0 top-2 w-2.5 h-2.5 rounded-full -translate-x-[4.5px] hidden md:block"
                  style={{
                    background: exp.glow,
                    boxShadow: `0 0 12px 3px ${exp.glow}50`,
                  }}
                />

                <div
                  className="group rounded-2xl p-6 md:p-8 relative overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {/* Hover gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${exp.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />
                  <div className="relative">
                    {/* Top bar */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className="text-[10px] font-mono tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
                            style={{
                              background: exp.glow + "12",
                              border: `1px solid ${exp.glow}25`,
                              color: exp.glow,
                            }}
                          >
                            {exp.type}
                          </span>
                        </div>
                        <h3
                          className="text-white text-xl md:text-2xl font-bold tracking-tight"
                        >
                          {exp.role}
                        </h3>
                        <p
                          className="text-base font-medium mt-1"
                          style={{ color: exp.glow + "cc" }}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-white/30 text-sm font-mono shrink-0">{exp.period}</span>
                    </div>

                    {/* Description */}
                    <p className="text-white/50 text-sm leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {exp.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2.5">
                          <div
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ background: exp.glow + "80" }}
                          />
                          <span className="text-white/50 text-sm">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
