import type { InvoiceSummary } from "./client";

/** Revenue in satang: the total of every paid invoice. */
export function paidRevenue(invoices: InvoiceSummary[]): number {
  return invoices.filter((i) => i.status === "paid").reduce((sum, i) => sum + i.total, 0);
}
