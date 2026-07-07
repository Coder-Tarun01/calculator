import type { GuideContentBundle } from '../types'

export const businessTaxGuideContent: GuideContentBundle = {
  gst: {
    introduction: `Goods and Services Tax (GST) is the backbone of indirect taxation in India, and every business owner who sells products or services eventually runs into GST math. At first, GST looks simple: apply 5%, 12%, 18%, or 28%. In practice, confusion starts when you must switch between inclusive and exclusive pricing, separate CGST and SGST for intra-state sales, use IGST for inter-state invoices, and avoid errors that affect returns. This guide is written for founders, freelancers, shop owners, and finance teams who need day-to-day clarity.`,
    whatIs: `GST is a destination-based consumption tax that replaced multiple indirect taxes in India. In a typical invoice, GST is calculated on the taxable value and then added to the base amount. If your selling price is exclusive of GST, you add tax on top. If your selling price is inclusive, you reverse-calculate the taxable value first. For intra-state invoices, GST is split equally into CGST and SGST. For inter-state invoices, the full tax is charged as IGST.`,
    whyItMatters: `Correct GST calculation protects margin, compliance, and customer trust. Undercharging can reduce profitability because tax liability still exists. Overcharging creates customer disputes and accounting adjustments. Wrong tax extraction from inclusive prices causes mismatch between your books and GST portal values. Accurate GST math also helps when setting final prices, running offers, evaluating vendor bills, and reconciling monthly GSTR filings.`,
    whenToUse: `Use GST calculations whenever you prepare quotations, issue tax invoices, check purchase bills, analyze gross margins, or run pricing campaigns. It is especially useful when products move across slabs, when you give flat or percentage discounts, and when you maintain both B2B and B2C pricing. Accountants should also use the calculator while validating sales registers before filing returns.`,
    howItWorks: `The calculation flow is straightforward. For exclusive pricing, GST amount = taxable value x rate. Total invoice value = taxable value + GST amount. For inclusive pricing, taxable value = inclusive price / (1 + rate), and GST amount = inclusive price - taxable value. Once total GST is known, split equally into CGST and SGST for intra-state cases, or keep it fully as IGST for inter-state sales.`,
    steps: [
      'Choose whether your entered amount is GST exclusive or GST inclusive.',
      'Select the correct slab based on the product or service classification.',
      'Enter taxable value or gross value and calculate GST amount and final price.',
      'For intra-state invoices, split GST equally into CGST and SGST.',
      'For inter-state invoices, apply full GST as IGST and verify destination state details.',
      'Round values consistently as per your billing policy and accounting system.',
    ],
    realLifeExamples: [
      {
        title: 'Exclusive price billing at 18%',
        body: `A software agency bills INR 50,000 for monthly services plus 18% GST. GST is INR 9,000 and invoice total is INR 59,000. If client and vendor are in different states, the entire INR 9,000 appears as IGST. If in same state, it is split into CGST INR 4,500 and SGST INR 4,500.`,
      },
      {
        title: 'Inclusive MRP extraction at 12%',
        body: `A product is sold at an MRP of INR 1,120 inclusive of 12% GST. Taxable value = 1,120 / 1.12 = INR 1,000. GST amount is INR 120. This extraction is essential so revenue and tax are recorded separately in books and returns.`,
      },
    ],
    commonMistakes: [
      'Using the wrong GST slab because of incorrect product classification.',
      'Applying GST on already GST-inclusive value, effectively taxing twice.',
      'Ignoring discount sequence and calculating tax before valid discounts.',
      'Mixing up IGST versus CGST/SGST in inter-state and intra-state invoices.',
      'Rounding each line differently and creating invoice-level mismatch.',
    ],
    tips: [
      'Keep a category-wise slab master for your products and services.',
      'Always decide one pricing policy: inclusive-first or exclusive-first.',
      'Validate GST extraction from MRP during promotions and bundled offers.',
      'Use CalcStudio to check both tax amount and post-tax invoice total before final billing.',
      'Reconcile sales register totals with GST return values every month.',
    ],
    faqs: [
      {
        question: 'How do I calculate GST from an inclusive amount?',
        answer:
          'Divide the inclusive amount by (1 + GST rate) to get taxable value. Subtract taxable value from inclusive value to get GST amount.',
      },
      {
        question: 'When do I use IGST instead of CGST and SGST?',
        answer:
          'Use IGST for inter-state supply. Use CGST and SGST split for intra-state supply where seller and place of supply are in the same state.',
      },
      {
        question: 'Should discount be applied before GST?',
        answer:
          'Usually yes. Tax is generally charged on the net taxable value after eligible discount, depending on invoice structure and compliance rules.',
      },
      {
        question: 'Can small businesses still use GST calculators?',
        answer:
          'Yes. Even small firms benefit because accurate tax math prevents margin leakage and helps with return reconciliation.',
      },
    ],
    summary: `GST calculation in India becomes manageable when you separate taxable value from tax, choose the right slab, and correctly apply inclusive or exclusive logic. Build invoices around a repeatable process, and use CalcStudio checks to avoid filing and margin errors.`,
  },
  salary: {
    introduction: `Salary discussions in India often revolve around CTC, but what employees care about is in-hand pay. The gap between those two numbers creates confusion during job switches, appraisal cycles, and offer negotiation. A salary calculator helps decode how basic pay, HRA, allowances, PF, professional tax, and tax deduction together affect take-home salary.`,
    whatIs: `A salary calculation estimates monthly and annual net income after considering structure and deductions. In India, salary is usually presented as CTC, then broken into earning components and statutory deductions. In-hand pay is gross monthly earnings minus deductions such as employee PF contribution, professional tax (where applicable), and TDS based on tax regime.`,
    whyItMatters: `Understanding salary math helps both employees and employers. Employees can compare offers beyond headline CTC, plan rent and EMIs, and estimate savings rate. Employers can design compensation packages that are compliant, fair, and easy to explain. HR teams also reduce payroll disputes when structures are transparent.`,
    whenToUse: `Use salary calculations before accepting an offer, revising compensation, planning annual tax declarations, evaluating move-to-city decisions, and setting monthly budgets. Managers can use them while preparing increments. Founders can use them during hiring planning to estimate full payroll impact.`,
    howItWorks: `The flow starts with annual CTC. You allocate fixed and variable components, derive monthly gross, then subtract statutory and tax deductions. Net in-hand depends on tax regime selection, declared exemptions or deductions, and payroll policies. If HRA applies, exemption changes taxable income. If employee contributes to PF, take-home reduces now but retirement savings increase.`,
    steps: [
      'Enter annual CTC and split fixed versus variable components.',
      'Set basic salary, HRA, special allowance, and other recurring earnings.',
      'Enter employee-side deductions like PF and professional tax.',
      'Estimate annual tax based on chosen regime and divide as monthly TDS.',
      'Subtract all deductions from gross monthly salary to get in-hand pay.',
      'Review annual effective take-home and savings ratio before final decisions.',
    ],
    realLifeExamples: [
      {
        title: 'Offer comparison with same CTC',
        body: `Two offers both show INR 12 lakh CTC. Offer A has lower variable pay and better fixed structure, resulting in stable monthly in-hand. Offer B includes high annual bonus and larger employer benefits but lower monthly net. Salary math helps decide based on cash flow needs, not just headline CTC.`,
      },
      {
        title: 'City move with rent change',
        body: `An employee moving from Jaipur to Bengaluru sees rent jump significantly. By recalculating HRA impact and expected tax, they estimate new in-hand amount and check whether revised CTC still supports monthly goals.`,
      },
    ],
    commonMistakes: [
      'Assuming CTC equals annual net take-home.',
      'Ignoring variable pay uncertainty while budgeting fixed expenses.',
      'Missing professional tax, PF, or tax regime impact.',
      'Using outdated deduction assumptions during offer evaluation.',
      'Not recalculating after salary revisions or location changes.',
    ],
    tips: [
      'Always compare offers on monthly in-hand plus annual guaranteed pay.',
      'Track fixed and variable compensation separately in your budget.',
      'Revisit tax regime choice every financial year before payroll declarations.',
      'Use CalcStudio salary scenarios to test best-case and realistic outcomes.',
      'Keep a 3-6 month emergency buffer if variable pay is high.',
    ],
    faqs: [
      {
        question: 'Why is my in-hand lower than expected despite high CTC?',
        answer:
          'CTC includes components that may not be paid monthly in cash, such as employer contributions and variable pay. Statutory deductions and taxes further reduce in-hand.',
      },
      {
        question: 'Is PF deduction bad for take-home planning?',
        answer:
          'PF reduces current cash flow but builds long-term retirement savings. It should be viewed as forced saving rather than pure loss.',
      },
      {
        question: 'How often should I recalculate salary?',
        answer:
          'At minimum during offer acceptance, appraisal, tax declaration period, and whenever major personal expenses change.',
      },
      {
        question: 'Can I use salary calculators for freelance income?',
        answer:
          'Freelance income needs business expense and tax treatment logic, but salary-style cash-flow planning can still help as a baseline.',
      },
    ],
    summary: `Salary calculation converts CTC into decision-ready numbers like monthly in-hand, tax impact, and savings potential. Use a structured breakdown in CalcStudio to negotiate smarter, budget better, and avoid payroll surprises.`,
  },
  'profit-margin': {
    introduction: `Profit margin tells you how much of each rupee of sales is retained as profit after costs. Businesses can show high revenue but still struggle if margin is weak. Whether you sell products, subscriptions, or services, margin analysis is essential for sustainable growth.`,
    whatIs: `Profit margin is a percentage that compares profit with revenue. Gross margin focuses on direct costs such as raw material or delivery. Net margin includes all operating expenses, interest, and taxes. The higher the margin, the more efficient your pricing and cost control.`,
    whyItMatters: `Margin reveals business quality better than top-line revenue alone. It supports pricing decisions, discount limits, hiring pace, and expansion planning. Investors and lenders also monitor margin trends before funding decisions.`,
    whenToUse: `Use margin calculation while pricing products, reviewing monthly P&L, evaluating marketing campaigns, and comparing channels. It is critical during inflationary periods when input costs rise and when scaling operations.`,
    howItWorks: `First compute profit as revenue minus cost. Then divide profit by revenue and multiply by 100 to get margin percentage. For gross margin, use gross profit and net sales. For net margin, use profit after all expenses.`,
    steps: [
      'Collect accurate revenue and cost figures for the same period.',
      'Decide whether you need gross margin or net margin.',
      'Calculate profit by subtracting selected costs from revenue.',
      'Apply margin formula: (profit / revenue) x 100.',
      'Compare current margin with historical trend and target benchmark.',
      'Adjust price, cost, or product mix based on findings.',
    ],
    realLifeExamples: [
      {
        title: 'Ecommerce product line',
        body: `A seller records INR 8,00,000 monthly sales and INR 5,60,000 direct costs. Gross profit is INR 2,40,000 and gross margin is 30%. After ads and operations, net profit is INR 80,000, so net margin becomes 10%. Both numbers are needed for strategy.`,
      },
      {
        title: 'Service agency utilization',
        body: `An agency increases billable utilization and reduces rework. Revenue stays similar, but direct labor efficiency improves margin from 24% to 31%, creating room for hiring and better cash reserves.`,
      },
    ],
    commonMistakes: [
      'Confusing markup percentage with margin percentage.',
      'Calculating margin on gross sales without returns adjustment.',
      'Ignoring overhead while claiming healthy profitability.',
      'Comparing margins across mismatched time periods.',
      'Running deep discounts without checking margin floor.',
    ],
    tips: [
      'Track gross and net margin separately every month.',
      'Define a minimum acceptable margin per product category.',
      'Use contribution margin for campaign and channel analysis.',
      'Review pricing quarterly to reflect cost changes quickly.',
      'Use CalcStudio to run sensitivity checks before promotions.',
    ],
    faqs: [
      {
        question: 'What is a good profit margin?',
        answer:
          'It depends on industry and business model. Compare with peers and your own trend over time instead of one generic benchmark.',
      },
      {
        question: 'Is margin more important than revenue?',
        answer:
          'Both matter, but revenue growth without healthy margin can create unsustainable operations and cash stress.',
      },
      {
        question: 'How is margin different from markup?',
        answer:
          'Markup is based on cost, while margin is based on revenue. They are not interchangeable percentages.',
      },
      {
        question: 'Should I include taxes in net margin analysis?',
        answer:
          'For full profitability view, yes. For operational comparison, many teams also track pre-tax operating margin separately.',
      },
    ],
    summary: `Profit margin is the clearest signal of business efficiency and pricing quality. Measure it regularly, separate gross and net views, and use CalcStudio scenarios to protect profitability during growth.`,
  },
  discount: {
    introduction: `Discounting drives volume, but unmanaged discounts can quietly destroy profitability. Retailers, D2C brands, and service providers all need quick discount math to decide whether an offer is attractive to buyers and still financially safe for the business.`,
    whatIs: `A discount is the reduction from the original listed price, usually expressed as a percentage. Final selling price equals original price minus discount amount. Multiple discounts require sequential calculation, not simple addition.`,
    whyItMatters: `Correct discount calculation helps in campaign design, invoice accuracy, and margin protection. Shoppers can also verify whether an advertised deal is real. Businesses avoid over-discounting when they map discount percentage to minimum margin threshold.`,
    whenToUse: `Use discount calculations during festive sales, coupon campaigns, cash-back alternatives, liquidation, and bulk-order negotiation. Customers can use it while comparing online versus offline offers.`,
    howItWorks: `Discount amount = original price x discount rate. Selling price = original price - discount amount. For back-to-back offers, apply second discount on the already reduced price. Effective discount can then be calculated by comparing original and final price.`,
    steps: [
      'Enter original price of the product or service.',
      'Enter discount percentage or direct discount amount.',
      'Calculate discount value and resulting final price.',
      'If multiple offers exist, apply them sequentially and compute effective discount.',
      'Check post-discount margin before finalizing campaign.',
      'Validate invoice total after tax if applicable.',
    ],
    realLifeExamples: [
      {
        title: 'Single festive offer',
        body: `A shirt priced at INR 2,500 has a 30% discount. Discount amount is INR 750 and final price is INR 1,750. If buyer has a spending limit, this single calculation decides checkout quickly.`,
      },
      {
        title: 'Double discount confusion',
        body: `A store advertises 20% plus 10%. On INR 1,000, first cut gives INR 800, second cut gives INR 720. Effective discount is 28%, not 30%. This matters for campaign communication and customer trust.`,
      },
    ],
    commonMistakes: [
      'Adding sequential discount percentages directly.',
      'Forgetting to check margin after promotional discount.',
      'Comparing offers without including shipping or tax impact.',
      'Applying discount after tax when policy requires pre-tax discount.',
      'Using rounded values too early in multi-item carts.',
    ],
    tips: [
      'Set a product-level maximum discount cap linked to margin floor.',
      'Measure uplift in units and contribution, not only revenue.',
      'Communicate effective discount transparently in campaigns.',
      'Bundle products strategically instead of deep single-item cuts.',
      'Use CalcStudio to test discount ladders before launch.',
    ],
    faqs: [
      {
        question: 'How do I calculate sale price quickly?',
        answer:
          'Multiply original price by discount percentage to get discount amount, then subtract it from original price.',
      },
      {
        question: 'Why is 20% plus 10% not equal to 30%?',
        answer:
          'The second discount applies to the reduced price, so the base is smaller. Therefore effective discount is lower than simple addition.',
      },
      {
        question: 'Should discount be applied before tax?',
        answer:
          'Most invoice workflows apply discount to taxable value first, then compute tax on the reduced value.',
      },
      {
        question: 'How can businesses prevent discount abuse?',
        answer:
          'Use coupon controls, order thresholds, and SKU-level restrictions with clear campaign rules.',
      },
    ],
    summary: `Discount math is simple but easily misused in multi-offer scenarios. Apply discounts in sequence, protect margin thresholds, and validate final pricing with CalcStudio before publishing campaigns.`,
  },
  commission: {
    introduction: `Commission plans are widely used in sales, brokerage, affiliate, and channel partnerships. A transparent commission calculator helps teams trust payouts, compare plan structures, and avoid conflict at settlement time.`,
    whatIs: `Commission is performance-linked pay calculated as a fixed amount, a percentage of sales, or a tiered slab. Final payout may depend on gross sales, net collections, product category, and threshold rules.`,
    whyItMatters: `Commission directly affects motivation and cost of sales. If formulas are unclear, teams lose confidence and retention suffers. For businesses, correct commission design balances growth incentives with profitability.`,
    whenToUse: `Use commission calculations for monthly payroll, partner payouts, sales target reviews, and plan redesign. It is also useful during dispute resolution when payout assumptions differ between teams.`,
    howItWorks: `Start with eligible sales base. Apply agreed commission rule: flat, percentage, or tiered. In tiered models, each slab earns a different rate. Add bonuses if milestones are met. Deduct clawbacks or returns if policy requires.`,
    steps: [
      'Define eligible sales base: booked sales, billed value, or collections.',
      'Select commission structure: flat, percentage, or tiered.',
      'Apply slabs in order and calculate component-wise payout.',
      'Add performance bonuses tied to targets or strategic products.',
      'Adjust for returns, cancellations, or policy-defined reversals.',
      'Publish payout sheet with clear formula references.',
    ],
    realLifeExamples: [
      {
        title: 'Simple percentage payout',
        body: `A rep closes INR 12,00,000 sales with 3% commission. Payout is INR 36,000. If returns of INR 1,00,000 happen in same cycle and policy uses net sales, revised base is INR 11,00,000 and payout becomes INR 33,000.`,
      },
      {
        title: 'Tiered incentive plan',
        body: `A plan pays 2% up to INR 5,00,000, 4% for next INR 5,00,000, and 6% beyond INR 10,00,000. On INR 13,00,000 sales, payout is computed slab-wise and is significantly higher than a flat low-rate model, improving target push behavior.`,
      },
    ],
    commonMistakes: [
      'Not defining whether payout is based on billing or collections.',
      'Applying tier rate on entire sales instead of slab portions.',
      'Ignoring cancellations and delayed payment adjustments.',
      'Changing rules mid-cycle without written communication.',
      'Lack of audit trail for manual overrides.',
    ],
    tips: [
      'Document commission formulas in offer letters and policy docs.',
      'Prefer automated monthly calculation with exception logs.',
      'Use separate rates for strategic and low-margin products.',
      'Track payout-to-gross-margin ratio to protect economics.',
      'Use CalcStudio to compare plan variants before rollout.',
    ],
    faqs: [
      {
        question: 'Should commission be paid on gross sales or net collections?',
        answer:
          'It depends on policy. Collection-based plans reduce default risk, while billing-based plans reward faster deal closure.',
      },
      {
        question: 'How do tiered commissions work?',
        answer:
          'Each slab has its own rate. You apply rates to slab portions, then add results for total payout.',
      },
      {
        question: 'Can returns reduce commission later?',
        answer:
          'Yes, many plans include clawback rules where returned or cancelled sales reduce current or future payouts.',
      },
      {
        question: 'Why do reps prefer transparent calculators?',
        answer:
          'Clear visibility into payout drivers increases trust and helps reps plan activity around high-impact goals.',
      },
    ],
    summary: `Commission becomes fair and scalable when sales base, slabs, and adjustments are explicit. Use CalcStudio to model plans and generate accurate payouts that motivate teams without hurting margins.`,
  },
  'sales-tax': {
    introduction: `Sales tax style calculations are common across global billing contexts and legacy systems, and many businesses need a generic tax percentage workflow beyond specific GST rules. A sales tax calculator helps apply or extract tax quickly for invoices, POS bills, and procurement checks.`,
    whatIs: `Sales tax is a percentage charged on the sale value of goods or services. Depending on jurisdiction, listed prices may be tax exclusive or tax inclusive. Calculation requires clarity on the base amount and applicable rate.`,
    whyItMatters: `Accurate tax math prevents billing errors, customer disputes, and reporting issues. It also supports cross-border selling where tax treatment may vary by region. Teams handling multi-market operations benefit from a neutral tax workflow.`,
    whenToUse: `Use it while generating invoices, reconciling receipts, comparing vendor quotations, or checking tax on imported catalog prices. Finance teams also use it to validate system outputs during ERP migration.`,
    howItWorks: `For exclusive pricing, tax amount = base x rate and final amount = base + tax. For inclusive pricing, base = total / (1 + rate), tax = total - base. These formulas work for any percentage tax model.`,
    steps: [
      'Choose inclusive or exclusive input mode.',
      'Enter tax rate and transaction value.',
      'Calculate tax component and net or gross amount.',
      'Validate rounded totals against invoice or receipt policy.',
      'Repeat per line item if rates differ across products.',
      'Store tax split details if your system needs category mapping.',
    ],
    realLifeExamples: [
      {
        title: 'POS checkout with exclusive tax',
        body: `A product with base value INR 3,000 has 8% sales tax. Tax is INR 240 and customer pays INR 3,240. Staff can verify totals at billing counter instantly.`,
      },
      {
        title: 'Import catalog with inclusive tax',
        body: `A supplier sends tax-inclusive line price of INR 1,590 at 6% rate. Base becomes INR 1,500 and tax is INR 90. Procurement uses this to compare vendor base rates fairly.`,
      },
    ],
    commonMistakes: [
      'Treating inclusive totals as exclusive and adding tax again.',
      'Using one tax rate for mixed-category items incorrectly.',
      'Ignoring rounding policy differences across systems.',
      'Forgetting to update tax rates after regulation changes.',
      'Reconciling totals without line-level tax extraction.',
    ],
    tips: [
      'Store tax mode along with product pricing data.',
      'Validate each line before invoice-level aggregation.',
      'Create standard operating notes for inclusive versus exclusive entry.',
      'Maintain historical tax rates for old invoice checks.',
      'Use CalcStudio for quick reverse calculations from receipt totals.',
    ],
    faqs: [
      {
        question: 'How do I remove tax from a tax-inclusive amount?',
        answer:
          'Divide total by (1 + tax rate) to get base value, then subtract base from total to get tax component.',
      },
      {
        question: 'Can I use one tax rate for the full invoice?',
        answer:
          'Only if all items share the same applicable rate. Mixed categories require line-level calculations.',
      },
      {
        question: 'Why does my POS total differ by a few paise?',
        answer:
          'Differences usually come from rounding at line level versus invoice level. Follow one standard policy consistently.',
      },
      {
        question: 'Is this calculator useful outside India?',
        answer:
          'Yes. The percentage-based inclusive and exclusive logic is universal for most sales tax style systems.',
      },
    ],
    summary: `Sales tax calculations rely on clean inclusive or exclusive logic and disciplined rounding. A consistent process with CalcStudio helps teams bill correctly across products, channels, and geographies.`,
  },
  markup: {
    introduction: `Markup is one of the fastest ways to set selling price from cost, especially in retail, distribution, and service quoting. However, many teams confuse markup with margin and end up underpricing. A markup guide prevents that mistake and protects unit economics.`,
    whatIs: `Markup is the percentage added to cost to determine selling price. Formula: selling price = cost x (1 + markup rate). Markup is cost-based, whereas margin is revenue-based. A 25% markup does not equal 25% margin.`,
    whyItMatters: `Markup lets businesses price consistently, account for overhead, and maintain minimum profitability. It is useful when cost changes frequently and fast repricing is needed.`,
    whenToUse: `Use markup calculations for new product launches, vendor price changes, quotation building, channel pricing, and markdown planning from target shelf prices.`,
    howItWorks: `Start with landed cost per unit. Choose markup percentage based on category strategy. Multiply cost by (1 + markup) to get selling price. Then check resulting margin to ensure it aligns with business goals.`,
    steps: [
      'Calculate true landed cost including freight and handling.',
      'Select target markup rate for the product category.',
      'Compute selling price using cost-based markup formula.',
      'Convert output into margin percentage for profitability check.',
      'Stress-test price against competitor range and demand elasticity.',
      'Finalize rounded selling price and monitor sell-through.',
    ],
    realLifeExamples: [
      {
        title: 'Retail accessory pricing',
        body: `A product costs INR 400 landed. Business applies 50% markup, so selling price becomes INR 600. Resulting margin is 33.33%, not 50%. This conversion avoids false profitability assumptions.`,
      },
      {
        title: 'Service package quote',
        body: `A freelancer estimates project cost at INR 20,000 including time and tools. With 40% markup, quote is INR 28,000. They then validate whether market can absorb this price while preserving desired earnings.`,
      },
    ],
    commonMistakes: [
      'Using markup and margin as if they are same metric.',
      'Applying markup on incomplete cost without overhead components.',
      'Keeping fixed markup despite category demand differences.',
      'Forgetting competitor benchmark while setting price.',
      'Not revisiting markup after supplier rate changes.',
    ],
    tips: [
      'Maintain product-wise markup bands instead of one flat rate.',
      'Always compare resulting margin before publishing price.',
      'Include packaging and payment gateway costs in landed cost.',
      'Use dynamic repricing rules for volatile categories.',
      'Run CalcStudio what-if checks before bulk catalogue updates.',
    ],
    faqs: [
      {
        question: 'What is the difference between markup and margin?',
        answer:
          'Markup is percentage over cost, while margin is percentage of selling price. They produce different values for the same product.',
      },
      {
        question: 'How do I get selling price from cost?',
        answer:
          'Multiply cost by (1 + markup rate). Example: cost 1,000 and markup 30% gives selling price 1,300.',
      },
      {
        question: 'Can one markup rate work for all products?',
        answer:
          'Usually no. Different categories have different demand, competition, and return risk profiles.',
      },
      {
        question: 'Should I include tax in markup?',
        answer:
          'Markup is generally set on pre-tax cost and pre-tax selling price. Tax is typically added separately based on compliance needs.',
      },
    ],
    summary: `Markup is a practical pricing lever only when cost is complete and margin cross-check is mandatory. Use CalcStudio to convert markup into selling price and verify profitability before rollout.`,
  },
  hra: {
    introduction: `House Rent Allowance (HRA) is one of the most discussed components of salary planning in India because it can reduce taxable income significantly for eligible salaried employees. Yet many taxpayers either overestimate exemption or miss valid claims because they do not apply the three-rule method correctly.`,
    whatIs: `HRA exemption under Indian income tax is calculated as the least of three values: actual HRA received, rent paid minus 10% of salary, and 50% of salary for metro cities (or 40% for non-metro). Salary for this purpose typically includes basic plus dearness allowance where applicable. Any balance HRA becomes taxable.`,
    whyItMatters: `Correct HRA computation lowers tax outgo legally and improves monthly cash retention. For employees in high-rent cities, the difference can be meaningful. Payroll and tax filing accuracy also improves when exemption is computed with correct inputs and documents.`,
    whenToUse: `Use HRA calculation while submitting investment declarations, checking monthly payslips, planning tax regime comparison, and filing income tax returns. HR teams use it during payroll setup and year-end tax proofs validation.`,
    howItWorks: `Collect annual basic salary, annual HRA received, city type (metro or non-metro), and annual rent paid. Compute all three exemption limits and select the minimum. Subtract eligible exemption from HRA received to get taxable HRA. Ensure rent proof and landlord details are available as required.`,
    steps: [
      'Enter annual basic salary and dearness allowance if applicable.',
      'Enter total HRA received during the financial year.',
      'Enter annual rent paid and choose metro or non-metro city.',
      'Calculate three limits and pick the least as exempt HRA.',
      'Compute taxable HRA as received HRA minus exempt HRA.',
      'Keep rent receipts and PAN details where mandatory for compliance.',
    ],
    realLifeExamples: [
      {
        title: 'Metro city employee',
        body: `An employee in Mumbai receives annual HRA of INR 3,00,000, basic salary INR 6,00,000, and pays rent INR 3,60,000. Exemption is least of: INR 3,00,000; rent minus 10% of salary = INR 3,00,000; 50% of salary = INR 3,00,000. Full HRA is exempt in this case.`,
      },
      {
        title: 'Non-metro case with partial exemption',
        body: `Employee in Pune receives HRA INR 2,40,000, basic INR 7,20,000, rent INR 2,40,000. Limits are: actual INR 2,40,000; rent minus 10% salary = INR 1,68,000; 40% salary = INR 2,88,000. Exempt HRA is INR 1,68,000 and taxable HRA is INR 72,000.`,
      },
    ],
    commonMistakes: [
      'Claiming full HRA as exempt without applying least-of-three rule.',
      'Using monthly values inconsistently with annual calculations.',
      'Treating every city as metro for 50% limit.',
      'Forgetting to keep rent receipts and required landlord details.',
      'Not recalculating when rent or salary changes mid-year.',
    ],
    tips: [
      'Use annualized numbers for cleaner and accurate comparison.',
      'Recompute HRA exemption whenever salary structure changes.',
      'Keep digital copies of rent proofs for year-end filing.',
      'Check whether chosen tax regime allows claiming HRA benefit.',
      'Use CalcStudio before declaration submission to avoid payroll mismatch.',
    ],
    faqs: [
      {
        question: 'Can I claim HRA if I live in my own house?',
        answer:
          'Generally no, because HRA exemption requires actual rent payment for rented accommodation.',
      },
      {
        question: 'Who is considered metro for HRA?',
        answer:
          'For HRA exemption, metro cities are typically Delhi, Mumbai, Kolkata, and Chennai, where 50% salary limit applies.',
      },
      {
        question: 'Is full HRA always exempt?',
        answer:
          'No. Exemption is limited to the least of the three prescribed values under tax rules.',
      },
      {
        question: 'Do I need rent receipts for claiming HRA?',
        answer:
          'Yes, documentation is usually required by employer and may be needed during tax scrutiny.',
      },
    ],
    summary: `HRA exemption in India follows a strict least-of-three rule, not a flat deduction. Accurate inputs and proper proofs help maximize legal benefit; CalcStudio simplifies the calculation before declaration or filing.`,
  },
  tip: {
    introduction: `Tip calculation seems simple until you split a restaurant bill across multiple people with different ordering patterns. A tip calculator ensures fairness, speed, and fewer awkward moments during group payments.`,
    whatIs: `A tip is a voluntary payment added to the bill amount as appreciation for service. It is usually a percentage of pre-tax or post-tax bill depending on local custom and preference.`,
    whyItMatters: `Accurate tip and split calculations reduce payment confusion and prevent overcharging or underpaying. It is useful for groups, travel teams, and shared meals where settlement speed matters.`,
    whenToUse: `Use it for dining out, delivery appreciation, hotel services, salon visits, or any group expense where service-based gratuity is expected.`,
    howItWorks: `Enter bill amount, choose tip percentage, and optionally choose number of people. The calculator computes tip amount, total payable, and per-person share. Custom split can be used when participants contribute different amounts.`,
    steps: [
      'Enter base bill amount from the receipt.',
      'Select tip percentage based on service quality and local practice.',
      'Calculate tip value and new total amount.',
      'Enter number of people for equal split if needed.',
      'Use custom split if one member consumed significantly more.',
      'Round per-person amount to make UPI payments easy.',
    ],
    realLifeExamples: [
      {
        title: 'Equal group split',
        body: `A group has a bill of INR 3,200 and decides 10% tip. Tip is INR 320, total is INR 3,520. For four people, each pays INR 880. Quick math avoids long checkout delays.`,
      },
      {
        title: 'Custom contribution split',
        body: `In a team lunch, one person ordered premium items. Group still keeps 8% tip on full bill, but split is weighted by individual consumption. This keeps tipping fair without forcing equal payment on everyone.`,
      },
    ],
    commonMistakes: [
      'Applying tip on already tip-inclusive service charge bills.',
      'Forgetting whether tax is included before deciding tip base.',
      'Using equal split when group consumption is clearly uneven.',
      'Ignoring rounding and causing UPI transfer mismatch.',
      'Double-counting service charge and discretionary tip.',
    ],
    tips: [
      'Check receipt for service charge before adding extra tip.',
      'Agree tip percentage before split to avoid last-minute debate.',
      'Round per-person values for faster digital settlements.',
      'Use custom split mode for fairness in mixed-order groups.',
      'Keep tipping consistent with local norms and service quality.',
    ],
    faqs: [
      {
        question: 'Should tip be calculated before or after tax?',
        answer:
          'Both practices exist. Choose one approach consistently within the group and check local etiquette.',
      },
      {
        question: 'What if service charge is already included?',
        answer:
          'Then additional tip is optional. Many people add extra only for exceptional service.',
      },
      {
        question: 'How do I split bill fairly with different orders?',
        answer:
          'Use item-wise contribution first, then allocate tip proportionally or by mutual agreement.',
      },
      {
        question: 'What is a common tip range?',
        answer:
          'It varies by place and service type, but many people use a 5% to 15% range for dine-in service.',
      },
    ],
    summary: `Tip math is most useful when groups split bills and need fast, fair settlement. With CalcStudio you can calculate tip, total payable, and per-person share without confusion.`,
  },
  'employee-salary': {
    introduction: `Employee salary processing is not only a payroll task; it is a trust and compliance function. Teams need clarity on gross earnings, deductions, reimbursements, and net payout to avoid confusion in every pay cycle.`,
    whatIs: `Employee salary calculation converts attendance-linked earnings and fixed monthly components into net payable salary after statutory and policy deductions. It includes gross pay elements, deduction heads, and final transfer value.`,
    whyItMatters: `Accurate salary computation prevents employee grievances, supports legal compliance, and ensures books reflect true payroll cost. It also helps employees plan monthly commitments like rent, EMIs, and SIPs.`,
    whenToUse: `Use salary breakdown calculations for monthly payroll runs, final settlement, probation confirmation, overtime adjustments, and policy audits.`,
    howItWorks: `Start with gross components such as basic, HRA, allowances, and incentives. Add eligible earnings and subtract deductions like PF, professional tax, loan recovery, and TDS. Net payable is what gets credited after all adjustments.`,
    steps: [
      'List fixed salary components from appointment terms.',
      'Add monthly variable items like incentives or overtime.',
      'Adjust attendance or leave-without-pay where policy applies.',
      'Apply statutory and company deductions.',
      'Compute net payable and verify payslip totals.',
      'Publish transparent payslips with clear component labels.',
    ],
    realLifeExamples: [
      {
        title: 'Standard monthly payroll',
        body: `An employee has gross monthly salary of INR 75,000. After PF, professional tax, and TDS deductions totaling INR 11,200, net payable is INR 63,800. A structured payslip helps employee understand each deduction line.`,
      },
      {
        title: 'Leave without pay adjustment',
        body: `An employee with monthly gross INR 60,000 has two unpaid leave days in a 30-day month. Pro-rated gross reduces by INR 4,000 before deductions. Payroll recalculates statutory heads accordingly and issues final net value.`,
      },
    ],
    commonMistakes: [
      'Mixing CTC and payroll payable numbers in communication.',
      'Applying deductions before leave adjustment incorrectly.',
      'Using outdated tax declarations in TDS calculation.',
      'Not showing deduction basis clearly in payslip.',
      'Skipping reconciliation between payroll and bank transfer file.',
    ],
    tips: [
      'Standardize salary component definitions across departments.',
      'Lock payroll cut-off dates and communicate them early.',
      'Run exception checks for unusually high or low net pay.',
      'Provide payslip notes for one-time adjustments.',
      'Use CalcStudio previews before final payroll posting.',
    ],
    faqs: [
      {
        question: 'Why does net salary change month to month?',
        answer:
          'Changes can come from attendance adjustments, variable incentives, tax revisions, reimbursements, or deduction updates.',
      },
      {
        question: 'Is gross salary same as CTC?',
        answer:
          'No. CTC includes total cost to company, while gross salary is monthly earnings before deductions.',
      },
      {
        question: 'Can payroll errors be corrected next month?',
        answer:
          'Yes, but corrections should be documented clearly in payslip and payroll records to avoid confusion.',
      },
      {
        question: 'How can employees verify payslips quickly?',
        answer:
          'Check gross components, deduction heads, and final net transfer amount against policy and previous payslips.',
      },
    ],
    summary: `Employee salary calculation is a repeatable process: gross earnings, valid deductions, and transparent net payout. CalcStudio helps HR and finance teams run cleaner payroll with fewer disputes.`,
  },
  gratuity: {
    introduction: `Gratuity is an important long-service benefit for employees in India, yet many people discover its value only at resignation or retirement. Understanding gratuity early helps with career decisions, negotiation, and retirement planning.`,
    whatIs: `In India, gratuity is a statutory terminal benefit under the Payment of Gratuity Act for eligible employees, generally payable after completing at least five years of continuous service (with certain exceptions). A common formula for covered employees is: gratuity = last drawn basic + DA multiplied by 15/26 and then multiplied by years of service.`,
    whyItMatters: `Gratuity is often a meaningful lump sum that supports transition between jobs, emergency reserve, or retirement corpus. Correct calculation ensures employees receive rightful dues and employers remain compliant.`,
    whenToUse: `Use gratuity calculations when planning resignation timelines, evaluating offer terms, forecasting retirement corpus, or preparing full and final settlement.`,
    howItWorks: `Take last drawn basic salary plus dearness allowance, apply 15/26 factor representing 15 days wages for each completed year, and multiply by completed years of service. Some organizations use non-Act terms, so policy and eligibility must be checked before final interpretation.`,
    steps: [
      'Confirm eligibility based on service tenure and policy coverage.',
      'Take last drawn basic plus DA as applicable.',
      'Count completed years of service per applicable rules.',
      'Apply gratuity formula and compute tentative payable amount.',
      'Check statutory ceilings and employer policy limits.',
      'Use estimate for full and final settlement planning.',
    ],
    realLifeExamples: [
      {
        title: 'Employee with 8 years of service',
        body: `An employee has last drawn basic plus DA of INR 50,000 and completed 8 years. Estimated gratuity = 50,000 x 15/26 x 8 = approximately INR 2,30,769. This helps while planning job transition finances.`,
      },
      {
        title: 'Retirement corpus planning',
        body: `A long-tenure employee uses projected annual basic increments to estimate future gratuity value over the next 6 years. This projection helps align retirement savings targets and debt closure plans.`,
      },
    ],
    commonMistakes: [
      'Assuming gratuity is available without tenure eligibility checks.',
      'Using gross salary instead of basic plus DA in formula.',
      'Rounding service years incorrectly without policy reference.',
      'Ignoring statutory caps and organization-specific rules.',
      'Not cross-verifying full and final statement calculations.',
    ],
    tips: [
      'Track service tenure and salary progression year by year.',
      'Keep appointment and policy documents accessible for reference.',
      'Estimate gratuity before submitting resignation.',
      'Review tax implications of final payout with a professional.',
      'Use CalcStudio for quick scenario checks based on tenure changes.',
    ],
    faqs: [
      {
        question: 'Is gratuity mandatory in India?',
        answer:
          'For establishments covered by the Payment of Gratuity Act, eligible employees are generally entitled to gratuity as per law.',
      },
      {
        question: 'Which salary component is used for gratuity?',
        answer:
          'The standard formula typically uses last drawn basic salary plus dearness allowance, not full gross salary.',
      },
      {
        question: 'Can I get gratuity before five years?',
        answer:
          'In general, eligibility starts after five years of continuous service, with certain specific exceptions recognized under law.',
      },
      {
        question: 'Why should I estimate gratuity early?',
        answer:
          'Early estimates improve financial planning for job switches, retirement, and long-term savings decisions.',
      },
    ],
    summary: `Gratuity in India is a valuable long-service benefit and should be calculated carefully using eligibility, tenure, and basic-plus-DA inputs. CalcStudio helps employees and HR teams estimate payouts accurately.`,
  },
  breakeven: {
    introduction: `Break-even analysis answers one practical business question: how much do we need to sell before we stop losing money? It is a core planning tool for startups, manufacturers, and service firms launching new products or entering new markets.`,
    whatIs: `Break-even point is the sales level where total revenue equals total cost, resulting in zero profit and zero loss. It can be measured in units or in sales value. Key inputs are fixed costs, variable cost per unit, and selling price per unit.`,
    whyItMatters: `Break-even gives clarity on minimum viable sales volume, pricing pressure, and risk. It supports budgeting, hiring timing, and campaign planning. Investors often ask for this number to assess operating resilience.`,
    whenToUse: `Use break-even calculations while launching a product, opening a new store, revising prices, evaluating automation investment, or setting monthly sales targets.`,
    howItWorks: `Contribution per unit = selling price minus variable cost per unit. Break-even units = fixed cost divided by contribution per unit. Break-even revenue = break-even units multiplied by selling price. If contribution is low, break-even volume rises sharply.`,
    steps: [
      'List monthly or annual fixed costs such as rent and salaries.',
      'Estimate variable cost per unit including direct production expenses.',
      'Set expected selling price per unit.',
      'Calculate contribution per unit and confirm it is positive.',
      'Compute break-even units and break-even revenue.',
      'Run scenario analysis for price cuts and cost increases.',
    ],
    realLifeExamples: [
      {
        title: 'Cafe launch planning',
        body: `A cafe has fixed costs of INR 4,00,000 per month. Average selling price per order is INR 220 and variable cost is INR 120, so contribution is INR 100. Break-even units are 4,000 orders per month. Owners then plan footfall and marketing around this target.`,
      },
      {
        title: 'Manufacturing line decision',
        body: `A small manufacturer evaluates machinery upgrade that increases fixed cost but lowers variable cost per unit. New break-even volume is compared with projected demand to decide whether upgrade is financially sensible.`,
      },
    ],
    commonMistakes: [
      'Underestimating fixed costs by excluding hidden overheads.',
      'Using average variable cost without seasonal adjustment.',
      'Assuming selling price remains constant under competition pressure.',
      'Ignoring product mix in multi-SKU businesses.',
      'Treating break-even as one-time instead of recurring metric.',
    ],
    tips: [
      'Recalculate break-even whenever cost structure changes.',
      'Track contribution margin by product and channel.',
      'Use conservative demand assumptions in planning.',
      'Pair break-even with cash-flow runway analysis.',
      'Use CalcStudio what-if models for pricing and cost shocks.',
    ],
    faqs: [
      {
        question: 'What is the fastest way to reduce break-even volume?',
        answer:
          'Increase contribution per unit by raising price or reducing variable cost, and control fixed cost growth.',
      },
      {
        question: 'Can break-even be calculated for services?',
        answer:
          'Yes. Use billable unit economics, fixed operating costs, and average contribution per service engagement.',
      },
      {
        question: 'Is break-even enough for business planning?',
        answer:
          'It is a core starting point, but should be combined with cash flow, demand volatility, and risk analysis.',
      },
      {
        question: 'How often should I monitor break-even?',
        answer:
          'Monthly review is common for growing businesses, with immediate recalculation after major pricing or cost changes.',
      },
    ],
    summary: `Break-even analysis transforms cost and pricing assumptions into a concrete sales target. With CalcStudio, founders can stress-test scenarios and make better launch, pricing, and expansion decisions.`,
  },
}
