import type { InvoiceSummary } from "./client";

/** Revenue in satang: the total of every paid invoice. */
export function paidRevenue(invoices: InvoiceSummary[]): number {
  return invoices.filter((i) => i.status === "paid").reduce((sum, i) => sum + i.total, 0);
}

/** Paid revenue per customer, in satang, for the monthly report. */
export function paidRevenueByCustomer(invoices: InvoiceSummary[]): Map<string, number> {
  const byCustomer = new Map<string, number>();
  for (const i of invoices) {
    if (i.status !== "paid") continue;
    byCustomer.set(i.customer, (byCustomer.get(i.customer) ?? 0) + i.total);
  }
  return byCustomer;
}
