import Link from "next/link";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/users", label: "Users" },
  { href: "/accounts", label: "Accounts" },
  { href: "/reset", label: "Reset Payments" },
];

export default function Nav({ current }: { current: string }) {
  return (
    <nav className="nav">
      <Link href="/" className="nav-brand">
        🎵 Spotify Tracker
      </Link>
      <div className="nav-links">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={current === link.label ? "active" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
