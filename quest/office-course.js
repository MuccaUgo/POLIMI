/* Later AFC lectures and exercise sessions. These files arrive at the existing
   analysis desk. Each question uses the desk's usual grading and feedback. */
(function (root) {
  "use strict";
  const study = root.OfficeStudy;
  const codex = root.OfficeCodex;

  // Per question: level, prompt, then four [answer, feedback] pairs (correct first).
  function topic(name, definitions, questions, inExam = true) {
    codex.TOPICS.push(name);
    for (const [term, definition] of definitions) codex.CODEX.push([name, term, definition]);
    for (const [level, question, ...answers] of questions) {
      study.MCQ.push([name, level, question, answers.map(([label, why], index) => [label, index === 0, why])]);
    }
    for (const level of [1, 2, 3]) {
      const draw = study.mcq(name, level);
      const makeJob = r => Object.assign(draw(r), { pattern: name, docKind: name });
      study.PLAN.fa[level].push(makeJob);
      if (inExam && level === 3) root.OfficeExam.FA3.push(makeJob);
    }
  }

  topic("Discounted cash flow", [
    ["FCFF and FCFE", "FCFF is cash available to debt and equity investors. FCFE is cash available to shareholders. Discount FCFF at WACC and FCFE at the cost of equity."],
    ["Terminal value", "At the end of year T, a growing perpetuity is worth flow in T+1 divided by (discount rate − growth), with growth below the discount rate. Discount this value back T years."]
  ], [
    [1, "The forecast gives FCFE. Which rate gives equity value directly?",
      ["Cost of equity", "The flow and required return both belong to shareholders."], ["WACC", "WACC discounts FCFF."], ["Cost of debt", "Lenders receive debt payments."], ["Revenue growth", "Growth projects flows forward."]],
    [2, "Receivables rise by €8k, with all other FCFF inputs unchanged. What happens to FCFF?",
      ["Falls by €8k", "The increase in operating working capital absorbs cash."], ["Rises by €8k", "Customers still owe the extra €8k."], ["Stays the same", "The change in receivables enters cash flow."], ["Falls by €16k", "Count the change once."]],
    [3, "The explicit plan ends in year 3. FCFF is €10m in year 3 and grows by 2% annually thereafter. Which flow goes in the terminal-value numerator?",
      ["€10.2m", "The first flow beyond the plan is year 4: 10 × 1.02."], ["€10m", "Year 3 is already in the explicit plan."], ["€0.2m", "That is only the increase."], ["€10.404m", "That is the year 5 flow."]]
  ]);

  topic("Cost of capital", [
    ["WACC", "Weight cost of equity and after-tax cost of debt by their shares of total capital. Use the financing weights specified in the exercise."],
    ["CAPM and beta", "Cost of equity = risk-free rate + equity beta × market risk premium. Unlever a peer's beta to remove financing risk, then relever it for the target."]
  ], [
    [1, "In WACC, which component is multiplied by (1 − tax rate) when interest is tax-deductible?",
      ["Pre-tax cost of debt", "Deductible interest reduces the effective cost of debt."], ["Cost of equity", "Shareholders' required return gets no interest tax shield."], ["Equity weight", "The weight measures the financing mix."], ["Market risk premium", "The premium measures market risk compensation."]],
    [2, "The risk-free rate is 3%, equity beta is 1.5 and the market risk premium is 4%. What is the cost of equity?",
      ["9%", "CAPM gives 3% + 1.5 × 4%."], ["6%", "Add the risk-free rate to the risk premium times beta."], ["7%", "This assumes a beta of one."], ["4.5%", "Beta multiplies the market risk premium."]],
    [3, "A peer and the target have different leverage. How do you adapt the peer's equity beta?",
      ["Unlever at the peer's D/E, then relever at the target's D/E", "This carries business risk across and applies the target's financing risk."], ["Use the peer's equity beta unchanged", "That retains the peer's leverage."], ["Unlever at the target's D/E first", "The observed beta reflects the peer's debt."], ["Use the peer's cost of debt as beta", "An interest rate and a risk sensitivity measure different things."]]
  ]);

  topic("Relative valuation", [
    ["Comparable companies", "Choose peers with similar business risk, growth and cash-flow drivers. Use consistent periods and accounting measures."],
    ["EV/EBITDA and P/E", "Applying EV/EBITDA to target EBITDA estimates enterprise value. Applying P/E to target net earnings estimates equity value."]
  ], [
    [1, "Which denominator goes with the market value of equity?",
      ["Net earnings attributable to shareholders", "P/E matches the shareholders' value with their earnings."], ["EBITDA", "EBITDA is before debt service."], ["EBIT", "Operating profit belongs to all capital providers."], ["FCFF", "FCFF is available to lenders and owners."]],
    [2, "A subscription business needs a peer. Which candidate gives the most informative comparison?",
      ["A subscription business with similar churn, growth and risk", "These features drive future cash flows and the multiple."], ["The closest firm by sales alone", "Size alone does not capture growth or risk."], ["The firm with the highest multiple", "A high multiple is not a comparability criterion."], ["Any firm listed on the same exchange", "Listing venue alone says little about operations."]],
    [3, "Peer EV/EBITDA is 6×. Target EBITDA is €10m and net financial debt is €15m. With no other adjustments, what is equity worth?",
      ["€45m", "Enterprise value is €60m. Subtract €15m of net debt."], ["€60m", "This is enterprise value."], ["€75m", "Net debt must be deducted."], ["€10m", "This is annual EBITDA."]]
  ]);

  topic("Master budget", [
    ["Production budget", "Required production = forecast sales + desired closing finished goods − opening finished goods, all in units."],
    ["Cash budget", "Schedule receipts and payments by due date. Closing cash before financing = opening cash + receipts − payments."],
    ["Flexible budget", "Restate the budget at actual volume using standard variable rates and budgeted fixed costs within the relevant range."]
  ], [
    [1, "Sales are budgeted at 100 units. Opening stock is 20 and desired closing stock is 30. How many units must be produced?",
      ["110", "Produce 100 for sales and 10 more to build stock."], ["90", "Stock is increasing."], ["100", "This would leave closing stock at 20."], ["130", "Opening stock already supplies 20 units."]],
    [1, "A December sale will be collected in January. When does its receipt enter the cash budget?",
      ["January", "Cash enters when the customer pays."], ["December", "That is when the sale is earned."], ["Both months", "One receipt enters once."], ["When the goods were purchased", "The supplier payment is a separate flow."]],
    [2, "Production needs 240 kg of materials. Opening stock is 50 kg and desired closing stock is 20 kg. How much should purchasing order?",
      ["210 kg", "Purchases = usage + closing stock − opening stock."], ["240 kg", "This ignores the stock drawdown."], ["270 kg", "A stock drawdown reduces purchases."], ["260 kg", "Deduct the materials already on hand."]],
    [3, "Actual output was below plan. Which comparison isolates spending and efficiency effects from the volume change?",
      ["Actual costs versus budget flexed to actual output", "Both amounts now refer to the same activity level."], ["Actual costs versus the original total budget", "That comparison still includes the volume effect."], ["Actual versus planned unit sales price", "This compares selling prices."], ["Last year's costs versus the original budget", "Neither figure measures current actual costs."]]
  ]);

  topic("Corporate costs", [
    ["Corporate cost allocation", "Assign a shared cost pool to business units using an explicit allocation base. A usage-based driver links the charge to consumption of the service."],
    ["Controllability", "Assess a manager on items they can influence. An allocated cost can affect unit profit even when the manager cannot control it."]
  ], [
    [1, "A shared help desk spends roughly the same time on each ticket. Which base best reflects each unit's use?",
      ["Tickets handled for the unit", "Ticket volume tracks the workload in this case."], ["Unit sales", "Sales may differ even with equal service use."], ["Unit profit", "Profit measures an outcome."], ["Equal shares regardless of use", "This ignores differences in workload."]],
    [2, "The corporate IT pool is €120k. A unit accounts for 25% of the driver. What is its allocated cost?",
      ["€30k", "€120k × 25% = €30k."], ["€90k", "That is the other units' share."], ["€120k", "This is the whole pool."], ["€480k", "Multiply by the share."]],
    [3, "A unit's profit falls solely because HQ changed the allocation base. What can you conclude about the manager?",
      ["Check controllable results before judging performance", "The reported charge can change with no change in operations."], ["The manager used more resources", "The driver rule alone changed."], ["The group spent more", "Reallocating a fixed pool preserves the group total."], ["The unit's sales fell", "The premise identifies the allocation as the sole change."]]
  ]);

  topic("Transfer pricing", [
    ["Transfer price", "The internal price on a sale between units affects each unit's margin. For a fixed internal quantity, the internal revenue and cost cancel at group level."],
    ["Opportunity cost of capacity", "When an internal order displaces external sales, include the contribution forgone. With idle capacity and no alternative use, this component is zero."]
  ], [
    [1, "Two units trade internally. At the same quantity and external prices, a higher transfer price does what before tax?",
      ["Shifts profit toward the selling unit", "Internal revenue rises for the seller and internal cost rises equally for the buyer."], ["Raises group profit", "The internal amounts cancel."], ["Raises buying-unit profit", "The buyer pays more."], ["Creates an external cash inflow", "The payment stays inside the group."]],
    [2, "An internal component uses €15 of incremental resources. Capacity is idle, fixed costs stay the same and a supplier asks €22. Which choice saves the group money?",
      ["Make internally, saving €7 per unit", "Compare €15 of extra group cost with the €22 external price."], ["Buy externally, saving €7 per unit", "The external price is higher."], ["Always buy if the transfer price exceeds €22", "The internal charge cancels at group level."], ["Both choices cost the same", "Their incremental costs differ."]],
    [3, "Making a component costs €15 extra and displaces €10 of external contribution per unit. A supplier asks €22. Which group cost should be compared with €22?",
      ["€25", "Internal cost includes €15 incremental cost plus €10 opportunity cost."], ["€15", "This leaves out the displaced contribution."], ["€10", "This leaves out the resources consumed."], ["€5", "Forgone contribution increases the cost of making internally."]]
  ]);

  topic("Dashboards and KPIs", [
    ["Leading and lagging indicators", "A leading indicator signals a driver of a future outcome. A lagging indicator records a result already achieved."],
    ["KPI definition", "Give each KPI a purpose, formula, scope, source, owner and reporting frequency so readers can compare it consistently."]
  ], [
    [1, "Which measure gives operations an early warning of late deliveries?",
      ["Orders due tomorrow that are still unpacked", "The team can act before the promised date."], ["Last month's late deliveries", "These deadlines have passed."], ["Refunds for missed deliveries last quarter", "These follow service failures."], ["Last year's delivery penalties", "Penalties record past outcomes."]],
    [2, "Complaints doubled while deliveries tripled. Which KPI tracks how often deliveries generate a complaint?",
      ["Complaints per 1,000 deliveries", "Normalising by deliveries accounts for the change in volume."], ["Total complaints", "Volume affects this count."], ["Deliveries per employee", "This measures productivity."], ["Revenue per complaint", "Prices and sales mix affect revenue."]],
    [3, "Two sites both report an on-time rate. One uses dispatch date, the other uses customer receipt. What comes first?",
      ["Agree the event, deadline and population being measured", "A shared definition makes the two rates comparable."], ["Rank the sites immediately", "The two rates measure different events."], ["Average the rates", "Averaging cannot align definitions."], ["Convert the percentages to decimals", "The numerical scale is already consistent."]]
  ]);

  topic("ESG reporting", [
    ["Double materiality", "Impact materiality looks at the firm's effects on people and the environment. Financial materiality looks at sustainability risks and opportunities for the firm. Either perspective can make a topic material."],
    ["Emissions intensity", "Divide emissions within the reporting boundary by a defined activity measure. Read intensity alongside absolute emissions."]
  ], [
    [1, "A plant harms a local river. Which materiality perspective starts from the harm to the ecosystem?",
      ["Impact materiality", "This perspective follows the company's outward impact."], ["Financial materiality only", "Financial materiality asks how the issue affects the company."], ["Liquidity analysis", "Liquidity concerns the capacity to pay."], ["Relative valuation", "Peer multiples estimate value."]],
    [2, "A sustainability topic has a material financial risk but no material outward impact in this assessment. Is it material under double materiality?",
      ["Yes, the financial perspective is sufficient", "A topic can qualify under either perspective."], ["Only if both perspectives qualify", "Double materiality takes their union."], ["Only after cash is paid", "Material risk can be forward-looking."], ["Only if it involves emissions", "The framework also covers social and governance topics."]],
    [3, "Emissions rose 10% while output rose 25%, using the same scope. What happened to emissions per unit?",
      ["They fell", "Intensity is multiplied by 1.10 / 1.25, which is below one."], ["They rose 10%", "That is the change in absolute emissions."], ["They rose 25%", "That is output growth."], ["They were unchanged", "The numerator and denominator grew at different rates."]]
  ], false);

  topic("AI for AFC", [
    ["Source verification", "Trace a generated figure to the report page. Check period, units, scope and formula, then reproduce the calculation before using it."],
    ["Evidence and interpretation", "A measured change supports an observation. A causal explanation requires additional evidence."]
  ], [
    [1, "An AI memo quotes operating profit. What is the first check?",
      ["Trace the number to the statement, period and units", "A verifiable figure has an identifiable source and scope."], ["Ask for a more confident answer", "Tone cannot verify a number."], ["Check the paragraph length", "Length gives no evidence about accuracy."], ["Round it to two decimals", "Rounding cannot fix a source mismatch."]],
    [2, "A model says inventories rose because demand collapsed. Only two inventory balances are provided. Which conclusion is supported?",
      ["Inventories rose. The cause needs more evidence.", "Two balances establish a change, while sales or operational data can help explain it."], ["Demand collapsed", "The balances alone cannot establish demand."], ["Production increased", "Production is another possible explanation."], ["The inventory is obsolete", "Obsolescence needs evidence about recoverability."]],
    [3, "A generated benchmark compares one company's EBIT margin with another's EBITDA margin. What should the analyst do?",
      ["Recalculate both margins using the same definition", "Comparable margins require the same numerator definition and revenue basis."], ["Accept them since both are percentages", "The numerators differ."], ["Convert both to euros", "Margins are ratios."], ["Average the reported margins", "An average preserves the mismatch."]]
  ], false);
})(typeof window !== "undefined" ? window : globalThis);
