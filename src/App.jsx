import { useState } from "react";

import IntroAnimation from "./components/IntroAnimation";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import OTPVerification from "./pages/OTPVerification";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import AIAssistant from "./pages/AIAssistant";
import Documents from "./pages/Documents";
import Admin from "./pages/Admin";

function App() {
  // ============================================================
  // INTRO
  // ============================================================

  const [showIntro, setShowIntro] = useState(true);

  // ============================================================
  // CURRENT PAGE
  // ============================================================

  const [currentPage, setCurrentPage] = useState("landing");

  // ============================================================
  // CURRENT LOGGED-IN USER
  // ============================================================

  const [currentUser, setCurrentUser] = useState(null);

  // ============================================================
  // REGISTERED USER
  // ============================================================

  const [registeredUser, setRegisteredUser] = useState(null);

  // ============================================================
  // PASSWORD RESET EMAIL
  // ============================================================

  const [resetEmail, setResetEmail] = useState("");

  // ============================================================
  // GET ACTIVE USER
  // ============================================================

  const activeUser = currentUser || registeredUser;

  // ============================================================
  // INTRO
  // ============================================================

  if (showIntro) {
    return (
      <IntroAnimation
        onComplete={() => {
          setShowIntro(false);
        }}
      />
    );
  }

  // ============================================================
  // LOGIN
  // ============================================================

  if (currentPage === "login") {
    return (
      <Login
        onBack={() => {
          setCurrentPage("landing");
        }}

        onSignup={() => {
          setCurrentPage("signup");
        }}

        onForgotPassword={() => {
          setCurrentPage("forgot");
        }}

        onLogin={(user) => {
          console.log("Logged in user:", user);

          setCurrentUser(user);
          setRegisteredUser(null);

          setCurrentPage("dashboard");
        }}
      />
    );
  }

  // ============================================================
  // SIGNUP
  // ============================================================

  if (currentPage === "signup") {
    return (
      <Signup
        onBack={() => {
          setCurrentPage("login");
        }}

        onSignup={(user) => {
          console.log("Signup successful:", user);

          if (user) {
            setRegisteredUser(user);
          }

          setCurrentPage("login");
        }}
      />
    );
  }

  // ============================================================
  // FORGOT PASSWORD
  // ============================================================

  if (currentPage === "forgot") {
    return (
      <ForgotPassword
        onBack={() => {
          setCurrentPage("login");
        }}

        onOtpSent={(email) => {
          console.log("OTP sent to:", email);

          setResetEmail(email);

          setCurrentPage("otp");
        }}
      />
    );
  }

  // ============================================================
  // OTP VERIFICATION
  // ============================================================

  if (currentPage === "otp") {
    return (
      <OTPVerification
        email={resetEmail}

        onBack={() => {
          setCurrentPage("forgot");
        }}

        onVerified={() => {
          console.log("OTP verified successfully");

          setCurrentPage("reset");
        }}
      />
    );
  }

  // ============================================================
  // RESET PASSWORD
  // ============================================================

  if (currentPage === "reset") {
    return (
      <ResetPassword
        email={resetEmail}

        onBack={() => {
          setCurrentPage("otp");
        }}

        onResetSuccess={() => {
          console.log("Password reset successfully");

          setResetEmail("");

          setCurrentPage("login");
        }}
      />
    );
  }

  // ============================================================
  // AI ASSISTANT
  // ============================================================

  if (currentPage === "ai") {
    // ----------------------------------------------------------
    // PROTECT AI PAGE
    // ----------------------------------------------------------

    if (!activeUser) {
      setCurrentPage("login");
      return null;
    }

    return (
      <AIAssistant
        onBack={() => {
          setCurrentPage("dashboard");
        }}
      />
    );
  }

  // ============================================================
  // DOCUMENTS
  // ============================================================

  if (currentPage === "documents") {
    // ----------------------------------------------------------
    // PROTECT DOCUMENT PAGE
    // ----------------------------------------------------------

    if (!activeUser) {
      setCurrentPage("login");
      return null;
    }

    return (
      <Documents
        user={activeUser}

        onBack={() => {
          setCurrentPage("dashboard");
        }}
      />
    );
  }

  // ============================================================
  // ADMIN
  // ============================================================

  if (currentPage === "admin") {
    // ----------------------------------------------------------
    // ADMIN PAGE REQUIRES LOGIN
    // ----------------------------------------------------------

    if (!activeUser) {
      setCurrentPage("login");
      return null;
    }

    return (
      <Admin
        user={activeUser}

        onBack={() => {
          setCurrentPage("dashboard");
        }}
      />
    );
  }

  // ============================================================
  // DASHBOARD
  // ============================================================

  if (currentPage === "dashboard") {
    // ----------------------------------------------------------
    // PROTECT DASHBOARD
    // ----------------------------------------------------------

    if (!activeUser) {
      setCurrentPage("login");
      return null;
    }

    return (
      <Dashboard
        user={activeUser}

        // ------------------------------------------------------
        // LOGOUT
        // ------------------------------------------------------

        onLogout={() => {
          console.log("User logged out");

          setCurrentUser(null);
          setRegisteredUser(null);
          setResetEmail("");

          setCurrentPage("landing");
        }}

        // ------------------------------------------------------
        // OPEN AI ASSISTANT
        // ------------------------------------------------------

        onOpenAI={() => {
          setCurrentPage("ai");
        }}

        // ------------------------------------------------------
        // OPEN DOCUMENTS
        // ------------------------------------------------------

        onOpenDocuments={() => {
          setCurrentPage("documents");
        }}

        // ------------------------------------------------------
        // OPEN ADMIN
        // ------------------------------------------------------

        onOpenAdmin={() => {
          setCurrentPage("admin");
        }}
      />
    );
  }

  // ============================================================
  // LANDING PAGE
  // ============================================================

  return (
    <LandingPage
      onLogin={() => {
        setCurrentPage("login");
      }}
    />
  );
}

export default App;