import { motion } from "framer-motion";

const SceneFinal = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 50% 60%, hsl(192 80% 8%) 0%, hsl(192 80% 5%) 100%)",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{
            background: "radial-gradient(ellipse at 50% 100%, hsl(174 100% 42% / 0.08) 0%, transparent 60%)",
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
        />
      </div>

      <div className="relative z-10 text-center px-6">
        {/* Logo / Brand */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          {/* Shield icon */}
          <motion.div
            className="mx-auto mb-8 w-20 h-20 md:w-24 md:h-24 relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <svg viewBox="0 0 80 80" className="w-full h-full">
              <defs>
                <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(174 100% 42%)" />
                  <stop offset="100%" stopColor="hsl(174 100% 42% / 0.3)" />
                </linearGradient>
              </defs>
              <path
                d="M40 8 L68 22 L68 42 C68 58 54 70 40 74 C26 70 12 58 12 42 L12 22 Z"
                fill="none"
                stroke="url(#shieldGrad)"
                strokeWidth="2"
                style={{ filter: "drop-shadow(0 0 12px hsl(174 100% 42% / 0.4))" }}
              />
              <path
                d="M40 18 L58 28 L58 42 C58 53 49 62 40 65 C31 62 22 53 22 42 L22 28 Z"
                fill="hsl(174 100% 42% / 0.08)"
                stroke="hsl(174 100% 42% / 0.2)"
                strokeWidth="1"
              />
            </svg>
          </motion.div>

          <motion.h2
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-glow text-primary mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            BoardX
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground font-display tracking-wider mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            The Governance Intelligence Platform
          </motion.p>

          <motion.div
            className="scene-divider w-32 mx-auto mb-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1 }}
            viewport={{ once: true }}
          />

          <motion.p
            className="text-xl md:text-2xl text-foreground font-display font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            viewport={{ once: true }}
          >
            Lead with Clarity. Decide with Confidence.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default SceneFinal;
