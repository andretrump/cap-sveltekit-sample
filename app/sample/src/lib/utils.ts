import { goto } from "$app/navigation";
import { resolve } from "$app/paths";

export function navTo(path: string) {
  return goto(resolve(path as any));
}

export function formatCurrency(amount: number, currency = "EUR"): string {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "decimal",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${formatted} ${currency}`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function statusColor(status: string): string {
  switch (status) {
    case "Approved":
      return "Positive";
    case "Pending":
      return "Critical";
    case "Rejected":
      return "Negative";
    case "Draft":
      return "Information";
    default:
      return "None";
  }
}

export function statusIcon(status: string): string {
  switch (status) {
    case "Approved":
      return "accept";
    case "Pending":
      return "pending";
    case "Rejected":
      return "decline";
    case "Draft":
      return "edit";
    default:
      return "question-mark";
  }
}
