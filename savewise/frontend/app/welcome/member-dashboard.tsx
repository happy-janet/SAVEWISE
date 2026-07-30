import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";

export default function MemberDashboard() {
  const [messages, setMessages] = useState<Array<{from: "me" | "other"; text?: string; img?: string;}>>([
    { from: "other", text: "Welcome to your group — check the meeting notes and share payment proof here." },
  ]);
  const [text, setText] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [membersList] = useState([
    { id: "a1", name: "Amina K." },
    { id: "a2", name: "Joseph M." },
    { id: "a3", name: "Linda O." },
    { id: "a4", name: "Patrick S." },
  ]);
  const [selectedRecipient, setSelectedRecipient] = useState<string | "all">("all");

  const [role, setRole] = useState("member");

  useEffect(() => {
    try {
      const r = localStorage.getItem("role") || localStorage.getItem("userRole");
      if (r) {
        setRole(r);
        return;
      }

      const token = localStorage.getItem("token");
      if (token && token.split(".").length === 3) {
        const payload = token.split(".")[1];
        const pad = payload.length % 4;
        const base = payload.replace(/-/g, "+").replace(/_/g, "/") + (pad ? "=".repeat(4 - pad) : "");
        try {
          const decoded = JSON.parse(atob(base));
          const tr = decoded.role || decoded.roles || decoded.userRole;
          if (tr) {
            const normalized = Array.isArray(tr) ? tr[0] : tr;
            setRole(String(normalized));
            return;
          }
        } catch (err) {
          // ignore decode errors
        }
      }
    } catch (e) {
      // ignore (SSR)
    }
  }, []);

  const payments = [
    { name: "Amina K.", due: 2500, paid: 2500 },
    { name: "Joseph M.", due: 2500, paid: 0 },
    { name: "Linda O.", due: 2500, paid: 1500 },
    { name: "Patrick S.", due: 2500, paid: 2500 },
  ];

  function sendMessage() {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "me", text: text.trim() }]);
    setText("");
  }

  function loadProofsFor(name: string) {
    try {
      const raw = localStorage.getItem(`paymentProofs:${name}`);
      return raw ? JSON.parse(raw) as Array<{url:string; ts:number}> : [];
    } catch { return []; }
  }

  function saveProofFor(name: string, url: string) {
    try {
      const key = `paymentProofs:${name}`;
      const existing = loadProofsFor(name);
      const next = [{ url, ts: Date.now() }, ...existing];
      localStorage.setItem(key, JSON.stringify(next));
    } catch (err) {
      console.error(err);
    }
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!selectedRecipient || selectedRecipient === "all") {
      alert("Select a member to attach this payment proof to.");
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    const member = membersList.find((m) => m.id === selectedRecipient);
    if (!member) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      // save proof for this member
      saveProofFor(member.name, url);
      // also append a chat message with image
      setMessages((m) => [...m, { from: "me", img: url, text: "(payment proof)" }]);
      if (fileRef.current) fileRef.current.value = "";
    };
    reader.readAsDataURL(file);
  }

  if (role !== "member") {
    return (
      <main className="member-page">
        <section className="dashboard-hero">
          <div className="dashboard-intro">
            <h1>Access restricted</h1>
            <p className="hero-copy">The member dashboard is available to group members only.</p>
            <div className="dashboard-actions-row">
              <Link to="/dashboard" className="btn btn-tertiary">Go to admin</Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="member-page">
      <section className="dashboard-hero">
        <div className="dashboard-intro">
          <span className="section-eyebrow">Member dashboard</span>
          <h1>Welcome — payments and members</h1>
          <p className="hero-copy">View your payment overview and the list of group members.</p>
          <div className="dashboard-actions-row">
            <Link to="/dashboard" className="btn btn-tertiary">Go to admin</Link>
          </div>
        </div>
        <div className="dashboard-metrics">
          <article className="metric-card">
            <p className="metric-label">Group</p>
            <h3>Unity Savings</h3>
            <p className="metric-note">Active • 124 members</p>
          </article>
          <article className="metric-card">
            <p className="metric-label">Dues</p>
            <h3>₦2,500</h3>
            <p className="metric-note">Next due: Aug 5</p>
          </article>
        </div>
      </section>

      <section className="member-grid">
        <aside className="dashboard-panel members-panel">
          <div className="panel-header">
            <h2>Members</h2>
            <div className="panel-actions">
              <select value={selectedRecipient} onChange={(e) => setSelectedRecipient(e.target.value)}>
                <option value="all">All members (broadcast)</option>
                {membersList.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="notes-list">
            {membersList.map((m) => (
              <div key={m.id} className="note-item">
                <div>
                  <strong>{m.name}</strong>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <article className="dashboard-panel payments-panel">
          <div className="panel-header">
            <div>
              <h2>Payments overview</h2>
              <p>Track member payments and outstanding balances.</p>
            </div>
            <button className="btn btn-secondary small">Export</button>
          </div>

          <div className="table-frame">
            <table className="dashboard-table payments-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Amount due</th>
                  <th>Amount paid</th>
                  <th>Balance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => {
                  const balance = p.due - p.paid;
                  const status = balance <= 0 ? "Paid" : (p.paid === 0 ? "Not paid" : "Partial");
                  return (
                    <tr key={p.name}>
                      <td>{p.name}</td>
                      <td>₦{p.due.toLocaleString()}</td>
                      <td>₦{p.paid.toLocaleString()}</td>
                      <td>₦{balance.toLocaleString()}</td>
                      <td><span className={`status-pill status-${status.toLowerCase().replace(/\s+/g, "-")}`}>{status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </main>
  );
}
