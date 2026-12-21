/** Invoice status values sent by invoice-api-demo. */
export type InvoiceStatus = "unpaid" | "paid" | "settled" | "refunded";

/** One row of GET /tenants/:tenant/invoices. Amounts are in satang. */
export interface InvoiceSummary {
  id: string;
  customer: string;
  status: InvoiceStatus;
  total: number;
}

export async function fetchInvoices(apiUrl: string, tenantId: string): Promise<InvoiceSummary[]> {
  const res = await fetch(`${apiUrl}/tenants/${tenantId}/invoices`);
  if (!res.ok) throw new Error(`invoice API returned ${res.status}`);
  return (await res.json()) as InvoiceSummary[];
}
