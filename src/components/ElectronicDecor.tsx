/**
 * ElectronicDecor — pure CSS animated SVG elements.
 * No JS, no rAF, no Framer Motion. Zero runtime cost.
 * Renders resistors, capacitors, IC chips, LEDs, traces.
 */
export default function ElectronicDecor({
  className = "",
  variant = "skills",
}: {
  className?: string;
  variant?: "skills" | "about" | "vision";
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.055 }}
      >
        {/* ─── Circuit traces ─── */}
        <g stroke="#00d4ff" strokeWidth="1">
          {/* Horizontal trace top-left */}
          <path
            d="M 20 80 H 120 V 160 H 260"
            strokeDasharray="200"
            strokeDashoffset="200"
            style={{ animation: "drawTrace 3s ease forwards 0.3s" }}
          />
          {/* Vertical trace left */}
          <path
            d="M 60 200 V 400 H 180 V 480"
            strokeDasharray="300"
            strokeDashoffset="300"
            style={{ animation: "drawTrace 3.5s ease forwards 0.8s" }}
          />
          {/* Horizontal trace bottom-right */}
          <path
            d="M 1200 600 H 1380 V 500 H 1300 V 380"
            strokeDasharray="400"
            strokeDashoffset="400"
            style={{ animation: "drawTrace 4s ease forwards 0.5s" }}
          />
          {/* Mid trace */}
          <path
            d="M 700 40 H 900 V 120 H 1050"
            strokeDasharray="350"
            strokeDashoffset="350"
            style={{ animation: "drawTrace 3s ease forwards 1.2s" }}
          />
          {/* Bottom-left trace */}
          <path
            d="M 100 620 H 300 V 560 H 460 V 620 H 600"
            strokeDasharray="500"
            strokeDashoffset="500"
            style={{ animation: "drawTrace 5s ease forwards 0.6s" }}
          />
        </g>

        {/* ─── Junction dots ─── */}
        <g fill="#00d4ff" style={{ animation: "fadeIn 1s ease forwards 2s", opacity: 0 }}>
          <circle cx="120" cy="80"  r="3" />
          <circle cx="260" cy="160" r="3" />
          <circle cx="180" cy="400" r="3" />
          <circle cx="900" cy="40"  r="3" />
          <circle cx="900" cy="120" r="3" />
          <circle cx="300" cy="620" r="3" />
          <circle cx="460" cy="560" r="3" />
        </g>

        {/* ─── Resistor symbols (rectangle on a trace) ─── */}
        <g stroke="#a855f7" strokeWidth="1" fill="none">
          {/* Resistor 1 — horizontal */}
          <line x1="300" y1="160" x2="340" y2="160" />
          <rect x="340" y="153" width="50" height="14" rx="2" />
          <line x1="390" y1="160" x2="430" y2="160" />
          {/* Resistor 2 — vertical */}
          <line x1="180" y1="290" x2="180" y2="320" />
          <rect x="173" y="320" width="14" height="44" rx="2" />
          <line x1="180" y1="364" x2="180" y2="390" />
          {/* Resistor 3 */}
          <line x1="1050" y1="120" x2="1090" y2="120" />
          <rect x="1090" y="113" width="50" height="14" rx="2" />
          <line x1="1140" y1="120" x2="1180" y2="120" />
        </g>

        {/* ─── Capacitor symbols ─── */}
        <g stroke="#10b981" strokeWidth="1.2" fill="none">
          {/* Cap 1 */}
          <line x1="550" y1="40" x2="550" y2="72" />
          <line x1="534" y1="72" x2="566" y2="72" />
          <line x1="534" y1="82" x2="566" y2="82" />
          <line x1="550" y1="82" x2="550" y2="114" />
          {/* Cap 2 */}
          <line x1="1300" y1="340" x2="1300" y2="360" />
          <line x1="1284" y1="360" x2="1316" y2="360" />
          <line x1="1284" y1="370" x2="1316" y2="370" />
          <line x1="1300" y1="370" x2="1300" y2="390" />
        </g>

        {/* ─── IC Chip outlines ─── */}
        <g stroke="#00d4ff" strokeWidth="1" fill="none" opacity="0.8">
          {/* Chip 1 */}
          <rect x="200" y="200" width="80" height="60" rx="3" />
          {/* Pins left */}
          <line x1="200" y1="215" x2="188" y2="215" />
          <line x1="200" y1="230" x2="188" y2="230" />
          <line x1="200" y1="245" x2="188" y2="245" />
          {/* Pins right */}
          <line x1="280" y1="215" x2="292" y2="215" />
          <line x1="280" y1="230" x2="292" y2="230" />
          <line x1="280" y1="245" x2="292" y2="245" />
          {/* Notch */}
          <path d="M 230 200 a 10 10 0 0 1 20 0" />

          {/* Chip 2 — top right */}
          <rect x="1100" y="480" width="100" height="70" rx="3" />
          <line x1="1100" y1="497" x2="1086" y2="497" />
          <line x1="1100" y1="514" x2="1086" y2="514" />
          <line x1="1100" y1="531" x2="1086" y2="531" />
          <line x1="1200" y1="497" x2="1214" y2="497" />
          <line x1="1200" y1="514" x2="1214" y2="514" />
          <line x1="1200" y1="531" x2="1214" y2="531" />
          <path d="M 1138 480 a 12 12 0 0 1 24 0" />
        </g>

        {/* ─── LED symbols ─── */}
        <g fill="none">
          {/* LED 1 — cyan */}
          <circle
            cx="430"
            cy="160"
            r="5"
            stroke="#00d4ff"
            strokeWidth="1.2"
            style={{ animation: "ledBlink 2.5s ease-in-out infinite 0.5s" }}
          />
          <circle
            cx="430"
            cy="160"
            r="9"
            stroke="#00d4ff"
            strokeWidth="0.5"
            opacity="0.4"
            style={{ animation: "ledBlink 2.5s ease-in-out infinite 0.5s" }}
          />
          {/* LED 2 — purple */}
          <circle
            cx="60"
            cy="480"
            r="5"
            stroke="#a855f7"
            strokeWidth="1.2"
            style={{ animation: "ledBlink 3s ease-in-out infinite 1.2s" }}
          />
          <circle
            cx="60"
            cy="480"
            r="9"
            stroke="#a855f7"
            strokeWidth="0.5"
            opacity="0.4"
            style={{ animation: "ledBlink 3s ease-in-out infinite 1.2s" }}
          />
          {/* LED 3 — green */}
          <circle
            cx="1050"
            cy="40"
            r="5"
            stroke="#10b981"
            strokeWidth="1.2"
            style={{ animation: "ledBlink 2s ease-in-out infinite 0.8s" }}
          />
          {/* LED 4 */}
          <circle
            cx="600"
            cy="620"
            r="5"
            stroke="#00d4ff"
            strokeWidth="1.2"
            style={{ animation: "ledBlink 3.5s ease-in-out infinite 2s" }}
          />
        </g>

        {/* ─── Ground symbol ─── */}
        <g stroke="#a855f7" strokeWidth="1" opacity="0.7">
          <line x1="180" y1="480" x2="180" y2="496" />
          <line x1="164" y1="496" x2="196" y2="496" />
          <line x1="168" y1="504" x2="192" y2="504" />
          <line x1="173" y1="512" x2="187" y2="512" />
        </g>

        {/* variant-specific extras */}
        {variant === "about" && (
          <>
            {/* Microcontroller outline top-right */}
            <g stroke="#00d4ff" strokeWidth="1" fill="none" opacity="0.6">
              <rect x="1240" y="100" width="120" height="100" rx="4" />
              {[0,1,2,3].map(i => (
                <line key={i} x1="1240" y1={120 + i * 22} x2="1222" y2={120 + i * 22} />
              ))}
              {[0,1,2,3].map(i => (
                <line key={i} x1="1360" y1={120 + i * 22} x2="1378" y2={120 + i * 22} />
              ))}
              <path d="M 1282 100 a 18 18 0 0 1 36 0" />
            </g>
          </>
        )}
      </svg>

      <style>{`
        @keyframes drawTrace {
          to { stroke-dashoffset: 0; }
        }
        @keyframes ledBlink {
          0%, 100% { opacity: 0.25; }
          50%       { opacity: 1; }
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
