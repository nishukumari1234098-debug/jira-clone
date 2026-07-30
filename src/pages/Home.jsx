import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTickets } from "../api/tickets";
import { Navbar } from "../components/Navbar";
import { Metrics } from "../components/Metrics";
import { Board } from "../components/Board";
import "../styles/board.css";

// Safe normalization function
const normalizeStatus = (status) => {
  if (!status) return "";
  return String(status).toUpperCase().replace(/[-_]/g, " ").trim();
};

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("active");

  // React Query for auto-syncing data
  const {
    data: tickets = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["tickets"],
    queryFn: getTickets,
  });

  // 1. Live Filter by Search Bar Input
  const filteredTickets = tickets.filter((t) => {
    const query = searchQuery.toLowerCase();
    const titleMatch = t.title?.toLowerCase().includes(query);
    const descMatch = t.description?.toLowerCase().includes(query);
    const idMatch = t.id?.toLowerCase().includes(query);
    const tagsMatch = t.tags?.some((tag) => tag.toLowerCase().includes(query));

    return titleMatch || descMatch || idMatch || tagsMatch;
  });

  // 2. Exact Counts Calculation
  const todo = filteredTickets.filter(
    (t) => normalizeStatus(t.status) === "TODO",
  ).length;

  const inProgress = filteredTickets.filter(
    (t) => normalizeStatus(t.status) === "IN PROGRESS",
  ).length;

  const done = filteredTickets.filter(
    (t) =>
      normalizeStatus(t.status) === "DONE" ||
      normalizeStatus(t.status) === "COMPLETED",
  ).length;

  return (
    <div className="app-container">
      {/* Navbar with Props Connected */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="main-content">
        {isLoading ? (
          <div
            style={{ textAlign: "center", padding: "60px", color: "#6366f1" }}
          >
            <h3>Connecting to JSON Server...</h3>
          </div>
        ) : error ? (
          <div
            style={{ textAlign: "center", padding: "40px", color: "#e11d48" }}
          >
            <p>Error: {error.message || "Failed to fetch tickets"}</p>
            <p>
              Make sure JSON Server is running on port 5000 (`npx json-server
              --watch db.json --port 5000`)
            </p>
          </div>
        ) : (
          <>
            <Metrics
              total={filteredTickets.length}
              todo={todo}
              inProgress={inProgress}
              completed={done}
            />

            {/* Active Tab View Switcher */}
            {activeTab === "active" && <Board tickets={filteredTickets} />}

            {activeTab === "backlog" && (
              <div
                style={{
                  marginTop: "20px",
                  background: "#0f172a",
                  padding: "20px",
                  borderRadius: "12px",
                  border: "1px solid #1e293b",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                  }}
                >
                  <div>
                    <h3 style={{ color: "#fff", margin: 0, fontSize: "18px" }}>
                      📋 Product Backlog
                    </h3>
                    <p
                      style={{
                        color: "#64748b",
                        margin: "4px 0 0 0",
                        fontSize: "13px",
                      }}
                    >
                      Master list of all issues ({filteredTickets.length} items)
                    </p>
                  </div>
                </div>

                {/* Backlog List Table */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {filteredTickets.map((t) => (
                    <div
                      key={t.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 16px",
                        background: "#1e293b",
                        borderRadius: "8px",
                        border: "1px solid #334155",
                        color: "#f8fafc",
                      }}
                    >
                      {/* Left: ID & Title */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          flex: 1,
                        }}
                      >
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: "bold",
                            color: "#c084fc",
                            background: "rgba(192, 132, 252, 0.1)",
                            padding: "2px 8px",
                            borderRadius: "4px",
                          }}
                        >
                          {t.id}
                        </span>
                        <span style={{ fontWeight: "500", fontSize: "14px" }}>
                          {t.title}
                        </span>
                      </div>

                      {/* Right: Priority, Status, Assignee */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                        }}
                      >
                        <span
                          className={`priority-badge priority-${t.priority}`}
                          style={{
                            fontSize: "10px",
                            textTransform: "uppercase",
                          }}
                        >
                          {t.priority || "MEDIUM"}
                        </span>

                        <span
                          style={{
                            fontSize: "11px",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            background: "#0f172a",
                            color: "#38bdf8",
                            fontWeight: "600",
                            textTransform: "uppercase",
                          }}
                        >
                          {t.status}
                        </span>

                        {t.assignee && (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                          >
                            <img
                              src={
                                t.assignee.avatar ||
                                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                              }
                              alt={t.assignee.name}
                              style={{
                                width: "22px",
                                height: "22px",
                                borderRadius: "50%",
                              }}
                            />
                            <span
                              style={{ fontSize: "12px", color: "#94a3b8" }}
                            >
                              {t.assignee.name}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "velocity" && (
              <div
                style={{
                  padding: "24px",
                  background: "#1e293b",
                  borderRadius: "12px",
                  color: "#fff",
                  marginTop: "16px",
                  textAlign: "center",
                }}
              >
                <h3>⚡ Velocity Matrix Overview</h3>
                <p>Team velocity for current sprint is 85% optimal.</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Home;
