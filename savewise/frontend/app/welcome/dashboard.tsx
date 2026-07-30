import { Link } from "react-router";
import { useState } from "react";

const metrics = [
  { label: "Members", value: "158", note: "+12 this week" },
  { label: "Approval queue", value: "7", note: "2 priority" },
  { label: "Active loans", value: "42", note: "3 new" },
  { label: "Role updates", value: "24", note: "5 pending" },
];

const members = [
  { name: "Amina K.", role: "Treasurer", status: "Active", joined: "Feb 1, 2026" },
  { name: "Joseph M.", role: "Secretary", status: "Pending", joined: "Jul 28, 2026" },
  { name: "Linda O.", role: "Member", status: "Active", joined: "Mar 19, 2026" },
  { name: "Patrick S.", role: "Loan Officer", status: "Pending", joined: "Jul 30, 2026" },
];

const approvals = [
  { name: "Joseph M.", type: "Role request", details: "Secretary", due: "Today" },
  { name: "Patrick S.", type: "Loan review", details: "₦120,000", due: "Tomorrow" },
  { name: "Amina K.", type: "Member onboarding", details: "Verification", due: "Jul 31" },
];

export default function Dashboard() {
  const payments = [
    { name: "Amina K.", due: 2500, paid: 2500 },
    { name: "Joseph M.", due: 2500, paid: 0 },
    { name: "Linda O.", due: 2500, paid: 1500 },
    { name: "Patrick S.", due: 2500, paid: 2500 },
  ];
  

  return (
    <main className="admin-dashboard-page">
      <section className="dashboard-hero">
        <div className="dashboard-intro">
          <span className="section-eyebrow">Admin control center</span>
          <h1>Operate your savings group with confidence and clarity.</h1>
          <p className="hero-copy">
            Register new members, assign roles, and approve pipeline activity from a clean, professional workspace designed for group admins.
          </p>
          <div className="dashboard-actions-row">
            <button className="btn btn-primary">Register member</button>
            <button className="btn btn-secondary">Assign role</button>
            <Link to="/features" className="btn btn-tertiary">View processes</Link>
          </div>
        </div>

        <div className="dashboard-metrics">
          {metrics.map((metric) => (
            <article key={metric.label} className="metric-card">
              <p className="metric-label">{metric.label}</p>
              <h3>{metric.value}</h3>
              <p className="metric-note">{metric.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="payments-section">
        <article className="dashboard-panel">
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

      <section className="admin-dashboard-grid">
        <article className="dashboard-panel dashboard-table-panel">
          <div className="panel-header">
            <div>
              <h2>Member directory</h2>
              <p>Track recent joins, open approvals, and assigned roles.</p>
            </div>
            <button className="btn btn-secondary small">Add member</button>
          </div>

          <div className="table-toolbar">
            <div className="search-input">
              <input type="search" placeholder="Search members" />
            </div>
            <button className="btn btn-secondary small">Export list</button>
          </div>

          <div className="table-frame">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.name}>
                    <td>{member.name}</td>
                    <td>{member.role}</td>
                    <td><span className={`status-pill status-${member.status.toLowerCase()}`}>{member.status}</span></td>
                    <td>{member.joined}</td>
                    <td><button className="btn btn-secondary small">Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <aside className="dashboard-panel sidebar-panel">
          <div className="panel-header">
            <h2>Pending actions</h2>
            <button className="btn btn-secondary small">Review all</button>
          </div>
          <div className="approval-list">
            {approvals.map((item) => (
              <div key={item.name} className="approval-item">
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.type} • {item.details}</p>
                </div>
                <span className="approval-due">{item.due}</span>
              </div>
            ))}
          </div>

          <div className="role-summary">
            <h3>Role management</h3>
            <div className="role-pill-grid">
              <span className="role-pill">Chairperson</span>
              <span className="role-pill">Treasurer</span>
              <span className="role-pill">Loan Officer</span>
              <span className="role-pill">Secretary</span>
            </div>

            <button className="btn btn-primary">Create role</button>
          </div>
        </aside>
      </section>

      <section className="dashboard-insights">
        <article className="status-card">
          <div className="status-card-icon">📋</div>
          <div>
            <h3>Registration flow</h3>
            <p>New members are onboarding smoothly with built-in checks and manual review controls.</p>
          </div>
        </article>
        <article className="status-card">
          <div className="status-card-icon">🛡️</div>
          <div>
            <h3>Role security</h3>
            <p>All role assignments are tracked and can be updated instantly as responsibilities shift.</p>
          </div>
        </article>
        <article className="status-card">
          <div className="status-card-icon">⚡</div>
          <div>
            <h3>Approval velocity</h3>
            <p>Pending requests are surfaced clearly so the group admin can act before deadlines.</p>
          </div>
        </article>
      </section>
    </main>
  );
}
