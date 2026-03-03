import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import chaosImg from "@/assets/chaos-data.jpg";
import engineImg from "@/assets/intelligence-engine.jpg";
import boardroomImg from "@/assets/boardroom.jpg";

// Scene timing (seconds from start)
const SCENE_DURATIONS = {
  chaos: { start: 0, end: 8 },
  engine: { start: 7, end: 16 },
  structuring: { start: 15, end: 26 },
  boardroom: { start: 25, end: 34 },
  final: { start: 33, end: 44 },
};

const useAnimationTimer = (totalDuration: number) => {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const raw = (Date.now() - start) / 1000;
      setElapsed(raw % (totalDuration + 2)); // +2s pause before loop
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

// ── Falling document particles ──
const FallingDoc = ({ delay, x }: { delay: number; x: number }) => (
  <motion.div
    className="absolute w-14 h-20 rounded-sm border border-primary/20 bg-secondary/20 backdrop-blur-sm"
    style={{ left: `calc(50% + ${x}px)` }}
    initial={{ y: -100, opacity: 0, rotate: Math.random() * 20 - 10 }}
    animate={{ y: 700, opacity: [0, 0.5, 0.3, 0] }}
    transition={{ duration: 6, delay, ease: "linear" }}
  >
    <div className="p-1.5 space-y-1">
      <div className="h-0.5 bg-primary/20 rounded w-3/4" />
      <div className="h-0.5 bg-primary/10 rounded w-1/2" />
      <div className="h-0.5 bg-primary/10 rounded w-2/3" />
    </div>
  </motion.div>
);

// ── Scene 1: Chaos ──
const ChaosScene = () => {
  const labels = ["Email threads", "Manual reports", "Version confusion", "Siloed risk data", "Scattered KPIs"];
  return (
    <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1 }}>
      <img src={chaosImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background/80" />
      
      {/* Falling docs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[-220, -80, 60, 180, -350, 300].map((x, i) => (
          <FallingDoc key={i} delay={i * 0.6} x={x} />
        ))}
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
          The Problem
        </motion.p>
        <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
          From <span className="text-primary text-glow">Chaos</span> to <span className="text-primary text-glow">Clarity</span>
        </motion.h1>
        <motion.p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}>
          Governance data is scattered and siloed. Complexity grows. Clarity fades.
        </motion.p>
        <div className="flex flex-wrap justify-center gap-2">
          {labels.map((label, i) => (
            <motion.span key={label} className="px-3 py-1.5 rounded border border-primary/15 bg-secondary/40 text-xs text-muted-foreground font-body"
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

// ── Scene 2: Engine ──
const EngineScene = () => (
  <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1.2 }}>
    <img src={engineImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
    <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background/80" />

    {/* Circular platform */}
    <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 pointer-events-none">
      <motion.div className="w-72 h-72 md:w-96 md:h-96 rounded-full border-2 border-primary/40"
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        style={{ boxShadow: "0 0 80px hsl(174 100% 42% / 0.2), inset 0 0 60px hsl(174 100% 42% / 0.1)" }} />
      <motion.div className="absolute inset-6 rounded-full border border-primary/15"
        initial={{ scale: 0 }} animate={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 1.2, delay: 0.8 }} />
    </div>

    {/* Beam */}
    <motion.div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[2px] pointer-events-none"
      style={{ background: "linear-gradient(to top, hsl(174 100% 42%), hsl(174 100% 42% / 0.3), transparent)", boxShadow: "0 0 40px hsl(174 100% 42% / 0.3)" }}
      initial={{ height: 0, opacity: 0 }} animate={{ height: "65vh", opacity: 1 }}
      transition={{ duration: 2, delay: 1 }} />

    {/* Particle streams going up */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-primary"
          style={{ left: `${45 + Math.random() * 10}%`, bottom: "15%" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -500 - Math.random() * 300, opacity: [0, 1, 0.5, 0] }}
          transition={{ duration: 3, delay: 1.5 + i * 0.2, ease: "easeOut" }} />
      ))}
    </div>

    <div className="relative z-10 text-center px-6">
      <motion.p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.6 }}>
        The Engine
      </motion.p>
      <motion.h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-4"
        initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.8 }}>
        Intelligence <span className="text-primary text-glow">Activates</span>
      </motion.h2>
      <motion.p className="text-base text-muted-foreground max-w-md mx-auto mb-6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.8 }}>
        Chaos dissolves into particles. Data reorganises into structured intelligence.
      </motion.p>
      <motion.div className="inline-block px-5 py-2 rounded-full border border-primary/25 bg-primary/5 text-primary font-display text-xs tracking-widest"
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3, duration: 0.6 }}>
        Governance Intelligence Platform
      </motion.div>
    </div>
  </motion.div>
);

// ── Scene 3: Structuring ──
const StructuringScene = () => (
  <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1 }}>
    <div className="absolute inset-0 gradient-radial opacity-40" />

    <div className="relative z-10 w-full max-w-5xl px-6">
      <motion.div className="text-center mb-10"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
        <p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-3">Intelligence Formation</p>
        <h2 className="text-3xl md:text-5xl font-display font-bold">
          Data Becomes <span className="text-primary text-glow">Insight</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-start justify-items-center">
        {/* Risk Cube */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }}>
          <div className="w-32 h-32 md:w-40 md:h-40 grid grid-cols-5 gap-[2px] p-2 rounded-lg border border-primary/20 bg-card box-glow">
            {Array.from({ length: 25 }).map((_, i) => {
              const r = Math.random();
              const c = r > 0.7 ? "bg-destructive/60" : r > 0.4 ? "bg-accent/50" : "bg-primary/40";
              return <div key={i} className={`rounded-sm ${c} ${r > 0.8 ? "animate-pulse-glow" : ""}`} />;
            })}
          </div>
          <p className="text-center text-[10px] text-muted-foreground mt-2 font-display tracking-wider">Risk Visibility</p>
        </motion.div>

        {/* KPI */}
        <motion.div className="w-32 md:w-40 rounded-lg border border-primary/20 bg-card p-3 box-glow"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }}>
          <p className="text-[10px] text-muted-foreground font-display tracking-wider mb-2">Strategic Performance</p>
          {[{ l: "Revenue", v: "+12.4%", up: true }, { l: "Risk", v: "-8.2%", up: false }, { l: "Alignment", v: "92%", up: true }].map(k => (
            <div key={k.l} className="flex justify-between text-[10px] mb-1">
              <span className="text-muted-foreground">{k.l}</span>
              <span className={k.up ? "text-primary" : "text-accent"}>{k.up ? "↑" : "↓"} {k.v}</span>
            </div>
          ))}
        </motion.div>

        {/* Compliance */}
        <motion.div className="flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.7 }}>
          <div className="relative w-28 h-28 md:w-36 md:h-36">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(192 30% 18%)" strokeWidth="4" />
              <motion.circle cx="50" cy="50" r="45" fill="none" stroke="hsl(174 100% 42%)" strokeWidth="4" strokeLinecap="round"
                strokeDasharray="283" initial={{ strokeDashoffset: 283 }} animate={{ strokeDashoffset: 17 }}
                transition={{ duration: 2, delay: 2 }}
                style={{ filter: "drop-shadow(0 0 8px hsl(174 100% 42% / 0.5))" }} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl md:text-2xl font-display font-bold text-primary text-glow">94%</span>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2 font-display tracking-wider">Compliance Assurance</p>
        </motion.div>

        {/* Decision Timeline */}
        <motion.div className="w-32 md:w-40 flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.7 }}>
          <p className="text-[10px] text-muted-foreground font-display tracking-wider mb-3">Decision Accountability</p>
          <div className="w-full space-y-2">
            {["Proposed", "Reviewed", "Approved", "Enacted"].map((step, i) => (
              <motion.div key={step} className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.3 + i * 0.3, duration: 0.4 }}>
                <div className={`w-2.5 h-2.5 rounded-full ${i <= 2 ? "bg-primary/60 border border-primary" : "bg-muted border border-muted-foreground/30"}`}
                  style={i <= 2 ? { boxShadow: "0 0 8px hsl(174 100% 42% / 0.4)" } : {}} />
                <span className="text-[10px] text-muted-foreground">{step}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Neural lines */}
      <motion.div className="mt-10 h-px mx-auto max-w-md"
        style={{ background: "linear-gradient(90deg, transparent, hsl(174 100% 42% / 0.3), transparent)" }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 3.5, duration: 1.5 }} />
    </div>
  </motion.div>
);

// ── Scene 4: Boardroom ──
const BoardroomScene = () => {
  const outcomes = ["Save Time", "Gain Strategic Clarity", "See Risk in Minutes", "Protect Directors", "Protect the Organisation"];
  return (
    <motion.div className="absolute inset-0 flex items-center justify-center" variants={fadeVariants} initial="hidden" animate="visible" exit="exit" transition={{ duration: 1.2 }}>
      <img src={boardroomImg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/70" />

      {/* Shield glow */}
      <motion.div className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 2 }}>
        <div className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full"
          style={{ background: "radial-gradient(ellipse, hsl(174 100% 42% / 0.08) 0%, transparent 70%)" }} />
      </motion.div>

      <div className="relative z-10 text-center px-6">
        <motion.p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
          Board-Level Outcome
        </motion.p>
        <motion.h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-8"
          initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }}>
          Confidence, <span className="text-primary text-glow">Not Complexity</span>
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {outcomes.map((text, i) => (
            <motion.div key={text} className="px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-foreground font-display text-sm"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + i * 0.25, duration: 0.5 }}>
              {text}
            </motion.div>
          ))}
        </div>
        <motion.p className="text-muted-foreground text-sm italic"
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
      style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(174 100% 42% / 0.1) 0%, transparent 60%)" }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 2 }} />

    <div className="relative z-10 text-center px-6">
      {/* Shield icon */}
      <motion.div className="mx-auto mb-6 w-20 h-20"
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 1 }}>
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <defs>
            <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(174 100% 42%)" />
              <stop offset="100%" stopColor="hsl(174 100% 42% / 0.3)" />
            </linearGradient>
          </defs>
          <path d="M40 8 L68 22 L68 42 C68 58 54 70 40 74 C26 70 12 58 12 42 L12 22 Z"
            fill="none" stroke="url(#sg)" strokeWidth="2" style={{ filter: "drop-shadow(0 0 12px hsl(174 100% 42% / 0.4))" }} />
          <path d="M40 18 L58 28 L58 42 C58 53 49 62 40 65 C31 62 22 53 22 42 L22 28 Z"
            fill="hsl(174 100% 42% / 0.08)" stroke="hsl(174 100% 42% / 0.2)" strokeWidth="1" />
        </svg>
      </motion.div>

      <motion.h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-glow text-primary mb-3"
        initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
        BoardX
      </motion.h2>
      <motion.p className="text-lg md:text-xl text-muted-foreground font-display tracking-wider mb-6"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}>
        The Governance Intelligence Platform
      </motion.p>
      <motion.div className="h-px w-24 mx-auto mb-6"
        style={{ background: "linear-gradient(90deg, transparent, hsl(174 100% 42% / 0.4), transparent)" }}
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 2, duration: 1 }} />
      <motion.p className="text-xl md:text-2xl text-foreground font-display font-medium"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }}>
        Lead with Clarity. Decide with Confidence.
      </motion.p>
    </div>
  </motion.div>
);

// ── Progress bar ──
const ProgressBar = ({ elapsed, total }: { elapsed: number; total: number }) => (
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50 w-48">
    <div className="h-[2px] bg-primary/10 rounded-full overflow-hidden">
      <motion.div className="h-full bg-primary/50 rounded-full" style={{ width: `${Math.min((elapsed / total) * 100, 100)}%` }} />
    </div>
  </div>
);

// ── Main Component ──
const GovernanceAnimation = () => {
  const elapsed = useAnimationTimer();
  const totalDuration = SCENE_DURATIONS.final.end;

  // Restart logic
  const [key, setKey] = useState(0);
  const [showReplay, setShowReplay] = useState(false);

  useEffect(() => {
    if (elapsed >= totalDuration) {
      setShowReplay(true);
    }
  }, [elapsed, totalDuration]);

  const handleReplay = () => {
    setShowReplay(false);
    setKey(k => k + 1);
  };

  return (
    <div key={key} className="relative w-full h-screen overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        {isActive(elapsed, "chaos") && <ChaosScene key="chaos" />}
        {isActive(elapsed, "engine") && <EngineScene key="engine" />}
        {isActive(elapsed, "structuring") && <StructuringScene key="structuring" />}
        {isActive(elapsed, "boardroom") && <BoardroomScene key="boardroom" />}
        {isActive(elapsed, "final") && <FinalScene key="final" />}
      </AnimatePresence>

      {!showReplay && <ProgressBar elapsed={elapsed} total={totalDuration} />}

      {/* Replay button */}
      <AnimatePresence>
        {showReplay && (
          <motion.button
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 px-6 py-2.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-display text-sm tracking-wider cursor-pointer hover:bg-primary/20 transition-colors"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={handleReplay}
          >
            Replay
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GovernanceAnimation;
