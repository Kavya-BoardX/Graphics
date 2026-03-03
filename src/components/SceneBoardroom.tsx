import { motion } from "framer-motion";
import boardroomImg from "@/assets/boardroom.jpg";

const outcomes = [
  "Save Time",
  "Gain Strategic Clarity",
  "See Risk in Minutes",
  "Protect Directors",
  "Protect the Organisation",
];

const SceneBoardroom = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={boardroomImg} alt="" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
      </div>

      {/* Shield glow overlay */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        viewport={{ once: true }}
      >
        <div
          className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full"
          style={{
            background: "radial-gradient(ellipse, hsl(174 100% 42% / 0.08) 0%, transparent 70%)",
            boxShadow: "inset 0 0 100px hsl(174 100% 42% / 0.05)",
          }}
        />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          className="text-accent font-display text-sm tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Board-Level Outcome
        </motion.p>

        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Confidence, <span className="text-primary text-glow">Not Complexity</span>
        </motion.h2>

        {/* Outcome labels */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {outcomes.map((text, i) => (
            <motion.div
              key={text}
              className="px-5 py-2.5 rounded-full border border-primary/20 bg-primary/5 text-foreground font-display text-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.2 }}
              viewport={{ once: true }}
            >
              {text}
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-muted-foreground text-sm italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          viewport={{ once: true }}
        >
          Evidence. Oversight. Accountability.
        </motion.p>
      </div>
    </section>
  );
};

export default SceneBoardroom;
