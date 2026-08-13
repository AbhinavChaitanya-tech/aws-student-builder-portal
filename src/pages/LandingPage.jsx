import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Users,
  TrendingUp,
  Sparkles,
  Cloud,
} from "lucide-react";
import "./LandingPage.css";

function LandingPage({ onLogin }) {
  return (
    <div className="landing-page">

      {/* Background */}
      <div className="landing-glow landing-glow-one" />
      <div className="landing-glow landing-glow-two" />

      <div className="landing-grid" />

      {/* NAVBAR */}
      <motion.nav
        className="landing-navbar"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="brand">
          <div className="brand-aws">aws</div>

          <div className="brand-arrow">
            <span />
          </div>

          <span className="brand-name">
            STUDENT BUILDER GROUPS
          </span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#workshops">Workshops</a>
          <a href="#contact">Contact</a>

          <button 
          className="nav-login"
            onClick={onLogin}
          >
            Login
          </button>
        </div>
      </motion.nav>

      {/* HERO */}
      <main className="hero-section" id="home">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.25,
          }}
        >
          <div className="hero-tag">
            <Sparkles size={14} />
            <span>WELCOME, BUILDER</span>
          </div>

          <h1>
            Welcome to
            <br />

            <span className="white-text">
              AWS Student
            </span>

            <br />

            <span className="orange-text">
              Builder Groups
            </span>

            <br />

            <span className="portal-text">
              Portal
            </span>
          </h1>

          <p>
            Your one-stop portal for learning,
            <br />
            building and growing with AWS.
          </p>

          <div className="hero-buttons">
            <motion.button
              className="primary-button"
              whileHover={{
                scale: 1.04,
                boxShadow:
                  "0 0 30px rgba(255,153,0,.35)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              Get Started
              <ArrowRight size={17} />
            </motion.button>

            <motion.button
              className="secondary-button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>

        {/* HERO VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{
            opacity: 0,
            scale: 0.75,
            x: 45,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.45,
          }}
        >
          <div className="visual-orbit orbit-a" />
          <div className="visual-orbit orbit-b" />

          <motion.div
            className="cloud-icon"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Cloud size={125} strokeWidth={0.8} />
          </motion.div>

          <div className="cube cube-one">
            <Boxes size={38} />
          </div>

          <div className="cube cube-two">
            <Sparkles size={28} />
          </div>

          <div className="cube cube-three">
            <Cloud size={30} />
          </div>

          <div className="visual-label">
            <span>BUILD</span>
            <span>LEARN</span>
            <span>GROW</span>
          </div>
        </motion.div>
      </main>

      {/* FEATURES */}
      <motion.section
        className="feature-bar"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1,
        }}
      >

        <Feature
          icon={<BookOpen size={22} />}
          title="Learn"
          text="Access resources and tutorials"
        />

        <Feature
          icon={<Boxes size={22} />}
          title="Build"
          text="Build and deploy amazing projects"
        />

        <Feature
          icon={<Users size={22} />}
          title="Connect"
          text="Collaborate with fellow builders"
        />

        <Feature
          icon={<TrendingUp size={22} />}
          title="Grow"
          text="Upskill and grow together"
        />

      </motion.section>

    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <motion.div
      className="feature-item"
      whileHover={{
        y: -5,
      }}
    >
      <div className="feature-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </motion.div>
  );
}

export default LandingPage;