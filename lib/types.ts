export interface SpotifyAccount {
  id: number;
  account_name: string;
  notes: string | null;
  user_count?: number;
}

export interface User {
  id: number;
  name: string;
  username: string;
  date_joined: string;
  renewal_day: number;
  last_payment_date: string | null;
  months_paid_in_advance: number;
  is_paid: boolean;
  spotify_account_id: number;
  account_name?: string;
}

export interface PaymentStatus {
  status: string;
  className: string;
  message: string;
  renewal_date: string;
  days_diff: number;
}

export interface DashboardAlert {
  type: "overdue" | "due-soon";
  text: string;
}
