import { motion } from "framer-motion";

const RiskCube = () => (
  <motion.div
    className="relative"
    initial={{ opacity: 0, rotateY: -30 }}
    whileInView={{ opacity: 1, rotateY: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    style={{ perspective: "800px" }}
  >
    <div className="w-48 h-48 md:w-56 md:h-56 grid grid-cols-5 gap-[2px] p-2 rounded-lg border border-primary/20 bg-card box-glow">
      {Array.from({ length: 25 }).map((_, i) => {
        const risk = Math.random();
        const color = risk > 0.7 ? "bg-destructive/70" : risk > 0.4 ? "bg-accent/60" : "bg-primary/50";
        const pulse = risk > 0.8;
        return (
          <motion.div
            key={i}
            className={`rounded-sm ${color} ${pulse ? "animate-pulse-glow" : ""}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.05 * i }}
            viewport={{ once: true }}
          />
        );
      })}
    </div>
    <p className="text-center text-xs text-muted-foreground mt-3 font-display tracking-wider">Risk Visibility</p>
  </motion.div>
);

const ComplianceMeter = () => (
  <motion.div
    className="flex flex-col items-center"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1, delay: 0.3 }}
    viewport={{ once: true }}
  >
    <div className="relative w-36 h-36 md:w-44 md:h-44">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(192 30% 18%)" strokeWidth="4" />
        <motion.circle
          cx="50" cy="50" r="45" fill="none"
          stroke="hsl(174 100% 42%)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="283"
          initial={{ strokeDashoffset: 283 }}
          whileInView={{ strokeDashoffset: 17 }}
          transition={{ duration: 2, delay: 0.5 }}
          viewport={{ once: true }}
          style={{ filter: "drop-shadow(0 0 8px hsl(174 100% 42% / 0.5))" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl md:text-3xl font-display font-bold text-primary text-glow">94%</span>
      </div>
    </div>
    <p className="text-xs text-muted-foreground mt-3 font-display tracking-wider">Compliance Assurance</p>
  </motion.div>
);

const KPIPanel = () => (
  <motion.div
    className="w-48 md:w-56 rounded-lg border border-primary/20 bg-card p-4 box-glow"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    viewport={{ once: true }}
  >
    <p className="text-xs text-muted-foreground font-display tracking-wider mb-3">Strategic Performance</p>
    <div className="space-y-3">
      {[
        { label: "Revenue Growth", value: "+12.4%", up: true },
        { label: "Risk Exposure", value: "-8.2%", up: false },
        { label: "Board Alignment", value: "92%", up: true },
      ].map((kpi) => (
        <div key={kpi.label} className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{kpi.label}</span>
          <span className={`text-sm font-semibold ${kpi.up ? "text-primary" : "text-accent"}`}>
            {kpi.up ? "↑" : "↓"} {kpi.value}
          </span>
        </div>
      ))}
    </div>
  </motion.div>
);

const DecisionTimeline = () => (
  <motion.div
    className="w-full max-w-md"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.4 }}
    viewport={{ once: true }}
  >
    <p className="text-xs text-muted-foreground font-display tracking-wider mb-4 text-center">Decision Accountability</p>
    <div className="flex items-center justify-between relative">
      <div className="absolute top-1/2 left-0 right-0 h-px bg-primary/20" />
      {["Proposed", "Reviewed", "Approved", "Enacted"].map((step, i) => (
        <motion.div
          key={step}
          className="relative flex flex-col items-center"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.3 }}
          viewport={{ once: true }}
        >
          <div
            className={`w-4 h-4 rounded-full border-2 ${
              i <= 2 ? "border-primary bg-primary/30" : "border-muted-foreground bg-muted"
            }`}
            style={i <= 2 ? { boxShadow: "0 0 10px hsl(174 100% 42% / 0.4)" } : {}}
          />
          <span className="text-[10px] text-muted-foreground mt-2">{step}</span>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const SceneStructuring = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 gradient-radial opacity-50" />

      <div className="relative z-10 w-full max-w-6xl px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-4">Intelligence Formation</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Data Becomes <span className="text-primary text-glow">Insight</span>
          </h2>
        </motion.div>

        {/* Components grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center justify-items-center">
          <RiskCube />
          <ComplianceMeter />
          <KPIPanel />
          <DecisionTimeline />
        </div>

        {/* Neural connections hint */}
        <motion.div
          className="mt-16 scene-divider mx-auto max-w-xl"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          viewport={{ once: true }}
        />
      </div>
    </section>
  );
};

export default SceneStructuring;
