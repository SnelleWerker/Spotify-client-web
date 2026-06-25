import Link from "next/link";

export default function SearchBar({
  action,
  query,
  clearHref,
}: {
  action: string;
  query: string;
  clearHref: string;
}) {
  return (
    <form method="get" action={action} className="search-bar">
      <input
        type="text"
        name="q"
        defaultValue={query}
        placeholder="Search by name or username"
        autoComplete="off"
      />
      <button type="submit" className="btn btn-secondary">
        Search
      </button>
      {query && (
        <Link href={clearHref} className="btn btn-danger">
          Clear
        </Link>
      )}
    </form>
  );
}
