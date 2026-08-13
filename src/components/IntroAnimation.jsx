import { motion } from "framer-motion";
import { Cloud, Sparkles } from "lucide-react";
import "./IntroAnimation.css";

const nodes = [
  { x: "8%", y: "22%", delay: 0.1 },
  { x: "17%", y: "37%", delay: 0.25 },
  { x: "27%", y: "17%", delay: 0.4 },
  { x: "39%", y: "29%", delay: 0.55 },
  { x: "61%", y: "25%", delay: 0.7 },
  { x: "73%", y: "17%", delay: 0.35 },
  { x: "83%", y: "35%", delay: 0.5 },
  { x: "92%", y: "23%", delay: 0.2 },
  { x: "12%", y: "72%", delay: 0.65 },
  { x: "24%", y: "82%", delay: 0.8 },
  { x: "77%", y: "80%", delay: 0.6 },
  { x: "89%", y: "69%", delay: 0.45 },
];

const particles = Array.from({ length: 38 });

function IntroAnimation({ onComplete }) {
  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
    >
      {/* Background */}
      <div className="intro-stars">
        {particles.map((_, index) => (
          <motion.span
            key={index}
            className="star"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 61) % 88}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.9, 0.2, 0.8],
              scale: [0, 1.2, 0.7, 1],
            }}
            transition={{
              duration: 2.5 + (index % 3),
              delay: (index % 10) * 0.12,
              repeat: Infinity,
              repeatType: "mirror",
            }}
          />
        ))}
      </div>

      <div className="intro-grid" />

      {/* Main orange atmospheric glow */}
      <motion.div
        className="main-glow"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
      />

      {/* Network */}
      <div className="network">
        {nodes.map((node, index) => (
          <motion.div
            key={index}
            className="network-node"
            style={{
              left: node.x,
              top: node.y,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0.55],
              scale: [0, 1.5, 1],
            }}
            transition={{
              duration: 1,
              delay: node.delay,
            }}
          />
        ))}

        <div className="network-line line-a" />
        <div className="network-line line-b" />
        <div className="network-line line-c" />
        <div className="network-line line-d" />
        <div className="network-line line-e" />
        <div className="network-line line-f" />
      </div>

      {/* Cloud */}
      <motion.div
        className="cloud-system"
        initial={{
          opacity: 0,
          scale: 0.5,
          y: 20,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 1.2,
          delay: 0.7,
          type: "spring",
          stiffness: 100,
        }}
      >
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />

        <motion.div
          className="cloud"
          animate={{
            y: [0, -6, 0],
            filter: [
              "drop-shadow(0 0 8px rgba(255,153,0,.3))",
              "drop-shadow(0 0 30px rgba(255,153,0,.8))",
              "drop-shadow(0 0 8px rgba(255,153,0,.3))",
            ],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Cloud size={76} strokeWidth={1.15} />
        </motion.div>

        <Sparkles className="sparkle sparkle-a" size={18} />
        <Sparkles className="sparkle sparkle-b" size={13} />
      </motion.div>

      {/* AWS logo-style lockup */}
      <motion.div
        className="aws-lockup"
        initial={{
          opacity: 0,
          y: 25,
          scale: 0.92,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.9,
          delay: 1.65,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="aws-word">aws</div>

        <div className="aws-smile">
          <span />
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 2,
        }}
      >
        <div className="eyebrow">
          AWS STUDENT BUILDER GROUPS
        </div>

        <h1>
          BUILD <span>•</span> LEARN <span>•</span> GROW
        </h1>

        <p>
          A connected space for students to learn,
          <br />
          collaborate and build.
        </p>
      </motion.div>

      {/* Powering up */}
      <motion.div
        className="power-status"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span>POWERING UP</span>

        <div className="status-dots">
          <i />
          <i />
          <i />
        </div>
      </motion.div>

      {/* Bottom progress */}
      <motion.div
        className="intro-progress-track"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{
          duration: 2.4,
          delay: 2.05,
          ease: "easeInOut",
        }}
        onAnimationComplete={() => {
          setTimeout(() => onComplete(), 500);
        }}
      />
    </motion.div>
  );
}

export default IntroAnimation;