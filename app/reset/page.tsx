import Link from "next/link";
import Nav from "@/components/Nav";
import FlashMessage from "@/components/FlashMessage";
import { getUsers } from "@/lib/queries";
import { resetAllPayments } from "@/lib/actions";

export default async function ResetPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string }>;
}) {
  const { msg } = await searchParams;
  const users = await getUsers();

  return (
    <>
      <Nav current="Reset Payments" />
      <main className="container">
        <div className="page-header">
          <h1>Reset Monthly Payments</h1>
        </div>

        <FlashMessage msg={msg} />

        <p className="muted" style={{ marginBottom: "1.5rem" }}>
          Use this at the start of each billing cycle to mark everyone as unpaid.
          Then check off users on the dashboard as they pay.
        </p>

        {users.length > 0 && (
          <table style={{ marginBottom: "1.5rem" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Account</th>
                <th>Currently Paid</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.account_name}</td>
                  <td>{user.is_paid ? "✓ Yes" : "✗ No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <form action={resetAllPayments} className="form-card">
          <p style={{ marginBottom: "1rem" }}>
            This will set <strong>is_paid = false</strong> for every user.
          </p>
          <div className="form-actions">
            <button type="submit" className="btn btn-danger">
              Reset All Payments
            </button>
            <Link href="/" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </main>
    </>
  );
}
