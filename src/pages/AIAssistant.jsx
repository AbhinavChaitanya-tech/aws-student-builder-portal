import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowLeft,
  Send,
  Bot,
  User,
  FileText,
  Sparkles,
  Search,
  Plus,
  MessageSquare,
} from "lucide-react";

import { useState } from "react";

import {
  searchDocuments,
  getRelevantDocuments,
} from "../data/documentSearch";

import "./AIAssistant.css";

function AIAssistant({ onBack }) {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "ai",
      text:
        "Hello Builder! 👋 I’m your AWS Student Builder Assistant. Ask me anything about the available Student Builder resources.",
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  // ============================================================
  // NORMALIZE TEXT
  // ============================================================

  const normalize = (text = "") => {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  // ============================================================
  // CLEAN MARKDOWN
  // ============================================================

  const cleanContent = (content = "") => {
    return content
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/^\s*[-*]\s+/gm, "• ")
      .replace(/^\s*\d+\.\s+/gm, (match) => match)
      .replace(/\|/g, " ")
      .replace(/---+/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  };

  // ============================================================
  // DIRECT ANSWERS
  // ============================================================

  const directAnswers = [
    {
      match: [
        "what is aws student builder",
        "what is student builder",
        "what are aws student builder groups",
        "about aws student builder",
        "about student builder groups",
      ],

      answer:
        "AWS Student Builder Groups help students learn by building on AWS and share their work with the community through Builder Center.\n\nIn this campus chapter, members can attend workshops, build projects, participate in hackathons, publish their work on AWS Builder Center, and connect with other students and AWS student programs.",

      source: {
        name: "08-sbg-community.md",
        title: "About AWS Student Builder Groups",
      },
    },

    {
      match: [
        "how do i join the club",
        "how can i join the club",
        "how do i join",
        "how can i join",
        "join the club",
        "join club",
        "how to join",
        "membership",
        "become a member",
      ],

      answer:
        "To join the club, sign up on the Club Member Portal using your campus email.\n\nAfter logging in, you can use the chatbot to ask about workshops, Builder Center, club events, and who to contact on the team.",

      source: {
        name: "01-onboarding-faq.md",
        title: "New Member FAQ",
      },
    },

    {
      match: [
        "when are meetings",
        "when is the meeting",
        "meeting time",
        "club meetings",
        "meeting schedule",
      ],

      answer:
        "General club meetings are held every Wednesday at 6:00 PM in the CS building, Room 101.\n\nFor special sessions, check the Workshop Index.",

      source: {
        name: "01-onboarding-faq.md",
        title: "New Member FAQ",
      },
    },

    {
      match: [
        "who can attend workshops",
        "who can attend workshop",
        "can i attend workshop",
        "workshop eligibility",
        "workshop requirements",
      ],

      answer:
        "Any student with an AWS account can attend the workshops. The AWS account can be on the Free Tier.\n\nBring your laptop. First-time attendees should read the AWS account setup guide before the session.",

      source: {
        name: "01-onboarding-faq.md",
        title: "New Member FAQ",
      },
    },

    {
      match: [
        "workshop schedule",
        "workshop index",
        "upcoming workshop",
        "next workshop",
        "workshops",
      ],

      answer:
        "The Workshop Index contains these sessions:\n\n• Jan 15 — Intro to AWS & Free Tier — CS 101 — Beginner\n• Jan 29 — Serverless APIs with Lambda — CS 101 — Beginner\n• Feb 12 — RAG chatbots on Bedrock — CS 204 — Intermediate\n• Feb 26 — Builder Center publish party — Library 3F — All\n• Mar 12 — Hackathon prep clinic — CS 101 — All",

      source: {
        name: "06-workshop-index.md",
        title: "Workshop Index",
      },
    },

    {
      match: [
        "what is builder center",
        "what is aws builder center",
        "builder center",
        "aws builder center",
      ],

      answer:
        "AWS Builder Center is the public home for what Student Builders create.\n\nHackathon teams must publish an article describing the Club Member Portal and how it could run on AWS.",

      source: {
        name: "03-builder-center-publish.md",
        title: "Publish on AWS Builder Center",
      },
    },

    {
      match: [
        "how to publish",
        "how do i publish",
        "publish article",
        "publish on builder center",
        "builder center article",
      ],

      answer:
        "To publish on AWS Builder Center:\n\n1. Sign in to Builder Center.\n2. Choose Create → Article.\n3. Add a clear title, summary, and screenshots.\n4. Explain the AWS architecture.\n5. Add the recommended AWS Student Builder and build hashtags.",

      source: {
        name: "03-builder-center-publish.md",
        title: "Publish on AWS Builder Center",
      },
    },

    {
      match: [
        "what is bedrock",
        "what is amazon bedrock",
        "amazon bedrock",
        "bedrock",
      ],

      answer:
        "Amazon Bedrock is a managed AWS service that lets applications call foundation models through an API.\n\nFor the Club Member Portal, Bedrock can be used as part of the RAG chatbot architecture.",

      source: {
        name: "04-bedrock-starter.md",
        title: "Getting Started with Amazon Bedrock",
      },
    },

    {
      match: [
        "what is rag",
        "rag",
        "rag chatbot",
        "how does rag work",
        "rag flow",
        "bedrock rag",
      ],

      answer:
        "The RAG flow described in the club documents is:\n\n1. Ingest club documents into Amazon S3.\n2. Index embeddings.\n3. Retrieve the most relevant document chunks.\n4. Generate an answer using a Bedrock model.\n5. Return the source file names in the UI.",

      source: {
        name: "04-bedrock-starter.md",
        title: "Getting Started with Amazon Bedrock",
      },
    },

    {
      match: [
        "aws account",
        "create aws account",
        "how to create aws account",
        "aws account setup",
        "free tier",
        "billing alerts",
      ],

      answer:
        "To create an AWS account, go to aws.amazon.com and choose Create an AWS Account.\n\nUse an email you check regularly and add a payment method.\n\nFor learning workloads, eligible Free Tier services may be available. Monitor the Billing Dashboard and turn off or delete resources you are not using.\n\nYou can also enable Free Tier Usage Alerts and Billing Alerts from Billing Preferences.",

      source: {
        name: "02-aws-account-setup.md",
        title: "AWS Account Setup",
      },
    },

    {
      match: [
        "hackathon rules",
        "what are the hackathon rules",
        "hackathon",
        "team size",
        "submission",
      ],

      answer:
        "The hackathon rules are:\n\n• Teams must contain 2–3 students.\n• One submission is allowed per team.\n• A local demo is accepted.\n• Live AWS deployment is a bonus only.\n• Every team must publish an article on Builder Center.\n• The AWS pitch should explain how the system would deploy on AWS.",

      source: {
        name: "05-hackathon-rules.md",
        title: "Hackathon Rule Book",
      },
    },

    {
      match: [
        "what is lambda",
        "aws lambda",
        "lambda",
        "serverless api",
        "api gateway",
      ],

      answer:
        "AWS Lambda can be used behind API Gateway for serverless APIs in the Club Member Portal.\n\nSuggested routes include:\n\n• POST /auth/signup — register a member\n• POST /auth/forgot — trigger password reset\n• POST /chat — receive a member question, generate a grounded answer, and return sources.",

      source: {
        name: "07-lambda-patterns.md",
        title: "Serverless API Patterns",
      },
    },

    {
      match: [
        "who is the team",
        "team members",
        "leadership",
        "technical lead",
        "group leader",
        "club team",
      ],

      answer:
        "The campus AWS Student Builder Group leadership includes:\n\n• Shanmukha Sasi Sadineni — AWS Student Builder Group Leader\n• Revan Kumar Goud Bommagoni — Technical Lead\n• Rashesh Reddy Yarram — Community Outreach & Engagement Director\n• Panala Aditya — Events & Operations Director\n• Boda Sandeep Kumar — Media & Creative Director\n• Chittukuri Anil Kumar — Public Relations & Social Media Director",

      source: {
        name: "08-sbg-community.md",
        title: "About AWS Student Builder Groups",
      },
    },

    {
      match: [
        "who should i contact",
        "who can i contact",
        "who do i contact",
        "contact details",
        "contact the club",
        "club contact",
        "general help",
        "manager details",
        "manager",
        "group leader contact",
      ],

      answer:
        "For general club help, please contact:\n\nShanmukha Sasi Sadineni\nAWS Student Builder Group Leader\nEmail: sadinenisasi@gmail.com\nPhone: 7396025334\n\nFor technical questions, you can also contact:\n\nRevan Kumar Goud Bommagoni\nTechnical Lead\nEmail: brevankumargoud@gmail.com\nPhone: 8106105746",

      source: {
        name: "08-sbg-community.md",
        title: "About AWS Student Builder Groups",
      },
    },
  ];

  // ============================================================
  // FIND DIRECT ANSWER
  // ============================================================

  const findDirectAnswer = (question) => {
    const q = normalize(question);

    for (const item of directAnswers) {
      for (const phrase of item.match) {
        const p = normalize(phrase);

        if (q === p || q.includes(p)) {
          return item;
        }
      }
    }

    return null;
  };

  // ============================================================
  // CHECK RELEVANT QUESTION
  // ============================================================

  const isClubRelatedQuestion = (question) => {
    const q = normalize(question);

    const relevantKeywords = [
      "aws",
      "amazon",
      "student builder",
      "student",
      "builder",
      "club",
      "sbg",
      "workshop",
      "workshops",
      "meeting",
      "meetings",
      "hackathon",
      "bedrock",
      "rag",
      "lambda",
      "serverless",
      "api gateway",
      "builder center",
      "membership",
      "member",
      "join",
      "aws account",
      "free tier",
      "billing",
      "team",
      "technical",
      "leader",
      "leadership",
      "publish",
      "article",
      "document",
      "documents",
      "source",
      "contact",
      "manager",
      "community",
    ];

    return relevantKeywords.some((keyword) =>
      q.includes(keyword)
    );
  };

  // ============================================================
  // FALLBACK
  // ============================================================

  const getFallbackAnswer = () => {
    return {
      answer:
        "I could not find that information in the connected Student Builder documents.\n\n" +
        "Please try asking about AWS Student Builder Groups, workshops, meetings, hackathons, Builder Center, Amazon Bedrock, AWS accounts, Lambda, community, or membership.\n\n" +
        "For general help, please contact:\n\n" +
        "Shanmukha Sasi Sadineni\n" +
        "AWS Student Builder Group Leader\n" +
        "Email: sadinenisasi@gmail.com\n" +
        "Phone: 7396025334",

      sources: [],
    };
  };

  // ============================================================
  // BUILD DOCUMENT ANSWER
  // ============================================================

  const buildDocumentAnswer = (question) => {
    const results = searchDocuments(question);

    if (!results || results.length === 0) {
      return null;
    }

    // ----------------------------------------------------------
    // ONLY USE MEANINGFUL RESULTS
    // ----------------------------------------------------------

    const meaningfulResults = results.filter((result) => {
      return typeof result.score !== "number" || result.score >= 3;
    });

    if (meaningfulResults.length === 0) {
      return null;
    }

    // ----------------------------------------------------------
    // GROUP RESULTS BY DOCUMENT
    // ----------------------------------------------------------

    const grouped = new Map();

    meaningfulResults.forEach((result) => {
      if (!grouped.has(result.id)) {
        grouped.set(result.id, {
          id: result.id,
          name: result.name,
          title: result.title,
          sections: [],
          score: 0,
        });
      }

      const document = grouped.get(result.id);

      document.sections.push({
        heading: result.heading,
        content: result.content,
        score: result.score,
      });

      document.score += result.score;
    });

    // ----------------------------------------------------------
    // SORT DOCUMENTS
    // ----------------------------------------------------------

    const relevantDocuments = Array.from(
      grouped.values()
    )
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    // ----------------------------------------------------------
    // CREATE FULL ANSWER
    // ----------------------------------------------------------

    let answer =
      "Here is the relevant information I found in the connected Student Builder documents:\n\n";

    relevantDocuments.forEach((document, documentIndex) => {
      answer += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
      answer += `${document.title}\n`;
      answer += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

      document.sections.forEach((section) => {
        if (section.heading !== "Introduction") {
          answer += `${section.heading}\n\n`;
        }

        answer += `${cleanContent(section.content)}\n\n`;
      });

      if (documentIndex < relevantDocuments.length - 1) {
        answer += "\n";
      }
    });

    // ----------------------------------------------------------
    // SOURCES
    // ----------------------------------------------------------

    const sources = relevantDocuments.map((document) => ({
      name: document.name,
      title: document.title,
    }));

    return {
      answer: answer.trim(),
      sources,
    };
  };

  // ============================================================
  // GENERATE ANSWER
  // ============================================================

  const generateAnswer = (question) => {
    // ----------------------------------------------------------
    // 1. DIRECT ANSWER
    // ----------------------------------------------------------

    const direct = findDirectAnswer(question);

    if (direct) {
      return {
        answer: direct.answer,
        sources: [direct.source],
      };
    }

    // ----------------------------------------------------------
    // 2. CHECK QUESTION
    // ----------------------------------------------------------

    if (!isClubRelatedQuestion(question)) {
      return getFallbackAnswer();
    }

    // ----------------------------------------------------------
    // 3. SEARCH ALL DOCUMENTS
    // ----------------------------------------------------------

    const documentAnswer =
      buildDocumentAnswer(question);

    if (documentAnswer) {
      return documentAnswer;
    }

    // ----------------------------------------------------------
    // 4. FALLBACK
    // ----------------------------------------------------------

    return getFallbackAnswer();
  };

  // ============================================================
  // SEND MESSAGE
  // ============================================================

  const handleSend = () => {
    const text = message.trim();

    if (!text || isTyping) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      text,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setMessage("");
    setIsTyping(true);

    setTimeout(() => {
      const result = generateAnswer(text);

      const aiMessage = {
        id: Date.now() + 1,
        type: "ai",
        text: result.answer,
        sources: result.sources || [],
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

      setIsTyping(false);
    }, 500);
  };

  // ============================================================
  // ENTER KEY
  // ============================================================

  const handleKeyDown = (e) => {
    if (
      e.key === "Enter" &&
      !e.shiftKey
    ) {
      e.preventDefault();
      handleSend();
    }
  };

  // ============================================================
  // NEW CHAT
  // ============================================================

  const handleNewChat = () => {
    setMessages([
      {
        id: Date.now(),
        type: "ai",
        text:
          "Hello Builder! 👋 I’m your AWS Student Builder Assistant. Ask me anything about the available Student Builder resources.",
      },
    ]);

    setMessage("");
  };

  // ============================================================
  // SUGGESTIONS
  // ============================================================

  const suggestions = [
    "What is AWS Student Builder?",
    "How do I join the club?",
    "What are the hackathon rules?",
    "What is Amazon Bedrock?",
  ];

  // ============================================================
  // UI
  // ============================================================

  return (
    <div className="ai-page">

      {/* BACKGROUND */}

      <div className="ai-bg-glow ai-bg-glow-one" />
      <div className="ai-bg-glow ai-bg-glow-two" />

      {/* ======================================================
          SIDEBAR
      ====================================================== */}

      <aside className="ai-sidebar">

        <button
          className="ai-back-button"
          onClick={onBack}
        >
          <ArrowLeft size={16} />

          Back to Dashboard
        </button>

        <div className="ai-sidebar-brand">

          <div className="ai-brand-icon">
            <Bot size={23} />
          </div>

          <div>
            <strong>
              AI Assistant
            </strong>

            <span>
              STUDENT BUILDER
            </span>
          </div>

        </div>

        <button
          className="new-chat-button"
          onClick={handleNewChat}
        >
          <Plus size={16} />

          New conversation
        </button>

        <div className="conversation-title">
          RECENT CONVERSATIONS
        </div>

        <div className="conversation-item active">

          <MessageSquare size={15} />

          <span>
            New Builder conversation
          </span>

        </div>

        <div className="ai-sidebar-bottom">

          <div className="source-count">

            <FileText size={17} />

            <div>

              <strong>
                8 Documents
              </strong>

              <span>
                Knowledge sources
              </span>

            </div>

          </div>

        </div>

      </aside>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="ai-main">

        {/* TOPBAR */}

        <header className="ai-topbar">

          <div>

            <p>
              STUDENT BUILDER AI
            </p>

            <h1>
              Knowledge Assistant
            </h1>

          </div>

          <div className="ai-status">

            <span className="status-dot" />

            Sources connected

          </div>

        </header>

        {/* ====================================================
            CHAT
        ==================================================== */}

        <section className="ai-chat-area">

          <div className="chat-container">

            {messages.length === 1 && (

              <motion.div
                className="ai-welcome"
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
              >

                <div className="welcome-ai-icon">
                  <Sparkles size={27} />
                </div>

                <p className="welcome-label">
                  AWS STUDENT BUILDER ASSISTANT
                </p>

                <h2>
                  Ask. Learn. Build.
                </h2>

                <p>
                  Ask questions about the Student
                  Builder resources and discover
                  information from your connected
                  documents.
                </p>

              </motion.div>

            )}

            <div className="messages-list">

              <AnimatePresence>

                {messages.map((msg) => (

                  <motion.div
                    key={msg.id}
                    className={`chat-message ${msg.type}`}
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
                    }}
                  >

                    {/* AVATAR */}

                    <div className="message-avatar">

                      {msg.type === "ai" ? (
                        <Bot size={16} />
                      ) : (
                        <User size={16} />
                      )}

                    </div>

                    {/* CONTENT */}

                    <div className="message-content">

                      <span className="message-name">

                        {msg.type === "ai"
                          ? "Builder Assistant"
                          : "You"}

                      </span>

                      {/* ANSWER */}

                      <p className="answer-text">
                        {msg.text}
                      </p>

                      {/* =================================================
                          MULTIPLE SOURCES
                      ================================================= */}

                      {msg.type === "ai" &&
                        msg.id !== 1 &&
                        msg.sources &&
                        msg.sources.length > 0 && (

                          <div className="sources-wrapper">

                            <div className="sources-heading">

                              <FileText size={15} />

                              <span>
                                Sources
                              </span>

                              <small>
                                {msg.sources.length} document
                                {msg.sources.length > 1
                                  ? "s"
                                  : ""}
                              </small>

                            </div>

                            <div className="sources-list">

                              {msg.sources.map(
                                (source, index) => (

                                  <div
                                    className="source-card"
                                    key={`${source.name}-${index}`}
                                  >

                                    <div className="source-icon">

                                      <FileText size={15} />

                                    </div>

                                    <div className="source-details">

                                      <strong>
                                        {source.title}
                                      </strong>

                                      <span>
                                        Source: {source.name}
                                      </span>

                                    </div>

                                  </div>

                                )
                              )}

                            </div>

                          </div>

                        )}

                    </div>

                  </motion.div>

                ))}

              </AnimatePresence>

              {/* =================================================
                  TYPING
              ================================================= */}

              <AnimatePresence>

                {isTyping && (

                  <motion.div
                    className="chat-message ai"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                  >

                    <div className="message-avatar">
                      <Bot size={16} />
                    </div>

                    <div className="typing-box">

                      <span />
                      <span />
                      <span />

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

          </div>

        </section>

        {/* ====================================================
            SUGGESTIONS
        ==================================================== */}

        <div className="suggestions">

          {suggestions.map(
            (suggestion) => (

              <button
                key={suggestion}
                onClick={() => {
                  setMessage(suggestion);
                }}
              >

                <Search size={13} />

                {suggestion}

              </button>

            )
          )}

        </div>

        {/* ====================================================
            INPUT
        ==================================================== */}

        <div className="ai-input-section">

          <div className="ai-input-wrapper">

            <textarea
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Ask your Student Builder Assistant..."
              rows={1}
            />

            <button
              className="send-button"
              onClick={handleSend}
              disabled={
                !message.trim() ||
                isTyping
              }
            >

              <Send size={17} />

            </button>

          </div>

          <p className="input-disclaimer">
            AI responses are generated from the
            8 connected Student Builder documents.
            Relevant document sources are shown
            with each answer.
          </p>

        </div>

      </main>

    </div>
  );
}

export default AIAssistant;