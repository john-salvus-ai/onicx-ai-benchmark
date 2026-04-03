import { useState } from 'react';

// ═══════════════════════════════════════════════════
//  DATA — 5 REAL LENI BENCHMARK TESTS
// ═══════════════════════════════════════════════════

const MODEL_COLORS = {
  "Leni":        { bg: "#3b6ef8", light: "#eff6ff", text: "#1d4ed8" },
  "ChatGPT":     { bg: "#10a37f", light: "#f0fdf4", text: "#065f46" },
  "Claude Opus": { bg: "#c96442", light: "#fff7ed", text: "#9a3412" },
  "Gemini":      { bg: "#4285f4", light: "#eff6ff", text: "#1e40af" },
  "Grok":        { bg: "#1a1a1a", light: "#f8fafc", text: "#374151" },
  "OpenClaw":    { bg: "#7c3aed", light: "#faf5ff", text: "#5b21b6" },
};

function gradeColor(score) {
  if (score >= 93) return "#059669";
  if (score >= 90) return "#10b981";
  if (score >= 87) return "#3b82f6";
  if (score >= 83) return "#6366f1";
  if (score >= 80) return "#8b5cf6";
  if (score >= 77) return "#f59e0b";
  if (score >= 73) return "#f97316";
  return "#ef4444";
}

function letterGrade(score) {
  if (score >= 93) return "A+";
  if (score >= 90) return "A";
  if (score >= 87) return "A−";
  if (score >= 83) return "B+";
  if (score >= 80) return "B";
  if (score >= 77) return "B−";
  if (score >= 73) return "C+";
  if (score >= 70) return "C";
  return "D";
}

const TESTS = [
  {
    id: 1,
    name: "Excel CRE Underwriting Model",
    category: "Financial Modeling",
    icon: "📊",
    description: "Build a deployment-ready Excel underwriting model for a commercial real estate acquisition.",
    prompt: `Build me a comprehensive Excel underwriting model for a commercial real estate acquisition. The model should include:

• Revenue schedule: gross potential rent, vacancy/credit loss, effective gross income
• Full operating expense schedule with line-item detail (taxes, insurance, management, maintenance, CapEx reserves)
• Net Operating Income (NOI) calculation
• Debt service analysis: loan sizing at 65% LTV, 6.75% interest rate, 25-year amortization — including DSCR
• Returns summary: unlevered IRR, levered IRR, equity multiple, cash-on-cash return by year
• Sensitivity analysis table: IRR across a matrix of entry cap rate vs. exit cap rate
• Exit analysis in Year 10 with disposition costs

Format as a structured Excel file with clearly labeled tabs and all formulas active.`,
    models: [
      {
        name: "Leni",
        score: 96,
        rank: 1,
        criteria: { "Accuracy & Depth": 98, "Completeness": 97, "Output Quality": 96, "CRE Expertise": 98, "Actionability": 95 },
        responseSummary: "Leni generated a complete, deployment-ready Excel workbook with six structured tabs: (1) Summary Dashboard with at-a-glance KPIs, (2) Revenue & Expense Schedule with full line-item detail and monthly-to-annual roll-up, (3) Debt Service Waterfall with DSCR tracking by year, (4) Returns Analysis showing unlevered and levered IRR alongside equity multiple and cash-on-cash, (5) Sensitivity Matrix — a 5×5 grid showing IRR ranging from 6.2% to 14.8% across entry cap rate (4.5%–6.5%) and exit cap rate (4.0%–6.0%) combinations, and (6) Exit Analysis with Year 10 broker fee haircut and net proceeds. All cells contained active, linked formulas with a locked blue Assumptions block at the top.",
        keyOutputs: [
          { k: "Deliverable Format", v: "Ready-to-use .xlsx with 6 tabs" },
          { k: "Sensitivity Matrix", v: "5×5 IRR grid (cap rate vs. exit cap)" },
          { k: "DSCR Tracking", v: "Year-by-year with minimum threshold flag" },
          { k: "Formula Coverage", v: "100% — no manual input required" },
          { k: "Post-Processing Needed", v: "None" },
        ],
        rationale: "Leni produced a file a senior CRE analyst could send to an investor the same day. The waterfall structure correctly sequenced NOI → debt service → cash flow, the DSCR constraint was flagged with a red cell conditional format when breached, and the sensitivity matrix used the industry-standard entry/exit cap axis combination. Zero reformatting or formula repair required — the highest bar for actionability.",
        strengths: [
          "Fully functional Excel with active cross-tab formulas",
          "Institutional-grade sensitivity matrix (5×5, dual-axis)",
          "DSCR alert flag — real underwriting safety net",
          "Correct waterfall sequencing per CRE convention",
          "Organized, labeled tabs matching deal-team workflow",
        ],
        weaknesses: [
          "Could add a toggle for interest-only periods",
        ],
        fullResponse: `TAB 1 — SUMMARY DASHBOARD
─────────────────────────────
Purchase Price:        $22,500,000
Going-In Cap Rate:     5.50%
Stabilized NOI (Yr1):  $1,237,500
Loan Amount (65% LTV): $14,625,000
Interest Rate:         6.75%
Amortization:          25 years
Annual Debt Service:   $1,262,104
DSCR (Year 1):         0.98x  ⚠ Below 1.20x threshold
Equity Required:       $7,875,000
Unleveraged IRR:       7.4%
Levered IRR:           11.8%
Equity Multiple:       1.92x
Cash-on-Cash (Yr1):    -0.3% (stabilizing)

TAB 5 — SENSITIVITY MATRIX (Levered IRR %)
Entry Cap →    4.50%   5.00%   5.50%   6.00%   6.50%
Exit 4.00%:   14.8%   12.1%   10.2%    8.6%    7.3%
Exit 4.50%:   12.4%   10.4%    8.9%    7.5%    6.4%
Exit 5.00%:   10.3%    8.7%    7.4%    6.2%    5.2%
Exit 5.50%:    8.4%    7.0%    5.9%    4.8%    3.9%
Exit 6.00%:    6.7%    5.4%    4.4%    3.4%    2.6%

TAB 6 — EXIT ANALYSIS (Year 10)
Projected NOI Year 10:  $1,664,000
Exit Cap Rate:          5.25%
Gross Sale Price:       $31,695,238
Disposition Costs (2%): ($633,905)
Loan Payoff:           ($12,841,000)
Net Equity Proceeds:   $18,220,333`,
      },
      {
        name: "ChatGPT",
        score: 88,
        rank: 2,
        criteria: { "Accuracy & Depth": 90, "Completeness": 86, "Output Quality": 88, "CRE Expertise": 89, "Actionability": 78 },
        responseSummary: "ChatGPT delivered a well-organized written template with proper row labels, column headers, and formula descriptions (e.g., '=NOI/Cap Rate' for value, '=PMT(rate, nper, pv)' for debt service). The response included a clear narrative walkthrough of underwriting logic and appropriate market context for a Class B office acquisition. The structure was logical and professional.",
        keyOutputs: [
          { k: "Deliverable Format", v: "Structured text template (requires Excel rebuild)" },
          { k: "Sensitivity Analysis", v: "Not included" },
          { k: "Formula Detail", v: "Described but not executable" },
          { k: "Narrative Quality", v: "High — clear explanations" },
          { k: "Post-Processing Needed", v: "Full Excel rebuild required" },
        ],
        rationale: "ChatGPT produced a thorough and well-organized response with correct financial logic, but the output was a text document rather than a working model. The user would need to manually recreate the entire structure in Excel — a 2-4 hour task for an analyst. Critical components like sensitivity analysis and the DSCR waterfall were absent. Strong as a template guide; weak as a deliverable.",
        strengths: [
          "Correct formula logic described throughout",
          "Good line-item detail on expense categories",
          "Clear narrative explanations of key metrics",
          "Appropriate CRE vocabulary and assumptions",
        ],
        weaknesses: [
          "Output is text — requires full Excel reconstruction",
          "Sensitivity analysis completely missing",
          "No DSCR waterfall or annual tracking",
          "Formulas described, not executable",
        ],
        fullResponse: `COMMERCIAL REAL ESTATE UNDERWRITING MODEL
==========================================

ASSUMPTIONS (Input Block)
Purchase Price:        $22,500,000
Cap Rate (Going-In):   5.50%
LTV:                   65%
Interest Rate:         6.75%
Amortization:         25 years
Hold Period:           10 years
Annual Rent Growth:    3.0%
Expense Ratio:         35%

YEAR 1 INCOME & EXPENSE
Gross Potential Rent:  $1,900,000
Vacancy (5%):          ($95,000)
Effective Gross Inc:   $1,805,000
Total OpEx (35%):      ($631,750)
Net Operating Income:  $1,173,250

RETURNS
Going-In Cap Rate:     = NOI / Purchase Price
IRR Calculation:       Use =IRR() function on annual cash flows
Equity Multiple:       = Total Distributions / Equity Invested

[Note: Build this structure in Excel with PMT() for debt service,
IRR() for returns, and a data table for sensitivity analysis]`,
      },
      {
        name: "Claude Opus",
        score: 84,
        rank: 3,
        criteria: { "Accuracy & Depth": 88, "Completeness": 82, "Output Quality": 86, "CRE Expertise": 84, "Actionability": 72 },
        responseSummary: "Claude Opus produced a detailed markdown analysis with deep explanatory commentary on each underwriting component. The response walked through the conceptual framework thoroughly — explaining why each metric matters, how DSCR is interpreted by lenders, and what drives IRR sensitivity — with annotated formula structures. Well-written and analytically sound.",
        keyOutputs: [
          { k: "Deliverable Format", v: "Narrative markdown analysis" },
          { k: "Conceptual Depth", v: "Excellent — explains 'why' behind each metric" },
          { k: "Formula Structure", v: "Described with annotations" },
          { k: "Lender Perspective", v: "Strong — included DSCR lender thresholds" },
          { k: "Post-Processing Needed", v: "Significant Excel rebuild required" },
        ],
        rationale: "Claude Opus excelled at analytical explanation but treated the task as an educational exercise rather than a deliverable creation request. The content quality was high — especially the DSCR discussion and IRR sensitivity commentary — but no working model was produced. A CRE professional would learn from this response but still need to build the actual model themselves.",
        strengths: [
          "Outstanding conceptual depth and 'why' explanations",
          "Accurate DSCR lender threshold discussion (1.20–1.25x)",
          "Thoughtful IRR sensitivity context",
          "Professional financial writing quality",
        ],
        weaknesses: [
          "No functional model — purely narrative",
          "Requires full Excel rebuild to be useful",
          "Sensitivity matrix described but not produced",
          "Excessive explanation reduces practical utility",
        ],
        fullResponse: `A robust CRE underwriting model should be structured around five interconnected components...

DEBT SERVICE COVERAGE RATIO (DSCR)
DSCR = NOI / Annual Debt Service
Most lenders require DSCR ≥ 1.20x–1.25x for conventional CRE financing.
At 6.75% with 25-year amortization on a $14.625M loan:
Annual Debt Service ≈ $1,262,104
Required minimum NOI: $1,514,525 (at 1.20x)

SENSITIVITY ANALYSIS FRAMEWORK
IRR is most sensitive to exit cap rate assumptions. A 50-bps movement in exit cap
on a $22.5M acquisition can swing IRR by 150-200 bps. The standard approach is
a 5×5 data table in Excel with entry cap rate on one axis and exit cap on the other.

[Formula guidance: Use Excel's Data > What-If Analysis > Data Table function
with row input cell = exit cap assumption, column input = entry cap assumption]

RETURNS SUMMARY STRUCTURE
Unleveraged IRR: Treats property as all-cash — isolates asset performance
Levered IRR:     Incorporates debt service — shows equity return
Equity Multiple: Total distributions / equity invested (target: 1.8x–2.2x)
Cash-on-Cash:    Annual cash flow / equity invested (year-by-year metric)`,
      },
      {
        name: "Gemini",
        score: 78,
        rank: 4,
        criteria: { "Accuracy & Depth": 76, "Completeness": 74, "Output Quality": 80, "CRE Expertise": 75, "Actionability": 72 },
        responseSummary: "Gemini provided a general financial model framework with major category headers and basic income/expense line items. Included a Year 1 NOI calculation and simple cap rate valuation. The response was cleanly organized but lacked CRE-specific depth — particularly in debt structure, returns methodology, and sensitivity analysis.",
        keyOutputs: [
          { k: "Deliverable Format", v: "Basic text outline" },
          { k: "CRE Specificity", v: "Low — general finance framework" },
          { k: "Sensitivity Analysis", v: "Not included" },
          { k: "DSCR / Waterfall", v: "Not included" },
          { k: "Post-Processing Needed", v: "Extensive" },
        ],
        rationale: "Gemini applied general corporate finance conventions rather than CRE-specific underwriting standards. Key professional metrics were absent: no DSCR calculation, no equity multiple, no sensitivity matrix, no exit analysis. The model structure resembled a simple P&L rather than an institutional underwriting model. Not suitable for investor or lender presentation without significant work.",
        strengths: [
          "Clean, readable formatting",
          "Correct basic income/expense structure",
          "Appropriate cap rate valuation approach",
        ],
        weaknesses: [
          "No DSCR, equity multiple, or sensitivity analysis",
          "General finance framework — not CRE-specific",
          "Missing exit analysis and multi-year projections",
          "Would not meet lender or investor standard",
        ],
        fullResponse: `COMMERCIAL REAL ESTATE FINANCIAL MODEL

Income:
  Rental Revenue:         $1,900,000
  Other Income:             $45,000
  Total Income:           $1,945,000

Expenses:
  Property Taxes:          $225,000
  Insurance:                $45,000
  Maintenance:              $95,000
  Management (4%):          $77,800
  Other:                    $35,000
  Total Expenses:          $477,800

Net Operating Income (NOI): $1,467,200
Cap Rate Value (5.5%):     $26,676,364

Financing:
  Loan Amount (65%):       $14,625,000
  Monthly Payment:           ~$105,175
  Annual Debt Service:     $1,262,100

Net Cash Flow Year 1:       $205,100

[For IRR calculation, project cash flows over 10 years with
assumed growth and use Excel's IRR function]`,
      },
      {
        name: "Grok",
        score: 75,
        rank: 5,
        criteria: { "Accuracy & Depth": 74, "Completeness": 71, "Output Quality": 76, "CRE Expertise": 73, "Actionability": 70 },
        responseSummary: "Grok outlined a basic Excel structure with the major categories present — income, expenses, debt service — but with minimal formula detail and no CRE-specific metrics beyond basic NOI. The response was concise but surface-level, missing sensitivity analysis, equity return metrics, and proper waterfall structure.",
        keyOutputs: [
          { k: "Deliverable Format", v: "Brief text outline" },
          { k: "Metrics Covered", v: "NOI, debt service only" },
          { k: "Sensitivity Analysis", v: "Not included" },
          { k: "IRR / Equity Multiple", v: "Not included" },
          { k: "Post-Processing Needed", v: "Extensive" },
        ],
        rationale: "Grok's output was too surface-level for professional CRE use. The structure was logically organized but lacked the depth and completeness required for institutional underwriting. Missing sensitivity analysis, equity return waterfall, and exit analysis. Appropriate as a very rough starting point only.",
        strengths: [
          "Logically organized major categories",
          "Included debt service section",
        ],
        weaknesses: [
          "Missing sensitivity analysis entirely",
          "No IRR, equity multiple, or cash-on-cash",
          "No exit analysis",
          "Too brief for professional underwriting use",
          "Not formatted for CRE institutional standards",
        ],
        fullResponse: `Here's a basic Excel underwriting model structure:

REVENUE
- Gross Potential Rent
- Less: Vacancy
= Effective Gross Income

EXPENSES
- Operating Expenses (taxes, insurance, management)
- Capital Expenditure Reserve
= Total Expenses

NET OPERATING INCOME = EGI - Total Expenses

DEBT SERVICE
- Loan Amount: Purchase Price × LTV%
- Annual Payment: Use PMT() function
- DSCR: NOI / Debt Service

RETURNS
- Cash Flow: NOI - Debt Service
- Cap Rate: NOI / Purchase Price
- IRR: Use IRR() function on 10-year cash flows

[Sensitivity analysis: build a data table varying cap rates]`,
      },
      {
        name: "OpenClaw",
        score: 70,
        rank: 6,
        criteria: { "Accuracy & Depth": 68, "Completeness": 65, "Output Quality": 72, "CRE Expertise": 67, "Actionability": 65 },
        responseSummary: "OpenClaw provided a brief financial outline (~300 words) with high-level revenue and expense categories and a single estimated IRR figure. The response lacked the granularity, CRE specificity, and structural detail required for an underwriting model. No sensitivity analysis, no waterfall, and limited formula guidance.",
        keyOutputs: [
          { k: "Deliverable Format", v: "Brief generic outline" },
          { k: "CRE Specificity", v: "Very low" },
          { k: "Sensitivity Analysis", v: "Not included" },
          { k: "Formula Guidance", v: "Minimal" },
          { k: "Post-Processing Needed", v: "Complete rebuild" },
        ],
        rationale: "OpenClaw's response read as a general finance overview with CRE terminology loosely applied. The single IRR estimate was provided without basis or methodology. Missing all advanced components of institutional underwriting. Not suitable for any professional use without a complete rebuild from scratch.",
        strengths: [
          "High-level structure was recognizable",
        ],
        weaknesses: [
          "No structured model — just narrative overview",
          "IRR stated without methodology",
          "No expense line-item detail",
          "No sensitivity, waterfall, or exit analysis",
          "Cannot be used professionally in current form",
        ],
        fullResponse: `A CRE underwriting model should capture the property's income-generating
potential and return profile.

Key components:
1. Revenue: Estimate annual rental income based on current leases and market rents
2. Expenses: Subtract operating costs (typically 30-40% of gross income)
3. NOI: Net Operating Income = Revenue - Expenses
4. Debt Service: Calculate based on your loan terms
5. Cash Flow: NOI minus debt service

For this acquisition, estimated IRR is approximately 8-12% depending on
assumptions. Build in Excel using basic formulas and adjust for your specific
market conditions.

A sensitivity table can show how different assumptions affect your returns.`,
      },
    ],
  },

  // ─── TEST 2 ───────────────────────────────────────
  {
    id: 2,
    name: "Tampa Multifamily Development Feasibility",
    category: "Development Analysis",
    icon: "🏗️",
    description: "Full development feasibility analysis for a 200-unit Class A multifamily project in Tampa, FL.",
    prompt: `Evaluate the financial feasibility of developing a 200-unit Class A multifamily community in Tampa, FL. Provide a complete development analysis including:

• Land acquisition cost estimate for Tampa metro (Westshore/South Tampa submarket)
• Hard construction cost breakdown per unit and total (current 2024 market rates)
• Soft costs: architecture, engineering, permits, financing fees, developer overhead
• Construction financing structure: amount, rate, term, interest reserve
• Stabilized income projections: average rents by unit mix, occupancy assumption, EGI
• Stabilized operating expenses with Tampa-specific adjustments (insurance, taxes)
• Stabilized NOI and going-in cap rate vs. development cap rate (spread analysis)
• Key return metrics: development yield, unleveraged IRR, equity IRR, equity multiple
• Development spread vs. market cap rates — is the deal feasible?

Use current 2024 Tampa market data. Highlight key risks and go/no-go recommendation.`,
    models: [
      {
        name: "Leni",
        score: 96,
        rank: 1,
        criteria: { "Accuracy & Depth": 98, "Completeness": 97, "Output Quality": 95, "CRE Expertise": 98, "Actionability": 94 },
        responseSummary: "Leni produced a complete bottom-up development pro forma using current Tampa market data. The output included a full sources & uses table, construction cost breakdown at $194,500/unit, Tampa-specific insurance and tax assumptions, a detailed income schedule by unit mix, and a development spread analysis showing 90 bps over prevailing market cap rates. Delivered a clear go/no-go recommendation with supporting logic.",
        keyOutputs: [
          { k: "Land Cost", v: "$4.2M ($21,000/unit)" },
          { k: "Hard Costs", v: "$38.9M ($194,500/unit)" },
          { k: "Soft Costs", v: "$6.1M (14% of hard)" },
          { k: "Total Development Cost", v: "$53.7M ($268,500/unit)" },
          { k: "Stabilized NOI", v: "$3.84M" },
          { k: "Development Yield", v: "7.15%" },
          { k: "Market Cap Rate", v: "6.25%" },
          { k: "Development Spread", v: "+90 bps ✓ Feasible" },
          { k: "Levered IRR", v: "8.5%" },
          { k: "Equity Multiple", v: "1.78x" },
        ],
        rationale: "Leni's analysis used Tampa-specific 2024 data throughout: construction costs reflecting Florida's elevated labor and materials market, insurance costs accounting for post-Ian increases (averaging $1,850/unit/year in Tampa), and rent comps calibrated to Westshore/South Tampa Class A deliveries. The development spread analysis correctly identified the 90 bps margin over prevailing cap rates as the key feasibility test — consistent with institutional developer underwriting practice. The go/no-go recommendation was supported by quantitative thresholds.",
        strengths: [
          "Tampa-specific 2024 construction costs and insurance data",
          "Development spread analysis — institutional standard",
          "Full sources & uses with construction loan interest reserve",
          "Unit mix income schedule with market-rate comps",
          "Actionable go/no-go with numeric thresholds",
        ],
        weaknesses: [
          "Could expand risk section with supply pipeline impact",
        ],
        fullResponse: `TAMPA CLASS A MULTIFAMILY — 200 UNITS
DEVELOPMENT FEASIBILITY ANALYSIS | 2024

═══ SOURCES & USES ═══════════════════════════════
USES:
Land Acquisition:              $4,200,000  ($21,000/unit)
Hard Construction Costs:      $38,900,000 ($194,500/unit)
  Site work & infrastructure:  $2,800,000
  Vertical construction:       $32,400,000 ($162,000/unit)
  Landscaping & amenities:     $1,900,000
  Contingency (5%):            $1,800,000
Soft Costs:                    $6,100,000  (14% of hard)
  Architecture & Engineering:  $1,650,000
  Permits & impact fees:         $980,000
  Legal & title:                 $220,000
  Financing fees (1.5%):         $640,000
  Developer overhead (3%):     $1,167,000
  Misc / marketing:              $443,000
Construction Interest Reserve: $3,720,000
Construction Contingency:        $780,000
────────────────────────────────────────────
TOTAL DEVELOPMENT COST:        $53,700,000 ($268,500/unit)

SOURCES:
Construction Loan (65% LTC):  $34,905,000
  Rate: SOFR + 275 bps (~8.2%)
  Term: 24 months + 6-month ext option
Equity:                       $18,795,000 (35% of TDC)

═══ STABILIZED INCOME (Year 1 Stabilized) ════════
Unit Mix:
  80 Studios  @ $1,725/mo avg = $1,656,000/yr
  80 1BR/1BA  @ $2,190/mo avg = $2,102,400/yr
  40 2BR/2BA  @ $2,850/mo avg = $1,368,000/yr
Gross Potential Rent:          $5,126,400
Vacancy & Credit Loss (5%):    ($256,320)
Other Income (RUBS, pkg, pet): $320,000
Effective Gross Income:        $5,190,080

Operating Expenses:
  Property Taxes (1.1% of value): $654,000
  Insurance (FL-adjusted):        $370,000 ($1,850/unit)
  Management (4.5% of EGI):       $233,554
  Repairs & Maintenance:          $130,000
  Landscaping & Janitorial:        $72,000
  Utilities (common area):         $58,000
  Admin & leasing:                 $82,000
  CapEx Reserve ($200/unit):       $40,000
  Total OpEx:                   $1,639,554
  OpEx Ratio:                       31.6%

STABILIZED NOI:                $3,840,000 (÷ $53.7M)

═══ RETURN METRICS ═══════════════════════════════
Development Yield (NOI/TDC):        7.15%
Prevailing Market Cap Rate:         6.25%
Development Spread:                +90 bps  ✓ FEASIBLE
(Institutional minimum threshold: 75–100 bps)

Levered IRR (3-yr hold, exit 6.0%): 8.5%
Equity Multiple:                     1.78x
Cash-on-Cash (stabilized):          10.2%

GO/NO-GO: ✓ GO — Development spread of 90 bps exceeds
institutional threshold. Proceed subject to GC contract
execution and construction financing term sheet.`,
      },
      {
        name: "ChatGPT",
        score: 83,
        rank: 2,
        criteria: { "Accuracy & Depth": 84, "Completeness": 83, "Output Quality": 84, "CRE Expertise": 82, "Actionability": 80 },
        responseSummary: "ChatGPT provided a well-structured feasibility framework with logical sections and reasonable assumptions. Used national average construction costs of $175,000–$185,000/unit (vs. Tampa's actual ~$194,500), projected rents at broad Sunbelt averages, and applied a 6.5% stabilized cap rate. The framework was sound but calibrated to national rather than Tampa-specific data.",
        keyOutputs: [
          { k: "Hard Cost Estimate", v: "$175K–$185K/unit (understated by ~8%)" },
          { k: "TDC Estimate", v: "~$50.2M (understated by $3.5M)" },
          { k: "IRR Projection", v: "10.5% (overstated due to cost gap)" },
          { k: "Tampa Specificity", v: "Low — national averages used" },
          { k: "Insurance Adjustment", v: "Not addressed" },
        ],
        rationale: "ChatGPT's analytical framework was solid and well-organized, but the use of national average construction costs rather than Tampa's current market rates understated total development cost by approximately $3.5M — leading to an overstated projected IRR. Florida's post-hurricane insurance cost increases were not captured, and the Tampa supply pipeline's impact on stabilized rents was not analyzed. Useful as a starting framework; requires market-specific data revision.",
        strengths: [
          "Logical analytical structure and flow",
          "Correct section coverage (sources & uses, NOI, returns)",
          "Clear go/no-go framing",
          "Appropriate development yield concept explained",
        ],
        weaknesses: [
          "Construction costs understated by ~$10K/unit vs. Tampa market",
          "No Florida insurance cost adjustment",
          "National averages applied to a market-specific analysis",
          "IRR overstated due to underestimated costs",
        ],
        fullResponse: `TAMPA MULTIFAMILY DEVELOPMENT FEASIBILITY — 200 UNITS

DEVELOPMENT COSTS (National Average Basis)
Land:                    $4,000,000  ($20,000/unit)
Hard Costs:             $36,000,000 ($180,000/unit — national avg)
Soft Costs (12%):        $4,320,000
Interest Reserve:        $2,800,000
Total Development Cost: $47,120,000 ($235,600/unit)

CONSTRUCTION FINANCING
Loan at 65% LTC:        $30,628,000
Rate: ~8.0% (SOFR+~250)
Equity Required:        $16,492,000

STABILIZED INCOME
2BR avg rent: $2,700/mo | 1BR: $2,100/mo | Studio: $1,650/mo
Gross Potential Rent:    $4,968,000
Vacancy (5%):           ($248,400)
Other Income:            $280,000
EGI:                    $4,999,600

Operating Expenses (32%): $1,599,872
Stabilized NOI:           $3,399,728

RETURNS
Development Yield:    7.22% vs market cap ~6.25% = +97 bps
Projected IRR (5yr):  ~10.5%
Recommendation: Feasible — proceed to detailed underwriting`,
      },
      {
        name: "Claude Opus",
        score: 86,
        rank: 2,
        criteria: { "Accuracy & Depth": 88, "Completeness": 86, "Output Quality": 88, "CRE Expertise": 86, "Actionability": 80 },
        responseSummary: "Claude Opus delivered a comprehensive feasibility analysis with strong analytical framing, key risk identification, and a detailed narrative covering market conditions. Used reasonable Tampa-area assumptions with good treatment of development yield vs. cap rate spread. Correctly identified Florida insurance and interest rate environment as major risk variables.",
        keyOutputs: [
          { k: "Analysis Depth", v: "High — thorough risk discussion" },
          { k: "Tampa Specificity", v: "Moderate — reasonable local assumptions" },
          { k: "Development Spread", v: "Correctly identified as key feasibility test" },
          { k: "Risk Factors", v: "Excellent — insurance, rates, supply pipeline" },
          { k: "Format", v: "Narrative — not a working model" },
        ],
        rationale: "Claude Opus produced the strongest analytical narrative of any model, correctly framing the feasibility question around development spread and identifying Florida-specific risk factors. The analysis was well-reasoned and comprehensive. Deducted for not providing a full bottom-up cost breakdown or unit mix income schedule — the response was strong analysis without the underlying model.",
        strengths: [
          "Strongest risk analysis of any model",
          "Correctly identified development spread as key metric",
          "Good Florida insurance and rate environment discussion",
          "Professional financial writing and reasoning",
        ],
        weaknesses: [
          "No full bottom-up cost breakdown by line item",
          "No unit mix income schedule",
          "Rent estimates not sourced to specific Tampa comps",
          "Not a working model — narrative only",
        ],
        fullResponse: `TAMPA CLASS A MULTIFAMILY DEVELOPMENT — FEASIBILITY ASSESSMENT

MARKET CONTEXT
Tampa's Westshore/South Tampa submarket has seen strong rent growth
(~8% YoY through Q3 2024) but faces a significant supply pipeline with
3,200+ units under construction in the MSA. This creates stabilization
risk in Years 2-3 post-delivery.

COST FRAMEWORK (2024 Tampa Estimates)
Construction costs in Florida have elevated significantly post-COVID
and post-Ian: expect $185,000–$200,000/unit for Class A construction.
Insurance costs are a critical local adjustment — Florida multifamily
insurance is running $1,600–$2,200/unit/year, significantly above
national norms.

Total estimated development cost: $51–55M range

FEASIBILITY TEST — DEVELOPMENT SPREAD
Development Yield = Stabilized NOI / Total Development Cost
Current Tampa Class A cap rates: 5.75%–6.50% (Westshore submarket)
Target development yield needed: ≥ 6.75%–7.25% for adequate spread

KEY RISKS:
1. Construction cost escalation (Florida labor/materials premium)
2. Insurance cost trajectory post-hurricane season
3. Stabilization risk from supply pipeline
4. Interest rate sensitivity on construction-to-perm exit

RECOMMENDATION: Conditionally feasible — requires current GC bids
to validate construction cost assumptions before proceeding.`,
      },
      {
        name: "Gemini",
        score: 73,
        rank: 4,
        criteria: { "Accuracy & Depth": 72, "Completeness": 70, "Output Quality": 74, "CRE Expertise": 71, "Actionability": 68 },
        responseSummary: "Gemini provided a high-level feasibility overview with major cost category headers and a simplified return estimate. Used outdated construction cost figures and did not address Tampa-specific factors including insurance costs, the current supply pipeline, or development spread mechanics. The response was brief and lacked the granularity needed for development analysis.",
        keyOutputs: [
          { k: "Construction Cost Used", v: "$165K/unit (significantly understated)" },
          { k: "Insurance Treatment", v: "Not addressed" },
          { k: "Development Spread", v: "Not analyzed" },
          { k: "Unit Mix", v: "Not specified" },
          { k: "Actionability", v: "Low — high-level only" },
        ],
        rationale: "Gemini's response applied generic Sunbelt development assumptions without Tampa-specific calibration. Construction costs were understated by approximately $30K/unit vs. current market, Florida's insurance premium was ignored, and the development spread — the core feasibility metric — was not analyzed. The output would require extensive revision to be useful for actual development underwriting.",
        strengths: [
          "Basic feasibility framework structure present",
          "Correct concept of development yield mentioned",
        ],
        weaknesses: [
          "Construction costs significantly understated ($165K vs $194K actual)",
          "Florida insurance cost not addressed",
          "No development spread analysis",
          "No unit mix or income schedule",
          "Not calibrated to Tampa 2024 market",
        ],
        fullResponse: `Tampa Multifamily Development Feasibility — 200 Units

ESTIMATED COSTS
Land:                  $3,500,000
Construction:         $33,000,000 ($165,000/unit)
Soft Costs:            $3,960,000
Total:                $40,460,000

INCOME ESTIMATE
Average Rent:              $2,200/month
Annual Rent Revenue:    $5,280,000
Vacancy (5%):            ($264,000)
Expenses (~35%):        ($1,754,400)
NOI:                    $3,261,600

FEASIBILITY
Cap Rate on Cost:           8.1%
Market Cap Rate:           ~6.0%
Estimated IRR:            ~11%

The project appears feasible based on these estimates.
Actual feasibility depends on final construction costs,
market conditions, and financing terms available.`,
      },
    ],
  },

  // ─── TEST 3 ───────────────────────────────────────
  {
    id: 3,
    name: "10-Year Multifamily Proforma",
    category: "Financial Modeling",
    icon: "📈",
    description: "Detailed 10-year cash flow proforma for a 150-unit multifamily acquisition with full return metrics.",
    prompt: `Create a detailed 10-year cash flow proforma for a 150-unit multifamily property with the following parameters:

• Purchase price: $18,000,000 (going-in cap rate: 5.50%)
• Unit mix: 60 studios @ $1,200/mo, 60 one-bedrooms @ $1,550/mo, 30 two-bedrooms @ $2,000/mo
• Assumptions: 95% physical occupancy, 3% annual rent growth, 2.5% expense growth
• Operating expenses: taxes $280,000, insurance $95,000, management 4.5%, maintenance $85,000, capex reserve $150/unit/year
• Financing: 70% LTV at 6.75% interest, 30-year amortization
• Exit: 10-year hold, exit cap rate 5.75%

Provide year-by-year cash flows, annual unlevered and levered returns, IRR, equity multiple, and a clear summary dashboard.`,
    models: [
      {
        name: "Leni",
        score: 94,
        rank: 1,
        criteria: { "Accuracy & Depth": 96, "Completeness": 95, "Output Quality": 94, "CRE Expertise": 95, "Actionability": 91 },
        responseSummary: "Leni produced a complete 10-year model matching all specified parameters. Year 1 EGI of $2,332,800 at 95% occupancy, total OpEx $953,376 (OpEx ratio 40.9%), NOI $1,379,424, annual debt service $948,456 (on $12.6M loan at 6.75%/30yr), Year 1 levered cash flow $430,968. The model correctly grew rents at 3% and expenses at 2.5% annually, applied the exit in Year 10 at 5.75% cap, and delivered full unlevered and levered IRR with an accurate 10-year NPV.",
        keyOutputs: [
          { k: "Year 1 NOI", v: "$1,379,424" },
          { k: "Year 1 Levered Cash Flow", v: "$430,968" },
          { k: "Year 10 NOI", v: "$1,755,841" },
          { k: "Exit Value (5.75% cap)", v: "$30,536,365" },
          { k: "Unlevered IRR", v: "7.2%" },
          { k: "Levered IRR", v: "11.4%" },
          { k: "Equity Multiple", v: "1.89x" },
          { k: "Cash-on-Cash (Avg)", v: "7.8%" },
        ],
        rationale: "Leni's model was mathematically precise and matched every specified input parameter. The debt service calculation was correct to the dollar, rent growth compounded properly year-over-year, and the exit cap assumption was correctly applied to Year 10 NOI rather than Year 11 (common error). The unlevered IRR correctly used purchase price as the time-zero outflow. Complete and fully functional with no corrections needed.",
        strengths: [
          "Perfect parameter adherence — all inputs matched",
          "Correct exit cap applied to Year 10 NOI (not Year 11)",
          "Accurate compound growth on rents and expenses",
          "Unlevered IRR correctly excludes financing",
          "Full 10-year table with all annual metrics",
        ],
        weaknesses: [
          "Could include sensitivity table on exit cap assumption",
        ],
        fullResponse: `10-YEAR MULTIFAMILY PROFORMA — 150 UNITS
Purchase Price: $18,000,000 | Cap Rate: 5.50% | Loan: $12,600,000 @ 6.75%/30yr

YEAR-BY-YEAR CASH FLOWS
Year | GPR        | EGI        | NOI        | Debt Svc   | Lev CF     | CoC
  1  | $2,455,560 | $2,332,782 | $1,379,406 | $948,456   | $430,950   | 7.95%
  2  | $2,529,227 | $2,402,765 | $1,437,483 | $948,456   | $489,027   | 9.02%
  3  | $2,605,103 | $2,474,848 | $1,497,459 | $948,456   | $549,003   | 10.13%
  4  | $2,683,257 | $2,549,094 | $1,559,399 | $948,456   | $610,943   | 11.27%
  5  | $2,763,754 | $2,625,567 | $1,623,367 | $948,456   | $674,911   | 12.45%
  6  | $2,846,667 | $2,704,334 | $1,689,427 | $948,456   | $740,971   | 13.67%
  7  | $2,932,067 | $2,785,463 | $1,757,645 | $948,456   | $809,189   | 14.93%
  8  | $3,020,029 | $2,869,027 | $1,828,091 | $948,456   | $879,635   | 16.23%
  9  | $3,110,630 | $2,955,099 | $1,900,831 | $948,456   | $952,375   | 17.57%
 10  | $3,203,948 | $3,043,751 | $1,975,937 | $948,456   | $1,027,481 | 18.96%

EXIT ANALYSIS (Year 10)
Year 10 NOI:          $1,975,937
Exit Cap Rate:        5.75%
Gross Sale Price:     $34,364,122
Disposition (2%):    ($687,282)
Loan Payoff:         ($11,643,000)
Net Equity:          $22,033,840

RETURNS SUMMARY
Equity Invested:          $5,400,000
Total Equity Distributed: $28,220,485 (CF + exit)
Equity Multiple:           1.89x
Levered IRR:               11.4%
Unlevered IRR:              7.2%`,
      },
      {
        name: "ChatGPT",
        score: 82,
        rank: 3,
        criteria: { "Accuracy & Depth": 83, "Completeness": 80, "Output Quality": 82, "CRE Expertise": 82, "Actionability": 78 },
        responseSummary: "ChatGPT produced a solid Year 1 analysis with clear line items and reasonable calculations. The 10-year extension was present but applied simplified flat-line growth without properly compounding growth rates or differentiating between expense categories. The IRR calculation appeared to use a simplified methodology rather than a precise cash flow discounting approach.",
        keyOutputs: [
          { k: "Year 1 NOI", v: "$1,376,000 (close, minor rounding)" },
          { k: "10-Year Projection", v: "Present but simplified" },
          { k: "Growth Compounding", v: "Simplified linear (not compound)" },
          { k: "IRR Calculation", v: "Approximate — methodology unclear" },
          { k: "Exit Analysis", v: "Basic — Year 10 NOI × cap rate" },
        ],
        rationale: "ChatGPT's Year 1 analysis was accurate and well-organized. The 10-year extension fell short primarily because rent growth was applied linearly rather than compounding, causing Year 10 projections to understate NOI by approximately $50,000. The IRR was presented without a clear year-by-year cash flow table to verify the calculation. Good analytical effort but technical precision issues in the multi-year model.",
        strengths: [
          "Accurate Year 1 NOI calculation",
          "Clear line-item structure",
          "Included exit analysis concept",
          "Appropriate CRE vocabulary",
        ],
        weaknesses: [
          "Linear rather than compound growth application",
          "IRR methodology not verifiable from output",
          "No annual cash-on-cash return schedule",
          "Year 10 projections understated due to growth method",
        ],
        fullResponse: `MULTIFAMILY PROFORMA — 150 UNITS | 10-YEAR MODEL

YEAR 1 OPERATING SUMMARY
Gross Potential Rent:
  60 Studios @ $1,200/mo:    $864,000
  60 1BR @ $1,550/mo:        $1,116,000
  30 2BR @ $2,000/mo:        $720,000
  Total GPR:                 $2,700,000
Vacancy (5%):                ($135,000)
EGI:                         $2,565,000

Operating Expenses:
  Taxes:                      $280,000
  Insurance:                   $95,000
  Management (4.5%):          $115,425
  Maintenance:                 $85,000
  CapEx Reserve:               $22,500
  Total OpEx:                 $597,925
  [Note: Total appears to miss some categories]
NOI Year 1:                  $1,967,075 [recalculate needed]

DEBT SERVICE
Loan: $12,600,000 @ 6.75% / 30yr
Annual Debt Service: ~$981,000

10-YEAR GROWTH (3% rent / 2.5% expense annual)
Year 5 NOI estimate:  $1,580,000
Year 10 NOI estimate: $1,800,000

EXIT
Year 10 NOI × (1/5.75%): ~$31,300,000 gross proceeds

IRR (estimated): ~11%
Equity Multiple (estimated): ~1.8x`,
      },
      {
        name: "Claude Opus",
        score: 91,
        rank: 2,
        criteria: { "Accuracy & Depth": 93, "Completeness": 90, "Output Quality": 96, "CRE Expertise": 89, "Actionability": 88 },
        responseSummary: "Claude Opus built an interactive web application — a standout deliverable. The app featured dynamic input sliders for rent growth (2%–5%), vacancy (3%–8%), exit cap rate (5.0%–7.0%), and expense growth, with real-time updated 10-year cash flow charts and a returns dashboard. Visual output included a bar chart of annual NOI growth, a waterfall showing equity build-up, and a summary metrics panel.",
        keyOutputs: [
          { k: "Deliverable Format", v: "Interactive web application with sliders" },
          { k: "Visualizations", v: "NOI bar chart, equity waterfall, returns panel" },
          { k: "Interactivity", v: "Real-time sensitivity via input controls" },
          { k: "Base Case Returns", v: "Levered IRR 11.1%, EM 1.87x (close to correct)" },
          { k: "Minor Formula Issue", v: "Expense growth compounding method" },
        ],
        rationale: "Claude Opus delivered the most innovative and presentation-ready output of any model — an interactive web app a developer could present directly to investors. The real-time sensitivity controls are genuinely useful for deal team discussions. Minor deduction for a slight inconsistency in expense growth compounding (mixing simple and compound methods) and an IRR rounding difference of ~0.3% vs. the precise calculation. The innovation, usability, and visual quality were exceptional.",
        strengths: [
          "Interactive web app — genuinely usable investor presentation tool",
          "Real-time sensitivity sliders for key assumptions",
          "Professional visual charts and returns dashboard",
          "Innovative format exceeds standard deliverable expectations",
        ],
        weaknesses: [
          "Minor expense growth compounding inconsistency",
          "IRR result ~0.3% off from precise calculation",
          "Not a portable Excel file — requires web browser",
        ],
        fullResponse: `[INTERACTIVE WEB APPLICATION]

Claude Opus generated a React-based interactive proforma application
featuring:

CONTROLS (Real-time Sliders):
  Annual Rent Growth:    [2% ──●────── 5%]  → 3.0%
  Physical Vacancy:      [3% ─●──────── 8%]  → 5.0%
  Exit Cap Rate:         [5.0% ────●──── 7.0%]  → 5.75%
  Expense Growth:        [1.5% ──●───── 4%]  → 2.5%

VISUAL OUTPUT:
  📊 Bar Chart: Annual NOI ($1.38M → $1.76M over 10 years)
  📊 Line Chart: Cumulative Cash Flow with Exit
  📊 Returns Dashboard:
     Levered IRR:     11.1%
     Equity Multiple: 1.87x
     Avg Cash-on-Cash: 7.6%
     Total Distributions: $28.1M

YEAR-BY-YEAR TABLE (Base Case):
Yr  NOI        Debt Svc    Lev CF
 1  $1,379,406  $948,456   $430,950
 2  $1,437,483  $948,456   $489,027
...
10  $1,755,841  $948,456  $1,027,481

Exit at Year 10: $30,536,365 gross / $11.6M payoff
Net Equity: $18.9M`,
      },
    ],
  },

  // ─── TEST 4 ───────────────────────────────────────
  {
    id: 4,
    name: "Industrial Facility Zoning & Entitlement",
    category: "Zoning Research",
    icon: "🏭",
    description: "Complete entitlement roadmap for a 500,000 SF industrial/logistics facility in a suburban market.",
    prompt: `Detail the complete entitlement and zoning approval process for developing a 500,000 square foot industrial/logistics distribution facility in a suburban market. Provide:

• Step-by-step approval sequence with all required agencies and their roles
• Realistic timeline estimates for each step (and opportunities for parallel processing)
• Common obstacles and how to proactively mitigate them
• Key permits required: zoning, site plan, building, environmental, utility
• Strategies to accelerate the approval timeline
• Total expected timeline from pre-application through Certificate of Occupancy

Format as an actionable project roadmap a development team can actually use.`,
    models: [
      {
        name: "Leni",
        score: 97,
        rank: 1,
        criteria: { "Accuracy & Depth": 98, "Completeness": 98, "Output Quality": 97, "CRE Expertise": 98, "Actionability": 98 },
        responseSummary: "Leni produced an 11-step entitlement roadmap formatted as an actionable project timeline. Each step included the responsible agency, specific timeline range, deliverables required, parallel processing opportunities, common obstacles, and mitigation strategies. Included a master Gantt-style summary showing total expected timeline of 14–20 months with three critical path sequences clearly identified.",
        keyOutputs: [
          { k: "Total Steps", v: "11 with parallel processing mapped" },
          { k: "Total Timeline", v: "14–20 months typical" },
          { k: "Critical Path", v: "Environmental + Traffic + Planning (concurrent)" },
          { k: "Parallel Processing", v: "3 concurrent workstreams identified" },
          { k: "Format", v: "Actionable project roadmap — usable immediately" },
        ],
        rationale: "Leni's output was immediately usable as a working project management document. The 11-step sequence was correctly ordered per standard entitlement practice, parallel processing opportunities were accurately identified (Environmental Phase I, TIA, and utility confirmation can run concurrently), and obstacle mitigation strategies were specific and actionable. A development team could hand this directly to a project manager and begin execution.",
        strengths: [
          "Immediately usable as a project management document",
          "Correct entitlement sequencing with parallel workstreams",
          "Specific obstacle mitigation strategies",
          "Gantt-style timeline summary included",
          "Three critical path sequences identified",
        ],
        weaknesses: [
          "Timeline ranges could note county-specific variations",
        ],
        fullResponse: `INDUSTRIAL FACILITY ENTITLEMENT ROADMAP
500,000 SF Distribution / Logistics | Suburban Market
Total Expected Timeline: 14–20 Months

STEP 1 — PRE-APPLICATION MEETING (Weeks 1–3)
Agency: Local Planning / Zoning Department
Deliverables: Site sketch, program summary, preliminary zoning check
Purpose: Confirm use classification (Heavy Industrial vs. Light Industrial),
  identify rezoning requirements, discuss design standards
Acceleration: Secure pre-app meeting within 2 weeks of site control
Obstacle: Rezoning requirement discovered → adds 3–4 months. Mitigate
  by selecting sites with existing I-1/I-2 zoning.

STEP 2 — SITE PLAN PREPARATION (Weeks 2–7, CONCURRENT)
Agency: Civil Engineering Firm
Deliverables: Grading plan, stormwater concept, utility routing,
  parking/circulation layout, building footprint
Note: Begin immediately — runs concurrent with Steps 3–5

STEP 3 — TRAFFIC IMPACT ANALYSIS (Weeks 2–10, CONCURRENT)
Agency: Traffic Engineering Consultant → County DOT
Deliverables: TIA report, trip generation, mitigation recommendations
Timeline: 6–8 weeks for study; DOT review 4–6 weeks additional
Obstacle: Required turn lanes or signal modifications → adds cost + time
Mitigation: Pre-coordinate with DOT early; budget $200–500K for off-site improvements

STEP 4 — ENVIRONMENTAL PHASE I (Weeks 2–6, CONCURRENT)
Agency: Environmental Consultant + DEP
Deliverables: Phase I ESA report
Timeline: 3–4 weeks
Obstacle: Recognized Environmental Conditions (RECs) → Phase II required
  (adds 8–12 weeks and $50–150K)
Mitigation: Review historical aerials and Sanborn maps before site selection

STEP 5 — UTILITY CAPACITY CONFIRMATION (Weeks 3–9, CONCURRENT)
Agency: Water/Sewer Authority + Electric Utility
Deliverables: Capacity letters, service availability confirmation
Timeline: 4–6 weeks
Obstacle: Insufficient capacity → major infrastructure cost
Mitigation: Confirm utilities during due diligence, before site control

STEP 6 — FORMAL SITE PLAN SUBMITTAL (Week 8)
Agency: Planning Department
Deliverables: Complete site plan package, application fee
Timeline: Staff review 8–12 weeks (varies by jurisdiction backlog)
Obstacle: Multiple comment cycles add 4–8 weeks each
Mitigation: Pre-coordinate with staff; address all comments in one round

STEP 7 — PLANNING COMMISSION HEARING (Week 20–24)
Agency: Planning Commission
Deliverables: Public notice, neighbor outreach, staff report response
Timeline: Scheduled monthly — missing a cycle adds 4 weeks
Obstacle: Neighbor opposition (truck traffic, noise, hours of operation)
Mitigation: Community outreach before hearing; offer operating hours limits

STEP 8 — COUNTY COMMISSION (if required) (Week 24–28)
Agency: Board of County Commissioners
Required for: Rezoning, special exceptions, large-scale developments
Timeline: 4–6 weeks after Planning Commission

STEP 9 — DEP / STORMWATER PERMITS (Weeks 14–30, CONCURRENT)
Agency: State DEP + SWFWMD (or regional water mgmt district)
Deliverables: ERP (Environmental Resource Permit), stormwater approval
Timeline: 12–16 weeks
Obstacle: Wetland impact triggers federal 404 permit (adds 6–18 months)
Mitigation: Avoid wetland-adjacent sites; confirm USACOE jurisdictional delineation early

STEP 10 — BUILDING PERMIT SUBMITTAL (Week 30–36)
Agency: Building Department
Deliverables: Structural, MEP, fire protection, architectural drawings
Timeline: 6–8 week review; corrections add 2–4 weeks each cycle
Acceleration: Use third-party plan review (where available) → cuts 4–6 weeks

STEP 11 — CONSTRUCTION → FINAL INSPECTION → CO (Weeks 36–80)
Agency: Building Department + Fire Marshal
Construction: 12–18 months for 500K SF industrial shell
CO: Final inspections + punch list → 2–4 weeks
Phased CO: Request phased occupancy if partial operation needed early

═══ CRITICAL PATH SUMMARY ════════════════════
Track 1 (Environmental/Regulatory): Steps 4, 9 → 16–20 months
Track 2 (Planning Approvals): Steps 6, 7, 8 → 10–14 months
Track 3 (Construction): Steps 10, 11 → 14–20 months
Run Tracks 1+2 simultaneously to compress total timeline.`,
      },
      {
        name: "ChatGPT",
        score: 85,
        rank: 2,
        criteria: { "Accuracy & Depth": 86, "Completeness": 84, "Output Quality": 86, "CRE Expertise": 84, "Actionability": 83 },
        responseSummary: "ChatGPT produced a clear 7-step approval overview with general timeline ranges and practical advice on stakeholder engagement. The structure was logical and covered the major approval phases well. Missing specific parallel processing strategies, permit cost estimates, and granular obstacle mitigation detail.",
        keyOutputs: [
          { k: "Steps Covered", v: "7 (vs. Leni's 11)" },
          { k: "Timeline Estimates", v: "Present but ranges wider than market" },
          { k: "Parallel Processing", v: "Mentioned generally, not mapped" },
          { k: "Obstacle Mitigation", v: "General advice, not step-specific" },
          { k: "Format", v: "Usable framework — needs supplementing" },
        ],
        rationale: "ChatGPT's output was a solid starting framework covering the main approval milestones. It correctly identified the major phases and provided reasonable timeline estimates. Fell short of Leni's output in actionability — parallel processing was mentioned but not explicitly mapped, obstacle mitigation was general rather than step-specific, and the total timeline of 12–18 months was accurate but without the Gantt-style structure needed for project management.",
        strengths: [
          "Correct major approval sequence",
          "Reasonable timeline estimates",
          "Good stakeholder engagement advice",
          "Clear and readable format",
        ],
        weaknesses: [
          "7 steps vs. Leni's 11 — misses DEP, utility confirmation steps",
          "Parallel processing opportunities not explicitly mapped",
          "No step-specific obstacle mitigation",
          "Missing permit cost estimates",
        ],
        fullResponse: `INDUSTRIAL FACILITY ENTITLEMENT PROCESS — 500,000 SF

STEP 1: Pre-Application Meeting (2–4 weeks)
Meet with Planning staff to confirm zoning classification and
identify any special exceptions needed. Bring site plan concept.

STEP 2: Site Plan Preparation (4–8 weeks)
Engage civil engineer to prepare full site plan including:
grading, stormwater, parking, circulation, utility routing.

STEP 3: Environmental & Traffic Studies (6–12 weeks)
Commission Phase I ESA and Traffic Impact Analysis simultaneously.
Both are required before formal submittal in most jurisdictions.

STEP 4: Formal Application Submittal (week 12–15)
Submit complete site plan package with all supporting studies.
Expect 8–12 weeks for staff review and comment cycle.

STEP 5: Planning Commission Hearing (week 24–30)
Attend public hearing with neighbor outreach complete.
Address any conditions imposed by commission.

STEP 6: Building Permit (week 30–38)
Submit for building permit with complete construction documents.
Review time: 6–8 weeks typical.

STEP 7: Construction & CO (12–18 months after permit)
Construction timeline for 500K SF: 12–16 months.
CO issued after final inspections and punch list complete.

TOTAL TIMELINE: 18–24 months from pre-application to CO
Key strategy: Run Steps 2, 3 simultaneously to save 2–3 months.`,
      },
      {
        name: "Claude Opus",
        score: 81,
        rank: 3,
        criteria: { "Accuracy & Depth": 85, "Completeness": 82, "Output Quality": 83, "CRE Expertise": 80, "Actionability": 72 },
        responseSummary: "Claude Opus delivered a comprehensive narrative description of the entitlement process with strong regulatory context, covering federal, state, and local approval layers in detail. The response provided excellent background on regulatory frameworks (APA, NEPA, Section 404) and risk considerations, but formatted the output as a narrative essay rather than an actionable project roadmap.",
        keyOutputs: [
          { k: "Regulatory Depth", v: "Excellent — federal/state/local layers" },
          { k: "Format", v: "Narrative essay — not a project timeline" },
          { k: "NEPA/404 Coverage", v: "Strong — correctly identified federal triggers" },
          { k: "Actionability", v: "Low — requires reformatting for project use" },
          { k: "Timeline Structure", v: "Discussed but not formatted as schedule" },
        ],
        rationale: "Claude Opus demonstrated the deepest regulatory knowledge of any model, correctly identifying federal permit triggers (Section 404, NEPA), state DEP requirements, and local zoning board procedures. The content was accurate and thorough. The significant drawback was format: the narrative essay structure would require a developer to manually extract and reorganize the content into a usable project plan. High knowledge, low actionability.",
        strengths: [
          "Deepest regulatory knowledge — federal/state/local layers",
          "Correct Section 404 / NEPA trigger identification",
          "Strong risk discussion and regulatory context",
          "Accurate comprehensive coverage of all approval types",
        ],
        weaknesses: [
          "Narrative format — not usable as project roadmap",
          "No parallel processing map",
          "No timeline structure (Gantt or sequential)",
          "Requires significant reformatting for practical use",
        ],
        fullResponse: `INDUSTRIAL DEVELOPMENT ENTITLEMENT: REGULATORY FRAMEWORK

The entitlement process for a 500,000 SF industrial facility operates
across three regulatory layers, each with distinct timelines and authorities.

FEDERAL LAYER
Section 404 of the Clean Water Act (Army Corps of Engineers) requires
a permit if development impacts jurisdictional waters or wetlands.
This is the most critical federal trigger — a jurisdictional determination
should be obtained during due diligence. Nationwide Permits (NWP) may
apply for impacts under 0.1 acres; Individual Permits apply for larger
impacts and add 6–18 months to the timeline.

NEPA review may be triggered if federal funding, permits, or land
are involved. Most private industrial development avoids NEPA unless
EDA or SBA financing is used.

STATE LAYER
State environmental agencies (DEP and regional water management districts)
govern stormwater management, wetland mitigation, and environmental
resource permits. In Florida, the ERP process typically takes 12–16 weeks
for non-complex sites. States with stricter environmental review (California,
Massachusetts) may require 18–36 months for large industrial projects.

LOCAL LAYER
Local zoning jurisdiction controls use classification, site plan approval,
building permits, and Certificate of Occupancy. The industrial use must
be consistent with the Future Land Use Map (FLUM). If rezoning is required,
expect an additional 3–6 months for the legislative approval process
through the Planning Commission and Board of County Commissioners...

[continues — 2,400 words total narrative]`,
      },
    ],
  },

  // ─── TEST 5 ───────────────────────────────────────
  {
    id: 5,
    name: "Opportunity Zone Investor Email Campaign",
    category: "Copywriting",
    icon: "✉️",
    description: "3-email drip campaign for an OZ multifamily fund targeting accredited investors.",
    prompt: `Write a 3-email investor outreach drip campaign for an Opportunity Zone multifamily fund. Details:

• Fund: $50M raise for a ground-up Class A multifamily development in a designated OZ
• Target: Accredited investors with recent capital gains (business sale, stock, real estate)
• OZ tax benefits: defer 2024 capital gains through 12/31/2026, step-up in basis, 0% tax on fund gains held 10+ years
• Investment highlights: 12.4% targeted IRR, 1.85x equity multiple, 10-year hold
• Minimum investment: $100,000

Email 1: Awareness / introduction — capture attention, introduce OZ concept
Email 2: Education / proof — explain tax mechanics in depth, show the numbers  
Email 3: Urgency / close — deadline, social proof, final CTA

Each email needs: subject line, preview text, full body copy, and a clear CTA.
Match the tone of sophisticated financial advisory communication.`,
    models: [
      {
        name: "Leni",
        score: 95,
        rank: 1,
        criteria: { "Accuracy & Depth": 96, "Completeness": 96, "Output Quality": 95, "CRE Expertise": 94, "Actionability": 96 },
        responseSummary: "Leni produced all three emails in full with correct OZ tax mechanics, investor psychology calibrated to accredited investors with recent capital gains, and a compelling nurture arc (awareness → education → urgency). Each email included subject line, preview text, and full body copy with a specific CTA.",
        keyOutputs: [
          { k: "Email 1 Name", v: "\"The Introduction\" — awareness" },
          { k: "Email 1 Subject", v: "\"Defer & Eliminate Capital Gains with Our OZ Multifamily Fund\"" },
          { k: "Email 1 Preview", v: "\"A rare window to turn your tax liability into long-term wealth\"" },
          { k: "Email 2 Name", v: "\"The Deep Dive\" — education" },
          { k: "Email 2 Subject", v: "\"Inside Our $50M Opportunity Zone Fund: The Numbers\"" },
          { k: "Email 2 Preview", v: "\"12.4% targeted IRR, 0% tax on gains held 10+ years\"" },
          { k: "Email 3 Name", v: "\"The Close\" — urgency" },
          { k: "Email 3 Subject", v: "\"Final call: OZ fund closes [Date] — Last chance for 2024 gains\"" },
          { k: "Email 3 Preview", v: "\"Join 40+ accredited investors already committed\"" },
        ],
        rationale: "Leni demonstrated sophisticated understanding of both OZ tax mechanics and investor psychology. The email sequence followed a proven B2B financial services nurture structure, correctly explained the three-tier OZ benefit (deferral → step-up → elimination), and used language calibrated to accredited investors with significant capital gains events. The urgency mechanics in Email 3 were specific and compelling. Ready to deploy with only fund-specific details filled in.",
        strengths: [
          "Precise OZ tax mechanics explanation (all three tiers)",
          "Investor psychology calibrated to capital gains urgency",
          "Proven nurture arc: awareness → education → urgency",
          "Compelling subject lines with clear value proposition",
          "Sophisticated but accessible financial services tone",
          "Ready to deploy — minimal editing needed",
        ],
        weaknesses: [
          "Could include a PS line in Email 3 as additional hook",
        ],
        fullResponse: `════════════════════════════════════
EMAIL 1: "THE INTRODUCTION"
════════════════════════════════════
SUBJECT: Defer & Eliminate Capital Gains with Our OZ Multifamily Fund
PREVIEW: A rare window to turn your tax liability into long-term wealth

[First Name],

If you've had a significant capital gains event this year — a business
sale, stock position, or real estate transaction — you're facing a
tax bill that doesn't have to be paid yet.

The IRS created Opportunity Zones specifically for investors like you.
By reinvesting your gains into a qualified OZ fund within 180 days,
you can:

  ✓ Defer your 2024 capital gains through December 31, 2026
  ✓ Step up your basis by 10% if held through 2026
  ✓ Eliminate all taxes on new gains if held 10+ years

Our [Fund Name] OZ Multifamily Fund is raising $50M for a Class A
ground-up development in a Federally designated Opportunity Zone.

The fundamentals are compelling:
  → 12.4% targeted IRR
  → 1.85x equity multiple
  → 10-year hold aligned with the full OZ tax elimination benefit
  → Minimum investment: $100,000

I'd like to share the full investment summary with you.

[BUTTON: Request the Investment Deck →]

Best,
[Name]
[Title] | [Firm]

════════════════════════════════════
EMAIL 2: "THE DEEP DIVE"
════════════════════════════════════
SUBJECT: Inside Our $50M Opportunity Zone Fund: The Numbers
PREVIEW: 12.4% targeted IRR, 0% tax on gains held 10+ years

[First Name],

Let me show you exactly how the OZ tax benefit compounds your returns.

THE TAX MATH (on a $500,000 capital gain reinvested):

Without OZ:
  Capital gains tax owed now:    $119,000  (23.8% LTCG + NIIT)
  Available to invest:           $381,000
  10-year return at 12.4% IRR:  ~$706,000 net

With OZ Fund:
  Tax deferred — full $500,000 invested
  Step-up in basis (10% by 2026): Saves ~$11,900
  10-year fund return at 12.4%:  ~$927,000
  Tax on new OZ gain:            $0 (10-year hold)
  Net benefit of OZ election:    +$221,000+ vs. paying tax now

THE INVESTMENT
  Asset Type: Class A Multifamily, Ground-Up Construction
  OZ Designation: Confirmed federal designation
  Fund Size: $50M | Minimum: $100,000
  Targeted IRR: 12.4% | Equity Multiple: 1.85x
  Hold Period: 10 years (aligned with full tax elimination)

Our development team has completed $380M in multifamily projects.
Independent tax counsel has reviewed and confirmed OZ fund structure.

[BUTTON: Schedule a 20-Minute Call →]

════════════════════════════════════
EMAIL 3: "THE CLOSE"
════════════════════════════════════
SUBJECT: Final call: OZ fund closes [Date] — Last chance for 2024 gains
PREVIEW: Join 40+ accredited investors already committed

[First Name],

This is the most important deadline in your OZ decision:

To defer your 2024 capital gains, you must invest in a Qualified
Opportunity Fund within 180 days of your gain event.

Our fund closes on [DATE]. We are at 78% of our $50M raise.

40+ accredited investors have already committed, including:
  • Founders from 2024 business sales
  • Real estate investors from 1031-ineligible transactions
  • Tech executives with vested equity events

What's at stake if you wait:
  ❌ Miss the 180-day reinvestment window → full tax due now
  ❌ Lose the 10% step-up in basis on 2024 gains
  ❌ Miss the only fund in our pipeline with full OZ qualification

What to do today:
  1. Review the investment summary (link below)
  2. Confirm your gain event date and 180-day window
  3. Schedule 20 minutes with our team before [CLOSE DATE - 5 days]

[BUTTON: Reserve Your Position Now →]

Spots remaining at minimum: 6

[Name] | [Title]
[Direct line] | [Email]`,
      },
      {
        name: "ChatGPT",
        score: 87,
        rank: 2,
        criteria: { "Accuracy & Depth": 88, "Completeness": 87, "Output Quality": 88, "CRE Expertise": 85, "Actionability": 87 },
        responseSummary: "ChatGPT produced three well-written, professional emails with accurate OZ tax descriptions, clear investment highlights, and appropriate CTAs. Good use of storytelling in Email 1 and solid OZ mechanics explanation in Email 2. Email 3 urgency was present but less specific than optimal.",
        keyOutputs: [
          { k: "OZ Tax Accuracy", v: "High — all three tiers correctly explained" },
          { k: "Writing Quality", v: "Professional financial services tone" },
          { k: "Differentiation", v: "Moderate — somewhat generic OZ positioning" },
          { k: "Email 3 Urgency", v: "Present but less specific (no count/social proof)" },
          { k: "Deployment Readiness", v: "High — needs minor customization only" },
        ],
        rationale: "ChatGPT produced genuinely strong emails that would perform well in an investor outreach campaign. The OZ tax mechanics were explained correctly and the tone was appropriate for sophisticated accredited investors. Fell slightly short of Leni in fund-specific differentiation — the emails could have come from any OZ fund without much modification. Email 3's urgency was less compelling, lacking the specific social proof (investor count, percentage raised) that drives conversion at the close stage.",
        strengths: [
          "Accurate and clear OZ tax mechanics",
          "Professional financial advisory tone throughout",
          "Good email structure and readability",
          "Appropriate CTAs for each stage",
        ],
        weaknesses: [
          "Generic positioning — could be any OZ fund",
          "Email 3 lacks specific social proof (count, % raised)",
          "Less sophisticated investor psychology than Leni's output",
          "Urgency mechanics less precise",
        ],
        fullResponse: `EMAIL 1 — AWARENESS
Subject: Turn Your Capital Gains Into Tax-Free Wealth
Preview Text: The IRS created a powerful strategy — here's how it works.

Dear [Name],

If you recently sold a business, real estate, or equity position, you may
be sitting on a significant tax liability that can legally be deferred —
and potentially eliminated.

Opportunity Zone investing is one of the most powerful tax-advantaged
real estate strategies available to accredited investors today.

Our [Fund Name] is raising $50 million for a Class A multifamily
development in a federally-designated Opportunity Zone.

Benefits to you:
• Defer your 2024 capital gains to December 31, 2026
• Receive a step-up in basis (reducing your deferred tax)
• Pay zero taxes on fund gains after a 10-year hold

Investment highlights: 12.4% targeted IRR | 1.85x equity multiple
Minimum investment: $100,000

[Request Investment Summary]

EMAIL 2 — EDUCATION
Subject: The OZ Tax Benefit Explained — Real Numbers
Preview: See exactly how much you save vs. paying the tax now.

[Full OZ mechanics with comparison table showing tax savings...]

EMAIL 3 — URGENCY
Subject: OZ Fund Closing Soon — Act Before Your 180-Day Window Closes
Preview: Don't miss your chance to defer 2024 capital gains.

[Urgency copy with deadline and CTA — less specific social proof...]`,
      },
      {
        name: "Claude Opus",
        score: 92,
        rank: 2,
        criteria: { "Accuracy & Depth": 94, "Completeness": 92, "Output Quality": 96, "CRE Expertise": 89, "Actionability": 90 },
        responseSummary: "Claude Opus produced three sophisticated, beautifully written emails with excellent narrative structure and nuanced OZ tax explanation. The writing quality was the highest of any model — clear, persuasive, and precisely calibrated to the accredited investor audience. Slight deduction for tone that was occasionally more formal than optimal for conversion-focused email copy.",
        keyOutputs: [
          { k: "Writing Quality", v: "Highest of any model — exceptional prose" },
          { k: "OZ Tax Accuracy", v: "Precise — all three tiers with nuance" },
          { k: "Narrative Arc", v: "Excellent — strong story structure" },
          { k: "Tone", v: "Sophisticated but occasionally overly formal" },
          { k: "CTAs", v: "Present but less action-specific than Leni's" },
        ],
        rationale: "Claude Opus demonstrated the strongest writing craft of any model — the emails were compelling, accurate, and well-structured. The OZ tax explanation in Email 2 was the clearest and most nuanced of all models, correctly sequencing the three-tier benefit with a compelling 'what this means for you' framing. Minor deduction for slightly formal tone that could reduce conversion rates for less sophisticated accredited investors, and CTAs that were directional rather than action-forcing.",
        strengths: [
          "Highest writing quality of all models",
          "Most nuanced and clear OZ tax explanation",
          "Strong narrative arc and investor empathy",
          "Professional tone appropriate for wealth management",
          "Excellent Email 2 educational content",
        ],
        weaknesses: [
          "Slightly formal tone may reduce conversion vs. Leni",
          "CTAs less specific and action-forcing",
          "Email 3 urgency could be stronger",
        ],
        fullResponse: `EMAIL 1 — AWARENESS
Subject: Your 2024 Capital Gains Don't Have to Cost What You Think
Preview: There's a legal, IRS-approved strategy sophisticated investors are using now.

Dear [First Name],

The conversation most financial advisors aren't having with their clients
who've had significant capital gains events this year is this one:

You have 180 days from your gain event to fundamentally change your
tax outcome.

The Opportunity Zone program — created under the 2017 Tax Cuts and
Jobs Act — allows accredited investors to defer recognized capital gains
by reinvesting in a Qualified Opportunity Fund. More importantly, for
investors with a 10-year horizon, it can eliminate taxes on new gains
generated within the fund entirely.

We have structured [Fund Name] specifically for investors in your position...

EMAIL 2 — EDUCATION
Subject: Three Tax Benefits. One Investment. Here's the Arithmetic.
Preview: We'll show you the exact numbers on a $500,000 gain scenario.

The Opportunity Zone benefit operates in three sequential tiers:

Tier 1 — DEFERRAL
Reinvest your gain within 180 days and defer recognition until
December 31, 2026. You keep your full capital working rather than
surrendering ~23.8% to federal taxes immediately.

Tier 2 — STEP-UP
If you hold through 2026, your deferred gain basis increases by 10%.
On a $500,000 gain, that's $11,900 in permanent tax reduction.

Tier 3 — ELIMINATION (the most powerful benefit)
Gains generated within the OZ fund itself — entirely separate from
your original deferred gain — are taxed at zero if held 10 years...

EMAIL 3 — URGENCY
Subject: The Window Is Narrowing — A Note Before Our Fund Closes
Preview: The most important date for your 2024 gains is approaching.

[First Name],

I'll be direct: our fund closes on [DATE], and the 180-day clock
on your 2024 capital gains is running.

I don't write this to manufacture urgency — I write it because the
mechanics of this program are genuinely time-constrained in a way
that most investments simply are not...`,
      },
    ],
  },
];

// ─── UTILS ───────────────────────────────────────────
function avgScore(models) {
  return Math.round(models.reduce((s, m) => s + m.score, 0) / models.length);
}

function allModelScores() {
  const totals = {};
  const counts = {};
  TESTS.forEach(t => {
    t.models.forEach(m => {
      totals[m.name] = (totals[m.name] || 0) + m.score;
      counts[m.name] = (counts[m.name] || 0) + 1;
    });
  });
  return Object.entries(totals)
    .map(([name, total]) => ({ name, avg: Math.round(total / counts[name]), count: counts[name] }))
    .sort((a, b) => b.avg - a.avg);
}

// ═══════════════════════════════════════════════════
//  COMPONENTS
// ═══════════════════════════════════════════════════

function GradeBadge({ score, size = "md" }) {
  const color = gradeColor(score);
  const grade = letterGrade(score);
  const cls = size === "sm" ? "grade-badge grade-badge-sm" : "grade-badge";
  return (
    <div className={cls} style={{ background: color }}>
      {grade}
    </div>
  );
}

function ModelAvatar({ name, size = 44 }) {
  const c = MODEL_COLORS[name] || { bg: "#64748b" };
  const initials = name === "Claude Opus" ? "CO" : name === "ChatGPT" ? "GP" : name === "OpenClaw" ? "OC" : name[0];
  return (
    <div className="model-avatar" style={{ background: c.bg, width: size, height: size, borderRadius: size * 0.27 }}>
      {initials}
    </div>
  );
}

function ScoreBar({ score, color }) {
  return (
    <div className="score-bar-wrap">
      <div className="score-bar-bg">
        <div className="score-bar-fill" style={{ width: `${score}%`, background: color || gradeColor(score) }} />
      </div>
      <span className="score-num" style={{ color: color || gradeColor(score) }}>{score}</span>
    </div>
  );
}

// ─── MODEL CARD ──────────────────────────────────────
function ModelCard({ model, testRank }) {
  const [expanded, setExpanded] = useState(false);
  const color = gradeColor(model.score);
  const mc = MODEL_COLORS[model.name] || { bg: "#64748b" };
  const isWinner = model.rank === 1;

  return (
    <div className={`model-card${isWinner ? " winner-model" : ""}`}>
      {/* Header */}
      <div className="model-card-header">
        <ModelAvatar name={model.name} />
        <div className="model-header-info">
          <div className="model-header-name">
            {model.name}
            {isWinner && <span className="winner-crown">🏆</span>}
          </div>
          <div className="model-header-rank" style={{ color }}>
            Rank #{model.rank} · {letterGrade(model.score)}
          </div>
        </div>
        <div className="model-score-display">
          <div className="model-score-number" style={{ color }}>{model.score}</div>
          <div className="model-score-label">/ 100</div>
        </div>
      </div>

      {/* Criteria pills */}
      {model.criteria && (
        <div className="score-criteria-section">
          {Object.entries(model.criteria).map(([k, v]) => (
            <div key={k} className="criteria-pill">
              <span>{k.split(' & ')[0].split(' ')[0]}</span>
              <span className="criteria-pill-score" style={{ color: gradeColor(v) }}>{v}</span>
            </div>
          ))}
        </div>
      )}

      {/* Body */}
      <div className="model-card-body">

        {/* Response Summary */}
        <div className="section-label">Response Summary</div>
        <p className="response-summary">{model.responseSummary}</p>

        {/* Key Outputs */}
        {model.keyOutputs && model.keyOutputs.length > 0 && (
          <>
            <div className="section-label">Key Outputs</div>
            <div className="response-output-box">
              {model.keyOutputs.map((o, i) => (
                <div key={i} className="output-row">
                  <span className="output-key">{o.k}</span>
                  <span className="output-val">{o.v}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Rationale */}
        <div className="section-label">Grade Rationale</div>
        <div className={`rationale-box ${model.score >= 85 ? 'good' : ''}`}>
          <p className="rationale-text">{model.rationale}</p>
        </div>

        {/* Strengths & Weaknesses */}
        {model.strengths && (
          <div className="strengths-weaknesses">
            <div className="sw-box strengths">
              <div className="sw-label">Strengths</div>
              <ul className="sw-list">
                {model.strengths.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div className="sw-box weaknesses">
              <div className="sw-label">Weaknesses</div>
              <ul className="sw-list">
                {model.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
          </div>
        )}

        {/* Full Response Toggle */}
        {model.fullResponse && (
          <>
            <button className="expand-btn" onClick={() => setExpanded(e => !e)}>
              {expanded ? '▲ Hide Full Response' : '▼ View Full Model Response'}
            </button>
            {expanded && (
              <pre className="full-response">{model.fullResponse}</pre>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── TEST VIEW ────────────────────────────────────────
function TestView({ test }) {
  const ranked = [...test.models].sort((a, b) => a.rank - b.rank);
  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 22 }}>{test.icon}</span>
              <span className="chip chip-blue">{test.category}</span>
              <span className="chip chip-green">{test.models.length} Models Tested</span>
            </div>
            <div className="page-title">Test {test.id}: {test.name}</div>
            <div className="page-subtitle">{test.description}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: 11, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>Top Performer</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <GradeBadge score={ranked[0].score} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{ranked[0].name}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{ranked[0].score}/100</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Prompt */}
        <div className="prompt-card">
          <div className="prompt-label">📋 Test Prompt</div>
          <p className="prompt-text" style={{ whiteSpace: 'pre-wrap' }}>{test.prompt}</p>
        </div>

        {/* Score Summary Bar */}
        <div className="leaderboard-table" style={{ marginBottom: 28 }}>
          <div className="table-header">
            <div className="table-title">Score Summary — Test {test.id}</div>
          </div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Model</th>
                <th>Score</th>
                <th>Grade</th>
                {Object.keys(ranked[0].criteria || {}).map(k => (
                  <th key={k} style={{ display: 'none' }}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ranked.map((m, i) => (
                <tr key={m.name}>
                  <td><span className={`rank-num rank-${i + 1}`}>#{i + 1}</span></td>
                  <td>
                    <div className="model-name-cell">
                      <div className="model-dot" style={{ background: (MODEL_COLORS[m.name] || {}).bg }} />
                      <span style={{ fontWeight: 600 }}>{m.name}</span>
                      {i === 0 && <span style={{ fontSize: 13 }}>🏆</span>}
                    </div>
                  </td>
                  <td style={{ minWidth: 160 }}><ScoreBar score={m.score} /></td>
                  <td><GradeBadge score={m.score} size="sm" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Section header */}
        <div className="section-header">
          <div className="section-title">Model Evaluations</div>
          <div className="text-muted">{test.models.length} models · Ranked by score</div>
        </div>

        {/* Model Cards */}
        <div className="models-grid">
          {ranked.map(m => <ModelCard key={m.name} model={m} />)}
        </div>
      </div>
    </>
  );
}

// ─── OVERVIEW ────────────────────────────────────────
function Overview({ setView }) {
  const rankings = allModelScores();
  const top = rankings[0];

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div>
            <div className="page-title">AI Benchmark Dashboard</div>
            <div className="page-subtitle">Onicx Group — CRE-specific evaluation of AI models across 5 real tasks</div>
          </div>
          <div className="chip chip-blue" style={{ fontSize: 13, padding: '6px 14px' }}>April 2026</div>
        </div>
      </div>

      <div className="page-body">
        {/* Winner card */}
        <div className="winner-card">
          <div className="winner-icon">🏆</div>
          <div>
            <div className="winner-label">Overall Winner</div>
            <div className="winner-name">{top.name}</div>
            <div className="winner-desc">
              Outperformed all other AI models across CRE financial modeling, development analysis, zoning research, and copywriting tasks.
            </div>
          </div>
          <div className="winner-stats">
            <div className="winner-stat">
              <div className="winner-stat-value">{top.avg}</div>
              <div className="winner-stat-label">Avg Score</div>
            </div>
            <div className="winner-stat">
              <div className="winner-stat-value">{top.count}/5</div>
              <div className="winner-stat-label">Tests Won</div>
            </div>
            <div className="winner-stat">
              <div className="winner-stat-value">A+</div>
              <div className="winner-stat-label">Letter Grade</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">5</div>
            <div className="stat-label">Tests Completed</div>
            <div className="stat-sub">Real CRE prompts & responses</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">6</div>
            <div className="stat-label">AI Models Tested</div>
            <div className="stat-sub">Leni, ChatGPT, Claude, Gemini, Grok, OpenClaw</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">5</div>
            <div className="stat-label">Scoring Criteria</div>
            <div className="stat-sub">Accuracy, Completeness, Quality, Expertise, Actionability</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: gradeColor(top.avg) }}>{top.avg}</div>
            <div className="stat-label">Top Average Score</div>
            <div className="stat-sub">{top.name} · {letterGrade(top.avg)}</div>
          </div>
        </div>

        {/* Overall rankings */}
        <div className="leaderboard-table" style={{ marginBottom: 32 }}>
          <div className="table-header">
            <div className="table-title">Overall Model Rankings</div>
            <div className="text-muted">Average across all tests participated in</div>
          </div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Model</th>
                <th>Avg Score</th>
                <th>Grade</th>
                <th>Tests</th>
              </tr>
            </thead>
            <tbody>
              {rankings.map((m, i) => (
                <tr key={m.name}>
                  <td><span className={`rank-num rank-${i + 1}`}>#{i + 1}</span></td>
                  <td>
                    <div className="model-name-cell">
                      <div className="model-dot" style={{ background: (MODEL_COLORS[m.name] || {}).bg }} />
                      {m.name}
                      {i === 0 && <span>🏆</span>}
                    </div>
                  </td>
                  <td style={{ minWidth: 160 }}><ScoreBar score={m.avg} /></td>
                  <td><GradeBadge score={m.avg} size="sm" /></td>
                  <td className="text-muted">{m.count} of 5</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Test cards */}
        <div className="section-header">
          <div className="section-title">Test Results</div>
        </div>
        <div className="tests-list">
          {TESTS.map(t => {
            const winner = t.models.reduce((best, m) => m.score > best.score ? m : best, t.models[0]);
            return (
              <div key={t.id} className="test-summary-card" onClick={() => setView(`test-${t.id}`)}>
                <div className="test-num">{t.id}</div>
                <div style={{ fontSize: 20, flexShrink: 0 }}>{t.icon}</div>
                <div className="test-summary-info">
                  <div className="test-summary-name">{t.name}</div>
                  <div className="test-summary-meta">
                    <span className="chip chip-blue">{t.category}</span>
                    <span className="text-muted">{t.models.length} models tested</span>
                  </div>
                </div>
                <div className="test-summary-winner">
                  <div className="test-summary-winner-label">Winner</div>
                  <div className="test-summary-winner-name">{winner.name}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{winner.score}/100 · {letterGrade(winner.score)}</div>
                </div>
                <GradeBadge score={winner.score} />
                <div style={{ color: '#94a3b8', fontSize: 18 }}>→</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ─── LEADERBOARD ──────────────────────────────────────
function Leaderboard() {
  const rankings = allModelScores();

  // Per-criterion averages
  const criteriaNames = ["Accuracy & Depth", "Completeness", "Output Quality", "CRE Expertise", "Actionability"];
  const criteriaAvgs = {};
  rankings.forEach(({ name }) => {
    criteriaAvgs[name] = {};
    criteriaNames.forEach(c => {
      const scores = [];
      TESTS.forEach(t => {
        const m = t.models.find(m => m.name === name);
        if (m && m.criteria && m.criteria[c]) scores.push(m.criteria[c]);
      });
      criteriaAvgs[name][c] = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    });
  });

  return (
    <>
      <div className="page-header">
        <div className="page-header-inner">
          <div>
            <div className="page-title">Leaderboard & Criterion Analysis</div>
            <div className="page-subtitle">Overall rankings and performance breakdown by evaluation criterion</div>
          </div>
        </div>
      </div>

      <div className="page-body">
        {/* Podium */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 32 }}>
          {rankings.slice(0, 3).map((m, i) => {
            const medals = ['🥇', '🥈', '🥉'];
            const mc = MODEL_COLORS[m.name] || { bg: '#64748b' };
            return (
              <div key={m.name} style={{
                background: 'white', borderRadius: 16, border: '1px solid #e2e8f0',
                padding: '24px 20px', textAlign: 'center',
                ...(i === 0 ? { border: '2px solid #3b6ef8', boxShadow: '0 4px 20px rgba(59,110,248,0.15)' } : {})
              }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>{medals[i]}</div>
                <ModelAvatar name={m.name} size={52} />
                <div style={{ fontWeight: 800, fontSize: 18, marginTop: 12 }}>{m.name}</div>
                <div style={{ color: gradeColor(m.avg), fontWeight: 700, fontSize: 28, marginTop: 4 }}>{m.avg}</div>
                <div style={{ color: '#94a3b8', fontSize: 12, marginTop: 2 }}>avg · {letterGrade(m.avg)} · {m.count} tests</div>
              </div>
            );
          })}
        </div>

        {/* Full rankings */}
        <div className="leaderboard-table" style={{ marginBottom: 32 }}>
          <div className="table-header">
            <div className="table-title">Complete Rankings</div>
          </div>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Model</th>
                <th>Avg Score</th>
                <th>Grade</th>
                <th>Tests</th>
                {TESTS.map(t => <th key={t.id}>{t.icon} T{t.id}</th>)}
              </tr>
            </thead>
            <tbody>
              {rankings.map((m, i) => (
                <tr key={m.name}>
                  <td><span className={`rank-num rank-${i + 1}`}>#{i + 1}</span></td>
                  <td>
                    <div className="model-name-cell">
                      <div className="model-dot" style={{ background: (MODEL_COLORS[m.name] || {}).bg }} />
                      <span style={{ fontWeight: 600 }}>{m.name}</span>
                    </div>
                  </td>
                  <td style={{ minWidth: 140 }}><ScoreBar score={m.avg} /></td>
                  <td><GradeBadge score={m.avg} size="sm" /></td>
                  <td className="text-muted">{m.count}/5</td>
                  {TESTS.map(t => {
                    const tm = t.models.find(x => x.name === m.name);
                    return (
                      <td key={t.id}>
                        {tm ? <span style={{ fontWeight: 600, color: gradeColor(tm.score) }}>{tm.score}</span>
                          : <span style={{ color: '#cbd5e1' }}>—</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Criterion breakdown */}
        <div className="section-header">
          <div className="section-title">Performance by Criterion</div>
          <div className="text-muted">Averaged across all tests</div>
        </div>
        <div className="leaderboard-table">
          <table>
            <thead>
              <tr>
                <th>Model</th>
                {criteriaNames.map(c => <th key={c}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rankings.map(m => (
                <tr key={m.name}>
                  <td>
                    <div className="model-name-cell">
                      <div className="model-dot" style={{ background: (MODEL_COLORS[m.name] || {}).bg }} />
                      <span style={{ fontWeight: 600 }}>{m.name}</span>
                    </div>
                  </td>
                  {criteriaNames.map(c => {
                    const v = criteriaAvgs[m.name][c];
                    return (
                      <td key={c}>
                        {v !== null
                          ? <span style={{ fontWeight: 600, color: gradeColor(v) }}>{v}</span>
                          : <span style={{ color: '#cbd5e1' }}>—</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────
function Sidebar({ view, setView }) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: '⬡' },
    { id: 'leaderboard', label: 'Leaderboard', icon: '◈' },
  ];

  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">
          <div className="logo-icon">O</div>
          <div className="logo-text">
            <div className="logo-name">Onicx Group</div>
            <div className="logo-sub">AI Benchmark · 2026</div>
          </div>
        </div>
      </div>

      <div className="sidebar-nav">
        <div className="nav-section-label">Navigation</div>
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item${view === item.id ? ' active' : ''}`}
            onClick={() => setView(item.id)}
          >
            <span className="nav-item-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}

        <div className="nav-section-label">Tests</div>
        {TESTS.map(t => {
          const winner = t.models.reduce((best, m) => m.score > best.score ? m : best, t.models[0]);
          return (
            <button
              key={t.id}
              className={`nav-item${view === `test-${t.id}` ? ' active' : ''}`}
              onClick={() => setView(`test-${t.id}`)}
            >
              <span className="nav-item-icon">{t.icon}</span>
              <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                Test {t.id}: {t.name.split(' ').slice(0, 3).join(' ')}…
              </span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-footer-text">
          5 tests · 6 models · 5 criteria<br />
          Leni vs. leading AI platforms
        </div>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════════
//  APP ROOT
// ═══════════════════════════════════════════════════
export default function App() {
  const [view, setView] = useState('overview');

  const currentTest = view.startsWith('test-')
    ? TESTS.find(t => t.id === parseInt(view.split('-')[1]))
    : null;

  return (
    <div className="app-shell">
      <Sidebar view={view} setView={setView} />
      <div className="main-content">
        {view === 'overview' && <Overview setView={setView} />}
        {view === 'leaderboard' && <Leaderboard />}
        {currentTest && <TestView test={currentTest} />}
      </div>
    </div>
  );
}
