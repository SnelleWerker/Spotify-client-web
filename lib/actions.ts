"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSql } from "@/lib/db";
import { countUsersOnAccount } from "@/lib/queries";

export async function togglePaid(userId: number, isPaid: boolean) {
  const sql = getSql();
  if (isPaid) {
    await sql`
      UPDATE users SET is_paid = TRUE, last_payment_date = CURRENT_DATE WHERE id = ${userId}
    `;
  } else {
    await sql`UPDATE users SET is_paid = FALSE WHERE id = ${userId}`;
  }
  revalidatePath("/");
}

export async function deleteUser(id: number) {
  const sql = getSql();
  await sql`DELETE FROM users WHERE id = ${id}`;
  revalidatePath("/users");
  redirect("/users?msg=deleted");
}

export async function deleteAccount(id: number) {
  const sql = getSql();
  await sql`DELETE FROM spotify_accounts WHERE id = ${id}`;
  revalidatePath("/accounts");
  redirect("/accounts?msg=deleted");
}

export async function resetAllPayments() {
  const sql = getSql();
  await sql`UPDATE users SET is_paid = FALSE`;
  revalidatePath("/");
  revalidatePath("/reset");
  redirect("/reset?msg=reset");
}

export async function createUser(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim();
  const dateJoined = String(formData.get("date_joined") ?? "");
  const renewalDay = Number(formData.get("renewal_day"));
  const accountId = Number(formData.get("spotify_account_id"));
  const monthsPaid = Math.max(1, Number(formData.get("months_paid_in_advance") || 1));
  const isPaid = formData.get("is_paid") === "on";
  const lastPayment = String(formData.get("last_payment_date") ?? "");

  if (!name || !username || !dateJoined || renewalDay < 1 || renewalDay > 31 || accountId < 1) {
    redirect(`/users/add?error=${encodeURIComponent("Please fill in all required fields.")}`);
  }

  if ((await countUsersOnAccount(accountId)) >= 5) {
    redirect(`/users/add?error=${encodeURIComponent("This Spotify account already has 5 users (maximum).")}`);
  }

  const sql = getSql();
  const lastPaymentDate = lastPayment || null;

  await sql`
    INSERT INTO users (name, username, date_joined, renewal_day, last_payment_date, months_paid_in_advance, is_paid, spotify_account_id)
    VALUES (${name}, ${username}, ${dateJoined}, ${renewalDay}, ${lastPaymentDate}, ${monthsPaid}, ${isPaid}, ${accountId})
  `;

  revalidatePath("/users");
  revalidatePath("/");
  redirect("/users?msg=created");
}

export async function updateUser(id: number, formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim();
  const dateJoined = String(formData.get("date_joined") ?? "");
  const renewalDay = Number(formData.get("renewal_day"));
  const accountId = Number(formData.get("spotify_account_id"));
  const monthsPaid = Math.max(1, Number(formData.get("months_paid_in_advance") || 1));
  const isPaid = formData.get("is_paid") === "on";
  const lastPayment = String(formData.get("last_payment_date") ?? "");

  if (!name || !username || !dateJoined || renewalDay < 1 || renewalDay > 31 || accountId < 1) {
    redirect(`/users/${id}/edit?error=${encodeURIComponent("Please fill in all required fields.")}`);
  }

  if ((await countUsersOnAccount(accountId, id)) >= 5) {
    redirect(`/users/${id}/edit?error=${encodeURIComponent("This Spotify account already has 5 users (maximum).")}`);
  }

  const sql = getSql();
  const lastPaymentDate = lastPayment || null;

  await sql`
    UPDATE users
    SET name = ${name}, username = ${username}, date_joined = ${dateJoined},
        renewal_day = ${renewalDay}, last_payment_date = ${lastPaymentDate},
        months_paid_in_advance = ${monthsPaid}, is_paid = ${isPaid},
        spotify_account_id = ${accountId}
    WHERE id = ${id}
  `;

  revalidatePath("/users");
  revalidatePath("/");
  redirect("/users?msg=updated");
}

export async function createAccount(formData: FormData) {
  const accountName = String(formData.get("account_name") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!accountName) {
    redirect(`/accounts/add?error=${encodeURIComponent("Account name is required.")}`);
  }

  const sql = getSql();
  await sql`
    INSERT INTO spotify_accounts (account_name, notes)
    VALUES (${accountName}, ${notes || null})
  `;

  revalidatePath("/accounts");
  redirect("/accounts?msg=created");
}

export async function updateAccount(id: number, formData: FormData) {
  const accountName = String(formData.get("account_name") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!accountName) {
    redirect(`/accounts/${id}/edit?error=${encodeURIComponent("Account name is required.")}`);
  }

  const sql = getSql();
  await sql`
    UPDATE spotify_accounts SET account_name = ${accountName}, notes = ${notes || null}
    WHERE id = ${id}
  `;

  revalidatePath("/accounts");
  redirect("/accounts?msg=updated");
}
