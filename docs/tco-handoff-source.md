```Euler Motors TCO calculator logic handoff


Prepared for Marketing and 3Minds on 19 November 2026.


This document describes the supplied React calculator code so 3Minds can recreate its calculations during the website revamp. All vehicle prices, efficiency figures, tariffs and earning assumptions below are taken from that code. Marketing should validate them before publication.


## 1. What the calculator produces


The component is titled “Total Cost of Ownership (TCO) Calculator”. Its implemented outputs are monthly profit after EMI, energy and maintenance, the difference between Euler and a mapped competitor, and profit projections over the selected ownership period.


## 2. User inputs and fixed assumptions


| Parameter | Default | Current behavior |
| --- | --- | --- |
| Euler vehicle | Euler Turbo EV | User selects Turbo EV, Storm T1500 or HiLoad EV |
| Competitor | First mapped competitor after selection is corrected | Options depend on the selected Euler vehicle, as listed below |
| Daily distance | 100 km | Slider from 20 to 300 km, in steps of 10 km |
| Ownership period | 5 years | Slider from 1 to 10 years, in steps of 1 year |
| Operating days | 25 days/month | Fixed |
| Earnings for 3W | ₹15/km | Fixed, shared by Euler and competitor |
| Earnings for 4W | ₹22/km | Fixed, shared by Euler and competitor |
| Down payment | 10% of ex-showroom price | Fixed, loan principal is the remaining 90% |
| Annual loan interest | 12% | Fixed in the rendered UI |
| Loan tenure | 36 months | Fixed in the rendered UI |
| Electricity | ₹8/kWh | Fixed in the rendered UI |
| Petrol and diesel | ₹95/litre | Fixed in the rendered UI |
| CNG | ₹95/kg | Fixed in the rendered UI |


The code contains commented-out controls for interest, tenure and energy prices. They are hidden from users. The commented-out tenure selector has options from 6 to 84 months, in steps of 6 months. Results recalculate automatically when a visible selection or slider changes.


## 3. Vehicle data and competitor mapping


For electric vehicles, the calculation interprets mileage as km/kWh. For petrol and diesel it uses km/litre, and for CNG it uses km/kg. Confirm the electric efficiency interpretation with the product team because the source field itself is named only `mileage`.


| Euler model | Vehicle type | Ex-showroom price | Efficiency |
| --- | --- | --- | --- |
| Euler Turbo EV | 4W | ₹6,00,000 | 8.8 km/kWh |
| Euler Storm T1500 | 4W | ₹9,70,000 | 7.8 km/kWh |
| Euler HiLoad EV | 3W | ₹4,56,000 | 10 km/kWh |


| Compare against | Competitor record | Fuel | Ex-showroom price | Efficiency |
| --- | --- | --- | --- | --- |
| Turbo EV | Other Diesel | Diesel | ₹6,15,000 | 17 km/litre |
| Turbo EV | Other Petrol | Petrol | ₹4,75,000 | 16 km/litre |
| Turbo EV | Other CNG | CNG | ₹6,40,000 | 21 km/kg |
| Storm T1500 | Other Diesel - 4W LCV | Diesel | ₹9,00,000 | 18.4 km/litre |
| Storm T1500 | Other CNG - 4W LCV | CNG | ₹8,00,000 | 19.2 km/kg |
| HiLoad EV | Other Diesel - 3W | Diesel | ₹3,22,000 | 33 km/litre |
| HiLoad EV | Other CNG - 3W | CNG | ₹3,01,000 | 35 km/kg |


The competitor dropdown displays fuel type. Internally, options are filtered by `is_euler_product = false` and `competitor_to_id = selected Euler vehicle ID`. On an Euler model change, select the first mapped competitor if the previous selection is incompatible. The first mapped competitor is Diesel for each model.


## 4. Calculation sequence


Apply the following steps independently to both selected vehicles, using the same daily distance, interest rate and loan tenure.


### Monthly distance and earnings


```text
monthly_km = daily_distance × 25
earning_per_km = 15 for 3W, or 22 for 4W
monthly_earnings = monthly_km × earning_per_km
```


### Loan and EMI


```text
down_payment = ex_showroom_price × 10%
principal = ex_showroom_price − down_payment
r = annual_interest_rate / 100 / 12
n = loan_tenure_months


monthly_EMI = principal × r × (1 + r)^n / ((1 + r)^n − 1)
```


If principal or tenure is zero or negative, the function returns zero. If interest is zero, EMI is `principal / n`. The source also returns zero if the formula denominator is zero.


### Monthly energy cost


```text
monthly_units = monthly_km / mileage
price_per_unit = electricity_price for electric vehicles, or fuel_price otherwise
monthly_energy_cost = monthly_units × price_per_unit
```


If mileage is zero or negative, the current function sets consumption to zero.


### Monthly repair and maintenance


| Fuel | Rate in paisa/km | Equivalent ₹/km |
| --- | --- | --- |
| Electric | 30 | ₹0.30 |
| CNG | 45 | ₹0.45 |
| Diesel | 90 | ₹0.90 |
| Petrol | 90 | ₹0.90 |


```text
monthly_maintenance = monthly_km × maintenance_paisa_per_km / 100
```


Use the executed formula, which includes 25 operating days. A source comment incorrectly suggests that the days factor is excluded. The vehicle records also contain `monthly_rm_cost` values, but the calculation uses the per-km rates above.


### Monthly profit and comparison


```text
total_monthly_cost = monthly_EMI + monthly_energy_cost + monthly_maintenance
net_monthly_profit = monthly_earnings − total_monthly_cost


extra_monthly_profit = Euler_net_monthly_profit − competitor_net_monthly_profit


if competitor_net_monthly_profit > 0
    profit_difference_percent = extra_monthly_profit / competitor_net_monthly_profit × 100
otherwise
    profit_difference_percent = 0
```


### Ownership-period projections


```text
Euler_period_profit = Euler_net_monthly_profit × 12 × ownership_years
competitor_period_profit = competitor_net_monthly_profit × 12 × ownership_years
period_extra_profit = extra_monthly_profit × 12 × ownership_years
```


The ownership slider changes the projections and period labels. It does not change monthly profitability.


## 5. Results and chart behavior


Show Euler monthly profit, competitor monthly profit, extra monthly profit, percentage difference, both period profits, and their period difference. The current UI labels the period difference “Total Extra Savings”. It also displays daily run, ownership period, annual interest rate and loan tenure.


Format currency in INR using Indian digit grouping, rounded to whole rupees. Show the profit difference percentage to one decimal place. Retain full precision during calculations and round only for display.


The doughnut uses `max(Euler monthly profit, 0)` and `max(competitor monthly profit, 0)`. Each slice percentage is its value divided by the sum of those two clamped values, rounded to a whole percentage. If both are zero, labels return 0%. The center shows the separately calculated profit difference percentage. Slice shares and percentage uplift therefore use different denominators.


The existing selection analytics use event `Tco_Calculation`. An Euler selection sends the vehicle display name in `vehicle`. A competitor selection sends its fuel type in `fuel`. Distance and ownership sliders have no explicit calculation event in the supplied code.


## 6. Reference example for implementation verification


Use Turbo EV versus Other Diesel, with the default 100 km/day, 25 days/month, 12% annual interest, 36-month loan, 10% down payment, ₹8/kWh electricity, ₹95/litre diesel and five years of ownership.


Monthly distance is 2,500 km and earnings are ₹55,000 for both vehicles.


| Output | Turbo EV | Other Diesel |
| --- | --- | --- |
| Loan principal | ₹5,40,000 | ₹5,53,500 |
| Monthly EMI | ₹17,936 | ₹18,384 |
| Monthly energy | ₹2,273 | ₹13,971 |
| Monthly maintenance | ₹750 | ₹2,250 |
| Total monthly cost | ₹20,958 | ₹34,605 |
| Net monthly profit | ₹34,042 | ₹20,395 |
| Five-year profit projection | ₹20,42,493 | ₹12,23,717 |


Expected extra monthly profit is ₹13,646, percentage uplift is 66.9%, and five-year extra profit is ₹8,18,775. The doughnut slice labels round to 63% Euler and 37% competitor. Values above are independently rounded from full-precision calculations, so displayed components can differ by a rupee from their displayed sum.


## 7. Decisions to resolve during the revamp


- The projection repeats the EMI deduction across every projected month, even after the 36-month loan tenure. Confirm whether 3Minds should preserve this result or switch to a month-by-month projection that stops EMI after repayment.
- The down payment reduces the financed principal but is excluded from the displayed profit projections. The calculation also excludes insurance, registration, taxes, subsidies, resale value, battery replacement, charging losses, driver costs and other business overheads. Confirm the intended coverage and customer-facing explanation of “TCO”.
- The single ₹95 fuel assumption applies to petrol, diesel and CNG. Confirm approved prices, efficiency and earnings assumptions for each model and fuel.
- The initial competitor state points to HiLoad EV, which is incompatible with the initial Turbo EV selection. An effect subsequently corrects it to Other Diesel. Initialize directly to a valid mapped competitor during the rebuild to avoid a temporary invalid comparison.
- For a negative extra profit, the current headline uses an absolute rupee value with red styling and no minus sign. Its percentage display also loses the negative sign. Define explicit signed amounts or “less profit” wording for the rebuilt UI.
- When competitor profit is zero or negative, the code forces the difference percentage to 0%. Confirm whether the rebuilt UI should display an unavailable percentage instead. Negative monthly profits are preserved in the numeric results but clamped to zero in the chart.
- Confirm input/data validation for a future editable calculator. The existing helper treats nonpositive mileage as zero consumption and does not comprehensively reject invalid interest, distance or vehicle data.


These decisions require product or marketing confirmation before changing the calculations. The example above reproduces the supplied code’s current formulas.```


```# Vehicle Loan Calculator — Marketing Reference


Purpose: Explain the current vehicle loan calculators and support planning for a combined calculator.  
Source: Website source code in this repository. This document does not confirm the deployed website or lender offers.


## 1. Current vehicle calculators


All four vehicle pages use the same calculator component and formula. Only the default loan amount differs by vehicle.


| Vehicle | Default loan amount | Default annual interest | Default tenure | Monthly EMI at these defaults |
|---|---:|---:|---:|---:|
| HiLoad EV | ₹4,56,000 | 4.3% | 4 years / 48 months | ₹10,357 |
| Turbo EV 1000 | ₹5,99,000 | 4.3% | 4 years / 48 months | ₹13,605 |
| Storm EV T1500 | ₹9,70,000 | 4.3% | 4 years / 48 months | ₹22,032 |
| Storm EV LongRange 200 | ₹13,94,000 | 4.3% | 4 years / 48 months | ₹31,663 |


These amounts are the calculator's configured starting loan amounts. They should not be treated as confirmed on-road prices, approved finance amounts, or lender quotations. The 4.3% rate is a software default, not evidence of a current finance offer.


## 2. What customers can change


Customers can edit the loan amount, annual interest rate, and loan tenure using number fields or sliders. Results update automatically when an input changes.


| Input | Configured range | Slider increment |
|---|---|---|
| Loan amount | ₹10,000–₹10,00,000 | ₹1,000 |
| Annual interest rate | 1%–15% | 0.1 percentage point |
| Loan tenure | 1–30 years | 1 year |


The tenure is treated as years in the calculation, although the current field label only says “Loan Tenure.” These are configured input limits; the calculation does not itself enforce all of them.


## 3. How the calculation works


The calculator uses a reducing-balance EMI formula. EMI means the estimated monthly loan instalment.


```text
P = Entered loan amount in rupees
r = Annual interest rate ÷ 12 ÷ 100
n = Loan tenure in years × 12


Monthly EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1)
Total amount payable = Unrounded monthly EMI × n
Total interest = Total amount payable − P
```


Monthly EMI, total interest, and total amount payable are each rounded independently to the nearest rupee for display. Therefore, multiplying the displayed EMI by the number of months can differ slightly from the displayed total payable.


### Example: HiLoad EV at the defaults


| Item | Value |
|---|---:|
| Loan principal | ₹4,56,000 |
| Annual interest | 4.3% |
| Tenure | 48 months |
| Monthly EMI | ₹10,357 |
| Total interest | ₹41,154 |
| Total amount payable | ₹4,97,154 |


## 4. What the individual calculators include


The customer sees:


- Monthly EMI.
- Principal amount.
- Total interest over the selected tenure.
- Total amount payable on the loan.
- A chart showing the principal and interest portions.


The entered loan amount is used directly as the principal. The individual calculators do not automatically deduct a down payment or add processing fees, insurance, registration charges, taxes, or subsidies. Their “Total Amount Payable” represents loan repayments, rather than the complete vehicle purchase cost.


The current website disclaimer reads:


> The calculated EMI is indicative and may change based on lender terms and additional costs.


## 5. Other financing calculations in the codebase


There are other implementations with different financing assumptions. These should be aligned when planning the combined calculator.


| Implementation | Interest rate | Loan principal | Tenure | Rounding |
|---|---|---|---|---|
| Individual vehicle page calculators | 4.3% default; editable | Entered loan amount | 4 years default; entered in years | Totals use unrounded EMI; results rounded for display |
| WebMCP EMI tool | Fixed at 12% | Vehicle starting price minus entered down payment | Supplied in months | EMI rounded first; totals calculated from rounded EMI |
| Homepage profitability calculator | 12% default; editable | 90% of ex-showroom price, assuming a 10% down payment | 36 months default; options from 6 to 84 months in 6-month increments | EMI helper returns an unrounded value |


The profitability calculator lists Turbo EV at ₹6,00,000, while the individual Turbo calculator uses ₹5,99,000. Its Euler vehicle list includes Turbo EV, Storm T1500, and HiLoad EV; it does not include LongRange 200.


## 6. Decisions for the combined calculator


| Decision | Why it matters |
|---|---|
| Vehicle and variant price source | Establish one maintained source for the starting amounts and clarify whether prices are ex-showroom or on-road. |
| Interest rate default | Resolve the current 4.3% versus 12% difference and confirm any rate used in marketing with the finance team. |
| Down payment | Decide whether customers enter a loan amount directly or calculate it from vehicle price minus down payment. |
| Tenure and units | Agree on the available terms and clearly label months or years. |
| Fees and additional costs | Define which costs are included in the financed amount and total payable. |
| Rounding | Use one calculation policy so the website and other tools return consistent results. |
| Output labels and disclaimer | Clearly distinguish loan repayments from total vehicle purchase cost and identify estimates as indicative. |


### Existing implementation issues to address


- **Amount limit:** LongRange 200 starts at ₹13,94,000, above the shared slider maximum of ₹10,00,000. The combined calculator must support all vehicle amounts.
- **Input validation:** The individual calculator updates its state directly from number fields. It needs explicit checks for invalid values and handling for zero interest or zero tenure.
- **Vehicle switching:** The current component reads the vehicle amount only when it first initializes. A combined calculator must explicitly update the principal when the selected vehicle changes.


The existing shared formula can support the combined calculator. A vehicle selector, central vehicle configuration, consistent financing assumptions, and improved validation are the main additions required.


## 7. Source references for the website team


Paths below are relative to the repository root.


| Source | Location |
|---|---|
| Shared vehicle loan calculator | `src/components/LoanCalculator.jsx` |
| HiLoad default amount | `src/components/hiload/HilloadPage.jsx` |
| Turbo default amount | `src/components/turbo/TurboPage.jsx` |
| Storm T1500 default amount | `src/components/storm-ev/StormEVPage.jsx` |
| LongRange 200 default amount | `src/components/storm-ev-lr/StormEVLRPage.jsx` |
| WebMCP vehicle data and EMI tool | `src/webmcp/registry.js` |
| Homepage profitability calculator | `src/components/homepage/TOCCalculator.jsx` |


This is a documentation handoff. No calculator behavior has been changed.
```