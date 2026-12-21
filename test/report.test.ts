import assert from "node:assert/strict";
import { test } from "node:test";
import type { InvoiceSummary } from "../src/client";
import { paidRevenue } from "../src/report";

const invoices: InvoiceSummary[] = [
  { id: "INV-001", customer: "Somchai", status: "paid", total: 96300 },
  { id: "INV-002", customer: "Suda", status: "unpaid", total: 128400 },
];

test("counts only paid invoices as revenue", () => {
  assert.equal(paidRevenue(invoices), 96300);
});
