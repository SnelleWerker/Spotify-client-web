export default function FlashMessage({ msg }: { msg?: string }) {
  if (!msg) return null;

  const messages: Record<string, string> = {
    deleted: "Deleted successfully.",
    created: "Created successfully.",
    updated: "Updated successfully.",
    reset: "All users have been marked as unpaid.",
  };

  const text = messages[msg];
  if (!text) return null;

  return <div className="message message-success">{text}</div>;
}
