import { motion as Motion } from "framer-motion";

const BackgroundAnimation = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(229,237,221,0.92),rgba(250,252,247,0.82)_42%,rgba(203,219,193,0.55)),radial-gradient(circle_at_78%_12%,rgba(113,138,98,0.18),transparent_24rem)]" />
      <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(82,98,70,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(82,98,70,0.22)_1px,transparent_1px)] [background-size:72px_72px]" />
      <Motion.div
        className="absolute left-[6%] top-28 h-28 w-56 rounded-[2rem] border border-sage-300/70 bg-white/45 shadow-soft"
        animate={{ y: [0, -18, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <Motion.div
        className="absolute bottom-24 right-[8%] h-32 w-64 rounded-[2rem] border border-sage-300/70 bg-sage-100/70 shadow-soft"
        animate={{ y: [0, 22, 0], x: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default BackgroundAnimation;
