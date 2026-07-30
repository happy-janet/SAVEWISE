import { Link } from "react-router";

const stats = [
  { label: "Organizations", value: "28", note: "6 pending approval" },
  { label: "Active users", value: "1,042", note: "Registered this month" },
  { label: "Pending signups", value: "14", note: "Review now" },
  { label: "Notifications", value: "8", note: "New alerts" },
];

const organizations = [
  { name: "Bright Futures Coop", location: "Lagos", members: "312", status: "Live" },
  { name: "Unity Savings Group", location: "Ibadan", members: "124", status: "Review" },
  { name: "Harvest Finance", location: "Kano", members: "88", status: "Live" },
  { name: "Mosaic Community", location: "Abuja", members: "56", status: "Pending" },
];

const applicants = [
  { name: "Nkechi A.", organization: "Harvest Finance", email: "nkechi@harvest.com", status: "Awaiting approval", joined: "Today" },
  { name: "Somto U.", organization: "Unity Savings Group", email: "somto@unity.org", status: "Awaiting approval", joined: "Yesterday" },
  { name: "Femi B.", organization: "Mosaic Community", email: "femi@mosaic.ng", status: "Requires review", joined: "2 days ago" },
];

const alerts = [
  { message: "New registration pending for Unity Savings Group.", time: "5m ago" },
  { message: "Harvest Finance user verification completed.", time: "1h ago" },
  { message: "Security alert: unusual login attempt blocked.", time: "2h ago" },
];

export default function AppManager() {
  return (
    <main className="manager-page">
      <section className="manager-hero">
        <div className="dashboard-intro">
          <span className="section-eyebrow">Application manager</span>
          <h1>Approve new organizations, monitor registrations, and manage on-boarding from one page.</h1>
          <p className="hero-copy">
            When a team signs up, review their request here. Approve access only once the organization is verified, then monitor activity from their own dashboards.
          </p>
          <div className="dashboard-actions-row">
            <button className="btn btn-primary">Review pending apps</button>
            <button className="btn btn-secondary">Open approval queue</button>
            <Link to="/dashboard" className="btn btn-tertiary">Go to admin dashboard</Link>
          </div>
        </div>

        <div className="dashboard-metrics">
          {stats.map((stat) => (
            <article key={stat.label} className="metric-card">
              <p className="metric-label">{stat.label}</p>
              <h3>{stat.value}</h3>
              <p className="metric-note">{stat.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="manager-grid">
        <article className="dashboard-panel manager-org-panel">
          <div className="panel-header">
            <div>
              <h2>Registered organizations</h2>
              <p>View each organization dashboard and approve access for their team.</p>
            </div>
            <button className="btn btn-secondary small">Refresh list</button>
          </div>

          <div className="table-toolbar">
            <div className="search-input">
              <input type="search" placeholder="Search organizations" />
            </div>
            <button className="btn btn-secondary small">Export orgs</button>
          </div>

          <div className="table-frame">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Organization</th>
                  <th>Location</th>
                  <th>Members</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {organizations.map((org) => (
                  <tr key={org.name}>
                    <td>{org.name}</td>
                    <td>{org.location}</td>
                    <td>{org.members}</td>
                    <td>
                      <span className={`status-pill status-${org.status.toLowerCase()}`}>
                        {org.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-tertiary small">View dashboard</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <aside className="dashboard-panel manager-sidebar-panel">
          <div className="panel-header">
            <h2>Pending approvals</h2>
            <button className="btn btn-secondary small">Manage queue</button>
          </div>

          <div className="approval-list">
            {applicants.map((applicant) => (
              <div key={applicant.email} className="approval-item">
                <div>
                  <strong>{applicant.name}</strong>
                  <p>{applicant.organization} • {applicant.email}</p>
                  <p className="notification-time">{applicant.joined}</p>
                </div>
                <div className="approval-actions">
                  <button className="btn btn-primary small">Approve</button>
                  <button className="btn btn-secondary small">Reject</button>
                </div>
              </div>
            ))}
          </div>

          <div className="notifications-panel">
            <div className="panel-header">
              <h2>Notifications</h2>
              <button className="btn btn-secondary small">Mark all read</button>
            </div>
            <div className="notification-list">
              {alerts.map((alert) => (
                <div key={alert.message} className="notification-item">
                  <p>{alert.message}</p>
                  <span className="notification-pill">{alert.time}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
