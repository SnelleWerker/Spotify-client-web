"use client";

export default function DeleteButton({
  action,
  label = "Delete",
  message = "Are you sure?",
}: {
  action: () => void;
  label?: string;
  message?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      <button type="submit" className="btn btn-danger btn-small">
        {label}
      </button>
    </form>
  );
}
