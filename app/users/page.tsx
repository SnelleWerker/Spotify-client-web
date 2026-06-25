import Link from "next/link";
import Nav from "@/components/Nav";
import SearchBar from "@/components/SearchBar";
import FlashMessage from "@/components/FlashMessage";
import { getUsers } from "@/lib/queries";
import DeleteButton from "@/components/DeleteButton";
import { deleteUser } from "@/lib/actions";

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; msg?: string }>;
}) {
  const { q = "", msg } = await searchParams;
  const users = await getUsers(q);

  return (
    <>
      <Nav current="Users" />
      <main className="container">
        <div className="page-header">
          <h1>Users</h1>
          <Link href="/users/add" className="btn btn-primary">
            + Add User
          </Link>
        </div>

        <FlashMessage msg={msg} />
        <SearchBar action="/users" query={q} clearHref="/users" />

        {users.length === 0 ? (
          <div className="empty-state">
            {q ? (
              <p>No users found for &quot;{q}&quot;.</p>
            ) : (
              <p>
                No users found. <Link href="/users/add">Add a user</Link>
              </p>
            )}
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Account</th>
                <th>Joined</th>
                <th>Renewal Day</th>
                <th>Last Payment</th>
                <th>Months Ahead</th>
                <th>Paid</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.account_name}</td>
                  <td>{user.date_joined}</td>
                  <td>{user.renewal_day}</td>
                  <td>{user.last_payment_date ?? "—"}</td>
                  <td>{user.months_paid_in_advance}</td>
                  <td>{user.is_paid ? "✓ Yes" : "✗ No"}</td>
                  <td className="actions">
                    <Link
                      href={`/users/${user.id}/edit`}
                      className="btn btn-secondary btn-small"
                    >
                      Edit
                    </Link>
                    <DeleteButton
                      action={deleteUser.bind(null, user.id)}
                      message="Delete this user?"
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
