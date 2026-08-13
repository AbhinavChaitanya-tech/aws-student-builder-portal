import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Mail,
  AlertCircle,
  Loader2,
  KeyRound,
} from "lucide-react";
import { useState } from "react";
import "./ForgotPassword.css";

function ForgotPassword({ onBack, onOtpSent }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // ============================================================
    // EMAIL VALIDATION
    // ============================================================

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (
      !trimmedEmail.includes("@") ||
      !trimmedEmail.includes(".") ||
      trimmedEmail.startsWith("@") ||
      trimmedEmail.endsWith("@") ||
      trimmedEmail.includes(" ")
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    // ============================================================
    // START LOADING
    // ============================================================

    setLoading(true);

    try {
      // ============================================================
      // SEND OTP TO BACKEND
      // ============================================================

      const response = await fetch(
        "http://localhost:5000/api/forgot-password",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: trimmedEmail,
          }),
        }
      );

      // ============================================================
      // READ BACKEND RESPONSE
      // ============================================================

      const data = await response.json();

      // ============================================================
      // BACKEND ERROR
      // ============================================================

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to send OTP."
        );
      }

      // ============================================================
      // OTP SENT SUCCESSFULLY
      // ============================================================

      console.log(
        "OTP sent successfully to:",
        trimmedEmail
      );

      // Send email to App.jsx
      // App.jsx will open OTPVerification page
      if (onOtpSent) {
        onOtpSent(trimmedEmail);
      }

    } catch (error) {
      console.error(
        "Forgot password error:",
        error
      );

      setError(
        error.message ||
          "Unable to send OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">

      {/* ============================================================
          BACKGROUND
      ============================================================ */}

      <div className="forgot-glow forgot-glow-one" />
      <div className="forgot-glow forgot-glow-two" />

      {/* ============================================================
          BACK BUTTON
      ============================================================ */}

      <button
        className="forgot-back-button"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft size={16} />
        Back to Login
      </button>

      {/* ============================================================
          CARD
      ============================================================ */}

      <motion.div
        className="forgot-card"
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

        {/* ============================================================
            ICON
        ============================================================ */}

        <motion.div
          className="forgot-icon"
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <KeyRound size={30} />
        </motion.div>

        {/* ============================================================
            BRAND
        ============================================================ */}

        <div className="forgot-brand">
          <span>aws</span>
          <div className="forgot-brand-line" />
        </div>

        {/* ============================================================
            HEADING
        ============================================================ */}

        <div className="forgot-heading">
          <p>STUDENT BUILDER GROUPS</p>

          <h1>Forgot your password?</h1>

          <span>
            Enter your registered email address
            and we'll help you reset your password.
          </span>
        </div>

        {/* ============================================================
            FORM
        ============================================================ */}

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

          <label>
            Email address
          </label>

          <div
            className={`forgot-input-wrapper ${
              error
                ? "forgot-input-error"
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
              disabled={loading}
            />
          </div>

          {/* ============================================================
              ERROR
          ============================================================ */}

          <AnimatePresence>
            {error && (
              <motion.div
                className="forgot-error"
                initial={{
                  opacity: 0,
                  y: -8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                }}
              >
                <AlertCircle size={15} />

                <span>
                  {error}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ============================================================
              SEND OTP
          ============================================================ */}

          <motion.button
            className="forgot-submit"
            type="submit"
            disabled={loading}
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
                  className="forgot-spinner"
                />

                Sending OTP...
              </>
            ) : (
              "Send OTP"
            )}
          </motion.button>

        </form>

        {/* ============================================================
            FOOTER
        ============================================================ */}

        <p className="forgot-footer">
          SECURE BUILDER PORTAL
          <span> • </span>
          BUILD • LEARN • GROW
        </p>

      </motion.div>
    </div>
  );
}

export default ForgotPassword;