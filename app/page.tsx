import Link from "next/link";
import Nav from "@/components/Nav";
import SearchBar from "@/components/SearchBar";
import PaidCheckbox from "@/components/PaidCheckbox";
import { getUsers } from "@/lib/queries";
import { getDashboardAlerts, getPaymentStatus } from "@/lib/payment";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const users = await getUsers(q);
  const alerts = getDashboardAlerts(users);

  let overdueCount = 0;
  let dueSoonCount = 0;
  for (const user of users) {
    const info = getPaymentStatus(user);
    if (!user.is_paid) {
      if (info.days_diff < 0) overdueCount++;
      else if (info.days_diff <= 2) dueSoonCount++;
    }
  }

  const paidCount = users.filter((u) => u.is_paid).length;

  return (
    <>
      <Nav current="Dashboard" />
      <main className="container">
        <div className="page-header">
          <h1>Dashboard</h1>
        </div>

        <div className="stats">
          <div className="stat-card">
            <div className="number">{users.length}</div>
            <div className="label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="number">{paidCount}</div>
            <div className="label">Paid</div>
          </div>
          <div className="stat-card">
            <div className="number stat-warning">{dueSoonCount}</div>
            <div className="label">Due Soon</div>
          </div>
          <div className="stat-card">
            <div className="number stat-danger">{overdueCount}</div>
            <div className="label">Overdue</div>
          </div>
        </div>

        {alerts.length > 0 && (
          <details className="alerts reminders-panel" open>
            <summary>Reminders ({alerts.length})</summary>
            <div className="reminders-content">
              {alerts.map((alert, i) => (
                <div key={i} className={`alert alert-${alert.type}`}>
                  {alert.text}
                </div>
              ))}
            </div>
          </details>
        )}

        <h2>All Users</h2>
        <SearchBar action="/" query={q} clearHref="/" />

        {users.length === 0 ? (
          <div className="empty-state">
            {q ? (
              <p>No users found for &quot;{q}&quot;.</p>
            ) : (
              <p>
                No users yet. <Link href="/users/add">Add your first user</Link>
              </p>
            )}
          </div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Account</th>
                  <th>Joined</th>
                  <th>Renewal Day</th>
                  <th>Next Due</th>
                  <th>Status</th>
                  <th>Paid?</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const info = getPaymentStatus(user);
                  return (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.username}</td>
                      <td>{user.account_name}</td>
                      <td>{user.date_joined}</td>
                      <td>{user.renewal_day}</td>
                      <td>{info.renewal_date}</td>
                      <td>
                        <span className={`status-badge ${info.className}`}>
                          {info.status}
                        </span>
                        <br />
                        <small className="muted">{info.message}</small>
                      </td>
                      <td>
                        <PaidCheckbox userId={user.id} isPaid={user.is_paid} />
                      </td>
                      <td className="actions">
                        <Link
                          href={`/users/${user.id}/edit`}
                          className="btn btn-secondary btn-small"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </>
  );
}
