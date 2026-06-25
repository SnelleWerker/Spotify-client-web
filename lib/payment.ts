import type { DashboardAlert, PaymentStatus, User } from "./types";

function daysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

function dateOnRenewalDay(renewalDay: number, month: number, year: number): Date {
  const day = Math.min(renewalDay, daysInMonth(month, year));
  return new Date(year, month - 1, day);
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function daysBetween(from: Date, to: Date): number {
  const ms = startOfDay(to).getTime() - startOfDay(from).getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function getRenewalDate(user: User): Date {
  const renewalDay = user.renewal_day;
  const monthsPaid = Math.max(1, user.months_paid_in_advance ?? 1);
  const today = startOfDay(new Date());

  if (user.last_payment_date) {
    const due = new Date(user.last_payment_date + "T00:00:00");
    due.setMonth(due.getMonth() + monthsPaid);
    return dateOnRenewalDay(renewalDay, due.getMonth() + 1, due.getFullYear());
  }

  let y = today.getFullYear();
  let m = today.getMonth() + 1;
  let due = dateOnRenewalDay(renewalDay, m, y);

  if (due < today) {
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
    due = dateOnRenewalDay(renewalDay, m, y);
  }

  return due;
}

export function getPaymentStatus(user: User): PaymentStatus {
  const today = startOfDay(new Date());
  const renewal = getRenewalDate(user);
  const diff = daysBetween(today, renewal);
  const monthsAdvance = user.months_paid_in_advance ?? 1;
  const advanceLabel = monthsAdvance > 1 ? " (PAID IN ADVANCE)" : "";

  if (user.is_paid) {
    return {
      status: "PAID" + advanceLabel,
      className: "status-paid",
      message:
        monthsAdvance > 1
          ? `Paid ${monthsAdvance} months in advance`
          : "Paid for this month",
      renewal_date: formatDate(renewal),
      days_diff: diff,
    };
  }

  if (diff < 0) {
    const days = Math.abs(diff);
    return {
      status: "OVERDUE",
      className: "status-overdue",
      message: `${days} day${days !== 1 ? "s" : ""} overdue`,
      renewal_date: formatDate(renewal),
      days_diff: diff,
    };
  }

  if (diff <= 2) {
    return {
      status: "DUE SOON",
      className: "status-due-soon",
      message: diff === 0 ? "Due today" : `Due in ${diff} day${diff !== 1 ? "s" : ""}`,
      renewal_date: formatDate(renewal),
      days_diff: diff,
    };
  }

  return {
    status: "UPCOMING",
    className: "status-upcoming",
    message: `Due in ${diff} days`,
    renewal_date: formatDate(renewal),
    days_diff: diff,
  };
}

export function getDashboardAlerts(users: User[]): DashboardAlert[] {
  const alerts: DashboardAlert[] = [];

  for (const user of users) {
    if (user.is_paid) continue;
    const info = getPaymentStatus(user);
    if (info.days_diff < 0) {
      const days = Math.abs(info.days_diff);
      alerts.push({
        type: "overdue",
        text: `❌ ${user.name} is ${days} day${days !== 1 ? "s" : ""} overdue`,
      });
    } else if (info.days_diff <= 2) {
      alerts.push({
        type: "due-soon",
        text: `⚠ ${user.name} is due in ${info.days_diff} day${info.days_diff !== 1 ? "s" : ""}`,
      });
    }
  }

  return alerts;
}
