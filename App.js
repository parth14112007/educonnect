import { useState } from "react";

// ── Styles injected into the page ──────────────────────────
const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F8FAFC; }
  .app { display: flex; min-height: 100vh; }
  .sidebar { width: 220px; min-width: 220px; background: #fff; border-right: 1px solid #EEF2F7; display: flex; flex-direction: column; position: fixed; top: 0; left: 0; height: 100vh; z-index: 10; }
  .brand { padding: 20px; border-bottom: 1px solid #EEF2F7; }
  .brand-name { font-size: 16px; font-weight: 600; color: #1E293B; display: flex; align-items: center; gap: 8px; }
  .brand-dot { width: 8px; height: 8px; border-radius: 50%; background: #1D4ED8; }
  .brand-sub { font-size: 11px; color: #94A3B8; margin-top: 3px; padding-left: 16px; }
  .nav { padding: 12px 10px; flex: 1; }
  .nav-section { font-size: 10px; font-weight: 600; color: #CBD5E1; letter-spacing: 0.08em; text-transform: uppercase; padding: 8px 10px 4px; }
  .nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 10px; font-size: 13px; color: #64748B; cursor: pointer; margin-bottom: 2px; transition: all 0.15s; border: none; background: none; width: 100%; text-align: left; }
  .nav-item:hover { background: #F1F5F9; color: #1E293B; }
  .nav-item.active { background: #EFF6FF; color: #1D4ED8; font-weight: 600; }
  .nav-icon { font-size: 16px; width: 20px; text-align: center; }
  .nav-badge { margin-left: auto; background: #1D4ED8; color: #fff; font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 20px; }
  .user-card { margin: 10px; padding: 12px; background: #F8FAFC; border-radius: 12px; border: 1px solid #EEF2F7; }
  .user-row { display: flex; align-items: center; gap: 10px; }
  .avatar { width: 36px; height: 36px; border-radius: 50%; background: #DBEAFE; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #1D4ED8; flex-shrink: 0; }
  .user-name { font-size: 13px; font-weight: 600; color: #1E293B; }
  .user-college { font-size: 11px; color: #94A3B8; }
  .credits-row { display: flex; align-items: center; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px solid #EEF2F7; }
  .credits-val { font-size: 13px; font-weight: 700; color: #1E293B; }
  .credits-lbl { font-size: 11px; color: #94A3B8; }
  .main { margin-left: 220px; flex: 1; }
  .topbar { background: #fff; border-bottom: 1px solid #EEF2F7; padding: 0 24px; height: 60px; display: flex; align-items: center; gap: 12px; position: sticky; top: 0; z-index: 5; }
  .topbar-title { font-size: 16px; font-weight: 600; color: #1E293B; flex: 1; }
  .btn-primary { display: flex; align-items: center; gap: 6px; padding: 8px 16px; font-size: 13px; font-weight: 600; background: #1D4ED8; color: #fff; border: none; border-radius: 10px; cursor: pointer; transition: background 0.15s; }
  .btn-primary:hover { background: #1E40AF; }
  .feed { padding: 24px; }
  .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
  .stat-card { background: #fff; border: 1px solid #EEF2F7; border-radius: 14px; padding: 16px 20px; }
  .stat-val { font-size: 26px; font-weight: 700; color: #1E293B; }
  .stat-lbl { font-size: 12px; color: #94A3B8; margin-top: 4px; }
  .section-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .section-title { font-size: 13px; font-weight: 600; color: #64748B; text-transform: uppercase; letter-spacing: 0.05em; }
  .projects-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .proj-card { background: #fff; border: 1px solid #EEF2F7; border-radius: 16px; padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; transition: border-color 0.15s, box-shadow 0.15s; }
  .proj-card:hover { border-color: #BFDBFE; box-shadow: 0 4px 20px rgba(29,78,216,0.07); }
  .proj-tags { display: flex; gap: 6px; flex-wrap: wrap; }
  .tag { font-size: 10px; font-weight: 600; padding: 3px 10px; border-radius: 20px; }
  .tag-blue { background: #EFF6FF; color: #1D4ED8; }
  .tag-green { background: #F0FDF4; color: #15803D; }
  .tag-purple { background: #FAF5FF; color: #7E22CE; }
  .tag-amber { background: #FFFBEB; color: #B45309; }
  .proj-title { font-size: 14px; font-weight: 600; color: #1E293B; line-height: 1.4; }
  .proj-desc { font-size: 12px; color: #64748B; line-height: 1.6; }
  .proj-footer { display: flex; align-items: center; gap: 8px; margin-top: 4px; }
  .upvote-btn { display: flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid #E2E8F0; background: #fff; color: #64748B; transition: all 0.15s; }
  .upvote-btn:hover { background: #EFF6FF; color: #1D4ED8; border-color: #BFDBFE; }
  .upvote-btn.voted { background: #EFF6FF; color: #1D4ED8; border-color: #BFDBFE; }
  .contrib { font-size: 12px; color: #94A3B8; margin-left: auto; }
  .qa-list { display: flex; flex-direction: column; gap: 12px; }
  .qa-card { background: #fff; border: 1px solid #EEF2F7; border-radius: 16px; padding: 18px 20px; display: flex; gap: 16px; transition: border-color 0.15s; }
  .qa-card:hover { border-color: #BFDBFE; }
  .qa-vote { display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; padding: 8px 10px; border-radius: 10px; border: 1px solid #EEF2F7; min-width: 44px; transition: all 0.15s; }
  .qa-vote:hover { background: #EFF6FF; border-color: #BFDBFE; }
  .qa-vote-count { font-size: 13px; font-weight: 700; color: #1E293B; }
  .qa-title { font-size: 14px; font-weight: 600; color: #1E293B; line-height: 1.4; margin-bottom: 8px; }
  .qa-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .anon-badge { font-size: 11px; background: #F1F5F9; color: #64748B; padding: 3px 10px; border-radius: 20px; font-weight: 500; }
  .verified-badge { font-size: 11px; background: #F0FDF4; color: #15803D; padding: 3px 10px; border-radius: 20px; font-weight: 600; }
  .author-name { font-size: 12px; color: #94A3B8; }
  .answers-count { font-size: 12px; color: #94A3B8; }
  .lb-card { background: #fff; border: 1px solid #EEF2F7; border-radius: 16px; overflow: hidden; }
  .lb-header { padding: 16px 20px; border-bottom: 1px solid #EEF2F7; display: flex; align-items: center; gap: 10px; }
  .lb-header-title { font-size: 14px; font-weight: 600; color: #1E293B; }
  .lb-row { display: flex; align-items: center; gap: 14px; padding: 12px 20px; border-bottom: 1px solid #F8FAFC; transition: background 0.12s; }
  .lb-row:last-child { border-bottom: none; }
  .lb-row:hover { background: #F8FAFC; }
  .lb-rank { width: 28px; text-align: center; font-size: 14px; font-weight: 700; color: #CBD5E1; flex-shrink: 0; }
  .lb-av { width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
  .lb-info { flex: 1; }
  .lb-name { font-size: 13px; font-weight: 600; color: #1E293B; }
  .lb-college { font-size: 11px; color: #94A3B8; margin-top: 1px; }
  .lb-credits { font-size: 13px; font-weight: 700; color: #1D4ED8; white-space: nowrap; }
  @media (max-width: 768px) {
    .sidebar { width: 100%; height: auto; position: relative; flex-direction: row; flex-wrap: wrap; }
    .main { margin-left: 0; }
    .projects-grid { grid-template-columns: 1fr; }
    .stats-row { grid-template-columns: 1fr; }
  }
`;

// ── Data ────────────────────────────────────────────────────
const PROJECTS = [
  { id: 1, title: "CampusRide — P2P Bike Pooling", desc: "Match students for daily commutes using React Native + Node.js. Open for contributors.", tags: ["Mobile", "Green"], upvotes: 84, contributors: 6 },
  { id: 2, title: "LectureBot AI Summariser", desc: "Paste any lecture transcript and get structured notes using the Gemini API.", tags: ["AI/ML", "Web"], upvotes: 127, contributors: 11 },
  { id: 3, title: "FoodTrack — Hostel Mess App", desc: "Real-time menu, ratings, and waste-reduction analytics for college hostels.", tags: ["IoT", "Web"], upvotes: 56, contributors: 4 },
  { id: 4, title: "OpenNotes — Study Material Hub", desc: "Crowd-sourced, peer-reviewed notes for 200+ engineering subjects. LaTeX rendered.", tags: ["Web", "Open Source"], upvotes: 203, contributors: 29 },
];

const QUESTIONS = [
  { id: 1, title: "Why does DBMS use B+ trees instead of B-trees for indexing?", isAnon: true, upvotes: 34, answers: 5, verified: true },
  { id: 2, title: "Can someone explain Amdahl's Law with a real-world example?", author: "Priya Singh", isAnon: false, upvotes: 21, answers: 3, verified: false },
  { id: 3, title: "What's the time complexity of finding SCC using Kosaraju's algorithm?", isAnon: true, upvotes: 18, answers: 2, verified: false },
  { id: 4, title: "Difference between process and thread in OS — practical scenarios?", author: "Rohit Verma", isAnon: false, upvotes: 42, answers: 8, verified: true },
];

const LEADERS = [
  { rank: 1, initials: "PS", name: "Priya Singh", college: "IIT Delhi", state: "Delhi", credits: 3870, bg: "#DBEAFE", fg: "#1D4ED8" },
  { rank: 2, initials: "AK", name: "Arjun Kumar", college: "IIT Bombay", state: "Maharashtra", credits: 3240, bg: "#D1FAE5", fg: "#065F46" },
  { rank: 3, initials: "MR", name: "Meera Raj", college: "NIT Trichy", state: "Tamil Nadu", credits: 2910, bg: "#FEF3C7", fg: "#92400E" },
  { rank: 4, initials: "SK", name: "Siddharth Kulkarni", college: "BITS Pilani", state: "Rajasthan", credits: 2580, bg: "#EDE9FE", fg: "#5B21B6" },
  { rank: 5, initials: "ND", name: "Nandini Das", college: "Jadavpur University", state: "West Bengal", credits: 2340, bg: "#FCE7F3", fg: "#9D174D" },
  { rank: 6, initials: "VR", name: "Vikram Reddy", college: "IIIT Hyderabad", state: "Telangana", credits: 2110, bg: "#D1FAE5", fg: "#065F46" },
  { rank: 7, initials: "AP", name: "Ananya Patel", college: "NIT Surat", state: "Gujarat", credits: 1980, bg: "#DBEAFE", fg: "#1D4ED8" },
  { rank: 8, initials: "KM", name: "Karthik Menon", college: "College of Engineering, Pune", state: "Maharashtra", credits: 1760, bg: "#EDE9FE", fg: "#5B21B6" },
  { rank: 9, initials: "RS", name: "Ritika Sharma", college: "DTU Delhi", state: "Delhi", credits: 1540, bg: "#FEF3C7", fg: "#92400E" },
  { rank: 10, initials: "TN", name: "Tanmay Nair", college: "NIT Calicut", state: "Kerala", credits: 1380, bg: "#FCE7F3", fg: "#9D174D" },
];

const TAG_COLORS = { Mobile: "tag-blue", Green: "tag-green", "AI/ML": "tag-purple", Web: "tag-blue", IoT: "tag-amber", "Open Source": "tag-green" };
const MEDALS = { 1: "🥇", 2: "🥈", 3: "🥉" };

// ── Pages ───────────────────────────────────────────────────
function ProjectsPage() {
  const [projects, setProjects] = useState(PROJECTS);
  const [voted, setVoted] = useState({});
  const [credits, setCredits] = useState(1240);

  function upvote(id) {
    if (voted[id]) return;
    setVoted((v) => ({ ...v, [id]: true }));
    setProjects((ps) => ps.map((p) => p.id === id ? { ...p, upvotes: p.upvotes + 1 } : p));
    setCredits((c) => c + 5);
  }

  return (
    <div className="feed">
      <div className="stats-row">
        {[["7", "Projects upvoted"], ["4", "Questions answered"], ["+80", "Credits earned"]].map(([v, l]) => (
          <div key={l} className="stat-card">
            <div className="stat-val">{v}</div>
            <div className="stat-lbl">{l}</div>
          </div>
        ))}
      </div>
      <div className="section-row">
        <span className="section-title">Trending Projects</span>
      </div>
      <div className="projects-grid">
        {projects.map((p) => (
          <div key={p.id} className="proj-card">
            <div className="proj-tags">
              {p.tags.map((t) => <span key={t} className={`tag ${TAG_COLORS[t] || "tag-blue"}`}>{t}</span>)}
            </div>
            <div className="proj-title">{p.title}</div>
            <div className="proj-desc">{p.desc}</div>
            <div className="proj-footer">
              <button className={`upvote-btn ${voted[p.id] ? "voted" : ""}`} onClick={() => upvote(p.id)}>
                ▲ {p.upvotes}
              </button>
              <span className="contrib">👥 {p.contributors} contributors</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QAPage() {
  return (
    <div className="feed">
      <div className="section-row">
        <span className="section-title">Recent Questions</span>
        <button className="btn-primary" style={{ fontSize: 12, padding: "6px 14px" }}>+ Ask Anonymously</button>
      </div>
      <div className="qa-list">
        {QUESTIONS.map((q) => (
          <div key={q.id} className="qa-card">
            <div className="qa-vote">
              <span>▲</span>
              <span className="qa-vote-count">{q.upvotes}</span>
            </div>
            <div style={{ flex: 1 }}>
              <div className="qa-title">{q.title}</div>
              <div className="qa-meta">
                {q.isAnon
                  ? <span className="anon-badge">Posted by Anonymous Student</span>
                  : <span className="author-name">{q.author}</span>}
                <span className="answers-count">· {q.answers} answers</span>
                {q.verified && <span className="verified-badge">✓ Verified</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeaderboardPage() {
  return (
    <div className="feed">
      <div className="section-row">
        <span className="section-title">Top 10 Students · All India</span>
      </div>
      <div className="lb-card">
        <div className="lb-header">
          <span>🏆</span>
          <span className="lb-header-title">Knowledge Credits Leaderboard</span>
        </div>
        {LEADERS.map((l) => (
          <div key={l.rank} className="lb-row">
            <div className="lb-rank">{MEDALS[l.rank] || l.rank}</div>
            <div className="lb-av" style={{ background: l.bg, color: l.fg }}>{l.initials}</div>
            <div className="lb-info">
              <div className="lb-name">{l.name}</div>
              <div className="lb-college">{l.college} · {l.state}</div>
            </div>
            <div className="lb-credits">🪙 {l.credits.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── App ─────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("projects");

  const navItems = [
    { id: "projects", label: "Projects", icon: "🗂️", badge: "12" },
    { id: "qa", label: "Q&A", icon: "💬", badge: "3" },
    { id: "leaderboard", label: "Leaderboard", icon: "🏆" },
  ];

  const titles = { projects: "Project Marketplace", qa: "Anonymous Q&A", leaderboard: "Knowledge Leaderboard" };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-name">
              <span className="brand-dot"></span> EduConnect
            </div>
            <div className="brand-sub">Pan-India Learning Portal</div>
          </div>
          <nav className="nav">
            <div className="nav-section">Discover</div>
            {navItems.map((item) => (
              <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                <span className="nav-icon">{item.icon}</span>
                {item.label}
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </button>
            ))}
          </nav>
          <div className="user-card">
            <div className="user-row">
              <div className="avatar">AK</div>
              <div>
                <div className="user-name">Arjun Kumar</div>
                <div className="user-college">IIT Bombay · CSE</div>
              </div>
            </div>
            <div className="credits-row">
              <span>🪙</span>
              <span className="credits-val">1,240</span>
              <span className="credits-lbl">Knowledge Credits</span>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div className="topbar-title">{titles[page]}</div>
            <button className="btn-primary">+ Post Project</button>
          </div>
          {page === "projects" && <ProjectsPage />}
          {page === "qa" && <QAPage />}
          {page === "leaderboard" && <LeaderboardPage />}
        </main>
      </div>
    </>
  );
}
