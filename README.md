# invoice-reports-demo

Revenue reports for the tenants of
[invoice-api-demo](https://github.com/PrameKittikorn/invoice-api-demo).

The reports read `GET /tenants/:tenant/invoices` from the invoice API and
count an invoice as revenue when its `status` is `"paid"`.

| Folder | Contents |
| --- | --- |
| `src/client.ts` | Reads invoices from the invoice API |
| `src/report.ts` | Revenue reports |
| `test` | Tests, run by CI on every pull request |

```
npm ci
npm test
```
