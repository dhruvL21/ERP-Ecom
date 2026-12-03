# Business Overview Dashboard

## E-commerce ERP — Feature Research & Role-Based Architecture

**Module Users:** Business Owner, E-commerce Manager, Commerce Admin, Commerce Viewer.

---

## 1. ERP Architecture and Module Boundaries

The ERP contains six dashboards:

| Dashboard | Responsibility | Roles |
| :--- | :--- | :--- |
| **Business Overview** | Business intelligence and decision-making | Business Owner, E-commerce Manager, Commerce Admin, Commerce Viewer |
| **Order Operations** | Order lifecycle and customer order management | Order Manager, Order Ops Specialist, Customer Service |
| **Warehouse & Fulfillment** | Warehouse operations, picking, packing, and dispatch | Warehouse Manager, Fulfillment Manager |
| **Inventory & Replenishment** | Stock management, purchasing, and replenishment | Inventory Manager, Procurement Manager |
| **Finance & Reconciliation** | Financial transactions, reconciliation, and fraud monitoring | Finance Manager, Finance Ops Analyst, Fraud Analyst |
| **Store / POS** | Physical store operations and point-of-sale management | Store Manager, POS Ops Manager, POS Supervisor |

**Business Overview is the cross-module intelligence layer.** It consumes summarized and approved data from the other modules. It monitors and explains business performance; it does not duplicate operational workflows.

**Examples:**
- It highlights delayed orders; **Order Operations** investigates and resolves them.
- It highlights stockout risk; **Inventory & Replenishment** manages stock and purchase orders.
- It summarizes fulfillment performance; **Warehouse & Fulfillment** manages picking, packing, and dispatch.
- It summarizes payment collections and reconciliation exceptions; **Finance & Reconciliation** manages transactions and reconciliation.
- It compares store performance; **Store / POS** manages physical-store transactions.

```text
                  BUSINESS OVERVIEW
                         |
          CENTRAL BUSINESS INTELLIGENCE
                         |
       ---------------------------------------
       |          |         |        |       |
     Orders    Warehouse Inventory Finance   POS
       |          |         |        |       |
       ---------------------------------------
                         |
                 CONSOLIDATED DATA
                         |
              BUSINESS INTELLIGENCE
                         |
              ROLE-BASED DASHBOARDS
```

---

## 2. Roles Served

| Role | Primary Responsibility | Main Objective |
| :--- | :--- | :--- |
| **Business Owner** | Overall business management | Understand profitability, growth, and business health |
| **E-commerce Manager** | E-commerce business performance | Monitor sales, orders, inventory, and channel performance |
| **Commerce Admin** | Commerce platform administration | Monitor integrations, configurations, and data consistency |
| **Commerce Viewer** | Business monitoring | Access authorized information without modifying it |

The four roles should not see identical dashboards:
- **Business Owner:** Business decision-maker.
- **E-commerce Manager:** Commerce performance and operational decision-maker.
- **Commerce Admin:** System and integration administrator.
- **Commerce Viewer:** Read-only monitoring user.

---

## 3. Recommended Dashboard Sections

| Section | Purpose |
| :--- | :--- |
| **Executive Business Summary** | Overall business performance |
| **Business Health Intelligence** | Understand business health and performance |
| **Financial Performance Snapshot** | Understand financial performance without managing reconciliation |
| **Commerce Performance** | Understand sales, orders, and channel performance |
| **Operational Health** | Monitor inventory, warehouse, and fulfillment performance |
| **Risk & Attention Center** | Identify problems across all modules |
| **Growth & Opportunity Intelligence** | Identify business improvement opportunities |
| **Business Activity & AI Insights** | Understand recent activity and receive intelligent summaries |

---

## 4. Executive Business Summary

### 4.1 Executive KPI Cards

Traditional KPIs remain necessary, but cards should include context, comparisons, and actions.

| KPI | Information Displayed | Importance |
| :--- | :--- | :--- |
| **Total Sales** | Gross and net sales | Critical |
| **Total Orders** | Orders received | Critical |
| **Net Revenue** | Revenue after applicable deductions | Critical |
| **Gross Profit** | Net sales minus COGS | Critical |
| **Average Order Value** | Average order value | High |
| **Payment Collections** | Actual amount collected | High |
| **Return Rate** | Percentage of returned sales/units | High |
| **Active Customers** | Customers purchasing during selected period | Medium |
| **Inventory Value** | Current inventory valuation | High |
| **Pending Orders** | Orders awaiting processing | High |

Each KPI card should ideally include:
1. Current value.
2. Previous-period comparison.
3. Percentage change.
4. Trend indicator.
5. Target achievement.
6. Last-updated timestamp.
7. Drill-down to the relevant report.

**Example:**
- **Net Revenue:** ₹12,50,000
- **Change:** +14.5% vs previous month
- **Target:** ₹15,00,000
- **Progress:** 83.3%

### 4.2 Role-Based KPI Visibility

| KPI | Owner | E-commerce Manager | Admin | Viewer |
| :--- | :---: | :---: | :---: | :---: |
| **Sales** | Full | Full | Configurable | Configurable |
| **Revenue** | Full | Full | Restricted | Restricted |
| **Gross Profit** | Full | Configurable | No default access | No default access |
| **Orders** | Full | Full | Full | View |
| **AOV** | Full | Full | Configurable | View |
| **Payment Collections** | Full | Operational summary | Operational status | Restricted |
| **Inventory Value** | Full | Full | Configurable | View |
| **Returns** | Full | Full | Operational summary | View |

---

## 5. Business Health Intelligence

### 5.1 Overall Business Health Score

Display a score representing the overall condition of the business.

Example: **Business Health: 82/100 — Healthy**

Suggested components and example weights:

| Component | What It Measures | Weight |
| :--- | :--- | :---: |
| **Sales Health** | Sales performance and growth | 20% |
| **Financial Health** | Profitability and collection performance | 20% |
| **Order Health** | Order processing and exception levels | 15% |
| **Inventory Health** | Stock availability and inventory efficiency | 15% |
| **Fulfillment Health** | Delivery and fulfillment performance | 15% |
| **Customer Health** | Returns, retention, and customer experience | 15% |

*Weights should be configurable and validated against actual business requirements.*

### 5.2 Explain the Score

Do not display only a score. Explain what influences it:

- **Positive:**
  - Revenue increased by 12%.
  - Order fulfillment improved by 8%.
  - Inventory availability improved.
- **Negative:**
  - Return rate increased by 3%.
  - Payment collections are slower.
  - Three high-demand products are at stockout risk.

### 5.3 Business Performance Comparison

Support comparisons across:
- Today vs. yesterday.
- This week vs. last week.
- This month vs. last month.
- This quarter vs. previous quarter.
- Current year vs. previous year.
- Actual performance vs. business target.

### 5.4 Performance Targets

Allow the Business Owner to define targets:

| Metric | Target | Actual | Achievement |
| :--- | :---: | :---: | :---: |
| **Monthly Revenue** | ₹15L | ₹12.5L | 83% |
| **Monthly Orders** | 1,000 | 850 | 85% |
| **Gross Margin** | 35% | 32% | 91% |
| **Return Rate** | Below 5% | 7% | Below target |

---

## 6. Financial Performance Snapshot

> **Module Boundary:** Financial performance belongs in Business Overview. Financial transaction management, reconciliation, and fraud investigation belong in **Finance & Reconciliation**.

### 6.1 Financial Overview

| Feature | Description |
| :--- | :--- |
| **Gross Sales** | Total sales before applicable deductions |
| **Net Sales** | Sales after discounts and reversals |
| **Gross Profit** | Net sales minus cost of goods sold |
| **Gross Margin** | Gross profit percentage |
| **Payment Collections** | Money actually received |
| **Outstanding Payments** | Payments pending collection |
| **Refund Overview** | Total refund value |
| **Discount Impact** | Financial impact of discounts |
| **Revenue Trend** | Revenue over time |
| **Channel Profitability** | Profit contribution by channel |

### 6.2 Profitability Intelligence

Show:
- Top profitable products.
- High-revenue, low-profit products.
- Products with negative margins.
- Categories generating the highest profit.
- Channels generating the highest profit.
- Products losing profitability over time.

**Example:**

| Product | Revenue | Gross Profit |
| :--- | :---: | :---: |
| **Product A** | ₹2,00,000 | ₹80,000 |
| **Product B** | ₹1,50,000 | ₹65,000 |
| **Product C** | ₹1,20,000 | ₹45,000 |

### 6.3 Revenue Leakage Intelligence

Identify potential sources of lost money:
- High discount expenditure.
- Increased return-related losses.
- High RTO costs.
- Shipping costs exceeding expected margins.
- Uncollected payment amounts.
- Products consistently selling below target margins.

*Each insight should explain its estimated financial impact.*

### 6.4 Working Capital and Capital Lockup

**Example:**
- Inventory investment: ₹10,00,000
- Unsold inventory value: ₹3,00,000
- **Display:** `₹3,00,000 currently tied up in unsold inventory.`

Break it down by product, category, inventory age, warehouse, and supplier. Detailed stock management remains in **Inventory & Replenishment**.

### 6.5 Role Access

| Feature | Owner | E-commerce Manager | Admin | Viewer |
| :--- | :---: | :---: | :---: | :---: |
| **Financial Summary** | Full | Configurable | Restricted | Restricted |
| **Profitability** | Full | Configurable | No default access | No default access |
| **Revenue Leakage** | Full | Full | No default access | No default access |
| **Capital Lockup** | Full | Full | Configurable | View |
| **Payment Collection Summary** | Full | Operational summary | Operational summary | Restricted |

---

## 7. Commerce Performance

This section consolidates information from **Order Operations** and **Store / POS**.

### 7.1 Sales Channel Intelligence

**Example:**

| Sales Channel | Orders | Revenue | Growth |
| :--- | :---: | :---: | :---: |
| **Shopify** | 500 | ₹5L | +15% |
| **Amazon** | 300 | ₹3L | +8% |
| **Flipkart** | 200 | ₹2L | -5% |
| **Physical Stores** | 150 | ₹1.5L | +12% |

**Features:**
- Revenue, orders, and profit by channel.
- Channel growth and contribution percentage.
- Average order value by channel.
- Return rate by channel.
- Channel performance comparison.

**Channel Dependency Risk:** Identify excessive dependence on one channel. If Shopify contributes 75% of online revenue, highlight the concentration risk.

### 7.2 Sales Trend Intelligence

Provide daily, weekly, and monthly sales trends, seasonal sales patterns, peak sales periods, and sales growth patterns.

**Sales Pattern Detection:** Identify patterns such as consistently higher weekend sales to support inventory and staffing planning.

### 7.3 Order Performance Snapshot

Order Operations manages individual orders. Business Overview displays summarized performance:

| Widget | Information |
| :--- | :--- |
| **Total Orders** | Orders received |
| **Pending Orders** | Orders awaiting processing |
| **Processing Orders** | Orders being processed |
| **Shipped Orders** | Orders dispatched |
| **Delivered Orders** | Successfully delivered orders |
| **Cancelled Orders** | Cancelled orders |
| **Delayed Orders** | Orders exceeding expected timelines |
| **On-Hold Orders** | Orders requiring attention |

**Order Bottleneck Indicator Example:**
- 100 orders are awaiting processing.
- 35 orders have been pending for over 24 hours.
- 15 orders have exceeded expected processing time.
- **Display:** `Order Operations Alert — Processing backlog increasing.` *(Click through to Order Operations)*

### 7.4 Customer Performance Snapshot

**Features:**
- New and returning customers.
- Repeat purchase rate and average order value.
- Customer retention and customer lifetime value.
- Customer concentration and segment contribution.

**Customer Dependency:** If the top 10 customers contribute 40% of revenue, highlight this as a business concentration insight. Detailed customer records remain in the relevant customer/order workflows.

---

## 8. Operational Health

Business Overview connects with **Order Operations**, **Warehouse & Fulfillment**, and **Inventory & Replenishment**.

> **Principle:** Business Overview monitors operational performance. The respective operational modules execute the work.

### 8.1 Order Operations Health

Display pending orders, orders awaiting confirmation, processing backlog, delayed orders, cancelled orders, and order exception count.

**Advanced Indicators:**
- Order aging distribution and backlog trend.
- Processing bottleneck detection and unusual cancellation detection.
- Orders at risk of missing promised delivery dates.

### 8.2 Warehouse & Fulfillment Health

| Metric | Description |
| :--- | :--- |
| **Orders Awaiting Picking** | Orders not yet picked |
| **Orders Awaiting Packing** | Orders waiting for packing |
| **Orders Awaiting Dispatch** | Packed orders awaiting dispatch |
| **Average Processing Time** | Time required to process orders |
| **On-Time Dispatch Rate** | Percentage dispatched within SLA |
| **Delivery Success Rate** | Successful deliveries |
| **RTO Rate** | Return-to-origin percentage |
| **Fulfillment Backlog** | Orders awaiting fulfillment |

**Warehouse Bottleneck Detection Example:**

| Stage | Warehouse A | Warehouse B |
| :--- | :---: | :---: |
| **Awaiting Picking** | 100 | 10 |
| **Awaiting Packing** | 20 | 15 |
| **Awaiting Dispatch** | 5 | 40 |

Identify where work is accumulating.

**Fulfillment Efficiency Score:** Based on picking time, packing time, dispatch time, order accuracy, and SLA compliance. Detailed employee and warehouse operations remain in **Warehouse & Fulfillment**.

### 8.3 Inventory & Replenishment Health

| Metric | Description |
| :--- | :--- |
| **Total Inventory Value** | Value of available inventory |
| **Available Stock** | Sellable stock |
| **Low Stock Products** | Products below reorder threshold |
| **Out-of-Stock Products** | Products unavailable for sale |
| **Overstock** | Excess inventory |
| **Slow-Moving Stock** | Products with low sales velocity |
| **Dead Stock** | Inventory without sales for a defined period |
| **Incoming Stock** | Stock expected from purchase orders |

**Advanced Features:**
- **A. Capital Lockup:** Identify money tied up in slow-moving and dead stock.
- **B. Stockout Risk Example:** Available stock: 40 units | Daily demand: 8 units | Expected stockout: 5 days | Supplier lead time: 12 days → **Display:** `Critical — Replenishment may be required immediately.`
- **C. Demand vs. Availability:** Compare expected demand against available stock.
- **D. Inventory Efficiency:** Display inventory turnover, days of inventory remaining, sell-through rate, and inventory aging.

*Purchase order creation, supplier management, and reorder execution remain in **Inventory & Replenishment**.*

---

## 9. Risk & Attention Center

Create a centralized **Business Attention Center** that collects important problems from every ERP module so users do not need to inspect six dashboards separately.

### 9.1 Centralized Alerts

| Source Module | Alert Example |
| :--- | :--- |
| **Order Operations** | 20 orders delayed |
| **Warehouse & Fulfillment** | Picking backlog increasing |
| **Inventory & Replenishment** | 5 products likely to stock out |
| **Finance & Reconciliation** | Settlement discrepancy detected |
| **Finance & Reconciliation** | Unusual refund activity |
| **Store / POS** | Multiple POS transactions failed |
| **Commerce Integrations** | Shopify synchronization failed |

### 9.2 Alert Prioritization

| Priority | Meaning |
| :--- | :--- |
| **Critical** | Immediate intervention |
| **High** | Significant business impact |
| **Medium** | Needs attention |
| **Low** | Informational |

Every alert should include: alert title and source module, priority and description, business impact and affected records, timestamp and assigned team, recommended action, and current resolution status.

### 9.3 Cross-Module Anomaly Detection

- **Revenue anomaly:** Revenue suddenly decreases by 40%.
- **Order anomaly:** Order cancellations increase unexpectedly.
- **Inventory anomaly:** ERP stock and marketplace stock do not match.
- **Finance anomaly:** Successful payments are not reflected in corresponding order records.
- **POS anomaly:** One physical store experiences an unusual increase in transaction failures.

### 9.4 Alert Lifecycle

```text
DETECTED → ACKNOWLEDGED → ASSIGNED → IN PROGRESS → RESOLVED
```

Business Overview provides centralized visibility into the alert lifecycle. Actual issue resolution follows the workflow of the source module.

---

## 10. Growth & Opportunity Intelligence

Primarily for **Business Owners** and **E-commerce Managers**.

### 10.1 Business Growth Opportunities

| Opportunity | Insight |
| :--- | :--- |
| **Product Opportunity** | Product demand is increasing |
| **Channel Opportunity** | One channel has potential for improvement |
| **Pricing Opportunity** | Product pricing may be optimized |
| **Customer Opportunity** | Returning customer segment is growing |
| **Inventory Opportunity** | Slow-moving inventory is tying up capital |
| **Regional Opportunity** | Certain regions show higher demand |
| **Cross-Selling Opportunity** | Products are frequently purchased together |

### 10.2 Product Performance Intelligence

Show best-selling products, most profitable products, products with declining sales, products with increasing demand, high-return products, and high-revenue/low-margin products.

**Product Performance Quadrant:**

| Category | Meaning |
| :--- | :--- |
| **High Revenue + High Profit** | Business Champions |
| **High Revenue + Low Profit** | Margin Risk |
| **Low Revenue + High Profit** | Growth Potential |
| **Low Revenue + Low Profit** | Performance Risk |

### 10.3 What-If Business Simulation

Allow Business Owners to evaluate potential decisions:
- What happens if I increase prices by 10%?
- What happens if I offer a 15% discount?
- What happens if I increase stock for a high-demand product?
- What happens if I shift sales to another channel?
- What happens if shipping costs increase?

Show estimated changes in revenue, profit, margin, inventory requirements, and break-even quantity. Initially use deterministic calculations and historical data, clearly labeling simulations as estimates rather than guaranteed outcomes.

---

## 11. Business Activity & AI Insights

### 11.1 Daily Business Briefing

Generate a concise summary of the entire business:

> **Your Business Today — Overall Status: Needs Attention**  
> **Performance:** Revenue +12% | 120 new orders | Gross profit +5%  
> **Operational concerns:** 15 orders delayed | 3 products at stockout risk | Warehouse A backlog growing  
> **Financial concerns:** ₹50,000 in payments pending | Return costs +8%  
> **Recommended priorities:** (1) Resolve delayed orders, (2) Review stock availability for 3 products, (3) Investigate rising return costs.

**Role-Based Briefings:**

| Role | Briefing Contents |
| :--- | :--- |
| **Business Owner** | Business performance, profitability, risks, and opportunities |
| **E-commerce Manager** | Sales, orders, inventory, and fulfillment |
| **Commerce Admin** | Integration health, sync failures, and data consistency |
| **Commerce Viewer** | General business performance and authorized operational information |

### 11.2 AI Business Assistant

Allow users to ask questions about the ERP (e.g., *"How is my business performing this month?"*, *"Why did revenue decrease?"*, *"How much capital is tied up in dead stock?"*, *"Which warehouse has the highest fulfillment backlog?"*).

> **Critical Engineering Requirement:** The AI assistant must enforce the exact same permissions as the dashboard. A Commerce Viewer must not be able to retrieve restricted financial data by asking the AI.

---

## 12. Commerce Admin — Specialized Features

Create a dedicated section called **Commerce System Health** for system and integration administration:

| Feature | Description |
| :--- | :--- |
| **Integration Status** | Connected/disconnected systems |
| **Last Successful Sync** | Latest successful synchronization |
| **Failed Sync Jobs** | Failed synchronization processes |
| **Pending Sync Jobs** | Records waiting for synchronization |
| **Data Inconsistency** | Mismatches across connected platforms |
| **API Health** | API request and connection status |
| **Import Health** | Failed or incomplete imports |
| **Background Jobs** | Processing job status |
| **Recent Configuration Changes** | Administrative changes |
| **Audit Activity** | Important system actions |

**Integration Monitoring Example:**

| Integration | Status | Last Sync |
| :--- | :---: | :---: |
| **Shopify** | Connected | 2 minutes ago |
| **Amazon** | Connected | 5 minutes ago |
| **Flipkart** | Warning | 45 minutes ago |
| **Payment Gateway** | Connected | 1 minute ago |

**Data Consistency Monitor Example:**

| Product | ERP | Shopify | Amazon |
| :--- | :---: | :---: | :---: |
| **SKU-101** | 100 | 100 | 95 |
| **SKU-102** | 50 | 50 | 50 |
| **SKU-103** | 75 | 60 | 75 |

*Highlight SKU-103 because Shopify has inconsistent inventory. Do not automatically overwrite data without following configured source-of-truth rules.*

---

## 13. Role-Based Feature Matrix

*Legend: **F** = Full visibility | **V** = Read-only visibility | **C** = Configurable access | **—** = No default access.*

| Feature | Owner | E-com Manager | Commerce Admin | Viewer |
| :--- | :---: | :---: | :---: | :---: |
| Executive Summary | F | F | V | V |
| Business Health Score | F | F | V | V |
| Sales Performance | F | F | V | V |
| Revenue | F | F | C | C |
| Profitability | F | C | — | — |
| Payment Summary | F | C | C | — |
| Order Performance | F | F | V | V |
| Inventory Health | F | F | V | V |
| Warehouse Performance | F | F | V | V |
| Fulfillment Performance | F | F | V | V |
| Customer Intelligence | F | C | C | C |
| Return Intelligence | F | F | V | V |
| Business Alerts | F | F | F | V |
| Growth Opportunities | F | F | — | — |
| What-If Simulation | F | F | — | — |
| Daily Business Briefing | F | F | F | V |
| AI Business Assistant | F | F | C | C |
| Integration Health | V | C | F | — |
| Data Consistency | V | C | F | — |
| Audit Activity | V | C | F | — |
| Dashboard Customization | F | F | F | F |
| Export | C | C | C | C |

> **Important:** Full visibility does not automatically mean permission to modify underlying operational records. Commerce Admin should not automatically get access to commercially sensitive financial information.

---

## 14. How the Six Dashboards Should Communicate

| Information | Source of Truth | Business Overview Responsibility |
| :--- | :--- | :--- |
| Order Status | Order Operations | Show order performance |
| Order Delays | Order Operations | Highlight delayed orders |
| Picking Status | Warehouse & Fulfillment | Show picking backlog |
| Dispatch Performance | Warehouse & Fulfillment | Show dispatch efficiency |
| Inventory Quantity | Inventory & Replenishment | Show stock health |
| Reorder Requirements | Inventory & Replenishment | Highlight replenishment risks |
| Payment Transactions | Finance & Reconciliation | Show collection summary |
| Reconciliation Status | Finance & Reconciliation | Highlight discrepancies |
| Fraud Cases | Finance & Reconciliation | Show authorized risk indicators |
| POS Transactions | Store / POS | Show store sales performance |
| Store Performance | Store / POS | Compare store performance |

**Cross-Module Example (Product A selling rapidly):**
1. **Inventory & Replenishment** detects low stock and calculates reorder requirements.
2. **Order Operations** shows orders requiring the product.
3. **Warehouse & Fulfillment** identifies orders at risk due to unavailable stock.
4. **Business Overview** consolidates the signals, estimates potential lost sales, and recommends reviewing replenishment.

---

## 15. Recommended Dashboard UI Layout

```text
┌────────────────────────────────────────────────────────────┐
│ BUSINESS OVERVIEW                                          │
│ Good Morning! Here's your business performance today.      │
│                                                            │
│ [Date] [Store] [Channel] [Warehouse]                       │
├────────────────────────────────────────────────────────────┤
│                  BUSINESS HEALTH SCORE                     │
│                       82 / 100                             │
│                       HEALTHY                              │
├────────────────────────────────────────────────────────────┤
│                    EXECUTIVE SUMMARY                       │
│ Net Sales | Orders | Gross Profit | AOV                    │
│ Collections | Returns | Inventory Value                    │
├────────────────────────────────────────────────────────────┤
│              BUSINESS ATTENTION CENTER                     │
│ Critical: 12 Orders Delayed                                │
│ High: 3 Products at Stockout Risk                          │
│ Medium: Return Rate Increasing                             │
│ High: Settlement Discrepancy                               │
├────────────────────────────────────────────────────────────┤
│              COMMERCE PERFORMANCE                          │
│ Revenue Trend          Sales by Channel                    │
│ Order Performance      Customer Performance                │
├────────────────────────────────────────────────────────────┤
│              OPERATIONAL HEALTH                            │
│ Order Health           Inventory Health                    │
│ Warehouse Health       Fulfillment Health                  │
├────────────────────────────────────────────────────────────┤
│              FINANCIAL INTELLIGENCE                        │
│ Profitability          Revenue Leakage                     │
│ Capital Lockup         Payment Collections                 │
├────────────────────────────────────────────────────────────┤
│              GROWTH OPPORTUNITIES                          │
│ Product Opportunities  Channel Opportunities               │
│ Business Simulations   Performance Risks                   │
├────────────────────────────────────────────────────────────┤
│              DAILY BUSINESS BRIEF                          │
│ AI-generated summary and recommended priorities            │
├────────────────────────────────────────────────────────────┤
│ RECENT BUSINESS ACTIVITY                                   │
└────────────────────────────────────────────────────────────┘
```

- **Owner:** Sees the complete business picture.
- **E-commerce Manager:** Sees commerce and operational performance prominently.
- **Commerce Admin:** Sees system health and integrations prominently.
- **Commerce Viewer:** Sees only authorized read-only information.

---

## 16. Engineering Considerations

### A. Centralized Metrics Engine
Do not calculate KPIs separately inside frontend components. Create dedicated backend metric services (`Sales`, `Financial`, `Order`, `Inventory`, `Warehouse`, `Fulfillment`, `POS`, `Customer`) consuming from each module's approved reporting layer.

### B. Permission Engine
Enforce granular permissions on the backend (not just UI hiding):
`business_overview.dashboard.view`, `business_overview.sales.view`, `business_overview.financials.view`, `business_overview.profitability.view`, `business_overview.inventory.view`, `business_overview.warehouse.view`, `business_overview.alerts.view`, `business_overview.integrations.view`, `business_overview.audit.view`.

### C. Data Freshness

| Data | Recommended Update |
| :--- | :--- |
| Order Count, Sales, Inventory Availability | Near real-time |
| Payment Collections | Based on payment events and settlements |
| Fulfillment Performance | Event-driven |
| Business Health Score & Growth Opportunities | Periodically recalculated |
| Customer Lifetime Value | Scheduled calculation |
| AI Business Briefing | Daily or on demand |

*Display a last-updated timestamp so users understand data freshness.*

### D. Metric Definitions
Maintain a centralized metric definition layer so Revenue and other KPIs are calculated identically across Business Overview and Finance & Reconciliation.

---

## 17. Implementation Priority

| Priority | Features | Release |
| :--- | :--- | :---: |
| **Critical** | Executive KPIs, Sales, Orders, Revenue, Business Health | Phase 1 |
| **Critical** | Inventory, Warehouse, Fulfillment summaries | Phase 1 |
| **Critical** | RBAC and centralized alerts | Phase 1 |
| **High** | Financial Intelligence, Returns, Customer Performance | Phase 2 |
| **High** | Integration Health and Data Consistency | Phase 2 |
| **High** | Capital Lockup and Revenue Leakage | Phase 2 |
| **High** | Growth Opportunities and Daily Briefing | Phase 2 |
| **Advanced** | Anomaly Detection, AI Business Assistant, What-If Simulation, Predictive BI | Phase 3 |

---

## 18. Industry References

- **Shopify:** [Shopify Analytics Dashboard](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/overview-dashboard/using-the-overview-dashboard) — Customizable KPI cards, comparisons, automated insights, drill-downs.
- **Oracle NetSuite:** [NetSuite E-commerce Dashboard Guide](https://www.netsuite.com/portal/resource/articles/ecommerce/ecommerce-dashboard.shtml) — Consolidated BI, role-specific dashboards, bottleneck monitoring, scorecards.
- **Odoo:** [Odoo Dashboard Documentation](https://www.odoo.com/documentation/19.0/applications/productivity/dashboards.html) — Group-based access, separation of visibility vs. data permissions, record-level restrictions.
- **NIST:** [NIST RBAC Reference](https://csrc.nist.gov/projects/role-based-access-control/faqs) — Role assignment, role authorization, transaction authorization.

---

## 19. Final Product Recommendations

### Top 10 Differentiating Features

| # | Feature | Why It Matters |
| :---: | :--- | :--- |
| 1 | **Business Health Score** | One score representing overall business condition |
| 2 | **Business Attention Center** | Problems from all five other modules in one place |
| 3 | **Capital Lockup Intelligence** | Identifies money trapped in unsold inventory |
| 4 | **Revenue Leakage Detection** | Finds hidden financial losses |
| 5 | **Cross-Module Anomaly Detection** | Identifies unusual patterns across the ERP |
| 6 | **Channel Dependency Risk** | Identifies excessive dependence on one sales channel |
| 7 | **Operational Bottleneck Detection** | Finds where business operations are getting stuck |
| 8 | **Growth Opportunity Intelligence** | Identifies potential improvements |
| 9 | **Daily Business Briefing** | Gives each role a meaningful daily summary |
| 10 | **What-If Business Simulation** | Helps owners evaluate decisions before implementation |

### Core Architectural Principle

| Dashboard | What It Should Do |
| :--- | :--- |
| **Business Overview** | Tell me how the entire business is performing and what needs attention. |
| **Order Operations** | Tell me what is happening with individual orders and what action is required. |
| **Warehouse & Fulfillment** | Tell me what needs to be picked, packed, dispatched, and delivered. |
| **Inventory & Replenishment** | Tell me what stock I have, what I need, and what I should purchase. |
| **Finance & Reconciliation** | Tell me where my money is, whether transactions match, and what financial risks exist. |
| **Store / POS** | Tell me what is happening across my physical stores and POS operations. |

**Final Architectural Decision:** Make Business Overview the cross-module intelligence and executive decision-making layer of the ERP. It should not duplicate the five other dashboards—it should connect them, interpret their data, identify relationships, and present the information each business role needs.

---

## 20. Important Gaps to Close Before Release

### 20.1 KPI Rules and Financial Reporting (Phase 1)

- Publish a metric contract for every executive KPI. Include its formula, numerator and denominator where applicable, reporting date, source owner, supported filters, exclusions, and how late corrections affect historical values.
- Have Finance define gross sales, net sales, recognized net revenue, collections, and settled cash. Specify treatment of discounts, taxes, shipping charges, cancellations, partial refunds, gift cards, chargebacks, and refunds posted in a later period. Show whether results are provisional or closed.
- Define reporting currency, exchange-rate source and date for multi-currency sales, and the inventory valuation basis. Specify how missing COGS affects profit and margin. Reconcile representative periods with Finance & Reconciliation and Store / POS before release.
- In Phase 2, add a contribution-margin view by channel and product where cost coverage supports it. Account for marketplace and payment fees, fulfillment, shipping, and return-to-origin costs. Distinguish pending payouts from cash received and show overdue balances where available.

### 20.2 Filters, Comparisons, and Drill-Downs (Phase 1)

- Define how date, channel, store, and warehouse selections apply to each KPI. Specify the business time zone and fiscal calendar, compare partial periods over equivalent elapsed time, and label metrics with a different scope.
- Specify which measures describe activity during a period and which describe balances at a point in time. Define deduplication across imported orders, POS transactions, and split shipments. For rates and averages, calculate totals from the underlying counts and amounts.
- Preserve authorized filters and the relevant reporting date when opening the source module. Define what a viewer sees when they have permission for the summary and limited access to the underlying records.

### 20.3 Data Quality, History, and Score Confidence (Phase 1)

- Set acceptable data-delay and coverage thresholds for each source. Distinguish confirmed zero values from unavailable, stale, or partial data. Show the affected sources and the latest complete reporting time when a total is incomplete.
- Define the historical reporting policy for late events, corrections, and imports. Specify which periods can be restated, how restatements are labeled, and how duplicate events are handled.
- Document health-score thresholds, the minimum required inputs, and how missing, stale, or restricted components affect the score. Show when a score is incomplete or unavailable. Version score weights and targets so historical comparisons remain interpretable.

### 20.4 Access Scope and Accountability (Phase 1)

- Resolve the differences in sales, revenue, and payment-summary access across Sections 4, 6, and 13. Publish one permission matrix that covers metric visibility, permitted stores and channels, drill-down access, exports, and configuration changes.
- Apply those rules to charts, aggregate scores, alerts, briefings, exports, and AI answers. Decide which sensitive fields are masked and which exports, target changes, and access changes are audited.
- Define how related alerts are grouped across modules, who owns the handoff, when unacknowledged alerts escalate, and how source-module resolution updates Business Overview. Use source health to identify incidents that may explain several apparent business anomalies.

### 20.5 Release Acceptance Criteria (Phase 1)

- Agree on tolerances for differences between dashboard totals and approved source reports, along with freshness and response-time targets. Assign a business owner for each measure and record who signs off.
- Validate a cancelled order, a partial refund in a later period, a duplicate order import, a split shipment, a delayed source, and an order with missing COGS. Check affected totals, comparisons, and source-module drill-downs.
- Verify that each role sees only its authorized data across every enabled delivery surface. Include a restricted store, a restricted financial metric, and a case where an aggregate could reveal a restricted value.
