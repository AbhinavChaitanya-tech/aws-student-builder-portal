import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Cloud,
  Boxes,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import "./Signup.css";

function Signup({ onBack, onSignup }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // ============================================================
  // SIGNUP
  // ============================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    // ==========================================================
    // NAME VALIDATION
    // ==========================================================

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName) {
      setError("Please enter your full name.");
      return;
    }

    if (cleanName.length < 2) {
      setError("Please enter a valid name.");
      return;
    }

    // ==========================================================
    // EMAIL VALIDATION
    // ==========================================================

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (
      !cleanEmail.includes("@") ||
      !cleanEmail.includes(".")
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    // ==========================================================
    // PASSWORD VALIDATION
    // ==========================================================

    if (!password) {
      setError("Please create a password.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    // ==========================================================
    // CONFIRM PASSWORD
    // ==========================================================

    if (!confirmPassword) {
      setError("Please confirm your password.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // ==========================================================
    // START LOADING
    // ==========================================================

    setLoading(true);

    try {
      // ========================================================
      // SEND SIGNUP REQUEST TO BACKEND
      // ========================================================

      const response = await fetch(
        "http://localhost:5000/api/signup",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            password: password,
          }),
        }
      );

      // ========================================================
      // READ RESPONSE SAFELY
      // ========================================================

      const data = await response.json();

      // ========================================================
      // SIGNUP FAILED
      // ========================================================

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to create account."
        );
      }

      // ========================================================
      // SIGNUP SUCCESS
      // ========================================================

      console.log(
        "Account created:",
        data.user
      );

      // ========================================================
      // SHOW SUCCESS MESSAGE
      // ========================================================

      setSuccess(true);

      // ========================================================
      // SEND USER INFORMATION TO APP.JSX
      // ========================================================

      setTimeout(() => {
        if (onSignup) {
          onSignup({
            name: data.user?.name || cleanName,
            email: data.user?.email || cleanEmail,
          });
        }
      }, 1000);

    } catch (error) {
      console.error(
        "Signup error:",
        error
      );

      setError(
        error.message ||
          "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div className="signup-glow signup-glow-one" />
      <div className="signup-glow signup-glow-two" />

      {/* ======================================================
          BACK BUTTON
      ====================================================== */}

      <button
        className="signup-back-button"
        onClick={onBack}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* ======================================================
          BUILDER VISUAL
      ====================================================== */}

      <motion.div
        className="signup-builder-visual"
        initial={{
          opacity: 0,
          x: -50,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          x: 0,
          scale: 1,
        }}
        transition={{
          duration: 1,
          delay: 0.2,
          ease: "easeOut",
        }}
      >

        {/* ORBIT ONE */}

        <motion.div
          className="signup-orbit signup-orbit-one"
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* ORBIT TWO */}

        <motion.div
          className="signup-orbit signup-orbit-two"
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* CLOUD */}

        <motion.div
          className="signup-cloud"
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Cloud
            size={105}
            strokeWidth={1}
          />
        </motion.div>

        {/* CORE */}

        <motion.div
          className="signup-builder-core"
          animate={{
            boxShadow: [
              "0 0 20px rgba(255,153,0,.08)",
              "0 0 45px rgba(255,153,0,.25)",
              "0 0 20px rgba(255,153,0,.08)",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >

          <span className="signup-core-aws">
            aws
          </span>

          <span className="signup-core-line" />

          <span className="signup-core-text">
            STUDENT
            <br />
            BUILDER
          </span>

        </motion.div>

        {/* BUILD */}

        <motion.div
          className="signup-node signup-node-one"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Boxes size={17} />
          <span>BUILD</span>
        </motion.div>

        {/* LEARN */}

        <motion.div
          className="signup-node signup-node-two"
          animate={{
            y: [0, 9, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles size={17} />
          <span>LEARN</span>
        </motion.div>

        {/* GROW */}

        <motion.div
          className="signup-node signup-node-three"
          animate={{
            y: [0, -7, 0],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Cloud size={17} />
          <span>GROW</span>
        </motion.div>

        {/* PARTICLE ONE */}

        <motion.span
          className="signup-particle signup-particle-one"
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.7, 1.2, 0.7],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
          }}
        >
          ✦
        </motion.span>

        {/* PARTICLE TWO */}

        <motion.span
          className="signup-particle signup-particle-two"
          animate={{
            opacity: [1, 0.2, 1],
            scale: [1.1, 0.7, 1.1],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
          }}
        >
          ✦
        </motion.span>

        {/* PARTICLE THREE */}

        <motion.span
          className="signup-particle signup-particle-three"
          animate={{
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
          }}
        >
          •
        </motion.span>

        {/* LABEL */}

        <div className="signup-visual-label">
          <span>BUILD</span>
          <b>•</b>
          <span>LEARN</span>
          <b>•</b>
          <span>GROW</span>
        </div>

      </motion.div>

      {/* ======================================================
          SIGNUP CARD
      ====================================================== */}

      <motion.div
        className="signup-card"
        initial={{
          opacity: 0,
          y: 30,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.6,
        }}
      >

        {/* AWS BRAND */}

        <div className="signup-brand">

          <div className="signup-aws">
            aws
          </div>

          <div className="signup-arrow">
            <span />
          </div>

        </div>

        {/* HEADING */}

        <div className="signup-heading">

          <p>
            STUDENT BUILDER GROUPS
          </p>

          <h1>
            Create your account
          </h1>

          <span>
            Join the community and start
            your builder journey.
          </span>

        </div>

        {/* ====================================================
            FORM
        ==================================================== */}

        <form onSubmit={handleSubmit}>

          {/* NAME */}

          <label>
            Full name
          </label>

          <div className="signup-input-wrapper">

            <User size={17} />

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              disabled={loading || success}
            />

          </div>

          {/* EMAIL */}

          <label>
            Email address
          </label>

          <div className="signup-input-wrapper">

            <Mail size={17} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              disabled={loading || success}
            />

          </div>

          {/* PASSWORD */}

          <label>
            Password
          </label>

          <div className="signup-input-wrapper">

            <Lock size={17} />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Create a password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              disabled={loading || success}
            />

            <button
              type="button"
              className="signup-password-toggle"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              disabled={loading || success}
            >
              {showPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>

          </div>

          {/* CONFIRM PASSWORD */}

          <label>
            Confirm password
          </label>

          <div className="signup-input-wrapper">

            <Lock size={17} />

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(
                  e.target.value
                );
                setError("");
              }}
              disabled={loading || success}
            />

            <button
              type="button"
              className="signup-password-toggle"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              disabled={loading || success}
            >
              {showConfirmPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>

          </div>

          {/* ERROR */}

          <AnimatePresence>
            {error && (
              <motion.div
                className="signup-error"
                initial={{
                  opacity: 0,
                  y: -8,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  height: "auto",
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                  height: 0,
                }}
              >

                <AlertCircle size={15} />

                <span>
                  {error}
                </span>

              </motion.div>
            )}
          </AnimatePresence>

          {/* SUCCESS */}

          <AnimatePresence>
            {success && (
              <motion.div
                className="signup-success"
                initial={{
                  opacity: 0,
                  y: -8,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  height: "auto",
                }}
              >

                <CheckCircle2 size={15} />

                <span>
                  Account created successfully.
                  Welcome Builder!
                </span>

              </motion.div>
            )}
          </AnimatePresence>

          {/* CREATE ACCOUNT */}

          <motion.button
            className="signup-submit"
            type="submit"
            disabled={loading || success}
            whileHover={{
              y: loading ? 0 : -2,
            }}
            whileTap={{
              scale: loading ? 1 : 0.98,
            }}
          >

            {loading ? (
              <>
                <Loader2
                  size={16}
                  className="signup-spinner"
                />

                Creating account...
              </>
            ) : success ? (
              <>
                <CheckCircle2 size={16} />

                Account Created
              </>
            ) : (
              "Create account"
            )}

          </motion.button>

        </form>

        {/* FOOTER */}

        <p className="signup-footer">

          Already have an account?

          <button
            type="button"
            onClick={onBack}
          >
            Sign in
          </button>

        </p>

      </motion.div>

      {/* ======================================================
          BOTTOM STATUS
      ====================================================== */}

      <div className="signup-bottom">

        <span>
          SECURE BUILDER PORTAL
        </span>

        <span>
          •
        </span>

        <span>
          BUILD • LEARN • GROW
        </span>

      </div>

    </div>
  );
}

export default Signup;