import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Loader2,
  KeyRound,
} from "lucide-react";
import { useState } from "react";
import "./ResetPassword.css";

function ResetPassword({ email, onBack, onResetSuccess }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    // ============================================================
    // PASSWORD VALIDATION
    // ============================================================

    if (!password) {
      setError("Please enter a new password.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    if (!confirmPassword) {
      setError("Please confirm your password.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // ============================================================
    // START LOADING
    // ============================================================

    setLoading(true);

    try {
      // ============================================================
      // SEND RESET PASSWORD REQUEST
      // ============================================================

      const response = await fetch(
        "http://localhost:5000/api/reset-password",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      // ============================================================
      // BACKEND ERROR
      // ============================================================

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to reset password."
        );
      }

      // ============================================================
      // SUCCESS
      // ============================================================

      setSuccess(true);

      console.log(
        "Password reset successfully for:",
        email
      );

      setTimeout(() => {
        if (onResetSuccess) {
          onResetSuccess();
        }
      }, 1200);

    } catch (error) {
      console.error(
        "Reset password error:",
        error
      );

      setError(
        error.message ||
          "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-page">

      {/* ============================================================
          BACKGROUND
      ============================================================ */}

      <div className="reset-glow reset-glow-one" />
      <div className="reset-glow reset-glow-two" />

      {/* ============================================================
          BACK BUTTON
      ============================================================ */}

      <button
        className="reset-back-button"
        onClick={onBack}
        type="button"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* ============================================================
          CARD
      ============================================================ */}

      <motion.div
        className="reset-card"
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
          className="reset-icon"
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

        <div className="reset-brand">
          <span>aws</span>
          <div className="reset-brand-line" />
        </div>

        {/* ============================================================
            HEADING
        ============================================================ */}

        <div className="reset-heading">
          <p>STUDENT BUILDER GROUPS</p>

          <h1>Reset your password</h1>

          <span>
            Create a new password for your account.
          </span>
        </div>

        {/* EMAIL */}

        <div className="reset-email-display">
          {email}
        </div>

        {/* ============================================================
            FORM
        ============================================================ */}

        {!success ? (
          <form onSubmit={handleSubmit}>

            {/* NEW PASSWORD */}

            <label>
              New password
            </label>

            <div
              className={`reset-input-wrapper ${
                error
                  ? "reset-input-error"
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
                placeholder="Enter new password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                disabled={loading}
              />

              <button
                type="button"
                className="reset-password-toggle"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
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

            <div
              className={`reset-input-wrapper ${
                error
                  ? "reset-input-error"
                  : ""
              }`}
            >
              <Lock size={17} />

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(
                    e.target.value
                  );
                  setError("");
                }}
                disabled={loading}
              />

              <button
                type="button"
                className="reset-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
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
                  className="reset-error"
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

            {/* RESET BUTTON */}

            <motion.button
              className="reset-submit"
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
                    className="reset-spinner"
                  />

                  Resetting password...
                </>
              ) : (
                "Reset Password"
              )}
            </motion.button>

          </form>
        ) : (

          /* ============================================================
              SUCCESS
          ============================================================ */

          <motion.div
            className="reset-success"
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
          >
            <CheckCircle2 size={34} />

            <h2>
              Password reset successfully!
            </h2>

            <p>
              Your password has been updated.
            </p>

            <p>
              Redirecting you to Login...
            </p>
          </motion.div>
        )}

        {/* ============================================================
            FOOTER
        ============================================================ */}

        <p className="reset-footer">
          SECURE BUILDER PORTAL
          <span> • </span>
          BUILD • LEARN • GROW
        </p>

      </motion.div>
    </div>
  );
}

export default ResetPassword;