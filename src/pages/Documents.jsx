import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowLeft,
  FileText,
  Search,
  ArrowUpRight,
  BookOpen,
  X,
  ChevronRight,
  RefreshCw,
  Upload,
} from "lucide-react";

import "./Documents.css";

// ============================================================
// IMPORT ACTUAL MARKDOWN DOCUMENTS
// ============================================================

import onboardingFaq from "../documents/01-onboarding-faq.md?raw";
import awsAccountSetup from "../documents/02-aws-account-setup.md?raw";
import builderCenterPublish from "../documents/03-builder-center-publish.md?raw";
import bedrockStarter from "../documents/04-bedrock-starter.md?raw";
import hackathonRules from "../documents/05-hackathon-rules.md?raw";
import workshopIndex from "../documents/06-workshop-index.md?raw";
import lambdaPatterns from "../documents/07-lambda-patterns.md?raw";
import sbgCommunity from "../documents/08-sbg-community.md?raw";

// ============================================================
// BACKEND
// ============================================================

const API_URL = "http://localhost:5000";

// ============================================================
// DEFAULT 8 DOCUMENTS
// ============================================================

const defaultDocuments = [
  {
    id: 1,
    file: "01-onboarding-faq.md",
    title: "Onboarding FAQ",
    description:
      "Frequently asked questions and important information for new Student Builders.",
    content: onboardingFaq,
    source: "local",
  },

  {
    id: 2,
    file: "02-aws-account-setup.md",
    title: "AWS Account Setup",
    description:
      "Guide for setting up and getting started with an AWS account.",
    content: awsAccountSetup,
    source: "local",
  },

  {
    id: 3,
    file: "03-builder-center-publish.md",
    title: "Builder Center Publish",
    description:
      "Information about publishing projects and content through Builder Center.",
    content: builderCenterPublish,
    source: "local",
  },

  {
    id: 4,
    file: "04-bedrock-starter.md",
    title: "Bedrock Starter",
    description:
      "Getting started with Amazon Bedrock and generative AI resources.",
    content: bedrockStarter,
    source: "local",
  },

  {
    id: 5,
    file: "05-hackathon-rules.md",
    title: "Hackathon Rules",
    description:
      "Important rules, guidelines and requirements for Student Builder hackathons.",
    content: hackathonRules,
    source: "local",
  },

  {
    id: 6,
    file: "06-workshop-index.md",
    title: "Workshop Index",
    description:
      "Index of workshops and learning opportunities available to builders.",
    content: workshopIndex,
    source: "local",
  },

  {
    id: 7,
    file: "07-lambda-patterns.md",
    title: "Lambda Patterns",
    description:
      "Useful AWS Lambda patterns and serverless development resources.",
    content: lambdaPatterns,
    source: "local",
  },

  {
    id: 8,
    file: "08-sbg-community.md",
    title: "SBG Community",
    description:
      "Information about the AWS Student Builder community and collaboration.",
    content: sbgCommunity,
    source: "local",
  },
];

// ============================================================
// CREATE ADMIN DOCUMENT OBJECT
// ============================================================

function formatAdminDocument(document, index) {
  return {
    id: `admin-${index}-${document.name}`,

    file: document.name,

    title: createTitleFromFileName(document.name),

    description:
      "Additional knowledge document published through the Admin Knowledge Center.",

    content: document.content,

    source: "admin",

    updatedAt: document.updatedAt,
  };
}

// ============================================================
// CREATE NICE TITLE
// ============================================================

function createTitleFromFileName(fileName = "") {
  const withoutExtension = fileName.replace(
    /\.md$/i,
    ""
  );

  return withoutExtension
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}

// ============================================================
// COMPONENT
// ============================================================

function Documents({ user, onBack }) {

  // ============================================================
  // USER
  // ============================================================

  const userName =
    user?.name?.trim() ||
    "Student Builder";

  const userInitials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .map((word) =>
          word.charAt(0)
        )
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "SB";

  // ============================================================
  // DOCUMENTS
  // ============================================================

  const [documents, setDocuments] =
    useState(defaultDocuments);

  // ============================================================
  // SELECTED DOCUMENT
  // ============================================================

  const [selectedDocument, setSelectedDocument] =
    useState(null);

  // ============================================================
  // SEARCH
  // ============================================================

  const [searchQuery, setSearchQuery] =
    useState("");

  // ============================================================
  // FETCHING ADMIN DOCUMENTS
  // ============================================================

  const [fetching, setFetching] =
    useState(false);

  // ============================================================
  // ERROR
  // ============================================================

  const [error, setError] =
    useState("");

  // ============================================================
  // FETCH ADMIN PUBLISHED DOCUMENTS
  // ============================================================

  const fetchAdminDocuments = async () => {

    try {

      setFetching(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/admin/documents`
      );

      const data =
        await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
          "Unable to load published documents."
        );
      }

      const publishedDocuments =
        Array.isArray(data.documents)
          ? data.documents
          : [];

      // --------------------------------------------------------
      // Convert backend documents
      // --------------------------------------------------------

      const formattedDocuments =
        publishedDocuments.map(
          (document, index) =>
            formatAdminDocument(
              document,
              index
            )
        );

      // --------------------------------------------------------
      // Combine 8 local + admin documents
      // --------------------------------------------------------

      setDocuments([
        ...defaultDocuments,
        ...formattedDocuments,
      ]);

    } catch (error) {

      console.error(
        "Fetch admin documents error:",
        error
      );

      // --------------------------------------------------------
      // Keep original 8 documents available
      // --------------------------------------------------------

      setDocuments(
        defaultDocuments
      );

      setError(
        "Unable to load additional published documents."
      );

    } finally {

      setFetching(false);

    }
  };

  // ============================================================
  // LOAD ADMIN DOCUMENTS
  // ============================================================

  useEffect(() => {

    fetchAdminDocuments();

  }, []);

  // ============================================================
  // SEARCH DOCUMENTS
  // ============================================================

  const normalizedQuery =
    searchQuery
      .trim()
      .toLowerCase();

  const filteredDocuments =
    documents.filter((document) => {

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = `
        ${document.title}
        ${document.file}
        ${document.description}
        ${document.content}
      `.toLowerCase();

      return searchableText.includes(
        normalizedQuery
      );

    });

  // ============================================================
  // OPEN DOCUMENT
  // ============================================================

  const openDocument = (document) => {

    setSelectedDocument(
      document
    );

  };

  // ============================================================
  // CLOSE DOCUMENT
  // ============================================================

  const closeDocument = () => {

    setSelectedDocument(
      null
    );

  };

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <div className="documents-page">

      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div className="documents-glow documents-glow-one" />

      <div className="documents-glow documents-glow-two" />

      {/* ======================================================
          SIDEBAR
      ====================================================== */}

      <aside className="documents-sidebar">

        {/* BRAND */}

        <div className="documents-brand">

          <div className="documents-aws">
            aws
          </div>

          <div className="documents-arrow">
            <span />
          </div>

          <p>
            STUDENT BUILDER
          </p>

        </div>

        {/* BACK */}

        <button
          className="documents-back"
          onClick={onBack}
        >

          <ArrowLeft size={17} />

          <span>
            Back to Dashboard
          </span>

        </button>

        {/* DOCUMENT LABEL */}

        <div className="documents-sidebar-label">

          <FileText size={16} />

          <span>
            DOCUMENT LIBRARY
          </span>

        </div>

        {/* DOCUMENT COUNT */}

        <div className="documents-count">

          <strong>
            {documents.length}
          </strong>

          <span>
            Available documents
          </span>

        </div>

        {/* ADMIN DOCUMENT INFO */}

        {documents.length > 8 && (

          <div
            style={{
              marginTop: "18px",
              padding: "12px",
              borderRadius: "12px",
              background:
                "rgba(255,153,0,0.08)",
              border:
                "1px solid rgba(255,153,0,0.15)",
            }}
          >

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                fontSize: "12px",
              }}
            >

              <Upload size={14} />

              <span>
                Admin published
              </span>

            </div>

            <strong
              style={{
                display: "block",
                marginTop: "5px",
                fontSize: "18px",
              }}
            >
              {documents.length - 8}
            </strong>

            <span
              style={{
                fontSize: "11px",
                opacity: 0.65,
              }}
            >
              additional documents
            </span>

          </div>

        )}

      </aside>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="documents-main">

        {/* ====================================================
            TOPBAR
        ==================================================== */}

        <header className="documents-topbar">

          {/* SEARCH */}

          <div className="documents-search">

            <Search size={17} />

            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(
                  e.target.value
                )
              }
            />

          </div>

          {/* RIGHT SIDE */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >

            {/* REFRESH */}

            <button
              type="button"
              onClick={
                fetchAdminDocuments
              }
              disabled={fetching}
              title="Refresh documents"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                border:
                  "1px solid rgba(255,255,255,0.1)",
                background:
                  "rgba(255,255,255,0.04)",
                color: "inherit",
                cursor: fetching
                  ? "default"
                  : "pointer",
              }}
            >

              <RefreshCw
                size={16}
                style={{
                  animation: fetching
                    ? "spin 1s linear infinite"
                    : "none",
                }}
              />

            </button>

            {/* USER */}

            <div className="documents-user">

              <div className="documents-avatar">
                {userInitials}
              </div>

              <div className="documents-user-info">

                <strong>
                  {userName}
                </strong>

                <small>
                  Student Builder
                </small>

              </div>

            </div>

          </div>

        </header>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <section className="documents-content">

          {/* HEADER */}

          <motion.div
            className="documents-header"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >

            <div>

              <p className="documents-eyebrow">
                STUDENT BUILDER RESOURCES
              </p>

              <h1>
                Document Library
              </h1>

              <p className="documents-description">
                Explore AWS Student Builder
                resources and additional
                knowledge published by admins.
              </p>

            </div>

            <div className="documents-header-icon">

              <BookOpen
                size={42}
                strokeWidth={1}
              />

            </div>

          </motion.div>

          {/* ==================================================
              ERROR
          ================================================== */}

          {error && (

            <div
              style={{
                marginBottom: "18px",
                padding: "12px 16px",
                borderRadius: "10px",
                background:
                  "rgba(255,80,80,0.08)",
                border:
                  "1px solid rgba(255,80,80,0.15)",
                fontSize: "13px",
              }}
            >
              {error}
            </div>

          )}

          {/* ==================================================
              SEARCH RESULT INFO
          ================================================== */}

          {searchQuery && (

            <p
              style={{
                marginBottom: "18px",
                opacity: 0.65,
                fontSize: "13px",
              }}
            >
              Showing{" "}
              <strong>
                {filteredDocuments.length}
              </strong>{" "}
              result
              {filteredDocuments.length !== 1
                ? "s"
                : ""}{" "}
              for "
              {searchQuery}"
            </p>

          )}

          {/* ==================================================
              DOCUMENT GRID
          ================================================== */}

          <div className="documents-grid">

            {filteredDocuments.map(
              (document, index) => (

                <motion.div
                  className="document-card"
                  key={document.id}

                  initial={{
                    opacity: 0,
                    y: 25,
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  transition={{
                    duration: 0.45,
                    delay:
                      index * 0.08,
                  }}

                  onClick={() =>
                    openDocument(
                      document
                    )
                  }
                >

                  {/* FILE ICON */}

                  <div className="document-icon">

                    <FileText
                      size={23}
                    />

                  </div>

                  {/* CARD CONTENT */}

                  <div className="document-card-content">

                    <p className="document-number">

                      {document.source ===
                      "admin"
                        ? "ADMIN DOCUMENT"
                        : `DOCUMENT ${String(
                            document.id
                          ).padStart(
                            2,
                            "0"
                          )}`}

                    </p>

                    <h2>
                      {document.title}
                    </h2>

                    <p className="document-description">
                      {document.description}
                    </p>

                    {/* ADMIN BADGE */}

                    {document.source ===
                      "admin" && (

                      <div
                        style={{
                          display:
                            "inline-flex",
                          alignItems:
                            "center",
                          gap: "5px",
                          marginBottom:
                            "10px",
                          padding:
                            "4px 8px",
                          borderRadius:
                            "6px",
                          fontSize:
                            "10px",
                          fontWeight:
                            "600",
                          background:
                            "rgba(255,153,0,0.1)",
                          border:
                            "1px solid rgba(255,153,0,0.18)",
                        }}
                      >

                        <Upload size={11} />

                        PUBLISHED BY ADMIN

                      </div>

                    )}

                    {/* FILE */}

                    <div className="document-file">

                      <span>
                        {document.file}
                      </span>

                      <ArrowUpRight
                        size={16}
                      />

                    </div>

                    {/* OPEN */}

                    <button
                      className="document-open-button"
                      onClick={(e) => {

                        e.stopPropagation();

                        openDocument(
                          document
                        );

                      }}
                    >

                      Open Document

                      <ChevronRight
                        size={14}
                      />

                    </button>

                  </div>

                </motion.div>

              )
            )}

          </div>

          {/* ==================================================
              NO RESULTS
          ================================================== */}

          {filteredDocuments.length ===
            0 && (

            <div className="documents-empty">

              <FileText size={30} />

              <h3>
                No documents found
              </h3>

              <p>
                Try searching with another
                keyword.
              </p>

            </div>

          )}

        </section>

      </main>

      {/* ======================================================
          DOCUMENT VIEWER
      ====================================================== */}

      <AnimatePresence>

        {selectedDocument && (

          <motion.div
            className="document-viewer-overlay"

            initial={{
              opacity: 0,
            }}

            animate={{
              opacity: 1,
            }}

            exit={{
              opacity: 0,
            }}

            onClick={closeDocument}
          >

            <motion.div
              className="document-viewer"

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

              exit={{
                opacity: 0,
                y: 30,
                scale: 0.97,
              }}

              transition={{
                duration: 0.25,
              }}

              onClick={(e) =>
                e.stopPropagation()
              }
            >

              {/* =================================================
                  VIEWER HEADER
              ================================================= */}

              <div className="document-viewer-header">

                <div className="document-viewer-title">

                  <div className="document-viewer-icon">

                    <FileText
                      size={19}
                    />

                  </div>

                  <div>

                    <span>

                      {selectedDocument.source ===
                      "admin"
                        ? "ADMIN PUBLISHED"
                        : `DOCUMENT ${String(
                            selectedDocument.id
                          ).padStart(
                            2,
                            "0"
                          )}`}

                    </span>

                    <h2>
                      {selectedDocument.title}
                    </h2>

                  </div>

                </div>

                <button
                  className="document-viewer-close"
                  onClick={
                    closeDocument
                  }
                  aria-label="Close document"
                >

                  <X size={20} />

                </button>

              </div>

              {/* =================================================
                  FILE NAME
              ================================================= */}

              <div className="document-viewer-file">

                <FileText size={14} />

                <span>
                  {selectedDocument.file}
                </span>

              </div>

              {/* =================================================
                  DOCUMENT CONTENT
              ================================================= */}

              <div className="document-viewer-content">

                <pre>
                  {selectedDocument.content}
                </pre>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>
  );
}

export default Documents;