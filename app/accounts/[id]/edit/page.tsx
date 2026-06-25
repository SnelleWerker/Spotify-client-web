import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import { getAccountById } from "@/lib/queries";
import { updateAccount } from "@/lib/actions";

export default async function EditAccountPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const accountId = Number(id);
  const account = await getAccountById(accountId);
  if (!account) notFound();

  const update = updateAccount.bind(null, accountId);

  return (
    <>
      <Nav current="Accounts" />
      <main className="container">
        <div className="page-header">
          <h1>Edit Spotify Account</h1>
          <Link href="/accounts" className="btn btn-secondary">
            ← Back
          </Link>
        </div>

        {error && <div className="message message-error">{error}</div>}

        <form action={update} className="form-card">
          <div className="form-group">
            <label htmlFor="account_name">Account Name *</label>
            <input type="text" id="account_name" name="account_name" required defaultValue={account.account_name} />
          </div>
          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea id="notes" name="notes" defaultValue={account.notes ?? ""} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Update Account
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
