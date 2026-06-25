import { getSql } from "./db";
import type { SpotifyAccount, User } from "./types";

export async function getUsers(search = ""): Promise<User[]> {
  const sql = getSql();
  const term = search.trim().toLowerCase();

  if (term) {
    const pattern = `%${term}%`;
    return sql`
      SELECT u.*, a.account_name
      FROM users u
      JOIN spotify_accounts a ON u.spotify_account_id = a.id
      WHERE LOWER(u.name) LIKE ${pattern} OR LOWER(u.username) LIKE ${pattern}
      ORDER BY u.name
    ` as Promise<User[]>;
  }

  return sql`
    SELECT u.*, a.account_name
    FROM users u
    JOIN spotify_accounts a ON u.spotify_account_id = a.id
    ORDER BY u.name
  ` as Promise<User[]>;
}

export async function getUserById(id: number): Promise<User | null> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM users WHERE id = ${id}`;
  return (rows[0] as User) ?? null;
}

export async function getAccountsWithCounts(): Promise<SpotifyAccount[]> {
  const sql = getSql();
  return sql`
    SELECT a.*, COUNT(u.id)::int AS user_count
    FROM spotify_accounts a
    LEFT JOIN users u ON u.spotify_account_id = a.id
    GROUP BY a.id
    ORDER BY a.account_name
  ` as Promise<SpotifyAccount[]>;
}

export async function getAccountById(id: number): Promise<SpotifyAccount | null> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM spotify_accounts WHERE id = ${id}`;
  return (rows[0] as SpotifyAccount) ?? null;
}

export async function countUsersOnAccount(
  accountId: number,
  excludeUserId?: number
): Promise<number> {
  const sql = getSql();
  if (excludeUserId) {
    const rows = await sql`
      SELECT COUNT(*)::int AS count FROM users
      WHERE spotify_account_id = ${accountId} AND id != ${excludeUserId}
    `;
    return rows[0].count as number;
  }
  const rows = await sql`
    SELECT COUNT(*)::int AS count FROM users WHERE spotify_account_id = ${accountId}
  `;
  return rows[0].count as number;
}
