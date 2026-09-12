import { motion } from "framer-motion";

/**
 * Fixed, pointer-events-none decorative layer sitting behind all screen
 * content. Cheap: blurred circles + a couple of small sparkle dots, given
 * slow subtle drift. No images, no real particle system — just CSS/SVG,
 * so it stays lightweight and reliable on a phone.
 */
export default function BackgroundDecor() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-16 -top-20 h-72 w-72 rounded-full bg-gold/25 blur-3xl"
        animate={{ x: [0, 14, 0], y: [0, 10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 -top-10 h-64 w-64 rounded-full bg-orange/20 blur-3xl"
        animate={{ x: [0, -12, 0], y: [0, 12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-coral/15 blur-3xl"
        animate={{ x: [0, -10, 0], y: [0, -14, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
        animate={{ x: [0, 14, 0], y: [0, -8, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 -right-10 h-56 w-56 rounded-full bg-orange/15 blur-3xl"
        animate={{ x: [0, -8, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* small floating sparkle dots — cheap, tasteful, not a particle system */}
      <motion.div
        className="absolute left-[15%] top-[22%] h-2 w-2 rounded-full bg-gold/70"
        animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[18%] top-[16%] h-1.5 w-1.5 rounded-full bg-orange/70"
        animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.5, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
      <motion.div
        className="absolute right-[25%] bottom-[20%] h-2 w-2 rounded-full bg-gold/60"
        animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />

      <svg
        className="absolute right-0 top-0 h-40 w-40 opacity-[0.08]"
        viewBox="0 0 100 100"
      >
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="#1A1714"
          strokeWidth="2"
          strokeDasharray="4 8"
        />
      </svg>
    </div>
  );
}
