import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import "./VerifyOTP.css";

function VerifyOTP({ email, onBack, onVerified }) {
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    // OTP VALIDATION
    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("OTP must contain exactly 6 digits.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            otp: otp,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Invalid OTP."
        );
      }

      // OTP VERIFIED
      setSuccess(true);

      setTimeout(() => {
        if (onVerified) {
          onVerified();
        }
      }, 1000);

    } catch (error) {
      console.error(error);

      setError(
        error.message ||
          "Unable to verify OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verify-page">

      {/* BACKGROUND */}
      <div className="verify-glow verify-glow-one" />
      <div className="verify-glow verify-glow-two" />

      {/* BACK BUTTON */}
      <button
        className="verify-back-button"
        onClick={onBack}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* CARD */}
      <motion.div
        className="verify-card"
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

        {/* ICON */}
        <motion.div
          className="verify-icon"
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

        {/* BRAND */}
        <div className="verify-brand">
          <span>aws</span>
          <div className="verify-brand-line" />
        </div>

        {/* HEADING */}
        <div className="verify-heading">

          <p>STUDENT BUILDER GROUPS</p>

          <h1>Verify your email</h1>

          <span>
            Enter the 6-digit verification code
            sent to your email address.
          </span>

          <strong>
            {email}
          </strong>

        </div>

        {!success ? (
          <form onSubmit={handleSubmit}>

            {/* OTP */}
            <label>Verification code</label>

            <div
              className={`verify-input-wrapper ${
                error
                  ? "verify-input-error"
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

            {/* ERROR */}
            <AnimatePresence>
              {error && (
                <motion.div
                  className="verify-error"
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

                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* VERIFY */}
            <motion.button
              className="verify-submit"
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
                    className="verify-spinner"
                  />

                  Verifying...
                </>
              ) : (
                "Verify OTP"
              )}
            </motion.button>

          </form>
        ) : (

          /* SUCCESS */
          <motion.div
            className="verify-success"
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
          >
            <CheckCircle2 size={32} />

            <h2>Email verified!</h2>

            <p>
              Your verification code has been
              confirmed successfully.
            </p>
          </motion.div>
        )}

        {/* FOOTER */}
        <p className="verify-footer">
          SECURE BUILDER PORTAL
          <span> • </span>
          BUILD • LEARN • GROW
        </p>

      </motion.div>
    </div>
  );
}

export default VerifyOTP;