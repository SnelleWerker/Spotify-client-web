import Link from "next/link";
import Nav from "@/components/Nav";
import { createAccount } from "@/lib/actions";

export default async function AddAccountPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <>
      <Nav current="Accounts" />
      <main className="container">
        <div className="page-header">
          <h1>Add Spotify Account</h1>
          <Link href="/accounts" className="btn btn-secondary">
            ← Back
          </Link>
        </div>

        {error && <div className="message message-error">{error}</div>}

        <form action={createAccount} className="form-card">
          <div className="form-group">
            <label htmlFor="account_name">Account Name *</label>
            <input type="text" id="account_name" name="account_name" required />
          </div>
          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea id="notes" name="notes" />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Save Account
            </button>
            <Link href="/accounts" className="btn btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </main>
    </>
  );
}
