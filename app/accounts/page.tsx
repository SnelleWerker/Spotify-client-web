import Link from "next/link";
import Nav from "@/components/Nav";
import FlashMessage from "@/components/FlashMessage";
import DeleteButton from "@/components/DeleteButton";
import { getAccountsWithCounts } from "@/lib/queries";
import { deleteAccount } from "@/lib/actions";

export default async function AccountsPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string }>;
}) {
  const { msg } = await searchParams;
  const accounts = await getAccountsWithCounts();

  return (
    <>
      <Nav current="Accounts" />
      <main className="container">
        <div className="page-header">
          <h1>Spotify Accounts</h1>
          <Link href="/accounts/add" className="btn btn-primary">
            + Add Account
          </Link>
        </div>

        <FlashMessage msg={msg} />

        {accounts.length === 0 ? (
          <div className="empty-state">
            <p>
              No accounts found. <Link href="/accounts/add">Add an account</Link>
            </p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Account Name</th>
                <th>Users Linked</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => (
                <tr key={account.id}>
                  <td>{account.account_name}</td>
                  <td>
                    {account.user_count} / 5
                    {(account.user_count ?? 0) >= 5 && (
                      <span className="status-badge status-overdue">Full</span>
                    )}
                  </td>
                  <td>{account.notes ?? "—"}</td>
                  <td className="actions">
                    <Link
                      href={`/accounts/${account.id}/edit`}
                      className="btn btn-secondary btn-small"
                    >
                      Edit
                    </Link>
                    <DeleteButton
                      action={deleteAccount.bind(null, account.id)}
                      message="Delete this account and all its users?"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </>
  );
}
