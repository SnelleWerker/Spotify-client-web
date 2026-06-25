import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import { getAccountsWithCounts, getUserById } from "@/lib/queries";
import { updateUser } from "@/lib/actions";

export default async function EditUserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const userId = Number(id);
  const user = await getUserById(userId);
  if (!user) notFound();

  const accounts = await getAccountsWithCounts();
  const update = updateUser.bind(null, userId);

  return (
    <>
      <Nav current="Users" />
      <main className="container">
        <div className="page-header">
          <h1>Edit User</h1>
          <Link href="/users" className="btn btn-secondary">
            ← Back
          </Link>
        </div>

        {error && <div className="message message-error">{error}</div>}

        <form action={update} className="form-card">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input type="text" id="name" name="name" required defaultValue={user.name} />
          </div>
          <div className="form-group">
            <label htmlFor="username">Username *</label>
            <input type="text" id="username" name="username" required defaultValue={user.username} />
          </div>
          <div className="form-group">
            <label htmlFor="date_joined">Date Joined *</label>
            <input type="date" id="date_joined" name="date_joined" required defaultValue={user.date_joined} />
          </div>
          <div className="form-group">
            <label htmlFor="renewal_day">Renewal Day (1–31) *</label>
            <input type="number" id="renewal_day" name="renewal_day" min={1} max={31} required defaultValue={user.renewal_day} />
          </div>
          <div className="form-group">
            <label htmlFor="spotify_account_id">Spotify Account *</label>
            <select id="spotify_account_id" name="spotify_account_id" required defaultValue={user.spotify_account_id}>
              {accounts.map((account) => {
                let count = account.user_count ?? 0;
                if (account.id === user.spotify_account_id) count--;
                const full = count >= 5 && account.id !== user.spotify_account_id;
                return (
                  <option key={account.id} value={account.id} disabled={full}>
                    {account.account_name} ({count}/5 users)
                  </option>
                );
              })}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="last_payment_date">Last Payment Date</label>
            <input
              type="date"
              id="last_payment_date"
              name="last_payment_date"
              defaultValue={user.last_payment_date ?? ""}
            />
          </div>
          <div className="form-group">
            <label htmlFor="months_paid_in_advance">Months Paid in Advance</label>
            <input
              type="number"
              id="months_paid_in_advance"
              name="months_paid_in_advance"
              min={1}
              max={12}
              defaultValue={user.months_paid_in_advance}
            />
          </div>
          <div className="form-group checkbox">
            <label>
              <input type="checkbox" name="is_paid" defaultChecked={user.is_paid} />
              Mark as paid
            </label>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Update User
            </button>
            <Link href="/users" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </main>
    </>
  );
}
