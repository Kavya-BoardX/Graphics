import { motion } from "framer-motion";
import chaosImg from "@/assets/chaos-data.jpg";

const fallingLabels = [
  "Email threads",
  "Manual reports",
  "Version confusion",
  "Siloed risk data",
  "Scattered KPIs",
  "Disconnected registers",
];

const FallingDocument = ({ delay, x, rotation }: { delay: number; x: number; rotation: number }) => (
  <motion.div
    className="absolute w-16 h-20 md:w-24 md:h-32 rounded-sm border border-primary/20 bg-secondary/30 backdrop-blur-sm"
    initial={{ y: -150, x, rotate: rotation, opacity: 0 }}
    whileInView={{ y: 600, opacity: [0, 0.5, 0.3, 0] }}
    transition={{ duration: 7, delay, repeat: Infinity, ease: "linear" }}
    viewport={{ once: false }}
  >
    <div className="p-1 md:p-2 space-y-1">
      <div className="h-1 bg-primary/20 rounded w-3/4" />
      <div className="h-1 bg-primary/10 rounded w-1/2" />
      <div className="h-1 bg-primary/10 rounded w-2/3" />
    </div>
  </motion.div>
);

const SceneChaos = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={chaosImg} alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      </div>

      {/* Falling documents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FallingDocument delay={0} x={-200} rotation={-8} />
        <FallingDocument delay={1.2} x={100} rotation={5} />
        <FallingDocument delay={2.5} x={-50} rotation={-3} />
        <FallingDocument delay={0.8} x={250} rotation={10} />
        <FallingDocument delay={3} x={-300} rotation={-12} />
        <FallingDocument delay={1.8} x={350} rotation={7} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          className="text-accent font-display text-sm md:text-base tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          The Problem
        </motion.p>
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-8 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          From <span className="text-glow text-primary">Chaos</span> to{" "}
          <span className="text-glow text-primary">Clarity</span>
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          Governance data is scattered across emails, spreadsheets, PDFs, and siloed systems.
          Complexity grows. Clarity fades.
        </motion.p>

        {/* Flashing labels */}
        <div className="flex flex-wrap justify-center gap-3">
          {fallingLabels.map((label, i) => (
            <motion.span
              key={label}
              className="px-4 py-2 rounded-md border border-primary/20 bg-secondary/50 text-sm text-muted-foreground font-body"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
              viewport={{ once: true }}
            >
              {label}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default SceneChaos;
