# Business Overview Rules and Formulas

This reference describes the implemented [Business Overview prototype](../prototype/business-overview/business-overview.html). It uses sample data embedded in the page. A calculated output applies the rules below to those inputs. A preset output displays a fixed example from the prototype.

## 1. Reporting scope and inputs

The default view uses **This Month**, **All channels**, **All regions**, and **All stores** for the Business Owner with complete sample data. Reporting uses INR and the Asia/Kolkata time zone. Period selection scales the sample rather than querying dated transactions.

| Period | Activity factor | Revenue target | Order target |
| --- | ---: | ---: | ---: |
| Today | 0.045 | ?65,000 | 45 |
| This Week | 0.25 | ?3,75,000 | 250 |
| This Month | 1.00 | ?15,00,000 | 1,000 |
| This Quarter | 2.85 | ?42,00,000 | 2,850 |

| Monthly baseline | Orders | Net revenue | Prior-period growth assumption | Gross margin assumption | Return rate assumption | Pending snapshot | Delayed snapshot |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Shopify | 500 | ?5,00,000 | +15% | 36% | 4.8% | 38 | 4 |
| Amazon | 300 | ?3,00,000 | +8% | 28% | 8.4% | 32 | 6 |
| Flipkart | 200 | ?2,00,000 | ?5% | 25% | 11.2% | 22 | 4 |
| Flagship Store (West region) | 90 | ₹90,000 | +12% | 42% | 2.1% | 5 | 1 |
| Outlet Store (South region) | 60 | ₹60,000 | +12% | 42% | 2.1% | 3 | 0 |

- **All channels** includes Shopify, Amazon, Flipkart, and every connected sample POS store. The channel breakdown rolls those stores into one POS row. The POS view breaks results out by store.
- Selecting a region switches to **POS stores** and lists the stores in that region. Selecting a specific store also sets its region. **All stores** aggregates the stores in the selected region. **All regions** clears the store selection. Changing Channel away from POS clears both location filters.
- Period and scope drive the KPI strip, sales breakdown, business health, finance summary, briefing, and CSV. Scoped alerts show delayed orders and source issues available for the selected channel or store. Procurement, warehouse metrics, inventory valuation, and system health use business-wide snapshots.

## 2. Executive KPIs, commerce and finance

For each available channel or store row, start with the selected period factor. The No Activity scenario sets the current activity factor to zero while retaining the prior-period baseline. The aggregate sums the available rows.

| Output | Implemented calculation |
| --- | --- |
| Net revenue | Sum of `round(baseline net revenue ? activity factor)`. Baseline revenue represents sales after discounts and returns, excluding taxes. |
| Total orders | Sum of `round(baseline orders ? activity factor)`. Inputs represent distinct orders. |
| Prior net revenue | Sum of `round(baseline net revenue ? period factor ? (1 + baseline growth rate))`, with growth entered as a decimal. |
| Revenue growth | `100 ? (current revenue ? prior revenue ? 1)`. The channel table uses the same formula per row. |
| Gross profit | Sum of `round(current row revenue ? baseline gross margin rate)`. |
| Gross margin | `100 ? total gross profit ? total net revenue`. |
| Average order value | `total net revenue ? total orders`. |
| Estimated returned orders | Sum of `round(current row orders ? baseline return rate)`. |
| Return rate | `100 ? estimated returned orders ? total orders`. |
| Payment collections | Sum of `round(current row revenue ? 0.944)`. |
| Payment settlements | Sum of `round(current row revenue ? 0.90)`. |
| Estimated contribution | `total gross profit ? (total net revenue ? 0.12)`. The 12% models fees, shipping and return costs. |
| Pending and delayed orders | Sum the supplied pending and delayed snapshot counts from available selected rows. Period selection and No Activity leave those snapshots intact. |
| Inventory value | Fixed business-wide sample of ?10,00,000. |

Displayed money rounds to whole rupees and uses Indian digit grouping. Growth, gross margin and return rate display to one decimal place. Aggregate average order value and return rate show a dash when orders are zero. Aggregate margin shows a dash when revenue is zero. The monthly product profitability and revenue leakage tables use fixed data and display only for the complete, all-channel monthly scope when Finance is visible.

### Reporting scenarios

| Scenario | Display behavior |
| --- | --- |
| Complete | Shows the sample metrics and labels the data provisional. |
| Delayed Flipkart feed | Marks Flipkart unavailable. When the selected scope includes Flipkart, selected-scope totals and Business Health become unavailable. Pending and delayed snapshots still use available sources. |
| Missing COGS | Gross profit, gross margin, contribution and Business Health become unavailable. Sales and order metrics remain usable. |
| No activity | Sets current revenue, orders and derived amounts to zero. Ratios with zero denominators and Business Health become unavailable. Prior-period growth can still show a decline against a nonzero baseline. |

## 3. Business Health

The dashboard shows the score and target progress. **Target details** opens the component breakdown and target values. The score requires complete data for the selected scope, available cost data, positive revenue and orders, and a role with access to both revenue and profit.

### Targets and component scores

Allocate the period revenue target by the selected rows? share of ?11,50,000 in baseline revenue. Allocate the order target by their share of 1,150 baseline orders. Round both allocated targets to whole units.

| Component | Weight | Raw score |
| --- | ---: | --- |
| Revenue | 30% | `100 ? net revenue ? allocated revenue target` |
| Margin | 30% | `100 ? gross margin rate ? 0.35` |
| Orders | 20% | `100 ? total orders ? allocated order target` |
| Returns | 20% | `100 ? 10 ? (return rate in percentage points ? 5)` |

Clamp each raw score to 0?100. An at-target or better result earns 100 points. The returns component declines linearly from 100 at 5% to zero at 15%. Compute the weighted sum using the unrounded component scores, then round the total. Component cards display one decimal place.

| Final score | Status |
| --- | --- |
| 80?100 | Healthy |
| 70?79 | Watch |
| 0?69 | At risk |

**Worked example ? All Channels ? This Month.** Revenue is ?11,50,000 against ?15,00,000. Orders are 1,150 against 1,000. Gross profit is ?3,77,000, so gross margin is about 32.78%. The four rows yield 74 estimated returned orders, or about 6.43%. These inputs yield component scores of 76.7, 93.7, 100.0 and 85.7, for a weighted score of **88/100 (Healthy)**. The weights, thresholds and penalty are prototype settings.

## 4. Procurement and operations

The procurement snapshot compares sample purchase orders with **3 December 2026**.

| Output | Rule |
| --- | --- |
| Open PO | Received quantity is less than ordered quantity. |
| Outstanding units | Sum of `ordered ? received` across open POs. |
| Overdue | An open PO?s expected date is earlier than the snapshot date. |
| At risk of stockout | An open PO with a supplied stockout date is expected on or after that date. |
| Row follow-up | Overdue takes priority, followed by stockout risk, then on schedule. Summary counts evaluate overdue and stockout risk independently. |

The sample produces **3 open POs, 470 outstanding units, 1 overdue and 1 at risk**. Expected dates and stockout dates are sample inputs. Warehouse backlog, inventory lockup, stockout runway and commerce system health panels also use preset data.

## 5. Alerts, briefing and export

- **Attention Center** uses preset business-wide alerts in the all-channel view. Finance alerts are owner-only and require revenue visibility. A channel, region, or store view shows delays from the selected order snapshot. The Delayed Flipkart scenario adds an integration alert when Flipkart is in scope. The badge counts the resulting visible records. Viewers see read-only entries.
- **Daily briefing** shows the selected scope, period, data status and available KPI rows. Restricted rows are excluded. Rows marked unavailable remain visible with that status.
- **CSV export** uses the same filtered KPIs and includes period, scope, data status, metric, value, definition and comparison or scope. It excludes restricted rows.

## 6. Preset what-if and assistant outputs

The **What-If Simulation** selects a preset result for each scenario. The figures below are supplied examples.

| Scenario | Preset output |
| --- | --- |
| Increase champion prices by 10% | Revenue +?1,12,000, margin +3.1%, break-even at 680 units |
| Discount slow-moving stock by 15% | Cash unlocked ?1,85,000, margin ?4.2%, 62% sell-through in 30 days |
| Replenish 300 units | Saved sales ?2,40,000, PO outlay ?1,38,000, runway gain 37 days |

Product performance quadrants display fixed categories and SKU counts. The **AI Assistant** checks keywords in order. Profit, margin or revenue triggers the financial permission check and then a monthly sample answer or the current finance summary. Capital, dead stock or inventory triggers the inventory response, with valuation suppressed for Commerce Admin. Other questions get the preset warehouse backlog answer.

## 7. Role and visibility rules

| Default role | Revenue access | Profit access | Additional behavior |
| --- | --- | --- | --- |
| Business Owner | Yes | Yes | Payment collections and finance alerts visible. Finance and Growth panels enabled. |
| E-commerce Manager | Yes | No | Finance and Growth require both financial permissions, so they are hidden by default. |
| Commerce Admin | No | No | System Health enabled and inventory valuation restricted. |
| Commerce Viewer | No | No | Attention entries are read-only. |

Section visibility defaults can be changed in **Edit Visibility** and are stored in the browser. Finance and Growth require both their visibility toggle and financial permissions. Business Health has its own section visibility toggle and separately checks score availability. These are client-side prototype rules.
