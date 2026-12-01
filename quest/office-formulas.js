// AFC recall cards: [question, formula, interpretation]. Use the course's
// definitions and the assumptions specified in the corresponding exercise.
window.OfficeFormulas = [
  // Lectures 03–04: financial statements and consolidation.
  ["Financial statements and consolidation", [
    ["How do you find equity on the balance sheet?", "Equity = assets − liabilities", "If assets are 150 and liabilities are 90, shareholders have a residual claim of 60."],
    ["How do you get EBIT from EBITDA?", "EBIT = EBITDA − depreciation and amortisation", "With EBITDA of 50 and depreciation and amortisation of 8, EBIT is 42."],
    ["How does the equity method change the carrying amount of an investment?", "Closing investment = opening investment + share of profit − share of dividends", "A 30% interest in a company that earns 100 and distributes 20 increases the investment by 24, all else equal."],
    ["How do you calculate partial goodwill on acquisition?", "Partial goodwill = price paid − ownership share × fair value of identifiable net assets", "Paying 90 for an 80% interest in net assets worth 100 gives goodwill of 10."]
  ]],
  // Lectures 07–08 and the ENI–TotalEnergies financial analysis exercise.
  ["Profitability and leverage", [
    ["What return did shareholders earn on their equity?", "ROE = net profit / equity", "Both figures refer to shareholders. Use the closing or average balance specified in the question."],
    ["How do you measure the operating return on all assets?", "ROA = EBIT / total assets", "EBIT margin × asset turnover gives the same result when both ratios use the same revenues and asset base."],
    ["Which capital base does AFC use for ROI?", "ROI = EBIT / (equity + financial liabilities)", "Include both current and non-current interest-bearing liabilities."],
    ["Which capital base does AFC use for ROCE?", "ROCE = EBIT / (equity + non-current financial liabilities)", "With EBIT of 30, equity of 200 and long-term financial debt of 100, ROCE is 10%."],
    ["How much operating profit does each euro of sales generate?", "EBIT margin = EBIT / sales revenue", "EBIT of 12 on sales of 100 gives an EBIT margin of 12%."],
    ["When does leverage increase ROE, all else equal?", "ROE = [ROI + (D/E) × (ROI − r)] × s", "D is financial debt, r is net financial costs divided by D, and s is net profit divided by profit before tax. A positive spread (ROI − r) amplifies the return when s is positive."],
    ["How does AFC calculate residual income?", "RI = EBIT − k × invested capital", "Invested capital is equity plus financial liabilities. EBIT of 12 on capital of 100 at a required return of 8% gives residual income of 4."]
  ]],
  ["Working capital and liquidity", [
    ["How many days does it take to collect from customers?", "DSO = trade receivables / annual sales revenue × 365", "Receivables of 20 on annual sales of 200 imply 36.5 days sales outstanding."],
    ["How many days does the company take to pay suppliers?", "DPO = trade payables / annual purchases × 365", "Match supplier balances to the purchases that generated them."],
    ["How do you convert inventory turnover into days?", "Inventory days = 365 / inventory turnover", "In the course’s ENI exercise, inventory turnover equals revenues divided by inventories. Use the basis given in the question."],
    ["How much of capital expenditure is covered by operating cash flow?", "Capex coverage = cash flow from operating activities / capital expenditure", "Operating cash flow of 120 and capital expenditure of 100 give coverage of 1.2 times, or 120%."],
    ["Which assets count in the current and quick ratios?", "Current ratio = current assets / current liabilities. Quick ratio = (cash and cash equivalents + short-term investments + receivables) / current liabilities", "Both ratios use the same denominator. The quick ratio measures how much can be covered without selling inventory."],
    ["How does an increase in operating working capital affect cash flow?", "ΔNOWC = closing NOWC − opening NOWC. Cash flow effect = −ΔNOWC", "In the simplified DCF exercise, NOWC is trade receivables plus inventories less trade payables. A rise from 20 to 27 absorbs 7 of cash."]
  ]],
  // Lectures 12, 14 and 17: DCF methods and exercise sessions.
  ["Discounted cash flow and cost of capital", [
    ["How do you get from EBIT to free cash flow to the firm?", "FCFF = EBIT × (1 − t) + D&A − ΔNOWC − net capex", "Apply the operating tax rate t, add back depreciation and amortisation, then deduct the increase in working capital and net capital expenditure."],
    ["How does the AFC exercise bridge FCFF to FCFE?", "FCFE = FCFF + (financial income − financial expenses) × (1 − t) + net new borrowing + net share capital raised − dividends", "Lecture 12 includes cash movements in share capital and dividends. Net new borrowing is debt issued less principal repaid."],
    ["What return do shareholders require under CAPM?", "ke = rf + levered beta × (market return − rf)", "With a risk-free rate of 3%, equity beta of 1.5 and a market risk premium of 4%, the cost of equity is 9%."],
    ["How do you adjust a peer’s equity beta for the target’s leverage?", "Unlevered beta = peer equity beta / [1 + (1 − peer tax rate) × peer D/E]. Target equity beta = unlevered beta × [1 + (1 − target tax rate) × target D/E]", "Unlever each peer using its own leverage and tax rate. Average the unlevered betas before applying the target’s leverage."],
    ["How do you combine the costs of debt and equity?", "WACC = ke × E/(D + E) + kd × (1 − t) × D/(D + E)", "E is equity, D is financial debt and kd is the pre-tax cost of debt. Use the weights specified in the exercise and apply the tax shield once."],
    ["Which cash flow goes into a growing perpetuity?", "TV(T) = cash flow in year T+1 / (k − g)", "Use the first flow beyond the explicit plan. The discount rate k must exceed perpetual growth g. Discount the terminal value back T years."],
    ["How do you turn forecast FCFF into enterprise value today?", "EV today = Σ [FCFF(t) / (1 + WACC)^t] + TV(T) / (1 + WACC)^T", "Sum the discounted flows from year 1 through T. For a direct equity valuation, discount FCFE and the equity terminal value at the cost of equity."]
  ]],
  // Lectures 15–16: relative valuation and comparable companies.
  ["Relative valuation", [
    ["What value does a peer EV/EBITDA multiple give you?", "Target EV = peer EV/EBITDA multiple × target EBITDA", "A 6× multiple applied to EBITDA of €10m gives an enterprise value of €60m."],
    ["How do you get from enterprise value to equity value?", "Equity value = enterprise value − net financial debt", "In the simplified bridge, enterprise value of 60 and net financial debt of 15 give equity value of 45."],
    ["What value does a peer P/E multiple give you?", "Equity value = peer P/E × target net earnings attributable to shareholders", "On a per-share basis, price equals P/E times earnings per share. A loss makes an earnings multiple difficult to interpret."]
  ]],
  // Lectures 18–19, transfer pricing and the control section of the exam collection.
  ["Budgeting and control", [
    ["How many units must the company produce?", "Production units = budgeted unit sales + desired closing finished goods − opening finished goods", "To sell 100 units and increase stock from 20 to 30, produce 110 units."],
    ["How much raw material must purchasing order?", "Purchases = units to produce × material usage per unit + desired closing materials inventory − opening materials inventory", "Express usage and inventories in the same physical unit, such as kilograms."],
    ["How much cash is available before new financing?", "Closing cash before financing = opening cash + expected receipts − scheduled payments", "A December sale collected in January enters January’s cash receipts."],
    ["How do you flex the cost budget to actual output?", "Flexible budget cost = budgeted fixed costs + standard variable cost per unit × actual units", "Compare with actual cost at the same volume. The fixed-cost assumption applies within the relevant activity range."],
    ["How do you allocate a corporate cost pool using a driver?", "Cost allocated to a business unit = pool cost × unit’s driver usage / total driver usage", "A business unit using 25% of support tickets receives €30k of a €120k pool."],
    ["What is the lowest transfer price the selling unit can accept?", "Minimum unit transfer price = incremental cost per unit + opportunity cost per unit", "Unused capacity with no alternative use has zero opportunity cost. At full capacity, include the contribution lost on displaced sales."]
  ]],
  // Lectures 24–25: non-financial indicators, dashboards and sustainability.
  ["KPIs and sustainability", [
    ["How do you calculate the on-time delivery rate?", "On-time delivery (%) = orders delivered on time / total orders shipped × 100", "For comparisons, use the same reporting period, promised deadline and definition of delivery across sites."],
    ["How do you measure emissions intensity per unit of output?", "Emissions intensity = tonnes of CO₂ equivalent / units of output", "If emissions rise by 10% and output rises by 25% within the same reporting boundary, intensity falls to 1.10 / 1.25 = 88% of its previous level."]
  ]]
];
