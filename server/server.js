const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ============================================================
// EMAIL CONFIGURATION
// ============================================================

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ============================================================
// TEMPORARY STORAGE
// ============================================================

const otpStore = new Map();
const users = new Map();

// ============================================================
// HACKATHON 30% - ADMIN DOCUMENT STORAGE
// ============================================================

const adminDocuments = new Map();

// ============================================================
// DEFAULT DEMO ACCOUNT
// ============================================================

users.set("student@builder.com", {
  name: "Student Builder",
  password: "Builder@123",
});

// ============================================================
// TEST ROUTE
// ============================================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student Builder backend is running 🚀",
  });
});

// ============================================================
// SIGNUP
// ============================================================

app.post("/api/signup", (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid name.",
      });
    }

    if (!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    if (users.has(cleanEmail)) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    users.set(cleanEmail, {
      name: cleanName,
      password: password,
    });

    console.log(`New account created: ${cleanEmail}`);

    return res.json({
      success: true,
      message: "Account created successfully.",
      user: {
        name: cleanName,
        email: cleanEmail,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create account. Please try again.",
    });
  }
});

// ============================================================
// LOGIN
// ============================================================

app.post("/api/login", (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = users.get(cleanEmail);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (password !== user.password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    console.log(`Login successful: ${cleanEmail}`);

    return res.json({
      success: true,
      message: "Login successful.",
      user: {
        name: user.name,
        email: cleanEmail,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to login. Please try again.",
    });
  }
});

// ============================================================
// SEND OTP - FORGOT PASSWORD
// ============================================================

app.post("/api/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email address is required.",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (!users.has(cleanEmail)) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email address.",
      });
    }

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const expiresAt = Date.now() + 5 * 60 * 1000;

    otpStore.set(cleanEmail, {
      otp: otp,
      expiresAt: expiresAt,
    });

    const mailOptions = {
      from: `"Student Builder Groups" <${process.env.EMAIL_USER}>`,

      to: cleanEmail,

      subject:
        "Student Builder Groups - Password Reset OTP",

      text:
        `Your Student Builder Groups password reset OTP is ${otp}. ` +
        `This OTP will expire in 5 minutes.`,

      html: `
        <div
          style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: auto;
            padding: 30px;
          "
        >

          <h2>Student Builder Groups</h2>

          <p>
            You requested to reset your password.
          </p>

          <p>
            Your verification code is:
          </p>

          <div
            style="
              font-size: 32px;
              font-weight: bold;
              letter-spacing: 8px;
              padding: 20px;
              text-align: center;
              background: #f5f5f5;
              border-radius: 10px;
            "
          >
            ${otp}
          </div>

          <p>
            This code will expire in
            <strong>5 minutes</strong>.
          </p>

          <p>
            If you did not request this,
            you can safely ignore this email.
          </p>

          <hr />

          <p
            style="
              font-size: 12px;
              color: #777;
            "
          >
            Student Builder Groups •
            BUILD • LEARN • GROW
          </p>

        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log(`OTP sent to ${cleanEmail}`);

    return res.json({
      success: true,
      message: "OTP sent successfully.",
    });
  } catch (error) {
    console.error("Email error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send OTP. Please try again.",
    });
  }
});

// ============================================================
// VERIFY OTP
// ============================================================

app.post("/api/verify-otp", (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required.",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const storedData = otpStore.get(cleanEmail);

    if (!storedData) {
      return res.status(400).json({
        success: false,
        message:
          "OTP not found. Please request a new OTP.",
      });
    }

    if (Date.now() > storedData.expiresAt) {
      otpStore.delete(cleanEmail);

      return res.status(400).json({
        success: false,
        message:
          "OTP has expired. Please request a new OTP.",
      });
    }

    if (otp.toString() !== storedData.otp.toString()) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP.",
      });
    }

    otpStore.delete(cleanEmail);

    return res.json({
      success: true,
      message: "OTP verified successfully.",
    });
  } catch (error) {
    console.error("OTP verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify OTP. Please try again.",
    });
  }
});

// ============================================================
// RESET PASSWORD
// ============================================================

app.post("/api/reset-password", (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Email and password are required.",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = users.get(cleanEmail);

    if (!user) {
      return res.status(404).json({
        success: false,
        message:
          "No account found with this email address.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain at least 8 characters.",
      });
    }

    user.password = password;

    users.set(cleanEmail, user);

    console.log(
      `Password reset successful for ${cleanEmail}`
    );

    return res.json({
      success: true,
      message: "Password reset successfully.",
    });
  } catch (error) {
    console.error(
      "Reset password error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to reset password. Please try again.",
    });
  }
});

// ============================================================
// HACKATHON 30%
// ADMIN - ADD / UPDATE DOCUMENT
// ============================================================

app.post("/api/admin/documents", (req, res) => {
  try {
    const { name, content } = req.body;

    // --------------------------------------------------------
    // VALIDATE DOCUMENT NAME
    // --------------------------------------------------------

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Document name is required.",
      });
    }

    // --------------------------------------------------------
    // VALIDATE DOCUMENT CONTENT
    // --------------------------------------------------------

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Document content is required.",
      });
    }

    const cleanName = name.trim();
    const cleanContent = content.trim();

    // --------------------------------------------------------
    // CREATE / UPDATE DOCUMENT
    // --------------------------------------------------------

    const document = {
      name: cleanName,
      content: cleanContent,
      updatedAt: new Date().toISOString(),
    };

    adminDocuments.set(cleanName, document);

    console.log(
      `Document published: ${cleanName}`
    );

    // --------------------------------------------------------
    // RESPONSE
    // --------------------------------------------------------

    return res.json({
      success: true,
      message: "Document published successfully.",
      document: document,
    });

  } catch (error) {

    console.error(
      "Document publish error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to publish document.",
    });
  }
});

// ============================================================
// HACKATHON 30%
// GET ALL PUBLISHED DOCUMENTS
// ============================================================

app.get("/api/admin/documents", (req, res) => {
  try {

    const documents = Array.from(
      adminDocuments.values()
    );

    return res.json({
      success: true,
      documents: documents,
    });

  } catch (error) {

    console.error(
      "Document fetch error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch documents.",
    });
  }
});

// ============================================================
// START SERVER
// ============================================================

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Backend server running on http://localhost:${PORT}`
  );
});