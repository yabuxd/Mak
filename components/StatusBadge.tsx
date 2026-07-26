import type { OrderStatus } from "@/lib/mock-data";

const COLORS: Record<OrderStatus, string> = {
  Pending: "bg-orange-100 text-orange-700",
  Accepted: "bg-blue-100 text-blue-700",
  Preparing: "bg-purple-100 text-purple-700",
  "Out for Delivery": "bg-indigo-100 text-indigo-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${COLORS[status]}`}
    >
      {status}
    </span>
  );
}
