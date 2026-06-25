"use client";

import { useRouter } from "next/navigation";
import { togglePaid } from "@/lib/actions";

export default function PaidCheckbox({
  userId,
  isPaid,
}: {
  userId: number;
  isPaid: boolean;
}) {
  const router = useRouter();

  return (
    <input
      type="checkbox"
      defaultChecked={isPaid}
      onChange={async (e) => {
        await togglePaid(userId, e.target.checked);
        router.refresh();
      }}
    />
  );
}
