import Link from "next/link";
import Nav from "@/components/Nav";
import { getAccountsWithCounts } from "@/lib/queries";
import { createUser } from "@/lib/actions";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default async function AddUserPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const accounts = await getAccountsWithCounts();

  return (
    <>
      <Nav current="Users" />
      <main className="container">
        <div className="page-header">
          <h1>Add User</h1>
          <Link href="/users" className="btn btn-secondary">
            ← Back
          </Link>
        </div>

        {error && <div className="message message-error">{error}</div>}

        {accounts.length === 0 ? (
          <div className="message message-error">
            No Spotify accounts found.{" "}
            <Link href="/accounts/add">Create an account first</Link>.
          </div>
        ) : (
          <form action={createUser} className="form-card">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="username">Username *</label>
              <input type="text" id="username" name="username" required />
            </div>
            <div className="form-group">
              <label htmlFor="date_joined">Date Joined *</label>
              <input type="date" id="date_joined" name="date_joined" required defaultValue={today()} />
            </div>
            <div className="form-group">
              <label htmlFor="renewal_day">Renewal Day (1–31) *</label>
              <input type="number" id="renewal_day" name="renewal_day" min={1} max={31} required defaultValue={1} />
            </div>
            <div className="form-group">
              <label htmlFor="spotify_account_id">Spotify Account *</label>
              <select id="spotify_account_id" name="spotify_account_id" required>
                <option value="">— Select account —</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.account_name} ({account.user_count}/5 users)
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="last_payment_date">Last Payment Date</label>
              <input type="date" id="last_payment_date" name="last_payment_date" />
            </div>
            <div className="form-group">
              <label htmlFor="months_paid_in_advance">Months Paid in Advance</label>
              <input type="number" id="months_paid_in_advance" name="months_paid_in_advance" min={1} max={12} defaultValue={1} />
            </div>
            <div className="form-group checkbox">
              <label>
                <input type="checkbox" name="is_paid" />
                Mark as paid
              </label>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save User
              </button>
              <Link href="/users" className="btn btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        )}
      </main>
    </>
  );
}
