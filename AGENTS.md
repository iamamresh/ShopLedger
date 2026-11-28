# Repository Guidelines

## Project Structure & Module Organization

This is a small Node.js/Express point-of-sale and Khata ledger application. The entry point is `server.js`; shop, tax slab, coupon, and port settings are in `config.js`. HTTP handlers live in `routes/` (`products.js`, `orders.js`, `customers.js`, `reports.js`). Business logic is in `lib/`, including pricing, tax, inventory, orders, invoices, ledger, reports, dates, coupons, and JSON persistence. The browser UI and assets are in `public/`; `data/db.json` is the application data store. Architecture overview: `docs/architecture.svg`. There is no test directory in the repository.

## Build, Test, and Development Commands

- `npm start` — starts the Express server at the configured port (3000 by default).
- `npm test` — currently a placeholder that exits with “no test specified”; do not treat it as a passing test suite.
- No build, lint, or formatting scripts are configured. Dependencies are declared in `package.json`.

## Coding Style & Naming Conventions

Follow the existing CommonJS and ES5-style JavaScript patterns: use `require`/ `module.exports`, `var`, semicolons, and two-space indentation. Use lower camel case for functions and variables, and descriptive lowercase filenames such as `pricing.js` or `gst-reconciliation`. Keep route handlers thin by placing reusable business rules in `lib/`. Preserve existing response shapes and round currency calculations consistently to two decimal places.

## Testing Guidelines

No test framework, test files, or coverage requirement are present. For changes to pricing, GST, coupons, stock, or Khata, manually review boundary cases and both checkout and invoice calculations. Do not claim `npm test` validates changes until a real test suite replaces the placeholder.

## Commit & Pull Request Guidelines

Recent history uses short, lowercase, descriptive summaries (for example, “support hsn gst slabs and coupon maxDiscount caps”). Follow that style. Pull requests should explain the behavior changed, list affected routes or modules, and include reproduction or verification steps. Add screenshots for visible UI changes and note any change to persisted JSON shape or GST calculations.

## Security & Data Handling

Do not commit real customer or transaction data. `config.js` currently contains an admin key and operational shop details; avoid exposing credentials and move secrets to environment configuration when changing that design. Changes to `data/db.json` affect the live application state, so review data migrations and backups carefully.

