import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import chaosImg from "@/assets/chaos-data.jpg";
import engineImg from "@/assets/intelligence-engine.jpg";
import boardroomImg from "@/assets/boardroom.jpg";
import boardxLogo from "@/assets/boardx-logo.svg";

// Scene timing (seconds from start) — non-overlapping
const SCENE_DURATIONS = {
  intro: { start: 0, end: 7 },
  chaos: { start: 7, end: 15 },
  engine: { start: 15, end: 24 },
  structuring: { start: 24, end: 34 },
  boardroom: { start: 34, end: 42 },
  final: { start: 42, end: 51 },
};

const useAnimationTimer = (totalDuration: number) => {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const raw = (Date.now() - start) / 1000;
      setElapsed(raw % (totalDuration + 2));
    }, 50);
    return () => clearInterval(interval);
  }, [totalDuration]);
  return elapsed;
};

const isActive = (elapsed: number, scene: keyof typeof SCENE_DURATIONS) => {
  const s = SCENE_DURATIONS[scene];
  return elapsed >= s.start && elapsed < s.end;
};

const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

// ── Floating document that drifts down scattered ──
const ScatteredDoc = ({ delay, x, label, rotate }: { delay: number; x: number; label: string; rotate: number }) => (
  <motion.div
    className="absolute flex flex-col items-center"
    style={{ left: `calc(50% + ${x}px)` }}
    initial={{ y: -120, opacity: 0, rotate }}
    animate={{ y: 600, opacity: [0, 0.9, 0.8, 0] }}
    transition={{ duration: 7, delay, ease: "linear" }}
  >
    <div className="w-16 h-22 md:w-20 md:h-28 rounded border border-primary/40 bg-card/60 backdrop-blur-sm shadow-lg shadow-primary/10 p-2 space-y-1.5">
      <div className="h-1 bg-primary/40 rounded w-3/4" />
      <div className="h-1 bg-primary/25 rounded w-1/2" />
      <div className="h-1 bg-primary/25 rounded w-2/3" />
      <div className="h-1 bg-primary/20 rounded w-1/2" />
      <div className="h-1 bg-primary/15 rounded w-3/4" />
    </div>
    <span className="text-[9px] text-muted-foreground/80 mt-1 font-body tracking-wide">{label}</span>
  </motion.div>
);

// ── Converging document that flies toward center ──
const ConvergingDoc = ({ delay, startX, startY, label }: { delay: number; startX: number; startY: number; label: string }) => (
  <motion.div
    className="absolute flex flex-col items-center"
    style={{ left: `calc(50% + ${startX}px)`, top: `calc(50% + ${startY}px)` }}
    initial={{ opacity: 0, scale: 1 }}
    animate={{
      x: -startX,
      y: -startY,
      opacity: [0, 0.9, 0.9, 0],
      scale: [1, 1, 0.3, 0],
    }}
    transition={{ duration: 3, delay, ease: "easeInOut" }}
  >
    <div className="w-14 h-20 md:w-18 md:h-24 rounded border border-primary/50 bg-card/70 backdrop-blur-sm shadow-lg shadow-primary/15 p-1.5 space-y-1">
      <div className="h-0.5 bg-primary/40 rounded w-3/4" />
      <div className="h-0.5 bg-primary/25 rounded w-1/2" />
      <div className="h-0.5 bg-primary/25 rounded w-2/3" />
    </div>
    <span className="text-[8px] text-muted-foreground/70 mt-1 font-body">{label}</span>
  </motion.div>
);

// ── Scene 0: Intro — BoardX logo + byline ──
const IntroScene = () => (
  <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1.5 }}>
    <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, hsl(192 80% 8%) 0%, hsl(192 80% 4%) 100%)" }} />
    <motion.div className="absolute inset-0"
      style={{ background: "radial-gradient(ellipse at 50% 60%, hsl(174 100% 42% / 0.1) 0%, transparent 60%)" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 2 }} />

    <div className="relative z-10 text-center px-6">
      <motion.div className="mx-auto mb-10"
        initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 1.2 }}>
        <img src={boardxLogo} alt="BoardX" className="h-20 md:h-28 lg:h-36 mx-auto" style={{ filter: "drop-shadow(0 0 30px hsl(174 100% 42% / 0.5))" }} />
      </motion.div>
      <motion.div className="h-px w-40 mx-auto mb-8"
        style={{ background: "linear-gradient(90deg, transparent, hsl(174 100% 42% / 0.5), transparent)" }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 1 }} />
      <motion.p className="text-xl md:text-2xl lg:text-3xl text-foreground/90 font-display tracking-wider"
        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 1 }}>
        See Clearly. Decide Confidently. Lead Strategically.
      </motion.p>
    </div>
  </motion.div>
);

// ── Scene 1: Chaos — scattered files falling ──
const ChaosScene = () => {
  const docs = [
    { x: -280, delay: 0, label: "Emails", rotate: -12 },
    { x: -140, delay: 0.5, label: "Spreadsheets", rotate: 8 },
    { x: 0, delay: 0.2, label: "Board Packs", rotate: -5 },
    { x: 140, delay: 0.8, label: "Risk Registers", rotate: 15 },
    { x: 280, delay: 0.4, label: "KPI Reports", rotate: -8 },
    { x: -200, delay: 1.2, label: "Minutes", rotate: 10 },
    { x: 80, delay: 1.0, label: "Policies", rotate: -14 },
    { x: 220, delay: 1.4, label: "Compliance", rotate: 6 },
  ];

  return (
    <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1 }}>
      <img src={chaosImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background/70" />

      {/* Falling documents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {docs.map((d, i) => (
          <ScatteredDoc key={i} delay={d.delay} x={d.x} label={d.label} rotate={d.rotate} />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
          The Problem
        </motion.p>
        <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
          Governance Data is{" "}
          <span className="text-destructive" style={{ textShadow: "0 0 30px hsl(0 84% 60% / 0.5)" }}>Fragmented</span>
        </motion.h1>
        <motion.p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}>
          Emails. Spreadsheets. Board packs. Risk registers. All disconnected. All manual. All risky.
        </motion.p>
        <div className="flex flex-wrap justify-center gap-3">
          {["Version confusion", "Siloed risk data", "No single source of truth", "Manual reporting"].map((label, i) => (
            <motion.span key={label} className="px-4 py-2 rounded-full border border-destructive/30 bg-destructive/10 text-sm text-foreground/90 font-body"
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.5 + i * 0.2, duration: 0.4 }}>
              {label}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ── Scene 2: Engine — files converge into central platform ──
const EngineScene = () => {
  const convergingDocs = [
    { startX: -350, startY: -200, delay: 0.5, label: "Emails" },
    { startX: 350, startY: -150, delay: 0.8, label: "Spreadsheets" },
    { startX: -300, startY: 200, delay: 1.0, label: "Board Packs" },
    { startX: 300, startY: 180, delay: 1.2, label: "Risk Data" },
    { startX: -200, startY: -280, delay: 1.4, label: "Minutes" },
    { startX: 200, startY: 280, delay: 1.6, label: "KPIs" },
    { startX: -400, startY: 0, delay: 0.6, label: "Policies" },
    { startX: 400, startY: 50, delay: 1.1, label: "Compliance" },
  ];

  return (
    <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1.2 }}>
      <img src={engineImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/70" />

      {/* Central glowing platform */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-primary/60"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          style={{ boxShadow: "0 0 100px hsl(174 100% 42% / 0.35), inset 0 0 80px hsl(174 100% 42% / 0.15)" }} />
        <motion.div className="absolute inset-4 rounded-full border border-primary/30"
          initial={{ scale: 0 }} animate={{ scale: 1, opacity: 0.7 }}
          transition={{ duration: 1.2, delay: 0.8 }} />
        {/* Inner core glow */}
        <motion.div className="absolute inset-12 rounded-full bg-primary/20"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.2, 1], opacity: [0, 0.8, 0.5] }}
          transition={{ duration: 2, delay: 1.5 }}
          style={{ boxShadow: "0 0 60px hsl(174 100% 42% / 0.4)" }} />
      </div>

      {/* Converging documents flying toward center */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {convergingDocs.map((d, i) => (
          <ConvergingDoc key={i} delay={d.delay} startX={d.startX} startY={d.startY} label={d.label} />
        ))}
      </div>

      {/* Particle streams spiraling inward */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => {
          const angle = (i / 20) * Math.PI * 2;
          const radius = 300 + Math.random() * 150;
          const startX = Math.cos(angle) * radius;
          const startY = Math.sin(angle) * radius;
          return (
            <motion.div key={i} className="absolute w-1.5 h-1.5 rounded-full bg-primary"
              style={{
                left: `calc(50% + ${startX}px)`,
                top: `calc(50% + ${startY}px)`,
                boxShadow: "0 0 6px hsl(174 100% 42% / 0.6)",
              }}
              initial={{ opacity: 0, scale: 1 }}
              animate={{
                x: -startX,
                y: -startY,
                opacity: [0, 1, 1, 0],
                scale: [1, 1, 0.3, 0],
              }}
              transition={{ duration: 2.5, delay: 2 + i * 0.15, ease: "easeIn" }} />
          );
        })}
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
          The Transformation
        </motion.p>
        <motion.h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4"
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
          Chaos Becomes{" "}
          <span className="text-primary text-glow">Intelligence</span>
        </motion.h2>
        <motion.p className="text-lg text-foreground/80 max-w-lg mx-auto mb-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 0.8 }}>
          Every document. Every data point. Pulled into a single, structured intelligence engine.
        </motion.p>
        <motion.div className="inline-block px-6 py-2.5 rounded-full border border-primary/40 bg-primary/10 text-primary font-display text-sm tracking-widest"
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3, duration: 0.6 }}
          style={{ boxShadow: "0 0 30px hsl(174 100% 42% / 0.2)" }}>
          Governance Intelligence Platform
        </motion.div>
      </div>
    </motion.div>
  );
};

// ── Scene 3: Structuring — data becomes dashboards ──
const StructuringScene = () => (
  <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1 }}>
    <div className="absolute inset-0 gradient-radial opacity-50" />

    <div className="relative z-10 w-full max-w-5xl px-6">
      <motion.div className="text-center mb-10"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
        <p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-3">Intelligence Formation</p>
        <h2 className="text-4xl md:text-6xl font-display font-bold">
          Data Becomes <span className="text-primary text-glow">Insight</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-start justify-items-center">
        {/* Risk Cube */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }}>
          <div className="w-36 h-36 md:w-44 md:h-44 grid grid-cols-5 gap-[3px] p-3 rounded-lg border border-primary/30 bg-card box-glow">
            {Array.from({ length: 25 }).map((_, i) => {
              const r = Math.random();
              const c = r > 0.7 ? "bg-destructive/70" : r > 0.4 ? "bg-accent/60" : "bg-primary/50";
              return <div key={i} className={`rounded-sm ${c} ${r > 0.8 ? "animate-pulse-glow" : ""}`} />;
            })}
          </div>
          <p className="text-center text-xs text-foreground/70 mt-3 font-display tracking-wider">Risk Visibility</p>
        </motion.div>

        {/* KPI */}
        <motion.div className="w-36 md:w-44 rounded-lg border border-primary/30 bg-card p-4 box-glow"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}>
          <p className="text-xs text-foreground/70 font-display tracking-wider mb-3">Strategic Performance</p>
          {[{ l: "Revenue", v: "+12.4%", up: true }, { l: "Risk", v: "-8.2%", up: false }, { l: "Alignment", v: "92%", up: true }].map(k => (
            <div key={k.l} className="flex justify-between text-xs mb-1.5">
              <span className="text-foreground/60">{k.l}</span>
              <span className={k.up ? "text-primary font-semibold" : "text-accent font-semibold"}>{k.up ? "↑" : "↓"} {k.v}</span>
            </div>
          ))}
        </motion.div>

        {/* Compliance */}
        <motion.div className="flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.7 }}>
          <div className="relative w-32 h-32 md:w-40 md:h-40">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(192 30% 18%)" strokeWidth="5" />
              <motion.circle cx="50" cy="50" r="45" fill="none" stroke="hsl(174 100% 42%)" strokeWidth="5" strokeLinecap="round"
                strokeDasharray="283" initial={{ strokeDashoffset: 283 }} animate={{ strokeDashoffset: 17 }}
                transition={{ duration: 2, delay: 2 }}
                style={{ filter: "drop-shadow(0 0 10px hsl(174 100% 42% / 0.6))" }} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl md:text-3xl font-display font-bold text-primary text-glow">94%</span>
            </div>
          </div>
          <p className="text-xs text-foreground/70 mt-3 font-display tracking-wider">Compliance Assurance</p>
        </motion.div>

        {/* Decision Timeline */}
        <motion.div className="w-36 md:w-44 flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.7 }}>
          <p className="text-xs text-foreground/70 font-display tracking-wider mb-4">Decision Accountability</p>
          <div className="w-full space-y-3">
            {["Proposed", "Reviewed", "Approved", "Enacted"].map((step, i) => (
              <motion.div key={step} className="flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.3 + i * 0.3, duration: 0.4 }}>
                <div className={`w-3 h-3 rounded-full ${i <= 2 ? "bg-primary border border-primary" : "bg-muted border border-muted-foreground/40"}`}
                  style={i <= 2 ? { boxShadow: "0 0 10px hsl(174 100% 42% / 0.5)" } : {}} />
                <span className="text-xs text-foreground/70">{step}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Neural connection line */}
      <motion.div className="mt-10 h-px mx-auto max-w-md"
        style={{ background: "linear-gradient(90deg, transparent, hsl(174 100% 42% / 0.5), transparent)" }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 3.5, duration: 1.5 }} />
    </div>
  </motion.div>
);

// ── Scene 4: Boardroom ──
const BoardroomScene = () => {
  const outcomes = ["Save Time", "Gain Strategic Clarity", "See Risk in Minutes", "Protect Directors", "Protect the Organisation"];
  return (
    <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1.2 }}>
      <img src={boardroomImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/20 to-background/60" />

      {/* Shield glow */}
      <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 2 }}>
        <div className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full"
          style={{ background: "radial-gradient(ellipse, hsl(174 100% 42% / 0.12) 0%, transparent 70%)" }} />
      </motion.div>

      <div className="relative z-10 text-center px-6">
        <motion.p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
          Board-Level Outcome
        </motion.p>
        <motion.h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-8"
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
          See Clearly. Decide Confidently. <span className="text-primary text-glow">Lead Strategically.</span>
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {outcomes.map((text, i) => (
            <motion.div key={text} className="px-5 py-2.5 rounded-full border border-primary/30 bg-primary/10 text-foreground font-display text-sm"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + i * 0.25, duration: 0.5 }}
              style={{ boxShadow: "0 0 15px hsl(174 100% 42% / 0.1)" }}>
              {text}
            </motion.div>
          ))}
        </div>
        <motion.p className="text-foreground/70 text-base italic font-display"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5, duration: 1 }}>
          Evidence. Oversight. Accountability.
        </motion.p>
      </div>
    </motion.div>
  );
};

// ── Scene 5: Final ──
const FinalScene = () => (
  <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1.5 }}>
    <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 60%, hsl(192 80% 8%) 0%, hsl(192 80% 5%) 100%)" }} />
    <motion.div className="absolute bottom-0 left-0 right-0 h-1/2"
      style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(174 100% 42% / 0.15) 0%, transparent 60%)" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 2 }} />

    <div className="relative z-10 text-center px-6">
      {/* Shield icon */}
      <motion.div className="mx-auto mb-8 w-24 h-24"
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1 }}>
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <defs>
            <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(174 100% 42%)" />
              <stop offset="100%" stopColor="hsl(174 100% 42% / 0.3)" />
            </linearGradient>
          </defs>
          <path d="M40 8 L68 22 L68 42 C68 58 54 70 40 74 C26 70 12 58 12 42 L12 22 Z"
            fill="none" stroke="url(#sg)" strokeWidth="2" style={{ filter: "drop-shadow(0 0 15px hsl(174 100% 42% / 0.5))" }} />
          <path d="M40 18 L58 28 L58 42 C58 53 49 62 40 65 C31 62 22 53 22 42 L22 28 Z"
            fill="hsl(174 100% 42% / 0.1)" stroke="hsl(174 100% 42% / 0.3)" strokeWidth="1" />
        </svg>
      </motion.div>

      <motion.div className="mb-6"
        initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
        <img src={boardxLogo} alt="BoardX" className="h-16 md:h-24 lg:h-28 mx-auto" style={{ filter: "drop-shadow(0 0 20px hsl(174 100% 42% / 0.4))" }} />
      </motion.div>
      <motion.p className="text-xl md:text-2xl text-foreground/80 font-display tracking-wider mb-8"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}>
        The Governance Intelligence Platform
      </motion.p>
      <motion.div className="h-px w-32 mx-auto mb-8"
        style={{ background: "linear-gradient(90deg, transparent, hsl(174 100% 42% / 0.5), transparent)" }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 2, duration: 1 }} />
      <motion.p className="text-2xl md:text-3xl text-foreground font-display font-medium"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }}>
        Lead with Clarity. Decide with Confidence.
      </motion.p>
    </div>
  </motion.div>
);

// ── Progress bar ──
const ProgressBar = ({ elapsed, total }: { elapsed: number; total: number }) => (
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 w-48">
    <div className="h-[2px] bg-primary/15 rounded-full overflow-hidden">
      <motion.div className="h-full bg-primary/60 rounded-full" style={{ width: `${Math.min((elapsed / total) * 100, 100)}%` }} />
    </div>
  </div>
);

// ── Main Component ──
const GovernanceAnimation = () => {
  const totalDuration = SCENE_DURATIONS.final.end;
  const elapsed = useAnimationTimer(totalDuration);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        {isActive(elapsed, "intro") && <IntroScene key="intro" />}
        {isActive(elapsed, "chaos") && <ChaosScene key="chaos" />}
        {isActive(elapsed, "engine") && <EngineScene key="engine" />}
        {isActive(elapsed, "structuring") && <StructuringScene key="structuring" />}
        {isActive(elapsed, "boardroom") && <BoardroomScene key="boardroom" />}
        {isActive(elapsed, "final") && <FinalScene key="final" />}
      </AnimatePresence>

      <ProgressBar elapsed={elapsed} total={totalDuration} />
    </div>
  );
};

export default GovernanceAnimation;
