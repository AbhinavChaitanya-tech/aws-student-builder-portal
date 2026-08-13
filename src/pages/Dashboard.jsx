import { useState } from "react";
import { motion } from "framer-motion";

import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Users,
  Activity,
  User,
  LogOut,
  Search,
  Bell,
  ArrowUpRight,
  BookOpen,
  Cloud,
  ShieldCheck,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard({
  user,
  onLogout,
  onOpenAI,
  onOpenDocuments,
  onOpenAdmin,
}) {
  // ============================================================
  // NOTIFICATION STATE
  // ============================================================

  const [showNotifications, setShowNotifications] = useState(false);

  // ============================================================
  // USER INFORMATION
  // ============================================================

  const userName = user?.name?.trim() || "Student Builder";
  const userEmail = user?.email || "Builder Account";

  // ============================================================
  // USER INITIALS
  // ============================================================

  const userInitials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .map((word) => word.charAt(0))
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "SB";

  // ============================================================
  // STATS
  // ============================================================

  const stats = [
    {
      title: "Documents",
      value: "8",
      subtitle: "Available resources",
      icon: FileText,
    },
    {
      title: "Builder Groups",
      value: "12",
      subtitle: "Active communities",
      icon: Users,
    },
    {
      title: "AI Conversations",
      value: "24",
      subtitle: "Questions answered",
      icon: MessageSquare,
    },
    {
      title: "Activity",
      value: "86%",
      subtitle: "Learning progress",
      icon: Activity,
    },
  ];

  // ============================================================
  // RESOURCES
  // ============================================================

  const resources = [
    {
      title: "AWS Student Builder Guide",
      type: "Document",
      icon: BookOpen,
    },
    {
      title: "Student Builder Groups",
      type: "Community",
      icon: Users,
    },
    {
      title: "AWS Learning Resources",
      type: "Resource",
      icon: Cloud,
    },
  ];

  // ============================================================
  // HANDLE STAT CLICK
  // ============================================================

  const handleStatClick = (title) => {
    if (title === "Documents") {
      onOpenDocuments();
    }
  };

  // ============================================================
  // DASHBOARD
  // ============================================================

  return (
    <div className="dashboard-page">

      {/* ========================================================
          BACKGROUND
      ======================================================== */}

      <div className="dashboard-glow dashboard-glow-one" />
      <div className="dashboard-glow dashboard-glow-two" />

      {/* ========================================================
          SIDEBAR
      ======================================================== */}

      <aside className="dashboard-sidebar">

        {/* BRAND */}

        <div className="dashboard-brand">

          <div className="dashboard-aws">
            aws
          </div>

          <div className="dashboard-arrow">
            <span />
          </div>

          <p>
            STUDENT BUILDER
          </p>

        </div>

        {/* ====================================================
            NAVIGATION
        ==================================================== */}

        <nav className="dashboard-nav">

          {/* OVERVIEW */}

          <button
            className="nav-item active"
          >
            <LayoutDashboard size={18} />

            <span>
              Overview
            </span>
          </button>

          {/* AI ASSISTANT */}

          <button
            className="nav-item"
            onClick={onOpenAI}
          >
            <MessageSquare size={18} />

            <span>
              AI Assistant
            </span>
          </button>

          {/* DOCUMENTS */}

          <button
            className="nav-item"
            onClick={onOpenDocuments}
          >
            <FileText size={18} />

            <span>
              Documents
            </span>
          </button>

          {/* BUILDER GROUPS */}

          <button className="nav-item">
            <Users size={18} />

            <span>
              Builder Groups
            </span>
          </button>

          {/* ACTIVITY */}

          <button className="nav-item">
            <Activity size={18} />

            <span>
              Activity
            </span>
          </button>

          {/* ==================================================
              ADMIN PANEL
          ================================================== */}

          <button
            className="nav-item"
            onClick={onOpenAdmin}
          >
            <ShieldCheck size={18} />

            <span>
              Admin Panel
            </span>
          </button>

        </nav>

        {/* ====================================================
            SIDEBAR BOTTOM
        ==================================================== */}

        <div className="sidebar-bottom">

          {/* PROFILE */}

          <button className="nav-item">
            <User size={18} />

            <span>
              Profile
            </span>
          </button>

          {/* LOGOUT */}

          <button
            className="nav-item logout"
            onClick={onLogout}
          >
            <LogOut size={18} />

            <span>
              Logout
            </span>
          </button>

        </div>

      </aside>

      {/* ========================================================
          MAIN
      ======================================================== */}

      <main className="dashboard-main">

        {/* ======================================================
            TOPBAR
        ====================================================== */}

        <header className="dashboard-topbar">

          {/* SEARCH */}

          <div className="dashboard-search">

            <Search size={17} />

            <input
              type="text"
              placeholder="Search resources..."
            />

          </div>

          {/* ==================================================
              TOPBAR RIGHT
          ================================================== */}

          <div className="topbar-right">

            {/* ==================================================
                NOTIFICATION
            ================================================== */}

            <div className="notification-wrapper">

              <button
                className="notification-button"
                onClick={() =>
                  setShowNotifications((previous) => !previous)
                }
                aria-label="Notifications"
                aria-expanded={showNotifications}
              >

                <Bell size={18} />

                <span />

              </button>

              {/* ==================================================
                  NOTIFICATION PANEL
              ================================================== */}

              {showNotifications && (

                <div className="notification-panel">

                  {/* HEADER */}

                  <div className="notification-header">

                    <div>

                      <strong>
                        Notifications
                      </strong>

                      <small>
                        Recent updates
                      </small>

                    </div>

                    <button
                      className="notification-close"
                      onClick={() =>
                        setShowNotifications(false)
                      }
                      aria-label="Close notifications"
                    >
                      ×
                    </button>

                  </div>

                  {/* NOTIFICATION LIST */}

                  <div className="notification-list">

                    {/* DOCUMENT NOTIFICATION */}

                    <div className="notification-item">

                      <div className="notification-item-icon">
                        <FileText size={16} />
                      </div>

                      <div>

                        <strong>
                          Documents available
                        </strong>

                        <p>
                          Your Student Builder resources are ready.
                        </p>

                      </div>

                    </div>

                    {/* AI NOTIFICATION */}

                    <div className="notification-item">

                      <div className="notification-item-icon">
                        <MessageSquare size={16} />
                      </div>

                      <div>

                        <strong>
                          AI Assistant ready
                        </strong>

                        <p>
                          Ask questions about your uploaded documents.
                        </p>

                      </div>

                    </div>

                    {/* BUILDER GROUP NOTIFICATION */}

                    <div className="notification-item">

                      <div className="notification-item-icon">
                        <Users size={16} />
                      </div>

                      <div>

                        <strong>
                          Builder Groups
                        </strong>

                        <p>
                          Explore the latest community updates.
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* FOOTER */}

                  <div className="notification-footer">
                    You're all caught up
                  </div>

                </div>

              )}

            </div>

            {/* ==================================================
                USER
            ================================================== */}

            <div className="user-mini">

              {/* USER AVATAR */}

              <div className="user-avatar">
                {userInitials}
              </div>

              {/* USER DETAILS */}

              <div className="user-mini-details">

                <strong>
                  {userName}
                </strong>

                <small>
                  {userEmail}
                </small>

              </div>

            </div>

          </div>

        </header>

        {/* ======================================================
            CONTENT
        ====================================================== */}

        <section className="dashboard-content">

          {/* ====================================================
              WELCOME
          ==================================================== */}

          <motion.div
            className="welcome-section"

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

              <p className="eyebrow">
                STUDENT BUILDER PORTAL
              </p>

              <h1>
                Welcome back, {userName} <span>👋</span>
              </h1>

              <p className="welcome-description">
                Build, learn and grow with your AWS Student
                Builder community.
              </p>

            </div>

            <div className="welcome-cloud">

              <Cloud
                size={72}
                strokeWidth={1}
              />

            </div>

          </motion.div>

          {/* ====================================================
              STATS
          ==================================================== */}

          <div className="stats-grid">

            {stats.map((stat, index) => {

              const Icon = stat.icon;

              return (

                <motion.div
                  className={`stat-card ${
                    stat.title === "Documents"
                      ? "stat-card-clickable"
                      : ""
                  }`}

                  key={stat.title}

                  onClick={() =>
                    handleStatClick(stat.title)
                  }

                  role={
                    stat.title === "Documents"
                      ? "button"
                      : undefined
                  }

                  tabIndex={
                    stat.title === "Documents"
                      ? 0
                      : undefined
                  }

                  onKeyDown={(event) => {

                    if (
                      stat.title === "Documents" &&
                      (
                        event.key === "Enter" ||
                        event.key === " "
                      )
                    ) {

                      event.preventDefault();

                      onOpenDocuments();

                    }

                  }}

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
                    delay: index * 0.1,
                  }}
                >

                  <div className="stat-icon">

                    <Icon size={19} />

                  </div>

                  <div className="stat-info">

                    <span>
                      {stat.title}
                    </span>

                    <strong>
                      {stat.value}
                    </strong>

                    <small>
                      {stat.subtitle}
                    </small>

                  </div>

                  <ArrowUpRight
                    className="stat-arrow"
                    size={17}
                  />

                </motion.div>

              );

            })}

          </div>

          {/* ====================================================
              BOTTOM GRID
          ==================================================== */}

          <div className="dashboard-grid">

            {/* ==================================================
                AI ASSISTANT
            ================================================== */}

            <motion.div
              className="ai-card"

              initial={{
                opacity: 0,
                x: -20,
              }}

              animate={{
                opacity: 1,
                x: 0,
              }}

              transition={{
                duration: 0.6,
              }}
            >

              <div className="ai-icon">
                <MessageSquare size={24} />
              </div>

              <p className="card-label">
                AI ASSISTANT
              </p>

              <h2>
                Ask about your
                <br />
                Builder resources.
              </h2>

              <p>
                Get answers from your uploaded AWS
                Student Builder documents with source
                references.
              </p>

              <button
                className="primary-dashboard-button"
                onClick={onOpenAI}
              >

                Open AI Assistant

                <ArrowUpRight size={16} />

              </button>

            </motion.div>

            {/* ==================================================
                RESOURCES
            ================================================== */}

            <motion.div
              className="resources-card"

              initial={{
                opacity: 0,
                x: 20,
              }}

              animate={{
                opacity: 1,
                x: 0,
              }}

              transition={{
                duration: 0.6,
              }}
            >

              <div className="section-heading">

                <div>

                  <p className="card-label">
                    RESOURCES
                  </p>

                  <h2>
                    Recent resources
                  </h2>

                </div>

                {/* VIEW ALL */}

                <button
                  className="view-all"
                  onClick={onOpenDocuments}
                >
                  View all
                </button>

              </div>

              <div className="resource-list">

                {resources.map((resource) => {

                  const Icon = resource.icon;

                  return (

                    <div
                      className="resource-item"
                      key={resource.title}
                    >

                      <div className="resource-icon">

                        <Icon size={18} />

                      </div>

                      <div className="resource-info">

                        <strong>
                          {resource.title}
                        </strong>

                        <span>
                          {resource.type}
                        </span>

                      </div>

                      <ArrowUpRight size={16} />

                    </div>

                  );

                })}

              </div>

            </motion.div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;