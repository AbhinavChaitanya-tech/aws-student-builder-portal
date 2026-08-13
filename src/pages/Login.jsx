import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Cloud,
  Boxes,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import "./Login.css";

const API_URL = "http://localhost:5000";

function Login({
  onBack,
  onLogin,
  onSignup,
  onForgotPassword,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // ============================================================
  // LOGIN
  // ============================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    const cleanEmail = email.trim();

    // ============================================================
    // EMAIL VALIDATION
    // ============================================================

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

    // ============================================================
    // PASSWORD VALIDATION
    // ============================================================

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      // ========================================================
      // BACKEND LOGIN REQUEST
      // ========================================================

      const response = await fetch(
        `${API_URL}/api/login`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: cleanEmail,
            password: password,
          }),
        }
      );

      // ========================================================
      // READ RESPONSE
      // ========================================================

      const data = await response.json();

      console.log("Login backend response:", data);

      // ========================================================
      // LOGIN FAILED
      // ========================================================

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Invalid email or password."
        );
      }

      // ========================================================
      // CHECK USER OBJECT
      // ========================================================

      if (!data.user) {
        throw new Error(
          "Login succeeded but user information was not returned."
        );
      }

      // ========================================================
      // LOGIN SUCCESS
      // ========================================================

      console.log(
        "Login successful:",
        data.user
      );

      setSuccess(true);

      // ========================================================
      // IMPORTANT
      //
      // Pass the USER object to App.jsx
      //
      // OLD:
      // onLogin();
      //
      // NEW:
      // onLogin(data.user);
      // ========================================================

      setTimeout(() => {
        onLogin(data.user);
      }, 700);

    } catch (error) {
      console.error(
        "Login error:",
        error
      );

      setError(
        error.message ||
          "Unable to login. Please try again."
      );

      setSuccess(false);

    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <div className="auth-page">

      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="auth-glow auth-glow-one" />
      <div className="auth-glow auth-glow-two" />

      {/* =========================================================
          BACK BUTTON
      ========================================================= */}

      <button
        className="back-button"
        onClick={onBack}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* =========================================================
          ANIMATED BUILDER VISUAL
      ========================================================= */}

      <motion.div
        className="builder-visual"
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
          delay: 0.3,
          ease: "easeOut",
        }}
      >

        {/* ORBIT ONE */}

        <motion.div
          className="builder-orbit builder-orbit-one"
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
          className="builder-orbit builder-orbit-two"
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
          className="builder-cloud"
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

        {/* CENTRAL BUILDER CORE */}

        <motion.div
          className="builder-core"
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
          <span className="builder-core-aws">
            aws
          </span>

          <span className="builder-core-line" />

          <span className="builder-core-text">
            STUDENT
            <br />
            BUILDER
          </span>
        </motion.div>

        {/* BUILD */}

        <motion.div
          className="builder-node node-one"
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
          className="builder-node node-two"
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
          className="builder-node node-three"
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
          className="builder-particle particle-one"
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
          className="builder-particle particle-two"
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
          className="builder-particle particle-three"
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

        {/* VISUAL LABEL */}

        <div className="builder-visual-label">
          <span>BUILD</span>
          <b>•</b>
          <span>LEARN</span>
          <b>•</b>
          <span>GROW</span>
        </div>

      </motion.div>

      {/* =========================================================
          LOGIN CARD
      ========================================================= */}

      <motion.div
        className="auth-card"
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

        <div className="auth-brand">

          <div className="auth-aws">
            aws
          </div>

          <div className="auth-arrow">
            <span />
          </div>

        </div>

        {/* HEADING */}

        <div className="auth-heading">

          <p>
            STUDENT BUILDER GROUPS
          </p>

          <h1>
            Welcome back
          </h1>

          <span>
            Sign in to continue your builder journey.
          </span>

        </div>

        {/* LOGIN FORM */}

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

          <label>
            Email address
          </label>

          <div
            className={`input-wrapper ${
              error && !email
                ? "input-error"
                : ""
            }`}
          >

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

          <div
            className={`input-wrapper ${
              error && !password
                ? "input-error"
                : ""
            }`}
          >

            <Lock size={17} />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              disabled={loading || success}
            />

            <button
              type="button"
              className="password-toggle"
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

          {/* ERROR */}

          <AnimatePresence>

            {error && (

              <motion.div
                className="login-error"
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
                className="login-success"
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
                  Authentication successful.
                  Welcome Builder!
                </span>

              </motion.div>

            )}

          </AnimatePresence>

          {/* OPTIONS */}

          <div className="auth-options">

            <label className="remember">

              <input
                type="checkbox"
                disabled={loading || success}
              />

              <span>
                Remember me
              </span>

            </label>

            <button
              type="button"
              className="forgot-password"
              onClick={onForgotPassword}
              disabled={loading || success}
            >
              Forgot password?
            </button>

          </div>

          {/* SIGN IN */}

          <motion.button
            className="login-submit"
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
                  className="login-spinner"
                />

                Authenticating...
              </>

            ) : success ? (

              <>
                <CheckCircle2 size={16} />

                Welcome, Builder
              </>

            ) : (

              "Sign in"

            )}

          </motion.button>

        </form>

        {/* DIVIDER */}

        <div className="auth-divider">

          <span />

          <p>
            OR
          </p>

          <span />

        </div>

        {/* BUILDER ID */}

        <button
          type="button"
          className="demo-login"
          disabled={loading || success}
        >
          Continue with Student Builder ID
        </button>

        {/* FOOTER */}

        <p className="auth-footer">

          New to Student Builder Groups?

          <button
            type="button"
            onClick={onSignup}
            disabled={loading || success}
          >
            Create an account
          </button>

        </p>

      </motion.div>

      {/* =========================================================
          BOTTOM STATUS
      ========================================================= */}

      <div className="auth-bottom">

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

export default Login;