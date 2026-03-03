import { motion } from "framer-motion";
import engineImg from "@/assets/intelligence-engine.jpg";

const SceneEngine = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={engineImg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* Central glow */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
        <motion.div
          className="w-[600px] h-[600px] rounded-full gradient-radial"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: true }}
        />
      </div>

      {/* Platform ring */}
      <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 pointer-events-none">
        <motion.div
          className="w-64 h-64 md:w-96 md:h-96 rounded-full border-2 border-primary/40"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: true }}
          style={{ boxShadow: "0 0 60px hsl(174 100% 42% / 0.2), inset 0 0 60px hsl(174 100% 42% / 0.1)" }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border border-primary/20"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          viewport={{ once: true }}
        />
      </div>

      {/* Beam */}
      <motion.div
        className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-1 bg-gradient-to-t from-primary via-primary/50 to-transparent pointer-events-none"
        initial={{ height: 0, opacity: 0 }}
        whileInView={{ height: "60vh", opacity: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
        viewport={{ once: true }}
        style={{ boxShadow: "0 0 30px hsl(174 100% 42% / 0.4)" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.p
          className="text-accent font-display text-sm md:text-base tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          The Engine
        </motion.p>
        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          viewport={{ once: true }}
        >
          Intelligence <span className="text-primary text-glow">Activates</span>
        </motion.h2>
        <motion.p
          className="text-lg text-muted-foreground max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
        >
          Unstructured data dissolves into particles. The Governance Intelligence Platform
          reorganises chaos into clean, structured streams.
        </motion.p>

        <motion.div
          className="mt-8 inline-block px-6 py-3 rounded-full border border-primary/30 bg-primary/5 text-primary font-display text-sm tracking-wider"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          viewport={{ once: true }}
        >
          Governance Intelligence Platform
        </motion.div>
      </div>
    </section>
  );
};

export default SceneEngine;
