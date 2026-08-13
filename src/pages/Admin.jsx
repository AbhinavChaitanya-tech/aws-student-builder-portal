import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  FileText,
  Plus,
  Upload,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import "./Admin.css";

const API_URL = "http://localhost:5000";

function Admin({ onBack, user }) {
  // ============================================================
  // FORM
  // ============================================================

  const [documentName, setDocumentName] = useState("");
  const [documentContent, setDocumentContent] = useState("");

  // ============================================================
  // DOCUMENTS
  // ============================================================

  const [documents, setDocuments] = useState([]);

  // ============================================================
  // LOADING
  // ============================================================

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  // ============================================================
  // MESSAGE
  // ============================================================

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // ============================================================
  // CLEAR MESSAGE
  // ============================================================

  const clearMessage = () => {
    setMessage("");
    setMessageType("");
  };

  // ============================================================
  // SHOW MESSAGE
  // ============================================================

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 4000);
  };

  // ============================================================
  // FETCH PUBLISHED DOCUMENTS
  // ============================================================

  const fetchDocuments = async () => {
    try {
      setFetching(true);
      clearMessage();

      const response = await fetch(
        `${API_URL}/api/admin/documents`
      );

      if (!response.ok) {
        throw new Error(
          `Server returned ${response.status}`
        );
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(
          data.message ||
            "Unable to load documents."
        );
      }

      setDocuments(
        Array.isArray(data.documents)
          ? data.documents
          : []
      );
    } catch (error) {
      console.error(
        "Fetch documents error:",
        error
      );

      showMessage(
        "Unable to load published documents. Make sure the backend is running.",
        "error"
      );
    } finally {
      setFetching(false);
    }
  };

  // ============================================================
  // LOAD DOCUMENTS ON PAGE OPEN
  // ============================================================

  useEffect(() => {
    fetchDocuments();
  }, []);

  // ============================================================
  // VALIDATE DOCUMENT
  // ============================================================

  const validateDocument = () => {
    const cleanName =
      documentName.trim();

    const cleanContent =
      documentContent.trim();

    if (!cleanName) {
      showMessage(
        "Please enter a document name.",
        "error"
      );

      return false;
    }

    if (!cleanContent) {
      showMessage(
        "Please enter document content.",
        "error"
      );

      return false;
    }

    // ----------------------------------------------------------
    // BASIC FILE NAME CHECK
    // ----------------------------------------------------------

    if (
      !cleanName.toLowerCase().endsWith(".md")
    ) {
      showMessage(
        "Please use a Markdown filename ending with .md",
        "error"
      );

      return false;
    }

    return true;
  };

  // ============================================================
  // PUBLISH DOCUMENT
  // ============================================================

  const handlePublish = async () => {
    clearMessage();

    if (!validateDocument()) {
      return;
    }

    const cleanName =
      documentName.trim();

    const cleanContent =
      documentContent.trim();

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/admin/documents`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name: cleanName,
            content: cleanContent,
          }),
        }
      );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Unable to publish document."
        );
      }

      // --------------------------------------------------------
      // SUCCESS
      // --------------------------------------------------------

      showMessage(
        `Document "${cleanName}" published successfully!`,
        "success"
      );

      // --------------------------------------------------------
      // CLEAR FORM
      // --------------------------------------------------------

      setDocumentName("");
      setDocumentContent("");

      // --------------------------------------------------------
      // REFRESH DOCUMENT LIST
      // --------------------------------------------------------

      await fetchDocuments();

    } catch (error) {
      console.error(
        "Publish document error:",
        error
      );

      showMessage(
        error.message ||
          "Unable to publish document.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // KEYBOARD SHORTCUT
  // ============================================================

  const handleContentKeyDown = (event) => {
    // Ctrl + Enter / Cmd + Enter
    if (
      event.key === "Enter" &&
      (event.ctrlKey || event.metaKey)
    ) {
      event.preventDefault();

      if (!loading) {
        handlePublish();
      }
    }
  };

  // ============================================================
  // FORMAT DATE
  // ============================================================

  const formatDate = (date) => {
    if (!date) {
      return "Unknown";
    }

    try {
      const parsedDate =
        new Date(date);

      if (
        Number.isNaN(
          parsedDate.getTime()
        )
      ) {
        return "Unknown";
      }

      return parsedDate.toLocaleString(
        "en-IN",
        {
          dateStyle: "medium",
          timeStyle: "short",
        }
      );
    } catch {
      return "Unknown";
    }
  };

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <div className="admin-page">

      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div className="admin-glow admin-glow-one" />
      <div className="admin-glow admin-glow-two" />

      {/* ======================================================
          SIDEBAR
      ====================================================== */}

      <aside className="admin-sidebar">

        {/* BRAND */}

        <div className="admin-brand">

          <div className="admin-brand-icon">
            <FileText size={22} />
          </div>

          <div>
            <strong>
              Student Builder
            </strong>

            <span>
              ADMIN PANEL
            </span>
          </div>

        </div>

        {/* BACK */}

        <button
          className="admin-back-button"
          onClick={onBack}
        >
          <ArrowLeft size={17} />

          <span>
            Back
          </span>
        </button>

        {/* SIDEBAR INFO */}

        <div className="admin-sidebar-info">

          <div className="admin-sidebar-icon">
            <Upload size={20} />
          </div>

          <strong>
            Knowledge Management
          </strong>

          <p>
            Publish additional documents
            that can be used as knowledge
            sources for the Student Builder
            Assistant.
          </p>

        </div>

        {/* COUNT */}

        <div className="admin-document-count">

          <span>
            PUBLISHED DOCUMENTS
          </span>

          <strong>
            {documents.length}
          </strong>

        </div>

      </aside>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="admin-main">

        {/* TOPBAR */}

        <header className="admin-topbar">

          <div>

            <p>
              STUDENT BUILDER
            </p>

            <h1>
              Admin Knowledge Center
            </h1>

          </div>

          <div className="admin-status">

            <span />

            Backend Connected

          </div>

        </header>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <section className="admin-content">

          {/* PAGE INTRO */}

          <motion.div
            className="admin-header"

            initial={{
              opacity: 0,
              y: 20,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.5,
            }}
          >

            <div>

              <p className="admin-eyebrow">
                HACKATHON KNOWLEDGE SYSTEM
              </p>

              <h2>
                Publish Knowledge
              </h2>

              <p>
                Add new documents to the
                Student Builder knowledge
                system.
              </p>

            </div>

            <div className="admin-header-icon">

              <FileText size={38} />

            </div>

          </motion.div>

          {/* ==================================================
              ALERT
          ================================================== */}

          {message && (

            <motion.div
              className={`admin-message ${messageType}`}

              initial={{
                opacity: 0,
                y: -10,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.25,
              }}
            >

              {messageType === "success" ? (
                <CheckCircle size={18} />
              ) : (
                <AlertCircle size={18} />
              )}

              <span>
                {message}
              </span>

            </motion.div>

          )}

          {/* ==================================================
              PUBLISH FORM
          ================================================== */}

          <div className="admin-form-card">

            <div className="admin-form-title">

              <div className="admin-form-icon">
                <Plus size={18} />
              </div>

              <div>

                <h3>
                  Add Document
                </h3>

                <p>
                  Publish a new knowledge source.
                </p>

              </div>

            </div>

            {/* DOCUMENT NAME */}

            <div className="admin-field">

              <label>
                Document Name
              </label>

              <input
                type="text"
                placeholder="Example: 09-cloudfront-guide.md"
                value={documentName}

                onChange={(event) =>
                  setDocumentName(
                    event.target.value
                  )
                }

                disabled={loading}
              />

            </div>

            {/* DOCUMENT CONTENT */}

            <div className="admin-field">

              <label>
                Document Content
              </label>

              <textarea
                placeholder={`Enter your document content here...

Example:

# AWS CloudFront Guide

## What is CloudFront?

Amazon CloudFront is a content delivery network...

## Important Points

- Fast content delivery
- Global edge locations
- HTTPS support`}

                value={documentContent}

                onChange={(event) =>
                  setDocumentContent(
                    event.target.value
                  )
                }

                onKeyDown={
                  handleContentKeyDown
                }

                disabled={loading}
              />

            </div>

            {/* PUBLISH BUTTON */}

            <button
              className="admin-publish-button"

              onClick={handlePublish}

              disabled={
                loading ||
                !documentName.trim() ||
                !documentContent.trim()
              }
            >

              {loading ? (
                <>
                  <span className="admin-spinner" />
                  Publishing...
                </>
              ) : (
                <>
                  <Upload size={17} />
                  Publish Document
                </>
              )}

            </button>

            <p
              style={{
                marginTop: "10px",
                fontSize: "12px",
                opacity: 0.6,
              }}
            >
              Tip: Press Ctrl + Enter to publish quickly.
            </p>

          </div>

          {/* ==================================================
              PUBLISHED DOCUMENTS
          ================================================== */}

          <div className="admin-list-section">

            <div className="admin-list-header">

              <div>

                <p>
                  KNOWLEDGE SOURCES
                </p>

                <h3>
                  Published Documents
                </h3>

              </div>

              <button
                className="admin-refresh-button"

                onClick={fetchDocuments}

                disabled={fetching}
              >

                {fetching
                  ? "Refreshing..."
                  : "Refresh"}

              </button>

            </div>

            {/* FETCHING */}

            {fetching && (

              <div className="admin-empty">

                <span className="admin-spinner" />

                <h3>
                  Loading documents...
                </h3>

              </div>

            )}

            {/* EMPTY */}

            {!fetching &&
              documents.length === 0 && (

                <div className="admin-empty">

                  <FileText size={30} />

                  <h3>
                    No documents published
                  </h3>

                  <p>
                    Publish your first document
                    using the form above.
                  </p>

                </div>

              )}

            {/* DOCUMENT LIST */}

            {!fetching &&
              documents.length > 0 && (

                <div className="admin-document-list">

                  {documents.map(
                    (document, index) => (

                      <motion.div
                        className="admin-document-card"

                        key={`${document.name}-${index}`}

                        initial={{
                          opacity: 0,
                          y: 12,
                        }}

                        animate={{
                          opacity: 1,
                          y: 0,
                        }}

                        transition={{
                          duration: 0.3,
                          delay:
                            index * 0.05,
                        }}
                      >

                        {/* ICON */}

                        <div className="admin-document-icon">

                          <FileText size={20} />

                        </div>

                        {/* INFO */}

                        <div className="admin-document-info">

                          <strong>
                            {document.name}
                          </strong>

                          <span>

                            <Clock size={13} />

                            Updated{" "}

                            {formatDate(
                              document.updatedAt
                            )}

                          </span>

                        </div>

                        {/* STATUS */}

                        <div className="admin-document-badge">
                          Published
                        </div>

                      </motion.div>

                    )
                  )}

                </div>

              )}

          </div>

        </section>

      </main>

    </div>
  );
}

export default Admin;