# Business Overview Feature and Role Guide

The [dashboard](business-overview.html) supports four roles.

- **Business Owner** ? Review profitability and cash.
- **E-commerce Manager** ? Monitor sales and fulfillment.
- **Commerce Admin** ? Investigate integration problems.
- **Commerce Viewer** ? Monitor authorized activity.

This guide describes the default permissions. Saved role settings can change them.

## Dashboard sections

### Key metrics

Headline results for the selected scope. **View all metrics** explains each calculation so teams can interpret the same number consistently.

**Default access** ? All four roles, subject to the metric permissions below.

### Revenue or orders by channel

Compares Shopify, Amazon, Flipkart, and physical stores. Selecting POS shows individual stores. The report includes pending and delayed orders to help locate bottlenecks.

**Default access** ? Owner and Manager see revenue and growth. Admin and Viewer see order volume and share. The Viewer can inspect the report but has no Order Operations action in it.

### Needs attention

Prioritized alerts cover overdue orders, stockout risk, warehouse backlog, settlement discrepancies, and delayed feeds. Each alert gives its impact and status.

**Default access** ? All four see applicable alerts. Finance alerts are Owner-only by default. Viewer alerts are read-only. Other roles can follow permitted actions.

### Business health and targets

Compares revenue, margin, orders, and returns with their targets. Revenue and margin each contribute 30% to the score. Orders and returns each contribute 20%. The component breakdown explains which target needs attention.

**Default access** ? Owner sees the full score when inputs are sufficient. Manager sees revenue, order, and return targets. Admin and Viewer see order and return measures.

### Operations and stock

On-time dispatch, picking backlog, warehouse bottlenecks, stockout risk, and capital tied up in unsold stock help distinguish a fulfillment delay from a shortage.

**Default access** ? All four see operational quantities. Owner, Manager, and Viewer see valuation and capital tied up. Admin sees stock risk and quantities.

### Procurement and stock gap

Open purchase orders show supplier, SKU, outstanding units, expected receipt, and suggested follow-up. In the sample, SKU-101 runs out on 8 December and its receipt is due on 15 December. That seven-day gap flags a need to expedite or transfer stock even though a PO is open.

**Default access** ? All four, within Operations and stock.

### Financial performance

Gross profit, margin, estimated contribution after modeled costs, and pending settlements distinguish sales from earnings and cash received. The complete monthly all-channel sample also exposes product profitability, uncollected payments, returns logistics costs, and excess discounts.

**Default access** ? Owner by default. The report requires finance visibility plus revenue and profit permissions. Settlement details are Owner-specific.

### System health

Connection status, feed warnings, and stock parity mismatches help identify stale listings and overselling risk.

**Default access** ? Admin only by default. This section appears first for the Admin.

## KPI visibility

### Net revenue

Sales after discounts and returns, excluding taxes. Prior-period growth puts sales in context.

**Default roles** ? Owner, Manager

### Gross profit and margin

Earnings after cost of goods sold, expressed as an amount and a share of revenue. Missing cost data makes these unavailable.

**Default roles** ? Owner

### Total orders

Demand and fulfillment workload during the selected period.

**Default roles** ? All four

### Average order value

Net revenue divided by orders. Helps explain whether revenue changed because of basket size or order volume.

**Default roles** ? Owner, Manager

### Payment collections

Compares customer payments received with funds settled by the provider.

**Default roles** ? Owner

### Inventory value

Business-wide stock at sample cost, measured at a point in time.

**Default roles** ? Owner, Manager, Viewer

### Return rate

Share of orders with a return. A rise can warrant investigation into product quality, listings, or fulfillment.

**Default roles** ? All four

### Pending orders

Latest outstanding processing workload, including orders that may predate the reporting period.

**Default roles** ? All four

## Tools and controls

### Reporting filters

Period and channel narrow sales activity. Choosing a region or store selects POS scope. Warehouse, procurement, and inventory snapshots retain their labeled business-wide basis.

**Default access** ? All four

### Reporting coverage

Distinguishes delayed feeds, missing costs, and zero activity. With Flipkart delayed, the overview shows 3 of 4 channels reporting across the business and 0 of 1 when filtered to Flipkart.

**Default access** ? All four when applicable

### Daily briefing

Summarizes the selected scope and authorized metrics for a morning review. The Manager gets the picking backlog when Operations is enabled. The Admin gets integration warnings and stock mismatches when System health is enabled.

**Default access** ? All four

### Growth and scenarios

Groups sample products by revenue and profitability. Presets illustrate the effects of raising champion prices, discounting slow stock, or replenishing stockouts. Results are sample estimates. No price change or purchase order is submitted.

**Default access** ? Owner by default

### Business assistant

Answers supported questions about revenue, profit, inventory, fulfillment, and integrations using permitted reports. A Manager can ask about scoped revenue and an Admin can ask about sync warnings.

**Default access** ? All four, with role-specific prompts and answers

### CSV export

Downloads authorized KPI values, definitions, period, scope, and data status for review outside the ERP.

**Default access** ? All four by default, including Viewer. Requires KPI access and export permission.

### View settings

Previews roles and sample conditions including a delayed Flipkart feed, missing costs, and zero activity.

**Default access** ? All four in the prototype

### Edit role visibility

Configures section visibility, sensitive metrics, and export permission. Supports saving settings or restoring defaults.

**Default access** ? Owner only

### Workspace navigation

Links to Order Operations, Warehouse and Fulfillment, Inventory and Replenishment, Finance and Reconciliation, and Store/POS for follow-up.

**Default access** ? All four see navigation. Each destination requires its own access controls.

## Access boundaries

The Viewer can see inventory valuation and export authorized KPIs under the defaults. Read-only access limits actions such as following an alert into operational work. The Admin can investigate stock quantities and mismatches while inventory valuation remains restricted.

The prototype previews roles using sample data and browser-local settings. A production ERP must authenticate the user and enforce permissions on the server before returning data for reports, exports, or assistant answers.
