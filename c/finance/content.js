// Course content. Trusted, written by the course author. Sample numbers are illustrative unless a source is cited.
window.BIZ = "https://claude.ai/artifact/N6XpPSbpCLeL3RM7oTBhiN";
window.COURSE = {
levels: [
 {id:"L1", n:1, title:"Stabilize", sub:"Know your real numbers, stop the leaks, and build a cushion.",
  lessons:["1.1","1.2","1.3","1.4","1.5","1.6","1.7","AI1"],
  capstone:"Financial Baseline Report: net worth statement, 90-day spending audit, next month's zero-based budget, emergency and sinking fund plan, debt list with payoff order, credit report review, account map, and your tax set-aside rule.",
  checks:["Net worth ties to the balances on your actual statements","Budget assigns every dollar (left to assign = $0)","Emergency target is built from your essential expenses, not a guess"],
  proof:"Shown by your own statements: one full month of spending within 10% of budget, a starter emergency fund (one month of essentials) sitting in an FDIC or NCUA insured account, all three credit reports pulled and reviewed (errors disputed), and a separate business account with the tax set-aside running."},
 {id:"L2", n:2, title:"Control", sub:"Run personal and business money as one system with taxes, credit, and books under control.",
  lessons:["2.1","2.2","2.3","2.4","2.5","2.6","2.7","AI2"],
  capstone:"Money Control System: credit plan, debt payoff schedule, annual tax plan with estimated payments, Profit First allocations, insurance review, and a monthly close checklist for both sets of books.",
  checks:["Tax plan shows both federal and Maine quarterly amounts and dates","Business books reconcile to the bank 3 months running","Debt schedule shows total interest saved vs minimums"],
  proof:"Estimated payments made on time with no IRS or Maine penalty, credit card utilization under 30% on every statement for 3 months, debt balances falling 3 months in a row, and books an accountant has reviewed."},
 {id:"L3", n:3, title:"Grow", sub:"Invest on purpose: retirement, index funds, and a plan that compounds.",
  lessons:["3.1","3.2","3.3","3.4","3.5","3.6","3.7","AI3"],
  capstone:"Investment Policy Statement: goals, time horizon, asset allocation, account types, contribution schedule, rebalancing rule, and what you will not do in a market drop.",
  checks:["Allocation is justified by goal and time horizon","Fund choices compare expense ratios from prospectuses","Retirement projection uses a stated return and inflation assumption"],
  proof:"A full 3 to 6 month emergency fund, all debt above 8% APR gone, automatic retirement contributions for 6 months straight, and net worth up two quarters in a row on your statements."},
 {id:"L4", n:4, title:"Optimize", sub:"Advanced tax, entity, estate, and independence planning with professionals.",
  lessons:["4.1","4.2","4.3","4.4","4.5","4.6","4.7","AI4"],
  capstone:"Long-Range Financial Plan: entity and tax strategy memo, account location plan, estate checklist, risk review, financial independence projection, and your professional team.",
  checks:["Entity analysis compares total tax under 2 structures with real numbers","Every account has a named beneficiary","FI projection tests a bad-market scenario"],
  proof:"A CPA-reviewed tax strategy, a signed will with beneficiary forms on file, verified insurance coverage, and a review by a fee-only fiduciary planner."}
],

lessons: {
"1.1": {title:"Your money map: net worth and cash flow", mins:40, split:[4,10,25], exMins:25, rw:true,
 skill:"Build a personal balance sheet and a monthly cash flow summary from real statement balances.",
 core:`<p>A pro starts every new client with two numbers, because everything else hangs off them.</p>
<table class="t"><tr><th>Number</th><th>Question it answers</th><th>Formula</th></tr>
<tr><td><b>Net worth</b></td><td>Where do I stand today?</td><td>What you own (assets) − what you owe (liabilities)</td></tr>
<tr><td><b>Cash flow</b></td><td>Which direction am I moving each month?</td><td>Money in − money out</td></tr></table>
<p>Net worth is your personal <b>balance sheet</b>. Monthly cash flow is your personal <b>income statement</b>. Your business has the same two statements (the <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 3.1</a> teaches you to read them; lesson 3.2 links them in a model), and early on the two blur: money you leave in the business, or debt you take on for it, shows up in both.</p>
<p><b>Rules a pro follows when listing assets</b></p>
<ul><li>Use the balance on the latest statement, not memory.</li>
<li>Value a car at what it would sell for today (a pricing guide's private-party value), not what you paid.</li>
<li>Count your share of the business at its bank balance plus anything it's owed, minus what it owes. Don't count "what it could be worth" yet.</li>
<li>List every debt, even the 0% ones and money owed to family.</li></ul>
<p>A negative net worth at the start is common and is not a verdict. The <b>trend</b> is what matters: a pro updates this on the same day every month and watches the line.</p>
<h3>The words, with everyday examples</h3>
<ul><li><b>Assets</b> are what you own that's worth money: checking and savings, a car, a retirement account, cash the business holds.</li>
<li><b>Liabilities</b> are what you owe: card balances, a car loan, student loans, money a relative lent you.</li>
<li><b>Liquid</b> means you can spend it today without selling anything. Checking and savings are liquid; a car or a 401(k) isn't.</li>
<li><b>Cash flow</b> is direction, not size: $4,000 in and $4,200 out is −$200 a month, even with a good income.</li></ul>
<p>Net worth can be negative while cash flow is positive. That's the normal starting point for someone paying down debt: the monthly direction is right, and the snapshot improves month by month.</p>`,
 example:`<p><b>Worked example (sample person, numbers are illustrative).</b> Someone starting a small marketing service lists:</p>
<table class="t"><tr><th>Assets</th><th></th><th>Liabilities</th><th></th></tr>
<tr><td>Personal checking</td><td>$1,800</td><td>Card A (24.99%)</td><td>$3,200</td></tr>
<tr><td>Savings</td><td>$1,200</td><td>Card B (19.99%)</td><td>$900</td></tr>
<tr><td>Business checking</td><td>$2,500</td><td>Car loan (7.49%)</td><td>$8,500</td></tr>
<tr><td>Car (private-party value)</td><td>$11,000</td><td>Student loan (5.5%)</td><td>$12,000</td></tr>
<tr><td>Old 401(k)</td><td>$4,500</td><td></td><td></td></tr>
<tr><td><b>Total</b></td><td><b>$21,000</b></td><td><b>Total</b></td><td><b>$24,600</b></td></tr></table>
${VIZ.waterfall({title:"From what you own to net worth", sub:"Start with total assets, subtract each debt. The last bar is net worth.", fmt:"$",
 rows:[["Total assets", 21000, "total"],["Student loan (5.5%)", -12000],["Car loan (7.49%)", -8500],["Card A (24.99%)", -3200],["Card B (19.99%)", -900],["Net worth", -3600, "total"]]})}
<p>Net worth = $21,000 − $24,600 = <b>−$3,600</b>. Liquid cash (checking + savings) is only $3,000, while $4,100 sits on cards charging about 22 to 25%. That one observation already tells a planner the first three priorities: a cash cushion, the card debt, and keeping business money separate so the $2,500 isn't quietly spent.</p>`,
 exercise:{prompt:"Open your bank, card, loan, and retirement statements privately (never upload them here). Type each balance into the Net worth tracker and save a snapshot. Then write: your net worth, your liquid cash, and the single debt that costs you the most per month in interest.", tool:"networth"},
 quiz:[
  {q:"Assets are $18,000 and liabilities are $22,500. Net worth is:", o:["$40,500","$4,500","−$4,500","$0, since you can't have negative worth"], a:2, why:"$18,000 − $22,500 = −$4,500. Negative is common early on; the trend is what matters."},
  {q:"How should a car be valued on your net worth statement?", o:["What you paid","What it would sell for today","The loan balance","Leave it off"], a:1, why:"Use today's realistic sale value, and list the loan separately as a liability."},
  {q:"Your net worth statement is to you what which business statement is to a company?", o:["Income statement","Balance sheet","Cash flow statement","Tax return"], a:1, why:"Both list what you own and owe at a point in time."},
  {q:"What makes a net worth number trustworthy?", o:["Rounding to the nearest $1,000","Using balances from actual statements on a fixed day","Including expected future income","Using the highest value for each asset"], a:1, why:"Raw statements on the same day each month make the trend real."}
 ],
 practice:[
  {"t":"num","q":"Assets are $14,500 and liabilities are $19,000. What is net worth?","a":-4500,"unit":"$","hint":"Assets minus liabilities. It can be negative: type a minus sign.","why":"$14,500 − $19,000 = −$4,500."},
  {"t":"num","q":"Money in is $3,800 a month; money out is $4,050. What's monthly cash flow?","a":-250,"unit":"$","why":"$3,800 − $4,050 = −$250 a month, so savings shrink or debt grows."},
  {"t":"spot","q":"Which line of this net worth list breaks a pro's rule?","steps":["Checking: $1,400, from last month's statement","Car: $9,000, its private-party value today","Business: $6,000, what I think it'll be worth next year","Loan from my brother: $1,500"],"a":2,"why":"Count the business at its bank balance plus what it's owed, minus what it owes. Not what it might be worth someday."},
  {"t":"write","kind":"explain","q":"Explain the difference between net worth and cash flow, and why you track both.","look":["Net worth is a snapshot of where you stand: own minus owe","Cash flow is the monthly direction: in minus out","Positive cash flow is what improves net worth over time","The trend matters more than the starting number"]}
 ],
 sources:[["CFPB Your Money, Your Goals toolkit (net worth and cash flow tools)","https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/"]]},

"1.2": {title:"Read your raw statements: the 90-day spending audit", mins:45, split:[4,12,30], exMins:30, rw:true,
 skill:"Turn 90 days of bank and card statements into category totals and find your three biggest leaks.",
 core:`<p>Budgets built from memory miss 20 to 30% of spending in practice, mostly small card purchases and annual bills. Pros skip the guessing and go to the <b>raw material</b>: the last 90 days of every bank and card statement.</p>
<p><b>The audit, step by step</b></p>
<ol><li>Download 3 months of statements as CSV from each bank and card website (look for "Export" or "Download transactions"). Work on your own computer.</li>
<li>Put them in one spreadsheet. Delete transfers between your own accounts and card payments, or you'll count spending twice.</li>
<li>Tag each line with a category: housing, utilities, groceries, eating out, transport, insurance, health, debt, subscriptions, personal, giving, business.</li>
<li>Total each category per month, then average the three months.</li>
<li>Mark each category <b>need</b>, <b>want</b>, or <b>save/debt</b>.</li>
<li>Scan for subscriptions you forgot, fees (overdraft, late, foreign transaction), and any business costs paid from personal accounts.</li></ol>
<div class="card lime"><p><b>How to: merge your statements and total them in Google Sheets</b> (Excel works the same way)</p>
<ol><li><b>Download.</b> On each bank and card website, open the account's activity, choose the last 3 full months, and pick Download or Export as CSV.</li>
<li><b>Import.</b> In a blank Google Sheet: File, Import, Upload, choose the CSV, then "Insert new sheet". Repeat for each file. (Excel: Data, From Text/CSV.)</li>
<li><b>Combine.</b> Make a tab called All with six columns: Date, Description, Amount, Account, Category, Month. Paste each file's rows in, and type the account name (Checking, Card A) in the Account column. Delete any column that shows an account number.</li>
<li><b>Make signs match.</b> Banks often show spending as negative and card companies as positive. Pick one: spending positive. To flip a column, put =-c2 in a spare column (Sheets capitalizes formulas for you), fill it down, then copy and paste "values only" back over Amount.</li>
<li><b>Remove double counts.</b> Data, Create a filter. Filter Description for words like "payment", "transfer" and "autopay", and delete the card payments and moves between your own accounts.</li>
<li><b>Add the month.</b> In the first row of the Month column type =text(a2,"yyyy-mm") and fill it down.</li>
<li><b>Tag categories.</b> Sort by Description so the same store sits together, type the category once, and fill it down. This is the slow step: about 30 to 45 minutes for 3 months.</li>
<li><b>Total.</b> Insert, Pivot table. Rows: Category. Columns: Month. Values: Amount, summarized by sum. Or use a formula: =sumifs(c:c, e:e, "Groceries", f:f, "2026-10") adds Amount wherever Category is Groceries and Month is October 2026.</li>
<li><b>Check it ties.</b> The pivot's grand total for each month should equal the purchases on that month's statements, minus what you deleted in step 5. If it's off by more than a few dollars, look for a missing file or a row with the wrong sign.</li></ol>
<p class="note" style="margin-bottom:0">Type each category's three monthly totals into the Spending audit tool. The spreadsheet stays in your own account; don't share it.</p></div>
<p><b>Privacy rule for this course:</b> never paste statements, account numbers, or logins into this app, the tutor, or any chat. Type only category totals. Lesson AI1 covers the safe way to let an AI help.</p>
<p><b>Other raw sources</b> to read once a year: pay stubs (what's withheld and why), last year's tax return (your real tax rate), and loan agreements (true APR, fees, prepayment rules).</p>`,
 example:`<p><b>Worked example (illustrative).</b> Three months of eating out came to $310, $265, and $380. Average $318, which the person had guessed at "about $150". Subscriptions totaled $94 a month across 11 services, 4 unused. Two $35 late fees on Card B. One $129 design-software charge was a business cost on a personal card.</p>
<p>Three leaks found in an hour: $168 a month of untracked dining, $41 of unused subscriptions, and $70 of late fees. That's $279 a month, or <b>$3,348 a year</b>, enough to pay off Card B and part of Card A. The business charge moves to the business account and becomes a deductible expense (lesson 1.5).</p>`,
 exercise:{prompt:"Run the audit on your own computer. Enter the category totals for each of the 3 months in the Spending audit tool. Then write your 3 biggest leaks, what each costs per year, and one action for each.", tool:"audit"},
 quiz:[
  {q:"Why remove credit card payments from your checking account export?", o:["They aren't real","The purchases are already counted on the card statement, so you'd double count","They're tax deductible","Banks hide them anyway"], a:1, why:"The spending happened on the card. The payment just moves money."},
  {q:"What's the best source for real spending?", o:["Your memory of a typical month","Last 90 days of bank and card statements","A national average","Your budget from last year"], a:1, why:"Raw statements show what actually happened, including small and annual charges."},
  {q:"Which is safe to type into a course tool or AI chat?", o:["Your bank login","Full account numbers","Category totals like 'Groceries $420'","Card number and expiration"], a:2, why:"Totals are enough to learn and plan. Never share credentials or account numbers."},
  {q:"A $129 software charge for your business shows on your personal card. Best fix?", o:["Ignore it","Count it as personal entertainment","Move future charges to the business account and record this one as a business expense","Cancel the card"], a:2, why:"Keeping business costs in business accounts makes books clean and deductions provable."}
 ],
 practice:[
  {"t":"order","q":"Put the spending audit steps in order.","items":["Download 3 months of statements as CSV","Combine them in one spreadsheet","Delete transfers and card payments so nothing counts twice","Tag each line with a category","Total each category and average the 3 months","Mark each category need, want, or save/debt"],"why":"Gather, clean, tag, total, then judge."},
  {"t":"num","q":"Eating out was $240, $310, and $290 over three months. What's the monthly average?","a":280,"unit":"$","why":"($240 + $310 + $290) ÷ 3 = $280."},
  {"t":"num","q":"You find $55 a month in unused subscriptions. What's that per year?","a":660,"unit":"$","why":"$55 × 12 = $660."},
  {"t":"spot","q":"Which step of this audit will make the totals wrong?","steps":["Exported 90 days from checking and both cards","Tagged a $129 design app as business","Counted both the card purchases and the $600 card payment from checking","Averaged each category over 3 months"],"a":2,"why":"The card payment pays for purchases already counted on the card statement, so it double counts $600. Delete payments and transfers."},
  {"t":"write","kind":"scenario","q":"A friend offers to help by having you paste your bank statements into an AI chat. What do you say, and what's the safe way to get help?","look":["Never paste statements, account numbers, or logins into a chat","Share only category totals","Or export a CSV and delete account numbers first (lesson AI1)"]}
 ],
 sources:[["CFPB Your Money, Your Goals: tracking spending","https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/"],["FTC: how to recognize and avoid phishing scams","https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"]]},

"1.3": {title:"Build a zero-based budget (even with uneven income)", mins:40, split:[3,14,25], exMins:25,
 skill:"Write a monthly zero-based budget from your audit, sized to a conservative baseline income.",
 core:`<p>A <b>zero-based budget</b> gives every dollar of expected income a job before the month starts: income − planned spending − planned saving − planned debt payments = <b>$0</b>. Zero doesn't mean zero in the bank; it means nothing is unassigned.</p>
<p><b>Why pros prefer it over the 50/30/20 rule:</b> 50/30/20 (needs, wants, saving) is a useful check, but it's a ratio, not a plan. Zero-based forces a decision for every dollar, which is where behavior changes.</p>
<p><b>Order of assignment</b></p>
<ol><li>Essentials: housing, utilities, food, transport, insurance, minimum debt payments.</li>
<li>Your cushion: emergency fund and sinking funds (lesson 1.4).</li>
<li>Extra debt payments on the most expensive debt (lesson 1.6).</li>
<li>Wants, with a set amount, not "whatever's left".</li>
<li>A small buffer line for the unexpected.</li></ol>
<p><b>Uneven income (business owners):</b> budget on a <b>baseline</b>: your lowest month of the last 6, or what the business pays you on a fixed schedule. Any month you earn more, the extra goes in a fixed order: tax set-aside first, then emergency fund, then debt. Better still, pay yourself the same amount every two weeks from the business account, so your personal budget sees a steady paycheck. The <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.5</a> puts owner pay into your 13-week cash forecast. Money lesson 2.7, coming in Level 2, turns it into a written owner pay policy; until then, put your owner pay on the baseline income line of the Zero-based budget tool.</p>
<p>Review weekly for 10 minutes. At month end, compare plan vs actual, and adjust next month's plan, not your goals.</p>`,
 example:`<p><b>Worked example (illustrative).</b> Baseline take-home: $4,000 a month (steady owner pay plus part-time wages). From the audit:</p>
<table class="t"><tr><th>Line</th><th>Plan</th></tr>
<tr><td>Rent, utilities, phone, internet</td><td>$1,380</td></tr><tr><td>Groceries</td><td>$420</td></tr><tr><td>Gas and car insurance</td><td>$210</td></tr><tr><td>Health insurance (after marketplace credit)</td><td>$180</td></tr>
<tr><td>Debt minimums</td><td>$526</td></tr><tr><td>Extra to Card A</td><td>$200</td></tr><tr><td>Emergency fund</td><td>$250</td></tr><tr><td>Sinking funds</td><td>$214</td></tr>
<tr><td>Eating out and fun</td><td>$200</td></tr><tr><td>Personal and household</td><td>$120</td></tr><tr><td>Subscriptions (after cuts)</td><td>$60</td></tr><tr><td>Giving</td><td>$50</td></tr><tr><td>Buffer</td><td>$190</td></tr>
<tr><td><b>Left to assign</b></td><td><b>$0</b></td></tr></table>
${VIZ.stack({title:"This budget vs the 50/30/20 guide", sub:"Same $4,000 a month. Giving counts as a want here, as in the Zero-based budget tool.", fmt:"$", pct:true,
 rows:[{label:"This budget", parts:[["Needs",2716],["Wants",430],["Saving and extra debt",664],["Buffer",190]]},{label:"50/30/20 guide", parts:[["Needs",2000],["Wants",1200],["Saving and extra debt",800]]}]})}
<p>The 50/30/20 check: needs about 68%, wants about 11%, saving and extra debt about 17%, and a 5% buffer. Needs are high, which tells you the long-term levers are housing and income, not lattes.</p>`,
 exercise:{prompt:"Build next month's plan in the Zero-based budget tool using your audit averages and a conservative baseline income. Get 'left to assign' to $0. Write your baseline income, how you chose it, and the rule for months you earn more.", tool:"budget"},
 quiz:[
  {q:"In a zero-based budget, 'zero' means:", o:["Your bank balance hits $0","Every dollar of income is assigned a job","You spend nothing on wants","Your net worth is zero"], a:1, why:"Income minus every planned use equals zero."},
  {q:"Your income was $3,100, $5,200, $4,000, $3,600, $6,000, $4,400 over 6 months. A conservative baseline is:", o:["$6,000","$4,383 (the average)","$3,100 (the lowest)","$5,200"], a:2, why:"Budget on the low month; extra months fill taxes, cushion, and debt."},
  {q:"What goes first when a big month brings extra business income?", o:["A vacation","The tax set-aside","New equipment","Investing in stocks"], a:1, why:"Part of every business dollar already belongs to the IRS and Maine Revenue Services."},
  {q:"Month-end plan vs actual shows groceries $90 over. A pro would:", o:["Abandon the budget","Adjust next month's plan or cut another line to cover it","Use the credit card","Ignore it"], a:1, why:"Budgets improve by small monthly corrections."}
 ],
 practice:[
  {"t":"num","q":"Your last 6 months of income: $3,400, $4,900, $3,900, $2,950, $5,600, $4,100. What baseline income should you budget on?","a":2950,"unit":"$","why":"The lowest month, $2,950. Extra in better months goes to tax, then emergency fund, then debt."},
  {"t":"num","q":"Income is $4,000 and you've assigned $3,830 so far. How much is left to assign?","a":170,"unit":"$","why":"$4,000 − $3,830 = $170. Give it a job until this reads $0."},
  {"t":"order","q":"Put the order of assignment for a zero-based budget in order.","items":["Essentials: housing, utilities, food, transport, insurance, minimum payments","Cushion: emergency fund and sinking funds","Extra payments on the most expensive debt","Wants, with a set amount","A small buffer for the unexpected"],"why":"Protect what you must pay, build safety, cut expensive debt, then spend on wants."},
  {"t":"write","kind":"explain","q":"Why does a zero-based budget change behavior more than the 50/30/20 rule?","look":["50/30/20 is a ratio to check against, not a plan","Zero-based makes you decide a job for every dollar before the month","Decisions made ahead beat willpower in the moment"]},
  {"t":"write","kind":"scenario","q":"At month end, eating out is $120 over plan for the third month in a row. What do you do?","look":["Adjust next month's plan to reality or cut another line to cover it","Doesn't drop the goal or give up on the budget","Looks for the cause (habit, schedule, social plans)"]}
 ],
 sources:[["CFPB Your Money, Your Goals: spending plan tools","https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/"]]},

"1.4": {title:"Emergency fund and sinking funds", mins:35, split:[3,10,20], exMins:20,
 skill:"Size an emergency fund from essential expenses and set monthly sinking-fund amounts for every irregular bill.",
 core:`<p>An <b>emergency fund</b> is for the unexpected: job or client loss, a medical bill, a car that won't start. A <b>sinking fund</b> is for the expected but irregular: car registration and excise tax, tires, holidays, annual software, winter heating. Most "emergencies" are really unfunded sinking funds.</p>
<p><b>How much?</b> The CFPB says the right size "depends on your situation" and suggests starting from the unexpected costs you've actually had. A common planner rule of thumb is 3 to 6 months of <b>essential</b> expenses. With uneven self-employment income, aim for the top of that range. Build it in stages:</p>
<ol><li>Starter: one month of essentials.</li><li>Stable: 3 months.</li><li>Full: 6 months (business owners).</li></ol>
<p><b>Where to keep it:</b> safe, easy to reach, and a little out of sight. An FDIC-insured bank or NCUA-insured credit union savings account, ideally a high-yield one at a different bank from your checking, fits. Not in stocks: emergencies and market drops often arrive together.</p>
<p><b>Sinking fund math:</b> annual cost ÷ months until due = monthly amount. Keep them in labeled savings "buckets" (many banks offer these).</p>
<p><b>Business note:</b> your business needs its own cash reserve too; the <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.5</a> builds it with a 13-week cash forecast, and lesson 2.2 sizes the startup cushion. Don't let one fund quietly cover the other.</p>`,
 example:`<p><b>Worked example (illustrative, from the budget in 1.3).</b> Essentials: rent and utilities $1,380 + groceries $420 + car $210 + health $180 + debt minimums $526 = <b>$2,716 a month</b>.</p>
<ul><li>Starter goal: $2,716. Stable: $8,148. Full (6 months): $16,296.</li>
<li>At $250 a month plus the $1,200 already saved, the starter goal is reached in month 7 ($1,516 to go ÷ $250 = 6.1 months). Adding one $1,000 good business month gets there in month 3.</li></ul>
${VIZ.line({title:"Emergency fund growth at $250 a month", sub:"Starting from $1,200 saved. The full 6-month goal ($16,296) takes about 5 years at this pace, which is why good business months matter.", h:230,
 x:{t:"Month", fmt:"n", ticks:[0,6,12,18,24,30,36]}, y:{fmt:"$", tick:"$k"}, area:true,
 series:[{n:"Emergency fund", pts:Array.from({length:37}, (_, m) => [m, 1200 + 250 * m])}],
 refs:[{y:2716, t:"Starter: $2,716"},{y:8148, t:"Stable: $8,148"}], marks:[{x:7, t:"Month 7"},{x:28, t:"Month 28"}]})}
<p>Sinking funds, Maine style: car excise tax and registration $420 a year ($35 a month), repairs and snow tires $720 ($60), holidays $600 ($50), winter heating top-ups $480 ($40), medical deductible $348 ($29). Total <b>$214 a month</b>. When the January excise bill arrives, it's already paid for.</p>`,
 exercise:{prompt:"In the Emergency and sinking funds tool, enter your essential monthly costs and list every irregular bill from your audit and last year's statements. Write your starter, stable, and full targets, where the money will live, and the date you'll hit the starter goal.", tool:"efund"},
 quiz:[
  {q:"Which is a sinking fund, not an emergency fund, expense?", o:["Sudden job loss","Annual car registration and excise tax","An ER visit","Your biggest client leaving"], a:1, why:"It's known in advance, just irregular."},
  {q:"Essential expenses are $2,500 a month and income is uneven. A full emergency fund target is about:", o:["$2,500","$7,500","$15,000","$50,000"], a:2, why:"6 months × $2,500 = $15,000 for variable income."},
  {q:"Best place for an emergency fund:", o:["An index fund","Insured high-yield savings account","Crypto","Cash in your car"], a:1, why:"Safe, liquid, insured, and separate from daily spending."},
  {q:"A $600 bill is due in 8 months. Monthly sinking fund amount:", o:["$50","$75","$100","$600"], a:1, why:"$600 ÷ 8 = $75."}
 ],
 practice:[
  {"t":"num","q":"Essential expenses are $2,800 a month and your income is uneven. What's a full (6-month) emergency fund target?","a":16800,"unit":"$","why":"$2,800 × 6 = $16,800."},
  {"t":"num","q":"A $540 bill is due in 9 months. What should go into its sinking fund each month?","a":60,"unit":"$","why":"$540 ÷ 9 = $60."},
  {"t":"spot","q":"Which choice about the emergency fund is a mistake?","steps":["Starter goal: one month of essentials","Kept in an FDIC-insured high-yield savings account","At a different bank from checking, so it's a little out of sight","Invested in a stock index fund to grow faster"],"a":3,"why":"Emergencies and market drops often come together. Keep it safe and easy to reach."},
  {"t":"write","kind":"case","q":"Sort these into emergency fund or sinking fund, with a reason: car excise tax, a client cancels, snow tires, a dental emergency, holiday gifts.","look":["Sinking: excise tax, snow tires, holiday gifts (known, just irregular)","Emergency: losing a client, dental emergency (unexpected)","Notes that most \"emergencies\" are really unfunded sinking funds"]}
 ],
 sources:[["CFPB: An essential guide to building an emergency fund","https://www.consumerfinance.gov/start-small-save-up/start-saving/an-essential-guide-to-building-an-emergency-fund/"],["FDIC: understanding deposit insurance","https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance"]]},

"1.5": {title:"Accounts, automation, and separating business money", mins:35, split:[4,10,20], exMins:20,
 skill:"Design an account map that separates personal and business money and automates saving, bills, taxes, and owner pay.",
 core:`<p>Pros don't rely on willpower; they rely on plumbing. The goal is an account setup where the right thing happens automatically.</p>
<table class="t"><tr><th>Account</th><th>Job</th></tr>
<tr><td>Business checking</td><td>All business income lands here; all business costs leave from here.</td></tr>
<tr><td>Business tax savings</td><td>A set % of every deposit moves here for estimated taxes (lesson 1.7).</td></tr>
<tr><td>Personal checking</td><td>Receives your owner pay and any wages; pays bills.</td></tr>
<tr><td>Personal high-yield savings</td><td>Emergency fund and sinking-fund buckets.</td></tr>
<tr><td>Spending card</td><td>Paid in full automatically every month.</td></tr></table>
<p><b>Why separate business money?</b> The IRS requires records that support every business expense, and mixing makes that painful. Separate accounts make bookkeeping fast, deductions provable, and, if you form an LLC, they help keep its liability protection intact.</p>
<p><b>Automate on payday:</b> owner pay moves to personal checking on a fixed schedule; the same day, transfers move to savings and sinking funds; bills autopay at least the minimum; you review once a week.</p>
<p><b>Deposit insurance:</b> FDIC (banks) and NCUA (credit unions) insure up to $250,000 per depositor, per institution, per ownership category. Check the bank is insured before opening.</p>
<p>The <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.1</a> walks through registering the business and opening its bank account, and lesson 2.4 sets up the books. The Profit First allocation method is Money lesson 2.5, coming in Level 2; until then, write your percentages into the Account map tool.</p>`,
 example:`<p><b>Worked example (illustrative).</b> A client pays $800 into business checking. On the 1st and 15th: 25% of deposits since last transfer moves to business tax savings; $1,000 owner pay moves to personal checking. On the 2nd and 16th: $125 to emergency savings, $107 to sinking funds, $100 extra to Card A. Rent, phone, and insurance autopay on the 3rd.</p>
${VIZ.tree({title:"Where each dollar goes, automatically", sub:"Step 1, on the 1st and 15th: business checking splits.", q:"Client pays $800 → Business checking (all business income and costs)",
 br:[{w:"25% of deposits", t:"Business tax savings", d:"For quarterly estimated taxes (lesson 1.7)", tone:"wait"},{w:"$1,000 on the 1st and 15th", t:"Owner pay → personal checking", tone:"good"},{w:"As they come", t:"Business costs", d:"Software, insurance, contractors"}]})}
${VIZ.tree({sub:"Step 2, on the 2nd and 16th: personal checking splits.", q:"Personal checking (owner pay and any wages)",
 br:[{w:"$125", t:"Emergency savings", tone:"good"},{w:"$107", t:"Sinking funds", tone:"good"},{w:"$100", t:"Extra to Card A", tone:"good"},{w:"Autopay on the 3rd", t:"Rent, phone, insurance"}]})}
<p>The owner now makes about four decisions a month instead of forty, and the tax money is never "found" and spent.</p>`,
 exercise:{prompt:"Use the Account map tool to design your setup: name each account, its job, and every automatic transfer with its date and amount. Then write which accounts you'll open or rename this week.", tool:"accounts"},
 quiz:[
  {q:"Why keep a separate business checking account?", o:["It earns more interest","Clean records that prove deductions, faster books, and protecting an LLC's separateness","The IRS charges a fee otherwise","Banks require it for all freelancers"], a:1, why:"Separation is the foundation of clean books and provable deductions."},
  {q:"FDIC insurance covers up to:", o:["$100,000 total","$250,000 per depositor, per bank, per ownership category","Unlimited","Only business accounts"], a:1, why:"Same limit applies at NCUA-insured credit unions."},
  {q:"The best time to move money to savings is:", o:["End of the month, if anything's left","Automatically, on payday","Once a year","When you remember"], a:1, why:"Pay yourself first, automatically."},
  {q:"Where should the tax set-aside live?", o:["Personal checking","A separate business tax savings account","Your emergency fund","Invested in stocks"], a:1, why:"Out of sight, earmarked, and safe until the due date."}
 ],
 practice:[
  {"t":"order","q":"A client pays $800. Put what happens next in order.","items":["The $800 lands in business checking","25% moves to business tax savings","Owner pay moves to personal checking on the 1st or 15th","Transfers go to emergency and sinking funds the next day","Bills autopay from personal checking"],"why":"Income lands in the business, tax comes off first, then you pay yourself, then savings, then bills."},
  {"t":"num","q":"You set aside 25% of business deposits for tax. Deposits this month total $3,200. How much goes to tax savings?","a":800,"unit":"$","why":"$3,200 × 0.25 = $800."},
  {"t":"spot","q":"Which setup weakens your records and an LLC's protection?","steps":["All client payments land in business checking","Business software is paid from the business card","Groceries are paid from business checking when personal is low","Owner pay moves to personal checking twice a month"],"a":2,"why":"Paying personal costs from the business mixes the money. Pay yourself owner pay first, then spend from personal."},
  {"t":"write","kind":"teach","q":"Explain to someone starting a side business why a separate business account matters, in 3 sentences or fewer.","look":["The IRS requires records that support business expenses","Separation makes bookkeeping fast and deductions provable","It helps keep an LLC's liability protection intact"]}
 ],
 sources:[["IRS Publication 583: Starting a Business and Keeping Records","https://www.irs.gov/publications/p583"],["IRS: Recordkeeping for small businesses","https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping"],["FDIC: understanding deposit insurance","https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance"]]},

"1.6": {title:"Debt and credit: what borrowing really costs", mins:45, split:[5,12,30], exMins:30, rw:true,
 skill:"List every debt with its true APR and choose a payoff order (avalanche or snowball) with a dated payoff plan.",
 core:`<p><b>APR</b> is the yearly cost of borrowing. Credit card interest is charged monthly: balance × APR ÷ 12. At the Federal Reserve's latest reading (Q3 2026), cards that charged interest averaged <b>22.36% APR</b>. Few investments reliably earn that, so paying a card down is a guaranteed 22% return.</p>
<p><b>Two payoff methods</b> (always pay every minimum first; extra money goes to one target):</p>
<ul><li><b>Avalanche:</b> target the highest APR first. Lowest total interest. Pros' default.</li>
<li><b>Snowball:</b> target the smallest balance first. Faster early wins, which some people need to stick with it.</li></ul>
<p>Your card statement includes a required minimum payment warning showing how long minimums alone would take. Read it once; it's motivating.</p>
<p><b>Credit reports and scores.</b> You can pull free reports from Equifax, Experian, and TransUnion <b>every week</b> at AnnualCreditReport.com, the only official site. FICO scores weigh: payment history 35%, amounts owed 30%, length of history 15%, new credit 10%, credit mix 10%.</p>
${VIZ.stack({title:"What goes into a FICO score", sub:"The first two parts, paying on time and keeping balances low, are two thirds of it.", fmt:"%", pct:true,
 rows:[{label:"", parts:[["Payment history",35],["Amounts owed",30],["Length of history",15],["New credit",10],["Credit mix",10]]}]})}<p> So the two biggest levers are: never pay late (autopay the minimum) and keep card balances low relative to limits (utilization; under 30% is a common target, lower is better).</p>
<p>Check each report for accounts you don't recognize, wrong balances, and late payments that weren't late. Dispute errors with the bureau and the company that reported them.</p>
<h3>Two ideas in plain words</h3>
<p><b>How card interest grows.</b> Each month the card company multiplies your balance by the APR ÷ 12 and adds it on. Next month, you're charged interest on that interest too. That's why minimum payments alone can take years: most of the minimum goes to interest, not the balance.</p>
<p><b>Utilization</b> is how much of your card limits you're using: total balances ÷ total limits. A $1,500 balance on a $5,000 limit is 30%. Paying the balance down before the statement closes lowers the number the bureaus see.</p>`,
 example:`<p><b>Worked example (illustrative).</b> Debts: Card A $3,200 at 24.99% (min $96), Card B $900 at 19.99% (min $35), car $8,500 at 7.49% (min $265), student loan $12,000 at 5.5% (min $130). Card A's interest alone this month: $3,200 × 24.99% ÷ 12 = <b>$66.64</b>.</p>
<p>With $200 extra a month, open the Debt payoff tool to compare: avalanche targets Card A first, snowball targets Card B first. Here both cards are small and close in rate, so the difference is modest, and the plan is debt-free on cards within about 15 months either way. The bigger win is the extra $200 itself: all four debts are gone in 39 months instead of 121 on minimums alone, saving about $4,250 in interest.</p>
${VIZ.line({title:"Total debt: minimums only vs $200 extra (avalanche)", sub:"From the Debt payoff tool's simulation of these four debts.", h:240,
 x:{t:"Month", fmt:"n", ticks:[0,24,48,72,96,120]}, y:{fmt:"$", tick:"$k"},
 series:[{n:"Minimums only: 121 months, $7,255 interest", pts:[[0, 24600], [3, 23583], [6, 22542], [9, 21477], [12, 20385], [15, 19268], [18, 18123], [21, 16949], [24, 15746], [27, 14513], [30, 13248], [33, 11950], [36, 10721], [39, 10265], [42, 9794], [45, 9307], [48, 8802], [51, 8278], [54, 7736], [57, 7173], [60, 6834], [63, 6537], [66, 6235], [69, 5929], [72, 5619], [75, 5305], [78, 4987], [81, 4664], [84, 4337], [87, 4005], [90, 3668], [93, 3327], [96, 2981], [99, 2631], [102, 2275], [105, 1915], [108, 1549], [111, 1179], [114, 804], [117, 423], [120, 37], [121, 0]]},{n:"$200 extra: 39 months, $3,006 interest", pts:[[0, 24600], [3, 22971], [6, 21278], [9, 19519], [12, 17691], [15, 15791], [18, 13843], [21, 11860], [24, 9840], [27, 7788], [30, 5708], [33, 3599], [36, 1460], [39, 0]]}]})}
<p>Utilization check: Card A limit $5,000 means 64% used; Card B limit $2,000 means 45%. Paying Card A below $1,500 likely lifts the score noticeably.</p>`,
 exercise:{prompt:"Pull your three credit reports at AnnualCreditReport.com and review them privately. Enter each debt in the Debt payoff tool (balance, APR, minimum). Write: your chosen method and why, your card-debt-free month, any report errors and how you'll dispute them, and your current utilization.", tool:"debt"},
 quiz:[
  {q:"A $2,400 card balance at 24% APR costs about how much interest this month?", o:["$24","$48","$576","$240"], a:1, why:"$2,400 × 24% ÷ 12 = $48."},
  {q:"The avalanche method targets:", o:["Smallest balance","Highest APR","Newest debt","Largest balance"], a:1, why:"Highest rate first minimizes total interest."},
  {q:"The biggest factor in a FICO score is:", o:["Credit mix","Payment history","Number of cards","Income"], a:1, why:"Payment history is 35%; income isn't in the score at all."},
  {q:"The official site for free weekly credit reports is:", o:["Any credit-score app","AnnualCreditReport.com","Your bank's website","freecreditreport.com"], a:1, why:"The FTC names AnnualCreditReport.com as the only authorized source."}
 ],
 practice:[
  {"t":"num","q":"A $1,800 card balance has a 22% APR. About how much interest does it cost this month?","a":33,"tol":0.5,"unit":"$","hint":"Balance × APR ÷ 12. Use 0.22 for 22%.","why":"$1,800 × 0.22 ÷ 12 = $33."},
  {"t":"num","q":"Your cards have $2,100 in balances and $7,000 in limits. What's your utilization, as a percent?","a":30,"unit":"%","why":"$2,100 ÷ $7,000 = 0.30 = 30%."},
  {"t":"order","q":"Order these FICO factors from biggest weight to smallest.","items":["Payment history (35%)","Amounts owed (30%)","Length of credit history (15%)","New credit and credit mix (10% each)"],"why":"Paying on time and keeping balances low are the two biggest levers."},
  {"t":"spot","q":"Debts: Card A $3,000 at 25%, Card B $700 at 20%, car loan $8,000 at 7%. Which statement about the avalanche method is wrong?","steps":["Pay every minimum first","Put all extra money on Card A, the highest APR","When Card A is gone, roll its payment to Card B","Avalanche targets Card B first because it's the smallest"],"a":3,"why":"Targeting the smallest balance is the snowball method. Avalanche targets the highest APR."},
  {"t":"write","kind":"explain","q":"Why is paying off a 22% credit card a better \"investment\" than most investments?","look":["Every dollar paid saves 22% a year in interest, guaranteed","Few investments reliably earn that much","No risk: the saving is certain"]}
 ],
 sources:[["Federal Reserve G.19 Consumer Credit (Nov 6, 2026 release): card APR 22.36% on accounts assessed interest","https://www.federalreserve.gov/releases/G19/current/default.htm"],["myFICO: what's in your credit score","https://www.myfico.com/credit-education/whats-in-your-credit-score"],["FTC: free credit reports","https://consumer.ftc.gov/articles/free-credit-reports"]]},

"1.7": {title:"Taxes from day one: the self-employed set-aside", mins:45, split:[6,12,25], exMins:25,
 skill:"Estimate federal income, self-employment, and Maine tax on business profit and set a set-aside % and quarterly payment.",
 core:`<p>No employer withholds tax from business income, so you do it yourself. There are three layers:</p>
<table class="t"><tr><th>Tax</th><th>2026 rule (single filer)</th></tr>
<tr><td>Self-employment tax</td><td>15.3% (12.4% Social Security + 2.9% Medicare) on 92.35% of net profit. The Social Security part stops at $184,500 of combined earnings. Half is deductible.</td></tr>
<tr><td>Federal income tax</td><td>Standard deduction $16,100. Brackets: 10% to $12,400, 12% to $50,400, 22% to $105,700, 24% to $201,775, then 32%, 35%, 37%. Most sole proprietors also get the qualified business income (QBI) deduction of up to 20%, made permanent by 2025 law.</td></tr>
<tr><td>Maine income tax</td><td>Standard deduction $15,700 plus $5,300 personal exemption. 5.8% to $27,400, 6.75% to $64,850, 7.15% above.</td></tr></table>
<p><b>Quarterly estimated payments.</b> If you expect to owe $1,000 or more beyond withholding, the IRS wants payments by <b>April 15, June 15, September 15, and January 15</b>. Maine uses the same dates (Form 1040ES-ME). Your next one is <b>January 15, 2027</b>, for September to December 2026 income.</p>
${VIZ.timeline({title:"2027 estimated tax due dates (federal and Maine)", sub:"Each payment covers the months before it.", items:[{w:"Jan 15, 2027", t:"Q4 2026", d:"Sep to Dec 2026 income", hot:1},{w:"Apr 15, 2027", t:"Q1 2027", d:"Jan to Mar"},{w:"Jun 15, 2027", t:"Q2 2027", d:"Apr and May"},{w:"Sep 15, 2027", t:"Q3 2027", d:"Jun to Aug"},{w:"Jan 18, 2028", t:"Q4 2027", d:"Sep to Dec"}]})}
<p><b>Safe harbor:</b> you avoid the federal underpayment penalty if you pay at least 90% of this year's tax or 100% of last year's total tax (110% if last year's AGI was over $150,000). Paying last year's tax ÷ 4 each quarter is the simplest safe plan once you have a prior-year return.</p>
<p><b>The habit:</b> move a fixed % of every business deposit to tax savings (lesson 1.5). Use the Tax set-aside planner to find your %. This is an estimate to plan with, not tax advice; confirm with a CPA or enrolled agent when your income settles. The <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.7</a> covers deductions and the tax side of owner draws, and lesson 2.4 covers the records that prove them.</p>
<h3>How the pieces fit, in plain words</h3>
<ul><li><b>A deduction</b> lowers the income that tax is figured on. It doesn't come off your tax bill dollar for dollar. A $1,000 deduction at a 10% rate saves $100.</li>
<li><b>AGI</b> (adjusted gross income) is your income after a few adjustments, like half of self-employment tax. Many rules start from it.</li>
<li><b>Brackets are marginal.</b> Moving into the 12% bracket only taxes the dollars above the line at 12%; the first dollars stay at 10%. That's why your <b>effective rate</b> (total tax ÷ income) is always lower than your top bracket.</li>
<li><b>Self-employment tax is separate from income tax.</b> It pays your Social Security and Medicare, and it applies from the first dollar of profit (once profit is $400 or more), even if you owe no income tax.</li></ul>`,
 example:`<p><b>Worked example: $30,000 net profit, no other income, single, 2026 rules.</b></p>
<ul><li>Self-employment tax: $30,000 × 92.35% × 15.3% = <b>$4,239</b>. Half ($2,119) is deductible, so AGI = $27,881.</li>
<li>Federal: $27,881 − $16,100 standard deduction = $11,781. QBI deduction 20% × $11,781 = $2,356 (it's limited by taxable income here). Taxable $9,425 × 10% = <b>$942</b>.</li>
<li>Maine: $27,881 − $15,700 − $5,300 = $6,881 × 5.8% = <b>$399</b>.</li>
<li>Total about <b>$5,580</b>, or 18.6% of profit. Quarterly payments about $1,395.</li></ul>
<p>Notice self-employment tax is the biggest piece at this income, and it applies even when income tax is small. At $60,000 profit the total rises to roughly 24%, which is why many owners set aside 25 to 30% until they have real numbers.</p>
${VIZ.stack({title:"Where $30,000 of profit goes", sub:"Self-employment tax is the biggest bite at this income.", fmt:"$",
 rows:[{label:"", parts:[["Self-employment tax",4239],["Federal income tax",942],["Maine income tax",399],["Yours after tax",24420]]}]})}
${VIZ.line({title:"Total tax as a share of profit", sub:"Same rules, single filer, no other income. From the Tax set-aside planner.", h:220,
 x:{t:"Profit", fmt:"$k", ticks:[10000,20000,40000,60000,80000,100000]}, y:{fmt:"%", min:0},
 series:[{n:"Total tax rate", pts:[[10000,14.1],[20000,15.1],[30000,18.6],[40000,20.9],[50000,22.4],[60000,23.5],[80000,25],[100000,27]]}], marks:[{x:30000, t:"18.6%"},{x:60000, t:"23.5%"}]})}`,
 exercise:{prompt:"Enter your expected 2026 business profit and any wages in the Tax set-aside planner. Write your set-aside %, your quarterly federal and Maine amounts, and the date you'll make the January 15, 2027 payment (IRS Direct Pay and Maine's online portal both work).", tool:"tax"},
 quiz:[
  {q:"Self-employment tax in 2026 is:", o:["7.65% of profit","15.3% on 92.35% of net profit","22% flat","Only due over $50,000"], a:1, why:"Social Security plus Medicare, both halves, since you're the employer and employee."},
  {q:"The four federal estimated tax due dates are:", o:["Jan 1, Apr 1, Jul 1, Oct 1","Apr 15, Jun 15, Sep 15, Jan 15","Monthly","Only April 15"], a:1, why:"The periods are uneven, which surprises people: June 15 comes just two months after April."},
  {q:"Last year's total tax was $4,800 and AGI was $40,000. A safe-harbor quarterly federal payment is:", o:["$1,200","$1,320","$480","$4,800"], a:0, why:"100% of last year's tax ÷ 4 = $1,200 (110% applies only above $150,000 AGI)."},
  {q:"Where should the tax money sit until it's due?", o:["Spent, then repaid from a refund","A separate savings account","Personal checking","Invested in stocks"], a:1, why:"Safe and untouched, so the payment is never a scramble."}
 ],
 practice:[
  {"t":"num","q":"Net profit is $20,000. Self-employment tax is 15.3% on 92.35% of profit. How much is it, to the nearest dollar?","a":2826,"tol":2,"unit":"$","hint":"$20,000 × 0.9235, then × 0.153.","why":"$20,000 × 0.9235 = $18,470; × 0.153 = $2,826."},
  {"t":"num","q":"Last year's total tax was $6,000 and AGI was $45,000. What's a safe-harbor quarterly federal payment?","a":1500,"unit":"$","why":"100% of last year's tax ÷ 4 = $1,500."},
  {"t":"order","q":"Put the four federal estimated tax due dates in order for income earned in a calendar year.","items":["April 15","June 15","September 15","January 15 of the next year"],"why":"They aren't evenly spaced: June is only two months after April."},
  {"t":"spot","q":"Which step of this tax estimate is wrong? $30,000 profit, single, 2026.","steps":["SE tax = $30,000 × 92.35% × 15.3% = $4,239","AGI = $30,000 − half of SE tax ($2,119) = $27,881","Federal: since I'm in the 10% bracket, no self-employment tax is due","Maine: $27,881 − $15,700 − $5,300 = $6,881 × 5.8%"],"a":2,"why":"Self-employment tax is due on profit regardless of your income tax bracket. It's often the biggest piece."},
  {"t":"write","kind":"explain","q":"A friend says \"I moved into a higher tax bracket, so now all my income is taxed more.\" Explain why that's wrong.","look":["Brackets are marginal: only dollars above the line get the higher rate","Earlier dollars stay at the lower rates","Earning more never lowers take-home from income tax alone"]}
 ],
 sources:[["IRS: 2026 inflation adjustments (brackets, standard deduction)","https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill"],["SSA: 2026 contribution and benefit base $184,500","https://www.ssa.gov/oact/COLA/cbb.html"],["IRS: self-employment tax","https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes"],["IRS: estimated tax FAQs (dates, safe harbor)","https://www.irs.gov/node/19296"],["Maine Revenue Services: 2026 individual tax rate schedules","https://www.maine.gov/revenue/sites/maine.gov.revenue/files/2026-05/ind_tax_rate_sched_2026_rev.pdf"],["Maine Form 1040ES-ME (2026)","https://www.maine.gov/revenue/sites/maine.gov.revenue/files/inline-files/26_1040es_fillable.pdf"],["RSM: QBI deduction made permanent","https://www.rsmus.com/insights/services/business-tax/obbba-tax-qbi-deduction"]]},

"AI1": {title:"AI agents for your money: tracking and alerts", mins:35, split:[3,12,20], exMins:20, ai:true,
 skill:"Choose which money tasks to hand to an AI agent, at what level of autonomy, with written guardrails.",
 core:`<p>Agentic AI can do the boring 80% of money management: categorizing transactions, spotting unusual charges, reminding you of due dates, and drafting your monthly review. It should never be the one deciding or moving money.</p>
<p><b>The autonomy ladder</b>, adapted for money from the business course. Money stops at rung 4: there is no fully autonomous rung.</p>
${VIZ.flow({title:"The money autonomy ladder", sub:"Nothing on any rung moves money.", steps:[{tag:"Rung 1", t:"Ask", d:"You paste totals and ask questions."},{tag:"Rung 2", t:"Draft", d:"The agent prepares a categorized summary or budget draft; you approve."},{tag:"Rung 3", t:"Alert", d:"The agent watches read-only data and notifies you: low balance, bill due, unusual charge, price rise."},{tag:"Rung 4 · top", t:"Act within rules", d:"Only reversible, low-stakes actions you pre-approved, like filing a receipt.", k:"stop"}]})}
<p><b>Guardrails a pro writes down</b></p>
<ul><li>No AI tool ever holds your bank password. Connect only through your bank's official read-only data-sharing (many banks use services like Plaid), or export a CSV and delete account numbers first.</li>
<li>Agents never move money, pay bills, apply for credit, or file taxes on their own.</li>
<li>Check the agent's totals against the statement each month; if they don't tie, find out why.</li>
<li>Treat any message asking you to "verify" an account or move money as a scam until proven otherwise.</li></ul>
<p><b>Good first jobs:</b> categorizing exported transactions, a weekly "what changed" summary, a bill and tax-date calendar with reminders, and a subscription audit every quarter. Accounting software like QuickBooks or Wave already includes AI categorization for the business side. The <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.4</a> sets up the books now; Money lesson 2.4, coming in Level 2, adds the monthly close.</p>`,
 example:`<p><b>Worked example.</b> Once a month, export each account's CSV, delete account numbers, and give the agent this instruction: "Categorize these transactions into my budget categories, total each one, compare to my plan, list anything over plan by more than 10%, any new recurring charge, and any fee. Don't recommend investments."</p>
<p>Ten minutes of review replaces about two hours of manual sorting. Then a calendar agent sends reminders 7 days before each card due date and each tax deadline (next: January 15, 2027). Both are rung 2 and 3: nothing moves without you.</p>`,
 exercise:{prompt:"In the AI money planner, list 8 recurring money tasks with minutes per month and rate them. Pick your top 2. For each, write the rung you'll start on, exactly what data it gets (and what it never gets), and how you'll check its work.", tool:"aimoney"},
 quiz:[
  {q:"Which task is safe to give an AI agent first?", o:["Paying your bills automatically","Categorizing exported transactions for your review","Applying for a credit line","Filing your quarterly taxes"], a:1, why:"Read-only and reviewed by you: rung 2."},
  {q:"How should an AI tool connect to your bank, if at all?", o:["Give it your username and password","Official read-only data sharing, or an exported CSV with account numbers removed","Screenshot your login page","Email your statements to it"], a:1, why:"Never hand over credentials."},
  {q:"The agent's grocery total is $80 higher than your statement. You should:", o:["Trust the agent","Find out why before relying on it","Turn off the budget","Ignore it"], a:1, why:"Agent output gets checked against raw statements."},
  {q:"A text says your account is locked and asks you to confirm by moving funds. This is most likely:", o:["Your bank","A scam","Your AI agent","The IRS"], a:1, why:"Requests to move money or 'verify' are classic phishing."}
 ],
 practice:[
  {"t":"spot","q":"Which setup breaks a money guardrail?","steps":["Agent categorizes a CSV with account numbers removed","Bank connection is read-only through the bank's official data sharing","Agent has your bank password so it can log in and pay bills","You compare the agent's totals with the statement each month"],"a":2,"why":"No AI tool ever holds your bank password, and agents never move money."},
  {"t":"num","q":"Sorting transactions by hand takes 120 minutes a month; with the agent it's a 10-minute review. How many minutes a year do you save?","a":1320,"unit":"minutes","why":"110 minutes × 12 = 1,320 minutes, or 22 hours."},
  {"t":"write","kind":"scenario","q":"You get a text: \"Your account is locked. Move your balance to this secure account to protect it.\" What do you do?","look":["Treat it as a scam (phishing)","Don't reply, click, or move money","Contact the bank using the number on your card or its official app"]},
  {"t":"write","kind":"teach","q":"Write the instruction you'd give an agent for your monthly money review, including what it must not do.","look":["Gives it exported data with account numbers removed","Asks for categories, totals vs plan, new recurring charges, fees","Says it must not recommend investments or move money","You check its totals against the statement"]}
 ],
 sources:[["FTC: how to recognize and avoid phishing scams","https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"],["Business Owner Course, lesson AI1: the autonomy ladder", window.BIZ]]}
},

outlines: {
"2.1":["Credit reports and scores in depth","Read all 3 reports line by line, dispute errors, raise your score on purpose.","Credit plan + a dispute letter (if needed)"],
"2.2":["Debt strategy and refinancing","Compare balance transfers, consolidation loans, and refinancing by total cost.","Payoff schedule with interest saved vs minimums"],
"2.3":["Self-employment taxes in depth","Schedule C, deductions, QBI, home office, vehicle, Maine specifics.","Annual tax plan with quarterly payments"],
"2.4":["Bookkeeping and the monthly close","Set up books in Wave or QuickBooks, reconcile, close every month. Pairs with Business course lesson 3.1.","3 months of reconciled books"],
"2.5":["Profit First for your business","Allocate every deposit to profit, owner pay, tax, and operating expenses.","Profit First allocation plan and account setup"],
"2.6":["Insurance: health, disability, liability","Marketplace (CoverME.gov) coverage, disability income, business liability.","Insurance review with gaps and costs"],
"2.7":["Paying yourself from uneven income","Owner draws, salary-style pay, and the income-smoothing buffer.","Owner pay policy"],
"AI2":["AI for bookkeeping and bill monitoring","AI categorization in accounting software, receipt capture, payment reminders.","AI bookkeeping workflow with checks"],
"3.1":["How investing works","Risk, return, diversification, inflation, and compounding from primary data.","Explain 5 investing claims with evidence"],
"3.2":["Index funds and fees","Read a prospectus, compare expense ratios, avoid high-fee traps (SEC Investor.gov).","Fund comparison of 3 options"],
"3.3":["Retirement accounts for the self-employed","Roth IRA, traditional IRA, SEP IRA, Solo 401(k) with current limits.","Account choice memo with contribution plan"],
"3.4":["Asset allocation and rebalancing","Match stocks and bonds to time horizon and risk; set a rebalancing rule.","Allocation and rebalancing rule"],
"3.5":["Big purchases: car, home, equipment","Total cost of ownership, mortgages, buy vs lease.","Decision analysis for one big purchase"],
"3.6":["Business reserves and statements","Cash reserves, reading your business statements. Uses Business course cash forecast and three-statement model.","Reserve policy and 13-week forecast"],
"3.7":["Your net worth growth plan","Set 1, 5, and 10 year targets and the savings rate to hit them.","Net worth plan with projection"],
"AI3":["AI for monitoring and rebalancing alerts","Drift alerts, spending trend summaries, research assistants with source checks.","AI monitoring setup with guardrails"],
"4.1":["Entity choice and S corp election","When an S corp's reasonable salary plus distributions lowers tax, and what it costs.","Entity memo comparing total tax"],
"4.2":["Tax-advantaged account strategy","Asset location, Roth conversions, HSAs.","Account location plan"],
"4.3":["Estate basics","Will, beneficiaries, powers of attorney, business succession.","Estate checklist completed"],
"4.4":["Business credit and financing","Build business credit, SBA loans, lines of credit. Pairs with Business course lesson 4.3.","Financing comparison of 3 options"],
"4.5":["Risk management","Umbrella, key-person, and cyber coverage; contracts.","Risk register"],
"4.6":["Financial independence math","Savings rate, withdrawal rates, sequence risk.","FI projection with a bad-market test"],
"4.7":["Working with professionals","Hiring a CPA, enrolled agent, and fee-only fiduciary planner.","Team list with questions asked"],
"AI4":["Multi-agent money operations","Agents that hand off work, with audit logs, approvals, and an ROI review.","AI governance policy"]
},

diagnostic: [
 {q:"Assets are $21,000 and debts are $24,600. Net worth is:", o:["$45,600","−$3,600","$3,600","Can't tell"], a:1, lesson:"1.1"},
 {q:"The most accurate source for what you actually spend is:", o:["What you remember","Your last 90 days of bank and card statements","A national average","A budgeting app's suggestion"], a:1, lesson:"1.2"},
 {q:"A zero-based budget means:", o:["Spending nothing on fun","Every dollar of income is assigned a job","Keeping $0 in checking","Cutting all debt to zero"], a:1, lesson:"1.3"},
 {q:"With uneven self-employment income, a full emergency fund is about:", o:["$500","1 month of income","6 months of essential expenses","1 year of all spending, invested in stocks"], a:2, lesson:"1.4"},
 {q:"FDIC insurance covers bank deposits up to:", o:["$100,000","$250,000 per depositor, per bank, per ownership category","Unlimited","Nothing for business accounts"], a:1, lesson:"1.5"},
 {q:"The debt avalanche method pays extra toward:", o:["The smallest balance","The highest interest rate","The oldest debt","Every debt equally"], a:1, lesson:"1.6"},
 {q:"The biggest factor in a FICO credit score is:", o:["Income","Payment history","Number of cards","Credit mix"], a:1, lesson:"1.6"},
 {q:"Self-employment tax is roughly:", o:["0% if you're small","15.3% of most of your net profit","7.65% of revenue","Only charged by Maine"], a:1, lesson:"1.7"},
 {q:"Federal estimated tax payments are due:", o:["Only April 15","April 15, June 15, September 15, January 15","Every month","When you file"], a:1, lesson:"1.7"},
 {q:"Which money task is safest to give an AI agent?", o:["Moving money between accounts","Categorizing exported transactions for your review","Applying for loans","Filing taxes"], a:1, lesson:"AI1"},
 {q:"$10,000 earning 7% a year for 30 years grows to about:", o:["$31,000","$76,000","$210,000","$17,000"], a:1, lesson:"3.1"},
 {q:"An index fund's expense ratio is:", o:["Its yearly return","The yearly % of your money it charges in fees","Its risk score","Its tax rate"], a:1, lesson:"3.2"},
 {q:"With a Roth IRA, you generally:", o:["Deduct now, pay tax later","Pay tax now, withdraw tax-free in retirement","Never pay tax on anything","Can't withdraw until 80"], a:1, lesson:"3.3"},
 {q:"An S corp election can lower taxes because:", o:["S corps pay no tax at all","Profit above a reasonable salary avoids self-employment tax","It removes Maine tax","It doubles the standard deduction"], a:1, lesson:"4.1"}
],
habits: [
 ["I know my net worth within $1,000 today","1.1"],
 ["I've reviewed every bank and card statement line in the last 3 months","1.2"],
 ["I have a written budget for this month","1.3"],
 ["I have at least one month of essential expenses saved","1.4"],
 ["My business money is in its own account","1.5"],
 ["I've pulled my credit reports in the last 12 months","1.6"],
 ["I set aside a % of business income for taxes","1.7"],
 ["I contribute to a retirement account","3.3"],
 ["I have a will and named beneficiaries","4.3"]
]
};
