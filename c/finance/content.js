// Course content. Trusted, written by the course author. Sample numbers are illustrative unless a source is cited.
window.BIZ = "https://claude.ai/artifact/N6XpPSbpCLeL3RM7oTBhiN";
window.COURSE = {
levels: [
 {id:"L1", n:1, title:"Stabilize", sub:"Know your real numbers, stop the leaks, and build a cushion.",
  lessons:["1.1","1.2","1.3","1.4","1.5","1.6","1.7","AI1"],
  capstone:"Financial Baseline Report: net worth statement, 90-day spending audit, next month's zero-based budget, emergency and sinking fund plan, debt list with payoff order, credit report review, account map, and your tax set-aside rule.",
  checks:["Net worth ties to the balances on your actual statements","Budget assigns every dollar (left to assign = $0)","Emergency target is built from your essential expenses, not a guess"],
  proof:"Shown by your own statements: one full month of spending within 10% of budget, a starter emergency fund (one month of essentials) sitting in an FDIC or NCUA insured account, all three credit reports pulled and reviewed (errors disputed), and a separate business account with the tax set-aside running."},
 {id:"L2", n:2, title:"Control", sub:"Pay yourself on purpose, protect your health, credit, and identity, and get your tax return right.",
  lessons:["2.1","2.2","2.3","2.4","2.5","2.6","2.7","AI2"],
  capstone:"Money Control System: owner pay policy with Profit First percentages, a health plan chosen by total cost with disability and life decisions, a credit review with any disputes, a debt plan compared by total cost, your 2026 return mapped form by form with 2027 safe-harbor payments, two monthly reviews, and an identity protection plan.",
  checks:["Tax share is at least the Tax set-aside planner's rate, and 2027 quarterly payments equal 2026 total tax ÷ 4","Health choice compares a quiet and a bad year and is tied to the emergency fund","Two monthly reviews tie out to statements and each ends in one decision"],
  proof:"Shown by outside records: the January 15, 2027 estimated payments confirmed by the IRS and Maine Tax Portal, health coverage in force for 2027, freezes on at all three bureaus plus an IRS Identity Protection PIN, three months of owner pay on schedule in your bank history, and card utilization under 30% on three statements in a row."},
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
 sources:[["FTC: how to recognize and avoid phishing scams","https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"],["Business Owner Course, lesson AI1: the autonomy ladder", window.BIZ]]},
"2.1": {title:"Paying yourself: owner pay and Profit First", mins:40, split:[5,12,25], exMins:25,
 skill:"Set an owner pay policy and split every business deposit into profit, owner pay, tax, and operating money by percentage.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> For a sole proprietor or one-owner LLC, the money you move to yourself (an <b>owner's draw</b>) is not a business expense. It doesn't lower your profit or your tax. You owe tax on the whole profit whether you leave it in the business or take it all out. That's why the tax money has to be set aside before you pay yourself.</p></div>
<p>Most new owners pay themselves "whatever's left." The trouble: something always spends it first. Pros flip the order. They decide the owner's share up front, then run the business on the rest.</p>
<h3>Step 1: find your real revenue</h3>
<p><b>Real revenue</b> = deposits − money that only passes through you (materials you resell, subcontractors who do the delivery). For a service like Pine Coast Marketing, the freelance designer and the per-client software seats pass through. For Balsam Box, the pillow materials do.</p>
<h3>Step 2: split it by percentage</h3>
<p>The <b>Profit First</b> method (Mike Michalowicz) opens four extra bank accounts and, on the 10th and 25th of each month, moves set percentages of real revenue into them. For a business under $250,000 of real revenue, the book's targets are:</p>
${VIZ.stack({title:"Profit First targets for real revenue under $250,000", sub:"Start from today's actual split and move toward these by 1 to 3 points each quarter.", fmt:"%", pct:true, rows:[{label:"", parts:[["Profit",5],["Owner pay",50],["Tax",15],["Operating expenses",30]]}]})}
<ul><li><b>Profit (5%)</b> isn't spent. Each quarter, half goes to you as a bonus and half stays as a business reserve.</li>
<li><b>Owner pay (50%)</b> feeds your fixed paycheck to personal checking.</li>
<li><b>Tax (15%)</b> pays estimated taxes. Check it against the Tax set-aside planner and use the higher of the two.</li>
<li><b>Operating expenses (30%)</b> is all the business gets to run on. If costs don't fit, that's the signal to cut costs or raise prices, not to skip your pay.</li></ul>
<h3>Step 3: smooth it into a steady paycheck</h3>
<p>Business income bounces; your rent doesn't. Let the owner pay account fill up, and pay yourself the <b>same amount</b> twice a month from it. Keep one month of owner pay in that account as a buffer. In a good month the buffer grows; in a slow month it carries you. Set the paycheck from your <b>lowest</b> recent month, the same baseline rule as your budget (lesson 1.3).</p>
<p>Your Business Owner Course puts owner pay on the 13-week cash forecast as a fixed line (<a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.5</a>). This lesson decides how big that line is.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing with 4 clients.</b> Deposits: 4 × $800 = $3,200 a month. Passing through: the designer ($150) and software seats ($50) for each client, $800 in all.</p>
<ul><li>Real revenue: $3,200 − $800 = <b>$2,400</b>.</li>
<li>Profit 5% = $120. Owner pay 50% = <b>$1,200</b> (two $600 paychecks). Tax 15% = $360. Operating 30% = $720.</li>
<li>Actual operating costs: $300 software + $100 insurance + 3% card fees ($96) = $496. That fits inside $720, with $224 to spare.</li>
<li>Tax check: a year of this is $22,848 profit (the owner's pay isn't an expense). The Tax set-aside planner puts 2026 tax at about $3,653. The tax account collects $360 × 12 = $4,320. Covered, with room.</li></ul>
<p>Owner pay comes to $1,200 a month, not the $1,500 the Level 1 plan hoped for. That's useful news: it says the fifth client, or a price rise, is what funds the full paycheck.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box, December. 175 pillows sold; $25.20 lands per pillow after fees, so deposits are $4,410. Materials are $9.50 a pillow.</p>
<p>What's real revenue, the owner pay share, and the tax share? Then: January sales usually drop to 30 pillows. Should the owner raise the paycheck because of December?</p>
<details><summary>Check your answer</summary><p>Materials: 175 × $9.50 = $1,662.50. Real revenue: $4,410 − $1,662.50 = <b>$2,747.50</b>. Owner pay 50% = <b>$1,373.75</b>. Tax 15% = <b>$412.13</b>. Profit 5% = $137.38, operating 30% = $824.25.</p>
<p>No raise. December is a peak; the paycheck should come from the slow months. The extra stays in the owner pay account as the buffer that carries January.</p></details>`,
 exercise:{prompt:"Set your owner pay policy for your practice business in the Owner pay planner. Estimates are fine.<br>\n<i>Average monthly deposits: $___. Pass-through costs: $___. Real revenue: $___. My split today: profit ___%, owner pay ___%, tax ___%, operating ___%. Paycheck: $___ on the ___ and ___. Buffer target: $___. If operating costs don't fit in their share, I will: ___.</i><br>\n<b>A strong answer has:</b> real revenue that excludes pass-through costs, a tax % at least as high as the Tax set-aside planner's, a fixed paycheck set from a low month, a buffer amount, and one specific action if costs don't fit.", tool:"payme"},
 quiz:[
  {q:"For a one-owner LLC, how does an owner's draw affect taxable profit?", o:["It lowers it","It doesn't change it","It doubles it","It replaces SE tax"], a:1, why:"Draws aren't expenses. You're taxed on the profit either way."},
  {q:"Deposits are $5,000 and $1,000 of that pays subcontractors. Real revenue is:", o:["$5,000","$6,000","$4,000","$1,000"], a:2, why:"Real revenue removes money that only passes through you."},
  {q:"Real revenue is $3,000. At the 50% target, owner pay is:", o:["$300","$1,500","$450","$900"], a:1, why:"$3,000 × 50% = $1,500."},
  {q:"Your best month ever just ended. The pro move is to:", o:["Raise your paycheck","Keep the paycheck and let the buffer grow","Skip the tax transfer","Spend it on equipment"], a:1, why:"Paychecks come from slow months; peaks fill the buffer."}
 ],
 practice:[
  {t:"num", q:"Deposits $4,200; materials and subcontractors $1,200. What is real revenue?", a:3000, unit:"$", why:"$4,200 − $1,200 = $3,000."},
  {t:"num", q:"Real revenue is $3,000. What goes to the tax account at 15%?", a:450, unit:"$", why:"$3,000 × 0.15 = $450."},
  {t:"spot", q:"Which step in this owner pay plan is a mistake?", steps:["Move 15% of real revenue to tax savings on the 10th and 25th","Pay myself a fixed $700 on the 1st and 15th","After a record month, raise my paycheck to match it","Keep one month of owner pay as a buffer"], a:2, why:"Set pay from a low month. A record month fills the buffer instead."},
  {t:"order", q:"Put the deposit routine in order.", items:["Client payments land in business checking","Subtract pass-through costs to find real revenue","Move the profit, owner pay, tax, and operating shares","Pay yourself the fixed paycheck from the owner pay account"], why:"Money in, find what's really yours, split it, then pay yourself steadily."},
  {t:"write", kind:"explain", q:"Explain why a sole proprietor must set aside tax before paying themselves, even though the draw isn't taxed.", starter:"The draw itself isn't taxed, but ...", look:["Tax is owed on the whole profit, not on what you take out","Taking it all out leaves nothing to pay the tax","So the tax share comes off first"]}
 ],
 sources:[["Mike Michalowicz, Profit First (book) and allocation ranges","https://mikemichalowicz.com/mastering-profit-first-master-your-percentage-allocations/"],["IRS Publication 334: Tax Guide for Small Business (draws aren't deductible)","https://www.irs.gov/publications/p334"],["Business Owner Course, lesson 2.5: the 13-week cash forecast", window.BIZ]]},

"2.2": {title:"Health, disability, and life insurance when you're self-employed", mins:45, split:[5,10,30], exMins:30, rw:true,
 skill:"Compare health plans by total yearly cost, decide whether you need disability and life insurance, and enroll on time.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> The plan with the lowest monthly price isn't the cheapest plan. The real cost of a year is <b>premiums + what you pay when you use care</b>. Compare plans on a quiet year and a bad year, not just on the monthly bill.</p></div>
<h3>The five numbers on every health plan</h3>
<table class="t"><tr><th>Term</th><th>What it means</th></tr>
<tr><td>Premium</td><td>What you pay each month to have the plan, used or not.</td></tr>
<tr><td>Deductible</td><td>What you pay for care before the plan starts sharing costs.</td></tr>
<tr><td>Coinsurance</td><td>Your share after the deductible, like 20% or 40%.</td></tr>
<tr><td>Copay</td><td>A flat fee for some visits, like $40 for a primary care visit.</td></tr>
<tr><td>Out-of-pocket maximum</td><td>The most you pay for covered care in a year. The 2026 Marketplace cap is $10,600 for one person; 2027 is $12,000.</td></tr></table>
<h3>Where self-employed Mainers get coverage</h3>
<ul><li><b>CoverME.gov</b>, Maine's Marketplace. Open enrollment for 2027 runs to <b>December 15, 2026</b> for coverage starting January 1, and to <b>January 15, 2027</b> for February 1. After that you need a qualifying event, like losing other coverage.</li>
<li><b>Premium tax credits</b> lower the monthly price based on your expected income. The extra credits of 2021 to 2025 ended, so for 2026 and 2027 there's no credit above 400% of the poverty line: $63,840 for one person, using the 2026 poverty guideline of $15,960. If your income changes during the year, update CoverME.gov, or you may repay credit at tax time.</li>
<li><b>MaineCare</b> covers people with low incomes. CoverME.gov checks this when you apply.</li></ul>
<h3>Two tax breaks to know</h3>
<ul><li><b>Self-employed health insurance deduction</b> (Form 7206): premiums you pay can lower your income tax, up to your business profit, for months you couldn't join an employer's plan (including a spouse's). It doesn't lower self-employment tax.</li>
<li><b>HSA</b>: starting in 2026, bronze and catastrophic Marketplace plans count as HSA-eligible. You can put up to $4,400 (2026, one person) in a health savings account, deduct it, and spend it tax-free on medical costs.</li></ul>
<h3>Disability and life insurance</h3>
<p>Your ability to work is probably your biggest asset, and as a business owner nobody gives you sick pay. <b>Long-term disability insurance</b> pays part of your income (often 60%) if illness or injury stops you working, after a waiting period (often 90 days). Social Security disability is hard to qualify for and pays little. Get quotes once income is steady; the key terms are the waiting period, how long it pays, and whether it covers <i>your</i> occupation.</p>
<p><b>Life insurance</b> matters only if someone depends on your income or would inherit your debts. If so, <b>term life</b> (coverage for 20 or 30 years) is the plain, cheap kind. If nobody depends on you, you may not need it yet.</p>
<p>Business insurance (liability, errors and omissions, cyber) is in <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.8</a>.</p>`,
 example:`<p><b>Worked example (premiums are illustrative; use real quotes from CoverME.gov).</b> The Pine Coast owner, 30s, single, compares two plans after the premium tax credit:</p>
<table class="t"><tr><th></th><th>Bronze</th><th>Silver</th></tr>
<tr><td>Premium</td><td>$310 a month</td><td>$420 a month</td></tr>
<tr><td>Deductible</td><td>$7,500</td><td>$3,000</td></tr>
<tr><td>Coinsurance after deductible</td><td>40%</td><td>20%</td></tr>
<tr><td>Out-of-pocket maximum</td><td>$10,600</td><td>$8,000</td></tr></table>
<table class="t"><tr><th>A year with medical bills of</th><th>Bronze total</th><th>Silver total</th></tr>
<tr><td>$500 (checkups)</td><td>$3,720 + $500 = <b>$4,220</b></td><td>$5,040 + $500 = $5,540</td></tr>
<tr><td>$2,500 (a few visits and a scan)</td><td>$3,720 + $2,500 = <b>$6,220</b></td><td>$5,040 + $2,500 = $7,540</td></tr>
<tr><td>$40,000 (a surgery)</td><td>$3,720 + $10,600 = $14,320</td><td>$5,040 + $8,000 = <b>$13,040</b></td></tr></table>
<p>Bronze wins in quiet years by about $1,300; silver wins a bad year by about $1,300. Bronze is also HSA-eligible, so depositing the $1,320 premium difference into an HSA each year builds the cushion for a bad year and cuts income tax. The deciding question: could you cover the $10,600 maximum if it happened? If the emergency fund can't, silver is the safer pick for now.</p>
<h3>Your turn: finish this one</h3>
<p>A Gold plan costs $520 a month with a $1,000 deductible, 10% coinsurance, and a $5,000 out-of-pocket maximum. What's its total for the $2,500 year and the $40,000 year?</p>
<details><summary>Check your answer</summary><p>Premiums: $520 × 12 = $6,240. $2,500 year: $1,000 deductible + 10% × $1,500 = $1,150, so <b>$7,390</b>. $40,000 year: you'd hit the $5,000 maximum, so <b>$11,240</b>, the cheapest bad year, but the most expensive quiet year ($6,740).</p></details>`,
 exercise:{prompt:"Preview real plans for 2027 on CoverME.gov (you can browse without an account), then enter your two best options in the Health plan cost tool. Estimates for your income are fine.<br>\n<i>Expected 2027 income: $___. Plan A: ___ ($___/mo, deductible $___, max $___). Plan B: ___. Total in a quiet year: A $___, B $___. Bad year: A $___, B $___. I choose ___ because ___. I'll enroll by ___. Disability insurance: I will / won't get quotes now because ___. Life insurance: needed / not needed because ___.</i><br>\n<b>A strong answer has:</b> two real plans, totals for a quiet and a bad year, a choice tied to the emergency fund, a dated enrollment step before January 15, 2027, and a reason for each of disability and life insurance.", tool:"health"},
 quiz:[
  {q:"Which number tells you the most you'd pay for covered care in a year?", o:["Premium","Deductible","Out-of-pocket maximum","Copay"], a:2, why:"After you reach it, the plan pays 100% of covered care for the rest of the year."},
  {q:"Last day to enroll in a CoverME.gov plan for 2027 without a qualifying event:", o:["December 31, 2026","January 15, 2027","April 15, 2027","Any time"], a:1, why:"December 15 for a January 1 start; January 15 for February 1."},
  {q:"The self-employed health insurance deduction lowers:", o:["Self-employment tax","Income tax","Sales tax","Your premium"], a:1, why:"It's an income tax deduction on Form 7206; SE tax isn't reduced."},
  {q:"Who most likely needs term life insurance?", o:["A single person nobody depends on","A parent whose kids rely on their income","Everyone at age 18","Only business owners"], a:1, why:"Life insurance replaces income someone depends on."}
 ],
 practice:[
  {t:"num", q:"A plan costs $380 a month. You have $1,200 of bills, all under the deductible. Total for the year?", a:5760, unit:"$", why:"$380 × 12 = $4,560, plus $1,200 = $5,760."},
  {t:"num", q:"Deductible $4,000, then 30% coinsurance, max $9,000. Bills total $10,000. What do you pay for care (not premiums)?", a:5800, unit:"$", why:"$4,000 + 30% × $6,000 = $5,800, under the $9,000 maximum."},
  {t:"spot", q:"Which step in this plan is risky?", steps:["Compare plans on a quiet year and a bad year","Pick bronze to save $110 a month","Have $2,000 in the emergency fund while the bronze max is $10,600","Update CoverME.gov when income changes"], a:2, why:"If a bad year comes, the gap between $2,000 and $10,600 becomes debt. Build the fund or pick a lower maximum."},
  {t:"write", kind:"scenario", q:"Your spouse's job offers a health plan, but you buy your own Marketplace plan instead. Can you take the self-employed health insurance deduction? Explain.", look:["No, not for months you were eligible for an employer-subsidized plan, even through a spouse","Eligibility counts even if you don't enroll"]}
 ],
 sources:[["CoverME.gov: what's new for 2027 and open enrollment dates","https://www.coverme.gov/whats-new-for-2027"],["HealthCare.gov: out-of-pocket maximum (2026 and 2027)","https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/"],["HHS 2026 poverty guidelines (Federal Register)","https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00755.htm"],["healthinsurance.org: the 400% subsidy cliff returned for 2026 and later","https://www.healthinsurance.org/blog/marketplace-enrollees-face-return-of-the-subsidy-cliff/"],["IRS: Instructions for Form 7206","https://www.irs.gov/instructions/i7206"],["IRS: HSA changes, bronze and catastrophic plans HSA-compatible from 2026","https://www.irs.gov/newsroom/treasury-irs-provide-guidance-on-new-tax-benefits-for-health-savings-account-participants-under-the-one-big-beautiful-bill"],["SHRM: 2026 HSA limits","https://www.shrm.org/topics-tools/news/benefits-compensation/irs-announces-2026-hsa-hdhp-limits"]]},

"2.3": {title:"Credit reports in depth: read, dispute, raise your score", mins:45, split:[4,12,30], exMins:30, rw:true,
 skill:"Read every section of a credit report, dispute an error in writing, and time card payments to raise your score.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Checking your own credit never hurts your score. That's a "soft" inquiry. Only a lender pulling your credit when you apply is a "hard" inquiry, and even that's small: FICO counts hard inquiries for 12 months.</p></div>
<h3>The four parts of every report</h3>
<table class="t"><tr><th>Section</th><th>What to check</th></tr>
<tr><td>Personal information</td><td>Names, addresses, and employers you don't recognize can mean a mixed file or identity theft.</td></tr>
<tr><td>Accounts</td><td>Each card and loan: who reported it (the <b>furnisher</b>), balance, limit, and the month-by-month payment history. Look for accounts that aren't yours, wrong balances, and late marks that weren't late.</td></tr>
<tr><td>Inquiries</td><td>Hard inquiries you didn't apply for are a warning sign.</td></tr>
<tr><td>Collections and public records</td><td>Debts sent to collectors. Check the amount and that it's really yours.</td></tr></table>
<h3>Disputing an error</h3>
<ol><li>Dispute with each bureau that shows the error (online is fine; mail creates a paper trail).</li>
<li>Also write to the furnisher, the company that reported it. Furnishers generally must investigate within 30 days.</li>
<li>Say exactly what's wrong and why, ask for it to be corrected or removed, and attach copies (never originals) of proof.</li>
<li>Keep copies of everything and a log of dates.</li></ol>
<p>Nobody can legally remove true, accurate negative information. "Credit repair" companies that promise to are a red flag; you can do every legitimate step yourself for free.</p>
<h3>Raising your score on purpose</h3>
<ul><li><b>Pay on time, every time.</b> Autopay at least the minimum on every account.</li>
<li><b>Lower utilization before the statement closes.</b> Card companies usually report the balance on your <b>statement date</b>, not your due date. Paying down before the statement date lowers the utilization the bureaus see, even if you always pay in full.</li>
<li><b>Keep old cards open</b> if they have no annual fee. They lengthen your history and add to your total limit.</li>
<li><b>Apply only when you need to.</b> Each application is a hard inquiry.</li></ul>`,
 example:`<p><b>Worked example: the statement-date trick.</b> The Pine Coast owner charges about $1,500 a month on a card with a $5,000 limit and pays it in full every due date. The statement closes on the 5th; payment is due the 30th.</p>
<p>What the bureaus see: the $1,500 balance on the 5th, so <b>30% utilization</b>, every month, despite never paying interest. Moving the payment to the 3rd, before the statement closes, means the statement shows about $100. Reported utilization drops to <b>2%</b>, at no cost.</p>
<p>The same owner's report shows a 30-day late payment on Card B in March. Their bank statement shows the payment cleared on the due date. That's a true error: dispute it with the bureau and the card company, attaching the bank statement line with account numbers blacked out except the last four digits.</p>
<h3>Your turn: finish this one</h3>
<p>Two cards: Card A has a $1,200 balance on a $4,000 limit; Card B has $300 on a $2,000 limit. What's overall utilization? Which card is over 30% on its own? If you have $600 to put toward cards before the statement dates, where does it do the most good?</p>
<details><summary>Check your answer</summary><p>Overall: ($1,200 + $300) ÷ ($4,000 + $2,000) = $1,500 ÷ $6,000 = <b>25%</b>. Card A alone is exactly 30%; Card B is 15%. Put the $600 on Card A: it drops to $600 ÷ $4,000 = 15%, and overall falls to $900 ÷ $6,000 = <b>15%</b>. Card A also likely charges more interest.</p></details>`,
 exercise:{prompt:"Pull all three reports at AnnualCreditReport.com and review them privately. Use the Dispute letter tool only if you find an error.<br>\n<i>Bureaus reviewed: ___. Unknown names or addresses: ___. Accounts that aren't mine: ___. Wrong balances or late marks: ___. Hard inquiries I didn't make: ___. Errors disputed (bureau, furnisher, date): ___. My cards' statement dates: ___. New payment dates: ___. Utilization now ___%, target ___%.</i><br>\n<b>A strong answer has:</b> all three bureaus checked, each section reviewed (write 'none' when clean), every error with both a bureau and a furnisher dispute, and each card's statement date with a payment date before it.", tool:"dispute"},
 quiz:[
  {q:"Checking your own credit report:", o:["Lowers your score a little","Is a soft inquiry and doesn't affect your score","Counts for 2 years","Costs $25"], a:1, why:"Only lenders' pulls when you apply are hard inquiries."},
  {q:"Which date usually decides the balance reported to the bureaus?", o:["The due date","The statement closing date","The 1st of the month","The day you pay"], a:1, why:"Pay before the statement closes to lower reported utilization."},
  {q:"A company promises to remove accurate late payments for a fee. You should:", o:["Pay them","Decline; accurate information can't legally be removed","Pay half up front","Ask the bureau to hire them"], a:1, why:"You can dispute errors yourself for free; true items stay."},
  {q:"Who should you send a dispute to?", o:["Only the bureau","Only your bank","The bureau and the company that reported the item","The FTC"], a:2, why:"Both have duties to investigate."}
 ],
 practice:[
  {t:"num", q:"Balances $900 and $600; limits $3,000 and $2,000. What's overall utilization in percent?", a:30, unit:"%", why:"$1,500 ÷ $5,000 = 30%."},
  {t:"num", q:"A card has a $6,000 limit. What's the most you can let the statement show to stay under 10% utilization?", a:600, unit:"$", tol:1, why:"$6,000 × 10% = $600."},
  {t:"order", q:"Put the dispute steps in order.", items:["Find the error and gather proof","Write the dispute: what's wrong, why, what to fix","Send it to the bureau and the furnisher, with copies of proof","Log the dates and keep copies","Check the result and your report again"], why:"Evidence, letter, both parties, record, verify."},
  {t:"spot", q:"Which habit is hurting this person's score?", steps:["Autopays every minimum","Pays cards in full on the due date, after the statement closes, with balances at 60% of limits","Kept their oldest no-fee card open","Checks reports at AnnualCreditReport.com"], a:1, why:"The statement shows 60% utilization even though they pay in full. Pay before the statement date."},
  {t:"write", kind:"explain", q:"Explain why someone who pays their card in full every month can still show high utilization.", starter:"Card companies report the balance ...", look:["The balance is reported on the statement date","The due date comes later, after reporting","Paying before the statement closes lowers what's reported"]}
 ],
 sources:[["CFPB: how do I dispute an error on my credit report?","https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/"],["FTC: disputing errors on your credit reports","https://consumer.ftc.gov/articles/disputing-errors-your-credit-reports"],["CFPB: what is a hard inquiry?","https://www.consumerfinance.gov/ask-cfpb/what-is-a-hard-inquiry-en-314/"],["CFPB: what is credit utilization?","https://www.consumerfinance.gov/ask-cfpb/what-is-credit-utilization-en-314/"],["myFICO: what's in your credit score","https://www.myfico.com/credit-education/whats-in-your-credit-score"]]},

"2.4": {title:"Debt strategy: transfers, consolidation, and refinancing", mins:35, split:[4,10,20], exMins:20,
 skill:"Compare a balance transfer, a consolidation loan, and your current plan by total cost and risk, and pick one.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A lower interest rate doesn't always mean a cheaper debt. Fees, a longer payoff time, and what happens after a promo ends can make the "low rate" option cost more. Compare <b>total cost</b>: every dollar of interest and fees until the balance is zero.</p></div>
<h3>Three tools, three catches</h3>
<table class="t"><tr><th>Option</th><th>How it works</th><th>The catch</th></tr>
<tr><td>Balance transfer card</td><td>Move a card balance to a new card at 0% for a promo period (often 12 to 21 months).</td><td>A fee of about 3% to 5% of the balance up front. Whatever's left when the promo ends gets the full rate. New purchases may not get 0%.</td></tr>
<tr><td>Consolidation loan</td><td>A personal loan pays off the cards; you repay at a fixed rate over 2 to 5 years.</td><td>Many charge an origination fee taken out of the loan. A longer term can mean more total interest, even at a lower rate.</td></tr>
<tr><td>Refinancing a car or student loan</td><td>A new loan at a lower rate replaces the old one.</td><td>Refinancing a <b>federal</b> student loan into a private one ends federal options like income-driven repayment and forgiveness for good.</td></tr></table>
<h3>The rule that makes any of them work</h3>
<p>Every one of these fails if the old cards fill back up. Before you move a balance, the budget (lesson 1.3) must already cover your spending without the card, and the card goes in a drawer.</p>
<h3>How to decide</h3>
<ol><li>Find the total cost of your current plan (the Debt payoff tool does this).</li>
<li>For a transfer: fee + any interest after the promo. Can you pay it all off before the promo ends?</li>
<li>For a loan: total of payments + fee − the amount you actually needed.</li>
<li>Pick the lowest total cost you can stick to. Applying is a hard inquiry, so compare first, then apply once.</li></ol>`,
 example:`<p><b>Worked example: Card A, $3,200 at 24.99%, paying $296 a month</b> (the $96 minimum plus the $200 extra from Level 1).</p>
<table class="t"><tr><th>Option</th><th>Paid off in</th><th>Total cost</th></tr>
<tr><td>Keep paying the card</td><td>13 months</td><td>$464 interest</td></tr>
<tr><td>Balance transfer: 3% fee, 0% for 15 months</td><td>12 months ($3,296 ÷ $296)</td><td><b>$96 fee</b></td></tr>
<tr><td>Loan: 11.99% for 24 months, 5% origination fee</td><td>24 months</td><td>$605 interest and fee</td></tr></table>
<p>The transfer saves about $368 and finishes before the promo ends. The loan has a lower rate than the card but costs <b>more</b> in total: the fee and twice the payoff time outweigh the rate. (To net $3,200 after a 5% fee, you'd borrow $3,368; at 11.99% for 24 months that's $158.55 a month.)</p>
<h3>Your turn: finish this one</h3>
<p>Card B: $900 at 19.99%. Paying $135 a month clears it in 8 months with about $62 of interest. A transfer offer charges 5% with 0% for 12 months. Is it worth it?</p>
<details><summary>Check your answer</summary><p>Transfer fee: $900 × 5% = <b>$45</b>, and $945 ÷ $135 = 7 months, well inside the promo. It saves about $17 but adds a hard inquiry and a new account. Probably <b>not worth it</b>: small balances paid off fast rarely justify a new card. Use the transfer for the big, expensive balance.</p></details>`,
 exercise:{prompt:"Use the Balance transfer vs loan tool on your most expensive debt. Use real offers if you have them (check the fee and the promo end date in the terms), or the sample numbers if not.<br>\n<i>Debt: ___, $___ at ___%. Current plan: paid off in ___ months, $___ total cost. Transfer: fee ___%, promo ___ months, total $___. Loan: ___% for ___ months, fee ___%, total $___. My choice: ___. What stops the old card filling up again: ___.</i><br>\n<b>A strong answer has:</b> total cost for all three options, a payoff that fits inside any promo, a choice tied to the numbers, and a specific rule that keeps the old card from filling back up.", tool:"refi"},
 quiz:[
  {q:"A $4,000 transfer with a 4% fee costs how much up front?", o:["$40","$160","$400","Nothing"], a:1, why:"$4,000 × 4% = $160."},
  {q:"Why can a lower-rate loan cost more than the card it replaces?", o:["It can't","Fees and a longer payoff time can outweigh the lower rate","Banks add tax","Loans charge daily"], a:1, why:"Compare total cost, not rate."},
  {q:"Refinancing a federal student loan into a private loan:", o:["Keeps all federal protections","Ends federal options like income-driven repayment and forgiveness","Is required after 5 years","Lowers your credit score permanently"], a:1, why:"That trade can't be undone."},
  {q:"The biggest risk after a balance transfer:", o:["The bureau finds out","The old card fills back up","Your rate goes negative","The IRS taxes it"], a:1, why:"Then you have two balances instead of one."}
 ],
 practice:[
  {t:"num", q:"A $2,500 balance moves to a card with a 3% fee and 0% for 18 months. What's the fee?", a:75, unit:"$", why:"$2,500 × 3% = $75."},
  {t:"num", q:"After the transfer you owe $2,575. To clear it inside the 18-month promo, what's the smallest even monthly payment? (Round up to the dollar.)", a:144, unit:"$", tol:1, why:"$2,575 ÷ 18 = $143.06, so $144 a month."},
  {t:"spot", q:"Which choice wastes money?", steps:["Compare total cost before applying","Take a 5-year consolidation loan at 14% to replace a card you were going to clear in 10 months at 22%","Freeze the old card after transferring","Apply only once, for the best offer"], a:1, why:"Five years at 14% likely costs more than 10 months at 22%."},
  {t:"write", kind:"case", q:"A friend with $8,000 on cards at 26% gets a 0% for 15 months transfer offer with a 5% fee, but can only pay $350 a month. Should they take it? Show the math.", look:["Fee is $400, so they'd owe $8,400","$350 × 15 = $5,250, so about $3,150 is left when the promo ends","Still likely cheaper than 26% if they keep paying, but they need a plan for the leftover, or a bigger payment","Mentions not adding new charges"]}
 ],
 sources:[["CFPB: what to know about consolidating credit card debt","https://www.consumerfinance.gov/ask-cfpb/what-do-i-need-to-know-if-im-thinking-about-consolidating-my-credit-card-debt-en-1861/"],["CFPB: should I consolidate or refinance my student loans?","https://www.consumerfinance.gov/ask-cfpb/should-i-consolidate-refinance-student-loans-en-561/"],["Federal Reserve G.19: average card APR","https://www.federalreserve.gov/releases/G19/current/default.htm"]]},

"2.5": {title:"Your tax return: from Schedule C to the 1040 and 1040-ME", mins:45, split:[4,12,30], exMins:30,
 skill:"Trace business profit through every form to your federal and Maine tax, use the deductions that apply, and set next year's safe-harbor payments.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Deductions lower different taxes. Business expenses on Schedule C lower <b>both</b> self-employment tax and income tax. Personal-level deductions, like health premiums on Form 7206 or a SEP-IRA contribution, lower <b>only</b> income tax. So $1,000 of real business expense saves more than $1,000 of a personal deduction.</p></div>
<p>Your <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.7</a> covers self-employment tax, quarterly payments, and business deductions like mileage and home office. This lesson follows the money all the way to the bottom line of your return.</p>
${VIZ.flow({title:"How business profit becomes your tax", sub:"One-owner LLC or sole proprietor, single filer.", steps:[{tag:"1", t:"Schedule C", d:"Income − business expenses = net profit (line 31)."},{tag:"2", t:"Schedule SE", d:"Self-employment tax on 92.35% of profit; half of it becomes a deduction."},{tag:"3", t:"Schedule 1", d:"Profit is added to income. Adjustments come off: half of SE tax, self-employed health insurance (Form 7206), SEP or Solo 401(k) contributions."},{tag:"4", t:"Form 1040", d:"AGI − standard deduction ($16,100) − QBI deduction (Form 8995) = taxable income → income tax. SE tax is added (Schedule 2)."},{tag:"5", t:"Form 1040-ME", d:"Starts from federal AGI. − Maine standard deduction ($15,700) − exemption ($5,300) → Maine tax."},{tag:"6", t:"Payments", d:"Estimated payments and withholding are subtracted. The rest is your refund or balance due."}]})}
<h3>The qualified business income (QBI) deduction</h3>
<p>Most owners of a one-person business can deduct up to 20% of their business profit (after the half-SE, health, and retirement adjustments), limited to 20% of taxable income. It's on Form 8995, it's not a business expense, and Maine doesn't allow it.</p>
<h3>Standard deduction or itemize?</h3>
<p>Itemizing (mortgage interest, state and local taxes, charity) only helps if the total beats $16,100. For most renters, it won't. Business expenses are separate: they go on Schedule C either way.</p>
<h3>Year two: the safe-harbor plan</h3>
<p>Once you've filed a full year, the simplest way to avoid underpayment penalties is to pay <b>100% of last year's total tax</b> in four equal estimated payments (110% if last year's AGI was over $150,000). Maine allows the same 100%-of-last-year rule. Then any extra tax for a better year is simply due at filing, with no penalty.</p>
<h3>Who should file it?</h3>
<p>With a Schedule C, many owners pay an enrolled agent or CPA for their first business return and watch how it's done. Bring your Schedule C totals from your books (<a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.4</a>), every 1099 you received, health insurance forms (1095-A from CoverME.gov), and your estimated payment dates and amounts.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing, 2026, profit $22,848</b> (4 clients all year, from lesson 2.1). Run through the upgraded Tax set-aside planner:</p>
<table class="t"><tr><th>Step</th><th>No extras</th><th>With $3,000 health premiums and a $2,000 SEP</th></tr>
<tr><td>Self-employment tax</td><td>$3,228</td><td>$3,228 (unchanged)</td></tr>
<tr><td>AGI</td><td>$21,234</td><td>$16,234</td></tr>
<tr><td>QBI deduction</td><td>$1,027</td><td>$27</td></tr>
<tr><td>Federal income tax</td><td>$411</td><td>$11</td></tr>
<tr><td>Maine income tax</td><td>$14</td><td>$0</td></tr>
<tr><td><b>Total</b></td><td><b>$3,653</b></td><td><b>$3,239</b></td></tr></table>
<p>The $5,000 of personal-level deductions saved $414, all from income tax. Self-employment tax didn't move. That's the mix-up above, in numbers.</p>
<p><b>Year-two plan:</b> if 2026's total tax is $3,653, paying $3,653 ÷ 4 = <b>$913.25</b> on April 15, June 15, September 15, 2027 and January 15, 2028 covers the federal safe harbor, whatever 2027 brings.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner has a $14,000 profit and no other income. Find the SE tax, AGI, and whether any federal or Maine income tax is due.</p>
<details><summary>Check your answer</summary><p>SE tax: $14,000 × 92.35% × 15.3% = <b>$1,978</b>. Half ($989) comes off: AGI = <b>$13,011</b>. That's below the $16,100 federal standard deduction and below Maine's $21,000 ($15,700 + $5,300), so <b>no income tax</b>. Total tax is the $1,978 SE tax, about 14% of profit. Low income isn't tax-free for an owner.</p></details>`,
 exercise:{prompt:"Map your own 2026 return in the Tax set-aside planner (it now has fields for health premiums and retirement contributions). Estimates are fine.<br>\n<i>Schedule C profit: $___. SE tax: $___. Health premiums I can deduct: $___. Retirement contribution: $___. AGI: $___. QBI deduction: $___. Federal tax: $___. Maine tax: $___. Total: $___. Paid so far in estimates: $___. Balance due or refund: $___. 2027 safe-harbor payment: $___ each on ___. Who will prepare it: ___. Documents I'll gather: ___.</i><br>\n<b>A strong answer has:</b> every line filled from the planner, a correct note that health and retirement deductions don't lower SE tax, a 2027 quarterly amount equal to 2026 total tax ÷ 4, and a document list with the 1095-A if you had a CoverME.gov plan.", tool:"tax"},
 quiz:[
  {q:"Which lowers both self-employment tax and income tax?", o:["A SEP-IRA contribution","Self-employed health premiums","A real business expense on Schedule C","The standard deduction"], a:2, why:"Schedule C expenses reduce the profit that SE tax is figured on."},
  {q:"Maine income tax starts from:", o:["Schedule C profit","Federal AGI","Federal taxable income after QBI","Gross receipts"], a:1, why:"Maine doesn't allow the QBI deduction; it starts from federal AGI."},
  {q:"Last year's total tax was $6,000 (AGI $55,000). A safe-harbor federal payment each quarter is:", o:["$1,500","$1,650","$600","$6,000"], a:0, why:"100% of last year ÷ 4 = $1,500."},
  {q:"The QBI deduction is:", o:["A business expense on Schedule C","Up to 20% of qualified profit, on Form 8995","A Maine credit","Only for corporations"], a:1, why:"It comes after AGI and doesn't affect SE tax."}
 ],
 practice:[
  {t:"num", q:"Profit $40,000. What's the self-employment tax? (92.35% × 15.3%, round to the dollar)", a:5652, unit:"$", tol:2, why:"$40,000 × 0.9235 × 0.153 = $5,651.82."},
  {t:"num", q:"Total 2026 tax was $4,800 and AGI was under $150,000. What's each 2027 safe-harbor quarterly payment?", a:1200, unit:"$", why:"$4,800 ÷ 4 = $1,200."},
  {t:"order", q:"Put the forms in the order the money flows.", items:["Schedule C (net profit)","Schedule SE (self-employment tax)","Schedule 1 (income and adjustments)","Form 1040 (taxable income and tax)","Form 1040-ME (Maine tax from federal AGI)"], why:"Profit, then SE tax, then adjustments, then federal, then Maine."},
  {t:"spot", q:"Which statement about this return is wrong?", steps:["Profit goes from Schedule C to Schedule 1","Half the SE tax is an adjustment","The $3,000 health premium deduction lowered SE tax by $459","Maine starts from federal AGI"], a:2, why:"Form 7206 health premiums lower income tax only, not SE tax."},
  {t:"write", kind:"teach", q:"Explain to a new owner why a $1,000 business expense saves more tax than a $1,000 SEP contribution.", starter:"A business expense lowers profit on Schedule C, so ...", look:["Business expense lowers both SE tax (about 14%) and income tax","SEP lowers only income tax","So the expense saves roughly 14% more of its amount"]}
 ],
 sources:[["IRS Publication 334: Tax Guide for Small Business","https://www.irs.gov/publications/p334"],["IRS: self-employment tax","https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes"],["IRS: 2026 inflation adjustments","https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill"],["IRS: Instructions for Form 7206","https://www.irs.gov/instructions/i7206"],["IRS: estimated tax FAQs (safe harbor)","https://www.irs.gov/node/19296"],["Maine Revenue Services: Form 1040ES-ME (2026), safe harbor and dates","https://www.maine.gov/revenue/sites/maine.gov.revenue/files/inline-files/26_1040es_fillable.pdf"],["Maine Revenue Services: 2026 rate schedules","https://www.maine.gov/revenue/sites/maine.gov.revenue/files/2026-05/ind_tax_rate_sched_2026_rev.pdf"],["RSM: QBI deduction made permanent","https://www.rsmus.com/insights/services/business-tax/obbba-tax-qbi-deduction"]]},

"2.6": {title:"Your monthly money review", mins:60, split:[3,10,45], exMins:45, rw:true,
 skill:"Run a one-hour monthly review that ties personal and business money to the statements and ends in one decision.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A budget isn't something you write once. It's a loop: plan, spend, compare, adjust. The monthly review is the "compare and adjust" part, and it's where most of the money gets saved.</p></div>
<p>Pick a fixed day, like the 3rd, after the business books are closed (<a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 3.3</a> covers the business close). Then run the personal side in this order:</p>
<ol><li><b>Confirm the transfers happened:</b> owner pay, tax set-aside, profit share, emergency fund, sinking funds. A transfer that didn't happen is the first thing to fix.</li>
<li><b>Tie out:</b> categorize the month's transactions and check the total matches the statements (lesson 1.2).</li>
<li><b>Budget vs actual:</b> for each line, actual − plan. Look hard at any line more than 10% or $50 off.</li>
<li><b>Net worth snapshot:</b> save it in the Net worth tracker on the same day each month.</li>
<li><b>Look ahead 60 days:</b> irregular bills, renewals, tax dates (January 15 is next), insurance enrollment.</li>
<li><b>Make one decision:</b> one change for next month, written down. Not five; one.</li></ol>
<p>Keep a one-line log each month: date, net worth, emergency fund %, debt total, the decision. After a year, that log is the clearest picture of your progress you'll ever have, and it's what a lender, an accountant, or a planner will want to see.</p>`,
 example:`<p><b>Worked example: the Pine Coast owner's March review.</b></p>
<table class="t"><tr><th>Line</th><th>Plan</th><th>Actual</th><th>Difference</th></tr>
<tr><td>Groceries</td><td>$420</td><td>$455</td><td>+$35 (8%)</td></tr>
<tr><td>Eating out and fun</td><td>$200</td><td>$310</td><td><b>+$110 (55%)</b></td></tr>
<tr><td>Gas and car insurance</td><td>$210</td><td>$198</td><td>−$12</td></tr>
<tr><td>Subscriptions</td><td>$60</td><td>$74</td><td>+$14 (23%)</td></tr></table>
<p>Eating out is the only line both over 10% and over $50. The $14 subscription gap is a new $14 charge: a price rise on a tool, found in step 2. Net worth: −$1,950 (up $410 from February). Emergency fund: 52% of starter. Look-ahead: car excise tax in April, $420, already in the sinking fund.</p>
<p><b>Decision:</b> eating out stays at $200, and a $50 "weekend" envelope moves from the buffer line, because three months running it's been over. Changing the plan to fit reality is allowed; ignoring it isn't.</p>
<h3>Your turn: finish this one</h3>
<p>April: plan $1,380 for rent and utilities, actual $1,505 (heating oil). Plan $120 for personal, actual $95. Which line needs a look, and what's a reasonable decision?</p>
<details><summary>Check your answer</summary><p>Rent and utilities: +$125, about 9%. Under the 10% line but over $50, so look. It's heating oil, a seasonal bill, which means it belongs in a <b>sinking fund</b> (lesson 1.4), not as a surprise. Decision: add a winter heating sinking line for next year. Personal is $25 under: no action.</p></details>`,
 exercise:{prompt:"Run your first full monthly review using the Monthly review checklist tool, then the Zero-based budget and Net worth tools. Estimates are fine for a first pass.<br>\n<i>Review day: the ___ of each month. Transfers that happened / didn't: ___. Statement tie-out: matched / off by $___. Lines over 10% and $50: ___. Net worth: $___ (change $___). 60-day look-ahead: ___. My one decision: ___.</i><br>\n<b>A strong answer has:</b> a fixed review day, every transfer checked, a tie-out result, budget lines compared with the 10%-and-$50 rule, a net worth change, at least two dated items in the look-ahead, and exactly one decision.", tool:"review"},
 quiz:[
  {q:"First step of the monthly review:", o:["Check the stock market","Confirm the automatic transfers happened","Write a new budget from scratch","Pay off a card"], a:1, why:"A missed transfer is the first thing to fix."},
  {q:"Plan $300, actual $340. Over the 10% line?", o:["Yes, 13%","No, 8%","Yes, 40%","Can't tell"], a:0, why:"$40 ÷ $300 = 13%. But it's under $50, so check it lightly."},
  {q:"How many decisions should a monthly review end with?", o:["None","One","Five","One per category"], a:1, why:"One change you'll actually make."},
  {q:"Why save a net worth snapshot on the same day each month?", o:["The bank requires it","So the trend compares like with like","It lowers taxes","It's not useful"], a:1, why:"Same-day snapshots make the trend honest."}
 ],
 practice:[
  {t:"num", q:"Plan $250, actual $310. What's the difference as a percent of plan?", a:24, unit:"%", why:"$60 ÷ $250 = 24%."},
  {t:"order", q:"Put the review steps in order.", items:["Confirm transfers happened","Tie out transactions to statements","Compare budget vs actual","Save a net worth snapshot","Look ahead 60 days","Write one decision"], why:"Fix the plumbing, trust the data, compare, measure, plan ahead, decide."},
  {t:"spot", q:"Which review step went wrong?", steps:["Checked owner pay and tax transfers","Skipped the tie-out because the app's totals looked right","Compared each line to plan","Wrote one decision"], a:1, why:"Apps miscategorize and miss accounts. Tie out to the statements."},
  {t:"write", kind:"scenario", q:"Three months in a row, your gas line is $40 over plan. What do you do, and why?", look:["Adjust the plan to reality (raise gas, lower another line)","Doesn't just try harder or ignore it","A repeated gap means the plan is wrong, not the month"]}
 ],
 sources:[["CFPB Your Money, Your Goals: tracking spending and budgeting tools","https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/"],["Business Owner Course, lesson 3.3: monthly close", window.BIZ]]},

"2.7": {title:"Fraud, identity theft, and credit freezes", mins:60, split:[4,9,45], exMins:45, rw:true,
 skill:"Lock down your credit and tax identity, spot the scams aimed at small business owners, and know the recovery steps.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A credit freeze doesn't hurt your credit score, doesn't close your accounts, and is free. It just stops new lenders from seeing your file, so a thief can't open credit in your name. You lift it for a day when you apply for something.</p></div>
<h3>Lock it down (once, about an hour)</h3>
<ul><li><b>Freeze your credit</b> at Equifax, Experian, and TransUnion, each separately. Free by law since 2018. Save each PIN or login.</li>
<li><b>Get an IRS Identity Protection PIN</b>. It stops anyone else filing a tax return with your Social Security number. Anyone who can verify their identity can get one through their IRS online account. A new one is issued each year; the online tool is offline from November 16, 2026 until mid-January 2027, so set a reminder for January.</li>
<li><b>Turn on alerts</b> for every bank and card: any transaction over a small amount, and any new payee.</li>
<li><b>Use a password manager</b> and two-factor login on email, bank, and tax accounts. Your email is the key to everything else.</li></ul>
<h3>Scams aimed at small business owners</h3>
<table class="t"><tr><th>Scam</th><th>What it looks like</th><th>The defense</th></tr>
<tr><td>Changed bank details</td><td>An email from a "contractor" or supplier: "we have a new bank account, please update."</td><td>Call them at a number you already had. Never use the number in the email.</td></tr>
<tr><td>Fake government</td><td>A call or letter claiming the IRS or Maine Revenue wants payment now, by gift card or wire.</td><td>The IRS starts with mailed letters and never demands gift cards. Pay only through irs.gov or revenue.maine.gov.</td></tr>
<tr><td>Fake listing or directory fees</td><td>"Your Google listing will be removed unless you pay."</td><td>Google Business Profile is free. Hang up.</td></tr>
<tr><td>Overpayment</td><td>A new client pays too much and asks you to refund the difference.</td><td>Wait for the payment to fully clear, and refund only to the original method.</td></tr></table>
<h3>If it happens</h3>
<ol><li>Call the bank or card company's fraud line now, from the number on the card.</li>
<li>Go to <b>IdentityTheft.gov</b> (FTC) for a recovery plan and an official report.</li>
<li>Place or keep freezes, and add a fraud alert.</li>
<li>For tax identity theft, follow the IRS steps on its identity theft page.</li></ol>`,
 example:`<p><b>Worked example.</b> The Pine Coast owner gets an email from their freelance designer's address: "Switched banks! Please send this month's $600 to the new account below." The writing looks normal. The email is from the designer's real address.</p>
<p>The owner calls the designer at the number saved in their phone. The designer never sent it: their email was hacked. Cost of the call: 2 minutes. Cost of not calling: $600, and usually no way to get it back once a bank transfer goes.</p>
<p>The rule: <b>any change to where money goes gets verified by a call to a number you already had.</b> No exceptions for urgency; urgency is the scam's tool.</p>
<h3>Your turn: finish this one</h3>
<p>A new client books a $300 project and sends a $1,300 check "by mistake," asking you to send back $1,000 by wire today. The check shows as "available" in your bank app. What do you do?</p>
<details><summary>Check your answer</summary><p>Don't send anything. "Available" isn't "cleared": a fake check can bounce days or weeks later, and you'd owe the bank the full amount. Call your bank to confirm the check has actually cleared with the paying bank, and refund only to the original payment method, after it clears. More likely, tell the client you'll return the check and ask them to pay the correct $300.</p></details>`,
 exercise:{prompt:"Use the Identity protection plan tool to lock down your accounts this week. Do the steps for real; record only dates and yes or no, never PINs or passwords.<br>\n<i>Freezes placed: Equifax ___, Experian ___, TransUnion ___ (dates). PINs stored in: ___. IRS Identity Protection PIN: done / reminder set for mid-January. Bank and card alerts: ___. Two-factor on email, bank, IRS: ___. My verify-by-phone rule for payment changes: ___.</i><br>\n<b>A strong answer has:</b> all three freezes dated (or a dated plan), an Identity Protection PIN step, alerts on every account, two-factor on email first, and a written rule for verifying any change in where money goes.", tool:"protect"},
 quiz:[
  {q:"A credit freeze:", o:["Lowers your score","Is free and stops new credit being opened in your name","Closes your cards","Costs $10 a bureau"], a:1, why:"Free by law, and lifting it is quick."},
  {q:"An email from a known supplier asks you to pay a new bank account. You should:", o:["Pay it; it's from their real address","Call them at a number you already had","Reply to the email to confirm","Pay half"], a:1, why:"Hacked email accounts send real-looking requests."},
  {q:"What does an IRS Identity Protection PIN prevent?", o:["Audits","Someone else filing a return with your SSN","Late penalties","Sales tax"], a:1, why:"It's tax identity protection."},
  {q:"First step after spotting fraud on your card:", o:["Post about it","Call the card's fraud line from the number on the card","Wait for the statement","Close your email"], a:1, why:"Speed limits the damage."}
 ],
 practice:[
  {t:"order", q:"Put the lock-down steps in order of impact.", items:["Secure your email with two-factor login","Freeze credit at all three bureaus","Get an IRS Identity Protection PIN","Turn on transaction alerts"], why:"Email unlocks everything else, so it comes first."},
  {t:"spot", q:"Which of these is the scam?", steps:["A mailed IRS notice that points you to irs.gov","A call saying Maine Revenue needs payment in gift cards today","Your bank's app alert for a $250 charge you made","A CoverME.gov reminder about open enrollment"], a:1, why:"No tax agency takes gift cards."},
  {t:"write", kind:"scenario", q:"Your client's 'office manager' emails asking you to resend your invoice payment link to a new address and pay a 'refund' to a new card. Write your reply and what you'll do.", look:["Won't act on the email","Will call the client at a known number","Refunds only to the original payment method","Treats urgency as a warning sign"]}
 ],
 sources:[["FTC: credit freezes and fraud alerts","https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts"],["IRS: Get an Identity Protection PIN","https://www.irs.gov/ippin"],["FTC: IdentityTheft.gov","https://www.identitytheft.gov/"],["FTC: how to recognize and avoid phishing scams","https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"],["FTC: fake check scams","https://consumer.ftc.gov/articles/how-spot-avoid-and-report-fake-check-scams"]]},

"AI2": {title:"AI for money admin: documents, deadlines, and bills", mins:35, split:[3,7,25], exMins:25, rw:true, ai:true,
 skill:"Hand an AI assistant the paperwork side of money (tax documents, deadlines, bill changes) with read-only data and checks you can verify.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> An AI that sounds sure isn't the same as an AI that's right. For tax numbers, dates, and rules, the assistant drafts and you verify against the source: the form, the statement, or irs.gov. It never files, pays, or signs.</p></div>
<p>Level 1 set the ladder (ask, draft, alert, act within rules) and the guardrails. Level 2's money jobs are mostly paperwork, which is where AI saves the most time with the least risk.</p>
<h3>Three good jobs</h3>
<ul><li><b>Tax document checklist.</b> Give it last year's list of forms (names only) and this year's changes, like "started a CoverME.gov plan, opened a SEP." It drafts the January checklist: 1099-NEC and 1099-K from clients and payment apps, the 1095-A, your estimated payment confirmations, your Schedule C totals. You tick items off as they arrive.</li>
<li><b>Deadline and renewal calendar.</b> Feed it the dates from this level: estimated tax days, open enrollment (January 15), the Identity Protection PIN reminder (mid-January), card statement dates, insurance renewals. It builds reminders 7 days ahead. (Building automated reminders is taught in the Automation course; a calendar with alerts is enough here.)</li>
<li><b>Bill change watch.</b> Once a month, give it a CSV (account numbers removed) and ask: "List every recurring charge whose amount changed, and any new recurring charge." Price creep is easy for a machine to find and easy for a person to miss.</li></ul>
<h3>The checks you keep</h3>
<ul><li>Every tax figure gets matched to the form or statement it came from.</li>
<li>Every rule (a limit, a due date) gets checked on irs.gov, revenue.maine.gov, or coverme.gov. Rules change yearly; AI training data lags.</li>
<li>Nothing with a Social Security number, account number, or PIN goes into a chat.</li></ul>`,
 example:`<p><b>Worked example.</b> The Pine Coast owner asks an assistant: "Here are this year's changes: 4 clients paid by ACH, one paid by card through Square, I bought a CoverME.gov silver plan in February, I made estimated payments in April, June, and September. Draft my tax document checklist for January."</p>
<p>The draft lists: a 1099-NEC from any client that paid $2,000 or more (2026 rule), a possible 1099-K from Square, the 1095-A from CoverME.gov, the three payment confirmations plus the January 15 one, Schedule C totals from the books, and a mileage log. It also says "1099-NEC threshold: $600." That line is <b>wrong for 2026</b>: the owner checks irs.gov, finds the new $2,000 threshold, and corrects it. That's the job: the AI does the first 90%, you verify the last 10%.</p>
<h3>Your turn: finish this one</h3>
<p>The bill-change prompt returns: "Phone plan went from $65 to $72. New recurring charge: $9.99 'StreamPlus'. Insurance unchanged." What two things do you check before acting?</p>
<details><summary>Check your answer</summary><p>1) Match both lines to the actual statement: right amounts, right dates, really recurring. 2) For StreamPlus: did you sign up (a free trial that converted) or is it fraud? If you don't recognize it, treat it as possible card fraud (lesson 2.7). Then decide: call the phone company about the $7 rise, cancel or dispute StreamPlus.</p></details>`,
 exercise:{prompt:"In the AI money planner, add three Level 2 jobs (tax document checklist, deadline calendar, bill change watch) with the minutes each takes you now. Run one of them for real with an assistant, using names and totals only.<br>\n<i>Job I ran: ___. What I gave it (no account numbers): ___. What it got right: ___. What I had to correct, and the source I checked: ___. Minutes saved: ___. Guardrail I'll keep: ___.</i><br>\n<b>A strong answer has:</b> a real run, a list of what was shared (no sensitive numbers), at least one item checked against an official source, and a guardrail written as a rule.", tool:"aimoney"},
 quiz:[
  {q:"An AI says the 1099-NEC threshold is $600. You should:", o:["Trust it","Check irs.gov for this year's rule","Ask it again","Ignore 1099s"], a:1, why:"Rules change; for 2026 it's $2,000."},
  {q:"Safe input for a bill-change check:", o:["Your bank login","A CSV with account numbers removed","Card number and code","Your SSN"], a:1, why:"Totals and descriptions are enough."},
  {q:"Which job should an AI never do on its own?", o:["Draft a checklist","Build reminders","File or pay your taxes","List price changes"], a:2, why:"Anything that files, pays, or signs stays with you."},
  {q:"Why verify AI tax figures against the form?", o:["Forms are prettier","AI can be confidently wrong, and the form is the record","It's illegal not to","AI can't read numbers"], a:1, why:"The statement or form is the source of truth."}
 ],
 practice:[
  {t:"spot", q:"Which instruction to an AI assistant breaks a guardrail?", steps:["Draft my January tax document checklist from this list of form names","List recurring charges that changed, from this CSV with account numbers removed","Log into my bank and pay the estimated tax for me","Make a calendar of my 2027 tax dates with 7-day reminders"], a:2, why:"Agents never get logins or move money."},
  {t:"write", kind:"explain", q:"Write the one-paragraph instruction you'd give an assistant for the monthly bill change watch, including what it must not do.", look:["Says what data it gets (CSV, account numbers removed)","Asks for changed and new recurring charges","Says it must not cancel, pay, or contact anyone","Asks it to show the lines so you can check them"]}
 ],
 sources:[["IRS: Instructions for Forms 1099-MISC and 1099-NEC (2026 threshold)","https://www.irs.gov/instructions/i1099mec"],["CoverME.gov: Form 1095-A for tax filing","https://www.coverme.gov/learn/faqs"],["FTC: how to recognize and avoid phishing scams","https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"]]}

},

outlines: {
"2.1":["Paying yourself: owner pay and Profit First","Set an owner pay policy and split deposits by percentage.","Owner pay policy"],
"2.2":["Health, disability, and life insurance","Compare plans by total yearly cost; decide on disability and life cover.","Plan comparison and enrollment"],
"2.3":["Credit reports in depth","Read, dispute, and raise your score on purpose.","Report review and disputes"],
"2.4":["Debt strategy","Transfers, consolidation, refinancing by total cost.","Total-cost comparison"],
"2.5":["Your tax return","Schedule C to 1040 and 1040-ME; year-two safe harbor.","Return map and 2027 payments"],
"2.6":["Your monthly money review","One-hour review that ties out and ends in one decision.","Two reviews"],
"2.7":["Fraud, identity theft, and credit freezes","Lock down credit and tax identity; spot owner-targeted scams.","Identity protection plan"],
"AI2":["AI for money admin","Documents, deadlines, and bill changes with checks.","One real AI run, verified"],
"3.1":["How investing works","Risk, return, diversification, inflation, and compounding from primary data.","Explain 5 investing claims with evidence"],
"3.2":["Index funds and fees","Read a prospectus, compare expense ratios, avoid high-fee traps (SEC Investor.gov).","Fund comparison of 3 options"],
"3.3":["Retirement accounts for the self-employed","Roth IRA, traditional IRA, SEP IRA, Solo 401(k) with current limits.","Account choice memo with contribution plan"],
"3.4":["Asset allocation and rebalancing","Match stocks and bonds to time horizon and risk; set a rebalancing rule.","Allocation and rebalancing rule"],
"3.5":["Investor protection: fees, conflicts, and scams","Check an adviser on FINRA BrokerCheck and the SEC, read a fee disclosure, and spot investment fraud.","Adviser and product check on 2 real options"],
"3.6":["Big purchases: car, home, equipment","Total cost of ownership, mortgages, buy vs lease.","Decision analysis for one big purchase"],
"3.7":["Your net worth growth plan","Set 1, 5, and 10 year targets and the savings rate to hit them.","Net worth plan with projection"],
"AI3":["AI for monitoring and rebalancing alerts","Drift alerts, spending trend summaries, research assistants with source checks.","AI monitoring setup with guardrails"],
"4.1":["Entity choice and S corp election","When an S corp's reasonable salary plus distributions lowers tax, and what it costs.","Entity memo comparing total tax"],
"4.2":["Tax-advantaged account strategy","Asset location, Roth conversions, HSAs.","Account location plan"],
"4.3":["Borrowing when you're self-employed","What lenders want from owners (two years of returns), personal guarantees, and mortgages. Pairs with Business course lesson 4.3.","Loan readiness file and guarantee review"],
"4.4":["Estate basics","Will, beneficiaries, powers of attorney, and the personal side of business succession (Business course lesson 4.7).","Estate checklist completed"],
"4.5":["Personal risk: umbrella, long-term disability, life","Size personal coverage as income and assets grow; business coverage stays in Business course lesson 4.5.","Personal coverage review with gaps and costs"],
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
