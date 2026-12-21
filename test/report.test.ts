import assert from "node:assert/strict";
import { test } from "node:test";
import type { InvoiceSummary } from "../src/client";
import { paidRevenue, paidRevenueByCustomer } from "../src/report";

const invoices: InvoiceSummary[] = [
  { id: "INV-001", customer: "Somchai", status: "paid", total: 96300 },
  { id: "INV-002", customer: "Suda", status: "settled", total: 25000 },
  { id: "INV-003", customer: "Suda", status: "unpaid", total: 128400 },
  { id: "INV-004", customer: "Somchai", status: "refunded", total: 5000 },
];

test("counts paid and settled invoices as revenue", () => {
  assert.equal(paidRevenue(invoices), 121300);
});

test("groups paid and settled revenue by customer", () => {
  assert.deepEqual([...paidRevenueByCustomer(invoices)], [["Somchai", 96300], ["Suda", 25000]]);
});
