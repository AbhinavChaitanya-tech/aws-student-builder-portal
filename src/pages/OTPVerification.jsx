import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import "./OTPVerification.css";

function OTPVerification({ email, onBack, onVerified }) {
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    const cleanOtp = otp.trim();

    // ==============================
    // OTP VALIDATION
    // ==============================

    if (!cleanOtp) {
      setError("Please enter the OTP.");
      return;
    }

    if (!/^\d{6}$/.test(cleanOtp)) {
      setError("OTP must contain exactly 6 digits.");
      return;
    }

    setLoading(true);

    try {
      // ==============================
      // VERIFY OTP
      // ==============================

      const response = await fetch(
        "http://localhost:5000/api/verify-otp",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim(),
            otp: cleanOtp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Invalid OTP."
        );
      }

      // ==============================
      // OTP VERIFIED
      // ==============================

      setSuccess(true);

      setTimeout(() => {
        if (onVerified) {
          onVerified();
        }
      }, 900);

    } catch (error) {
      console.error("OTP verification error:", error);

      setError(
        error.message ||
          "Unable to verify OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-page">

      {/* ==============================
          BACKGROUND
      ============================== */}

      <div className="otp-glow otp-glow-one" />
      <div className="otp-glow otp-glow-two" />

      {/* ==============================
          BACK
      ============================== */}

      <button
        className="otp-back-button"
        onClick={onBack}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* ==============================
          CARD
      ============================== */}

      <motion.div
        className="otp-card"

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

        {/* ==============================
            ICON
        ============================== */}

        <motion.div
          className="otp-icon"

          animate={{
            y: [0, -5, 0],
          }}

          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ShieldCheck size={32} />
        </motion.div>

        {/* ==============================
            BRAND
        ============================== */}

        <div className="otp-brand">
          <span>aws</span>
          <div className="otp-brand-line" />
        </div>

        {/* ==============================
            HEADING
        ============================== */}

        <div className="otp-heading">

          <p>
            STUDENT BUILDER GROUPS
          </p>

          <h1>
            Verify your email
          </h1>

          <span>
            Enter the 6-digit verification code
            sent to your email address.
          </span>

        </div>

        {/* EMAIL DISPLAY */}

        <div className="otp-email-display">
          {email}
        </div>

        {/* ==============================
            FORM
        ============================== */}

        <form onSubmit={handleVerify}>

          <label>
            Verification code
          </label>

          <div
            className={`otp-input-wrapper ${
              error
                ? "otp-input-error"
                : ""
            }`}
          >

            <ShieldCheck size={18} />

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otp}

              onChange={(e) => {
                const value =
                  e.target.value.replace(
                    /\D/g,
                    ""
                  );

                setOtp(value);
                setError("");
              }}
            />

          </div>

          {/* ==============================
              ERROR
          ============================== */}

          <AnimatePresence>

            {error && (

              <motion.div
                className="otp-error"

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

          {/* ==============================
              SUCCESS
          ============================== */}

          <AnimatePresence>

            {success && (

              <motion.div
                className="otp-success"

                initial={{
                  opacity: 0,
                  y: -8,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}
              >

                <CheckCircle2 size={15} />

                <span>
                  OTP verified successfully!
                </span>

              </motion.div>

            )}

          </AnimatePresence>

          {/* ==============================
              VERIFY BUTTON
          ============================== */}

          <motion.button
            className="otp-submit"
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
                  className="otp-spinner"
                />

                Verifying OTP...
              </>

            ) : success ? (

              <>
                <CheckCircle2 size={16} />

                OTP Verified
              </>

            ) : (

              "Verify OTP"

            )}

          </motion.button>

        </form>

        {/* ==============================
            RESEND
        ============================== */}

        <button
          type="button"
          className="otp-resend"
          onClick={onBack}
        >
          <RefreshCw size={15} />

          Request a new OTP
        </button>

        {/* ==============================
            FOOTER
        ============================== */}

        <p className="otp-footer">

          SECURE BUILDER PORTAL

          <span> • </span>

          BUILD • LEARN • GROW

        </p>

      </motion.div>

    </div>
  );
}

export default OTPVerification;