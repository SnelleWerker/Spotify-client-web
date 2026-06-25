import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Spotify Tracker",
  description: "Spotify subscription sharing tracker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer className="footer">
          <p>Spotify Subscription Tracker</p>
        </footer>
      </body>
    </html>
  );
}
