"use client";

import { motion, useScroll, useTransform } from "framer-motion";

interface TextSection {
  threshold: number;
  badge?: string;
  line1: string;
  line2: string;
  sub?: string;
  align: "center" | "left" | "right";
  accentColor?: string;
}

const SECTIONS: TextSection[] = [
  {
    threshold: 0,
    badge: "Final Year Engineer · Amravati, India",
    line1: "Tejas Sonone",
    line2: "Hustle in your 20s.",
    sub: "Engineer  ·  Creator  ·  Innovator",
    align: "center",
    accentColor: "#00d4ff",
  },
  {
    threshold: 0.3,
    line1: "AI Developer.",
    line2: "Embedded Systems.",
    sub: "Drones  ·  IoT  ·  Machine Intelligence",
    align: "left",
    accentColor: "#a855f7",
  },
  {
    threshold: 0.6,
    line1: "Build the Future.",
    line2: "Starting Now.",
    sub: "AI  ·  Embedded  ·  Autonomous Systems",
    align: "right",
    accentColor: "#00d4ff",
  },
];

function SectionText({
  section,
  scrollYProgress,
}: {
  section: TextSection;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const fadeInStart  = section.threshold;
  const fadeInEnd    = section.threshold + 0.05;
  const fadeOutStart = section.threshold + 0.22;
  const fadeOutEnd   = section.threshold + 0.27;

  const opacity = useTransform(
    scrollYProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [40, 0, -16, -40]
  );

  const alignClass = {
    center: "items-center text-center",
    left:   "items-start text-left  pl-8 md:pl-20",
    right:  "items-end   text-right pr-8 md:pr-20",
  }[section.align];

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex flex-col justify-center gap-2 pointer-events-none ${alignClass}`}
    >
      {/* Badge */}
      {section.badge && (
        <span
          className="font-mono text-[11px] tracking-[0.25em] uppercase px-4 py-1.5 rounded-full mb-3 self-center"
          style={{
            background: "rgba(0,212,255,0.07)",
            border: "1px solid rgba(0,212,255,0.2)",
            color: "rgba(0,212,255,0.85)",
            backdropFilter: "blur(12px)",
          }}
        >
          {section.badge}
        </span>
      )}

      {/* Line 1 — sleek, not crushing */}
      <span
        className="text-white font-semibold leading-[1.0] tracking-[-0.02em]"
        style={{
          fontSize: "clamp(2.4rem, 7.5vw, 7.5rem)",
          textShadow: "0 2px 40px rgba(0,0,0,0.9)",
          letterSpacing: "-0.02em",
        }}
      >
        {section.line1}
      </span>

      {/* Line 2 — lighter gradient */}
      <span
        className="font-medium leading-[1.0] tracking-[-0.015em]"
        style={{
          fontSize: "clamp(1.8rem, 5.5vw, 5.5rem)",
          background: `linear-gradient(135deg, ${section.accentColor ?? "#ffffff"}cc 0%, rgba(255,255,255,0.25) 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          textShadow: "none",
        }}
      >
        {section.line2}
      </span>

      {/* Subtitle */}
      {section.sub && (
        <span
          className="font-mono text-[11px] md:text-xs tracking-[0.26em] uppercase mt-4"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          {section.sub}
        </span>
      )}
    </motion.div>
  );
}

interface OverlayProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function Overlay({ containerRef }: OverlayProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.82, 0.88], [0, 1]);
  const ctaY       = useTransform(scrollYProgress, [0.82, 0.88], [24, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {SECTIONS.map((section) => (
          <SectionText
            key={section.threshold}
            section={section}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: indicatorOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span
            className="text-[10px] tracking-[0.28em] uppercase font-mono"
            style={{ color: "rgba(0,212,255,0.5)" }}
          >
            Scroll
          </span>
          <div
            className="relative w-px h-12 overflow-hidden"
            style={{ background: "rgba(0,212,255,0.1)" }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ height: "40%", background: "rgba(0,212,255,0.7)" }}
              animate={{ y: ["0%", "260%"] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* Explore CTA */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-auto"
        >
          <span
            className="font-mono text-[10px] tracking-[0.28em] uppercase"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            Explore My Work
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12l7 7 7-7"
                stroke="rgba(0,212,255,0.6)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
