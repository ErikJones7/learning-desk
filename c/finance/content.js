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
  checks:["The tax account collects at least the planner's total 2026 tax in dollars a year, and 2027 quarterly payments equal 2026 federal tax ÷ 4 (IRS) and 2026 Maine tax ÷ 4 (Maine, if $1,000 or more)","Health choice compares a quiet and a bad year and is tied to the emergency fund","Two monthly reviews tie out to statements and each ends in one decision"],
  proof:"Shown by outside records: the January 15, 2027 and April 15, 2027 estimated payments confirmed by the IRS and Maine Tax Portal, health coverage in force for 2027, freezes on at all three bureaus plus an IRS Identity Protection PIN, three months of owner pay on schedule in your bank history, and card utilization under 30% on three statements in a row."},
 {id:"L3", n:3, title:"Grow", sub:"Invest on purpose: the right retirement account, low-cost funds, a mix you'll keep, and a plan that compounds.",
  lessons:["3.1","3.2","3.3","3.4","3.5","3.6","3.7","AI3"],
  capstone:"Investment Policy Statement: goals and time horizons, the retirement account you chose and why (with the tax it saves), a stated real-return assumption tested at a lower rate, a target mix with the 2008-style drop in dollars, three funds compared from prospectus fee tables, a written rebalancing rule, an adviser or product check, one big-purchase decision by total cost, a 1/5/10-year net worth plan, an AI monitoring job at the Alert rung, and what you will not do in a market drop.",
  checks:["Account choice uses the tax actually saved from the Retirement account chooser, not a guessed bracket","Return assumption is 7% real or less for stocks, with a lower test, and the mix is justified by time horizon and the drop in dollars","Funds are compared by expense ratio and load copied from prospectuses, with links","Rebalancing and market-drop rules are specific enough that someone else could follow them"],
  proof:"A full 3 to 6 month emergency fund, all debt above 8% APR gone, automatic retirement contributions for 6 months straight, and net worth up two quarters in a row on your statements."},
 {id:"L4", n:4, title:"Optimize", sub:"Advanced tax, borrowing, estate, insurance, and independence planning, checked by professionals.",
  lessons:["4.1","4.2","4.3","4.4","4.5","4.6","4.7","AI4"],
  capstone:"Long-Range Financial Plan: an entity memo comparing total tax as a sole proprietor and an S corp, an account location plan with a Roth conversion test, a loan readiness file with every personal guarantee listed, an estate checklist with every beneficiary named, a personal coverage review, a financial independence projection with a bad-market test, an AI governance policy with ROI, and your professional team with one review booked.",
  checks:["Entity memo compares total tax under both with a salary backed by wage data and extra costs included","Every account has a primary and backup beneficiary, and the five estate documents are done or dated","FI projection uses spending, a real return of 7% or less, and a bad-market test with a protection plan","Each tax or legal decision names the professional who reviewed it, or the date it will be reviewed"],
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
"2.1": {title:"Paying yourself: owner pay and Profit First", mins:45, split:[6,12,25], exMins:25,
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
<p>Your Business Owner Course puts owner pay on the 13-week cash forecast as a fixed line (<a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.5</a>). This lesson decides how big that line is.</p>
<p><b>Have it reviewed:</b> a free <b>Maine SBDC advisor</b> can check your owner pay percentages against your business cash forecast (Business course 2.5).</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing with 4 clients.</b> Deposits: 4 × $800 = $3,200 a month. Passing through: the designer ($150) and software seats ($50) for each client, $800 in all.</p>
<ul><li>Real revenue: $3,200 − $800 = <b>$2,400</b>.</li>
<li>Profit 5% = $120. Owner pay 50% = <b>$1,200</b> (two $600 paychecks). Tax 15% = $360. Operating 30% = $720.</li>
<li>Actual operating costs: $300 software + $100 insurance + 3% card fees ($96) = $496. That fits inside $720, with $224 to spare.</li>
<li>Tax check: a year of this is $22,848 profit (the owner's pay isn't an expense). The Tax set-aside planner puts 2026 tax at about $3,653. The tax account collects $360 × 12 = $4,320. Covered, with room.</li></ul>
<p>The steady paycheck comes from the slow month, though. In the slowest recent month deposits were $2,400 with $600 passing through: real revenue $1,800, owner pay $900, so the paycheck is <b>$450 twice a month</b>, and the extra $300 in average months builds the buffer. (These are the Owner pay planner's sample numbers.) Average owner pay is $1,200 a month, not the $1,500 the Level 1 plan hoped for. That's useful news: it says the fifth client, or a price rise, is what funds the full paycheck.</p>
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
<p>Business insurance (liability, errors and omissions, cyber) is in <a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.8</a>.</p>
<p><b>Have it reviewed:</b> CoverME.gov has free trained assisters who can check your plan comparison and tax credit estimate before you enroll.</p>`,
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

"2.5": {title:"Your tax return: from Schedule C to the 1040 and 1040-ME", mins:45, split:[5,12,30], exMins:30,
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
<p>With a Schedule C, many owners pay an enrolled agent or CPA for their first business return and watch how it's done. Bring your Schedule C totals from your books (<a href="${window.BIZ}" target="_blank" rel="noopener">Business Owner Course, lesson 2.4</a>), every 1099 you received, health insurance forms (1095-A from CoverME.gov), and your estimated payment dates and amounts.</p>
<p><b>Have it reviewed:</b> this is a <b>CPA or enrolled agent review lesson</b>. Bring your return map and planner numbers to your first tax appointment (lesson 4.7).</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing, 2026, profit $22,848</b> (4 clients all year, from lesson 2.1). Run through the upgraded Tax set-aside planner:</p>
<table class="t"><tr><th>Step</th><th>No extras</th><th>With $3,000 health premiums and a $2,000 SEP</th></tr>
<tr><td>Self-employment tax</td><td>$3,228</td><td>$3,228 (unchanged)</td></tr>
<tr><td>AGI</td><td>$21,234</td><td>$16,234</td></tr>
<tr><td>QBI deduction</td><td>$1,027</td><td>$27</td></tr>
<tr><td>Federal income tax</td><td>$411</td><td>$11</td></tr>
<tr><td>Maine income tax</td><td>$14</td><td>$0</td></tr>
<tr><td><b>Total</b></td><td><b>$3,653</b></td><td><b>$3,239</b></td></tr></table>
<p>The $5,000 of personal-level deductions saved $414, all from income tax. Self-employment tax didn't move. That's the mix-up above, in numbers.</p>
<p><b>Year-two plan:</b> 2026's total is $3,653: $3,639 federal (SE tax plus federal income tax) and $14 Maine. Paying $3,639 ÷ 4 = <b>$909.75</b> to the IRS on April 15, June 15, September 15, 2027 and January 15, 2028 covers the federal safe harbor, whatever 2027 brings. Maine is paid separately; with only $14 due, no Maine estimates are needed (Maine requires them at $1,000 or more).</p>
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
,

"3.1": {title:"Retirement accounts for the self-employed", mins:45, split:[7,12,25], exMins:25, rw:true,
 skill:"Choose between a Roth IRA, traditional IRA, SEP-IRA, and Solo 401(k) by what each actually saves you, and set up contributions before the deadline.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A retirement account is a <b>box</b>, not an investment. A Roth IRA can hold cash earning almost nothing or an index fund. Opening the account is step one; choosing what goes in it is lessons 3.2 to 3.4. Many people "have a Roth" that has sat in cash for years.</p></div>
<p>When you work for yourself, nobody signs you up for a 401(k). You pick the box, you set up the transfers, and you decide how much tax break to take now versus later. This lesson comes first in Level 3 because it has a deadline: the 2026 choices close in April 2027.</p>
<h3>The four boxes, 2026 limits</h3>
<table class="t"><tr><th>Account</th><th>Most you can put in (2026)</th><th>Tax break</th><th>Deadline for 2026</th></tr>
<tr><td>Roth IRA</td><td>$7,500 ($8,600 at 50+), up to your earned income. Phases out at $153,000 to $168,000 of income (single).</td><td>None now. Growth and withdrawals in retirement are tax-free.</td><td>April 15, 2027</td></tr>
<tr><td>Traditional IRA</td><td>Same $7,500, shared with the Roth</td><td>Deduct now, pay tax when you take it out</td><td>April 15, 2027</td></tr>
<tr><td>SEP-IRA</td><td>About 20% of net self-employment earnings, up to $72,000</td><td>Deduct now</td><td>Set up and fund by your filing deadline, including extensions</td></tr>
<tr><td>Solo 401(k)</td><td>$24,500 as the "employee" ($32,500 at 50+) plus about 20% as the "employer", up to $72,000 total. Can never be more than your net earnings.</td><td>Deduct now, or choose Roth for the employee part</td><td>First year: set up by April 15, 2027 (no extension) and still make employee deferrals for 2026</td></tr></table>
<p><b>Net self-employment earnings</b> = profit − half of your self-employment tax. That's the number the 20% applies to. The Solo 401(k) is only for an owner with no employees except a spouse. Once it holds $250,000, it needs a yearly Form 5500-EZ.</p>
<h3>The question that decides it: what does the deduction save you?</h3>
<p>A traditional (pre-tax) contribution saves your <b>top tax rate</b>, not your self-employment tax. Retirement contributions never lower SE tax (lesson 2.5). And at low profits, they also shrink your QBI deduction, so the saving can be close to zero.</p>
${VIZ.bars({title:"Tax saved by a $3,000 traditional contribution", sub:"2026 federal + Maine, single, from the Tax set-aside planner. The rest of the $3,000 still gets taxed later.", fmt:"$", rows:[["Harbor Coffee Cart, $14,000 profit",0],["Balsam Box, $18,000 profit",50],["Pine Coast, $22,848 profit",254],["Pine Coast year 2, $48,000 profit",462],["$90,000 profit",731]]})}
<p>The rule of thumb: <b>low tax rate now → Roth. Higher rate now → traditional</b> (SEP or Solo 401(k)). In numbers: if a traditional contribution saves under 12%, choose the Roth; 20% or more, choose traditional; in between, either works. A first-year owner is usually in the low group. That's good news: the Roth is the simplest account to open.</p>
<p>There's also the <b>Saver's Credit</b> (Form 8880) for single filers with income up to $40,250 in 2026. It can only cancel income tax you owe, so it doesn't help if your income tax is already $0.</p>
<h3>Where it fits in the year</h3>
${VIZ.timeline({title:"Your 2026 retirement decisions", sub:"Do the math in February, when your 2026 profit is known.", items:[{w:"Dec 31, 2026", t:"Year ends", d:"Profit is final. Business books closed (Business course 3.3)."},{w:"Feb 2027", t:"Run the numbers", d:"Retirement account chooser + Tax set-aside planner."},{w:"Apr 15, 2027", t:"Deadline", d:"IRA contributions for 2026; new Solo 401(k) set up and employee part in.", hot:1},{w:"Oct 15, 2027", t:"Extended deadline", d:"SEP set up and funded, only if you filed an extension."}]})}
<p>For a product seller or storefront with a seasonal year, this is easy to forget: contributions can come from the busy season's money in the next spring.</p>
<p><b>Have it reviewed:</b> a <b>CPA or enrolled agent</b> should check your account choice and the tax-saved number the first time you contribute.</p>`,
 example:`<p><b>Worked example: Pine Coast, year 2.</b> Eight clients. 2026-style profit of $48,000. The owner is 34, has the full emergency fund, and no card debt.</p>
<ul><li>SE tax: $6,782. Half is $3,391. Net SE earnings: $48,000 − $3,391 = <b>$44,609</b>.</li>
<li>SEP-IRA most: 20% × $44,609 = <b>$8,922</b>.</li>
<li>Solo 401(k) most: $24,500 + $8,922 = <b>$33,422</b>. That's under $72,000 and under $44,609, so it stands.</li>
<li>Roth IRA most: <b>$7,500</b> (income is well below $153,000).</li>
<li>What a $6,000 traditional contribution saves: total tax goes from $10,640 to $9,716. <b>$924, or 15.4%.</b></li></ul>
<p>Decision: the owner plans to save $500 a month, $6,000 a year. At 15.4%, the tax break is real but modest. The owner puts it all in a Roth this year: $6,000 to a <b>Roth IRA</b> this year (simple, tax-free growth), and opens a Solo 401(k) the year profit passes about $60,000, when the saving rate climbs to 22% federal plus 6.75% Maine.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner made $14,000 profit in 2026. The Tax set-aside planner shows SE tax of $1,978 and income tax of $0.</p>
<p>1) What are net SE earnings? 2) What's the most for a SEP? 3) How much tax does a $2,000 traditional contribution save? 4) Which box fits?</p>
<details><summary>Check your answer</summary><p>1) $14,000 − $989 = <b>$13,011</b>. 2) 20% × $13,011 = <b>$2,602</b>. 3) <b>$0</b>: income tax is already $0, and SE tax never drops for retirement contributions. 4) A <b>Roth IRA</b>. The deduction is worth nothing now, but the Roth's growth will be tax-free later.</p></details>`,
 exercise:{prompt:"Use the Retirement account chooser with your practice business's expected 2026 profit. Estimates are fine.<br>\n<i>Profit: $___. Net SE earnings: $___. SEP most: $___. Solo 401(k) most: $___. Tax saved by a $___ traditional contribution: $___ (___%). My choice: ___ because ___. Amount and schedule: $___ on the ___ of each month, starting ___. Where I'll open it: ___.</i><br>\n<b>A strong answer has:</b> net SE earnings worked out (not profit), the actual tax saved from the tool rather than a guessed bracket, a choice that follows the low-rate/high-rate rule, a monthly amount that fits the budget after the emergency fund, and a date before April 15, 2027.", tool:"retire"},
 quiz:[
  {q:"You opened a Roth IRA and deposited $2,000. Is it invested?", o:["Yes, automatically","Only if you chose an investment inside it","Only after a year","Only if your income is under $40,250"], a:1, why:"The account is a box. Money sits in cash until you buy something with it."},
  {q:"Profit is $30,000 and half your SE tax is $2,120. Net SE earnings are:", o:["$30,000","$27,880","$32,120","$24,000"], a:1, why:"$30,000 − $2,120 = $27,880."},
  {q:"A SEP-IRA contribution lowers:", o:["Self-employment tax","Income tax only","Both","Neither"], a:1, why:"Retirement contributions never lower SE tax."},
  {q:"A first-year owner's federal income tax is $0. The better account is usually:", o:["Traditional IRA","SEP-IRA","Roth IRA","None"], a:2, why:"A deduction saves nothing at a 0% rate; Roth growth is tax-free later."}
 ],
 practice:[
  {t:"num", q:"Net SE earnings are $40,000. What's the most for a SEP-IRA (about 20%)?", a:8000, unit:"$", why:"20% × $40,000 = $8,000."},
  {t:"num", q:"Net SE earnings are $40,000. What's the most for a Solo 401(k) at age 34 in 2026?", a:32500, unit:"$", why:"$24,500 employee + $8,000 employer = $32,500, which is under $40,000 and $72,000."},
  {t:"num", q:"A $5,000 traditional contribution drops total tax from $9,000 to $8,250. What percent did it save?", a:15, tol:0.5, unit:"%", why:"$750 ÷ $5,000 = 15%."},
  {t:"spot", q:"Which step in this plan is a mistake?", steps:["Wait until February to know 2026 profit","Compute net SE earnings from the Schedule SE numbers","Take the SEP because it lowers self-employment tax","Fund the Roth IRA by April 15, 2027"], a:2, why:"Neither account lowers SE tax. Choose by the income tax it saves."},
  {t:"write", kind:"scenario", q:"Balsam Box's owner made $18,000 profit. A friend says, \"Max out a SEP, it's a huge tax break.\" Write what you'd tell them, using numbers.", starter:"At $18,000 of profit, a $3,000 SEP contribution only saves about ...", look:["The tax saved is tiny (about $50 on $3,000) because income tax is already low","SE tax doesn't change","A Roth IRA fits better at this income","Switch to pre-tax when profit and the tax rate climb"]}
 ],
 sources:[["IRS: 401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500","https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500"],["IRS Publication 560: Retirement Plans for Small Business (SEP, SIMPLE, and Qualified Plans)","https://www.irs.gov/publications/p560"],["IRS: One-participant 401(k) plans","https://irs.gov/retirement-plans/one-participant-401k-plans"],["Mercer summary of IRS Notice 2025-67 ($72,000 total limit for 2026)","https://www.mercer.com/insights/law-and-policy/2026-retirement-plan-limits-now-set/"],["Ascensus: retroactive first-year Solo 401(k) deferrals (SECURE 2.0 section 317)","https://www.ascensus.com/industry-regulatory-news/news-articles/retroactive-first-year-elective-deferrals-for-sole-proprietors/"]]},

"3.2": {title:"How investing works: risk, return, and inflation", mins:40, split:[7,12,20], exMins:20,
 skill:"Explain risk, return, diversification, and inflation using a century of market data, and set return assumptions you can defend.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A "10% average return" doesn't mean you get about 10% each year. The S&P 500 lost money in <b>26 of the 98 years</b> from 1928 to 2025, and it fell 37% in 2008. The average is real only if you stay invested through the bad years.</p></div>
<p>Three kinds of things most people own:</p>
<ul><li>A <b>stock</b> is a small piece of ownership in a company. You earn if the company's profits grow and if it pays dividends.</li>
<li>A <b>bond</b> is a loan to a government or a company. You earn interest. A 10-year Treasury bond is the standard example.</li>
<li><b>Cash</b> means savings accounts, money market funds, and 3-month Treasury bills. Safe, and it barely beats inflation.</li></ul>
<h3>What a century of data says</h3>
${VIZ.bars({title:"Average yearly growth, 1928 to 2025", sub:"Compound (geometric) averages, before inflation. Source: NYU Stern, Damodaran data set.", fmt:"%1", rows:[["Stocks (S&P 500 with dividends)",10.02],["10-year Treasury bonds",4.54],["3-month Treasury bills (cash)",3.37]]})}
${VIZ.bars({title:"But not every year", sub:"Single-year returns. 2022 is the reminder that bonds can fall too.", fmt:"%1", rows:[["Stocks 2008",-36.55],["Bonds 2008",20.10],["Stocks 2022",-18.04],["Bonds 2022",-17.83],["Stocks 2023",26.06]]})}
<h3>Risk and return come together</h3>
<p>Stocks earn more over long periods <b>because</b> they're bumpy. Nobody would take the bumps for the same return as cash. So the question isn't "which is best." It's "how long until I need this money?" That's your <b>time horizon</b>. Money you need in under 5 years belongs in cash or short-term bonds. Money for 15+ years can ride out stock drops.</p>
<h3>Diversification: own the whole haystack</h3>
<p><b>Diversification</b> means owning many things so no single failure sinks you. One stock can go to zero. A fund holding 500 companies has never gone to zero. It's the one free lunch in investing: less risk without giving up expected return.</p>
<h3>Inflation: measure in today's dollars</h3>
<p><b>Inflation</b> is prices rising over time (the Bureau of Labor Statistics tracks it as the CPI). A long-run assumption of about 3% a year is common. Subtract it to get the <b>real return</b>: stocks about 10% − 3% = 7% real. Plan in real returns, and every future dollar the tool shows is a today's dollar.</p>
<p><b>Your assumption rule for this course:</b> 7% real for stocks, 1.5% real for bonds, about 0.4% real for cash. They're estimates from the past, not promises. Test a lower number too.</p>`,
 example:`<p><b>Worked example: $300 a month for 30 years.</b> The Pine Coast owner can invest $300 a month for retirement. Same deposits, three different homes, all in today's dollars:</p>
<ul><li>Total deposited: $300 × 360 months = <b>$108,000</b>.</li>
<li>Cash at 0.4% real: about <b>$114,727</b>. Barely more than went in.</li>
<li>Bonds at 1.5% real: about <b>$136,289</b>.</li>
<li>Stocks at 7% real: about <b>$365,991</b>. More than three times what went in.</li></ul>
${VIZ.bars({title:"$300 a month for 30 years, in today's dollars", fmt:"$", rows:[["Deposited",108000],["Cash, 0.4% real",114727],["Bonds, 1.5% real",136289],["Stocks, 7% real",365991]]})}
<p>The catch: in the stock version, some year will show a 30% to 40% drop. If the balance is $200,000, that's $60,000 to $80,000 gone on paper. The plan only works if the owner keeps buying through that year.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner is saving for a second cart in 3 years and for retirement in 30. They have $12,000 set aside for the cart.</p>
<p>1) Where should the cart money go, and why? 2) A stock fund that falls 37% would leave how much of the $12,000? 3) For the retirement money, which assumption fits?</p>
<details><summary>Check your answer</summary><p>1) <b>Cash or short-term bonds</b>: 3 years is too short to wait out a drop. 2) $12,000 × (1 − 0.37) = <b>$7,560</b>. That's a cart that doesn't get bought. 3) <b>7% real for stocks</b>, with a lower test number, because 30 years can ride out drops.</p></details>`,
 exercise:{prompt:"Use the Compound growth tool to test your own plan. Use your real monthly amount and goal, or a careful estimate. Enter a real return and set inflation to 0, then read the Value after row as today's dollars.<br>\n<i>Goal: ___. Years until I need it: ___. Monthly amount: $___. Where it goes (stocks, bonds, cash): ___. Assumed real return: ___% because ___. Result in today's dollars (the Value after row): $___. At a lower test return of ___%: $___. In a 37% drop near the end I'd see about $___ vanish on paper, and I would: ___.</i><br>\n<b>A strong answer has:</b> a time horizon that matches the choice (cash under 5 years), a real return no higher than 7% for stocks, a second, lower test, the drop in dollars, and a specific action for that year (keep buying, don't sell).", tool:"compound"},
 quiz:[
  {q:"From 1928 to 2025, about how often did the S&P 500 lose money in a year?", o:["Never","About 1 year in 4","Every other year","Once a decade"], a:1, why:"26 of 98 years, about 1 in 4."},
  {q:"Stocks return 10% and inflation is 3%. The real return is about:", o:["13%","10%","7%","3%"], a:2, why:"Real return = return − inflation."},
  {q:"Money you need in 2 years belongs in:", o:["A stock fund","Cash or short-term bonds","A single stock","Crypto"], a:1, why:"Two years is too short to wait out a stock drop."},
  {q:"Diversification lowers risk by:", o:["Picking the best stock","Owning many things so one failure can't sink you","Timing the market","Holding only cash"], a:1, why:"Many holdings spread the risk."}
 ],
 practice:[
  {t:"num", q:"A $20,000 stock fund falls 37%. What is it worth after the drop?", a:12600, unit:"$", why:"$20,000 × 0.63 = $12,600."},
  {t:"num", q:"A savings account pays 4% while inflation is 3%. What is the real return?", a:1, tol:0.05, unit:"%", why:"4% − 3% = 1%."},
  {t:"order", q:"Put these from lowest to highest long-run return (1928 to 2025).", items:["3-month Treasury bills","10-year Treasury bonds","Stocks (S&P 500)"], why:"3.37%, 4.54%, 10.02%."},
  {t:"spot", q:"Which belief is the mistake?", steps:["Stocks have beaten bonds over long periods","Stocks fall hard in some years","With a 10% average, I'll get about 10% every year","Bonds fell in 2022 too"], a:2, why:"The average hides big swings, including 26 losing years."},
  {t:"write", kind:"teach", q:"Teach a friend why a 25-year-old can hold mostly stocks for retirement but shouldn't keep a house down payment in stocks.", starter:"The difference is how long until you need the money ...", look:["Time horizon decides it","Stocks can drop 30% to 40% in a year","Long horizons give time to recover","Short-term money goes in cash or short bonds"]}
 ],
 sources:[["NYU Stern (Damodaran): Historical returns on stocks, bonds, and bills, 1928 to 2025","https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html"],["SEC Investor.gov: Understanding fees and investing basics","https://www.investor.gov/investing-basics/guiding-principles/understanding-fees"],["Bureau of Labor Statistics: Consumer Price Index news release","https://www.bls.gov/news.release/cpi.nr0.htm"]]},

"3.3": {title:"Index funds and fees", mins:45, split:[5,12,30], exMins:30, rw:true,
 skill:"Read a fund's fee table, compare expense ratios and loads, and pick a low-cost index fund with evidence.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A fund that cost 1% didn't cost "1% once." It costs 1% of your <b>whole balance every year</b>, and it compounds. On a 25-year plan, 1% a year can eat a quarter of the ending balance.</p></div>
<p>A <b>mutual fund</b> or <b>exchange-traded fund (ETF)</b> pools money from many people to buy many stocks or bonds at once. That's diversification in one purchase.</p>
<ul><li>An <b>index fund</b> just buys everything in a list, like the S&P 500 or the whole American stock market. No one picks stocks, so costs are tiny.</li>
<li>An <b>actively managed</b> fund pays people to pick stocks. It costs more and, after fees, most fall behind their index over long periods.</li>
<li>A <b>target-date fund</b> holds stocks and bonds and slowly shifts to bonds as its year (like 2060) gets close. One fund, done. Check its fee: some charge 0.1%, some 0.7%.</li></ul>
<h3>The fees to find</h3>
<table class="t"><tr><th>Fee</th><th>Where to find it</th><th>Low-cost benchmark</th></tr>
<tr><td>Expense ratio</td><td>Fee table at the front of the prospectus, or the fund's page</td><td>0.03% to 0.20% for a broad index fund</td></tr>
<tr><td>Sales load</td><td>Fee table: "maximum sales charge (load)"</td><td>0%. Loads of up to 5.75% still exist.</td></tr>
<tr><td>Account or advisory fee</td><td>The firm's Form CRS and fee schedule</td><td>$0 at major brokerages; advisers often charge about 1% a year</td></tr></table>
<p>The SEC's own example: $100,000 growing at 4% for 20 years ends at about $208,000 with a 0.25% fee, $198,000 with 0.50%, and $179,000 with 1%. Same investments. The only difference is the fee.</p>
<h3>How to read the fee table in 3 minutes</h3>
${VIZ.flow({title:"Prospectus fee check", sub:"Every mutual fund and ETF has a summary prospectus with the same fee table near the front.", steps:[{tag:"1", t:"Find the fee table", d:"Search the prospectus for 'Fees and Expenses'."},{tag:"2", t:"Shareholder fees", d:"Any sales charge (load) or redemption fee? Want: none."},{tag:"3", t:"Total annual operating expenses", d:"That's the expense ratio. Write it down."},{tag:"4", t:"Example table", d:"Dollars you'd pay on $10,000 over 1, 3, 5, 10 years."},{tag:"5", t:"Compare 3 funds", d:"Same kind of fund, lowest total cost wins."}]})}
<p>For the business side: a product seller with lumpy cash (Balsam Box) and a service owner (Pine Coast) use the same funds. The difference is only how often they buy: monthly from steady pay, or a few times a year after busy seasons.</p>`,
 example:`<p><b>Worked example: three funds for the same plan.</b> Start with $10,000, add $300 a month for 25 years, 7% before fees.</p>
<ul><li>Total stock market index fund, 0.04%: about <b>$298,176</b>.</li>
<li>Actively managed stock fund, 0.75%: about <b>$263,596</b>.</li>
<li>Same active fund through an adviser charging 1% more (1.75% total): about <b>$222,522</b>.</li></ul>
${VIZ.bars({title:"Same deposits, same market, different fees", sub:"$10,000 + $300 a month for 25 years at 7% before fees.", fmt:"$", rows:[["0.04% index fund",298176],["0.75% active fund",263596],["1.75% active fund + adviser",222522]]})}
<p>The cheap index fund ends <b>$75,654</b> ahead of the advised active fund. If that active fund also had a 5.75% load, $575 of the first $10,000 would never get invested at all.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's owner has $20,000 from three busy seasons to invest for 20 years. Assume 6% before fees. Fund X charges 0.05%. Fund Y charges 1.00%.</p>
<p>About what does each end at, and what's the gap? (Use the Fund fee comparison or the formula: amount × (1 + return − fee)<sup>years</sup>.)</p>
<details><summary>Check your answer</summary><p>Fund X: $20,000 × 1.0595<sup>20</sup> ≈ <b>$63,500</b> with yearly growth, about $65,500 with monthly. Fund Y: $20,000 × 1.05<sup>20</sup> ≈ <b>$53,100</b> yearly, about $54,300 monthly. The gap is about <b>$10,400 to $11,300</b>, roughly half of what was put in.</p></details>`,
 exercise:{prompt:"Compare 3 real funds you could buy in your retirement account, using each fund's prospectus fee table, and enter them in the Fund fee comparison.<br>\n<i>Fund 1: ___ (ticker ___), expense ratio ___%, load ___%. Fund 2: ___. Fund 3: ___. My amount, monthly add, years, and return: ___. Ending values: $___, $___, $___. I pick ___ because ___. Where I found the fees: ___ (link).</i><br>\n<b>A strong answer has:</b> three funds of the same kind (for example three total-market funds), fees copied from the prospectus or fund page with links, the dollar gap over your horizon, and a choice that names the lowest total cost.", tool:"fees"},
 quiz:[
  {q:"An expense ratio of 0.75% means you pay:", o:["0.75% once when you buy","0.75% of your balance every year","$0.75 a year","0.75% of gains only"], a:1, why:"It comes out of the balance each year."},
  {q:"Where do you find a fund's load and expense ratio?", o:["The fund's ads","The fee table in the prospectus","A social media post","Your bank statement"], a:1, why:"The prospectus fee table is the standard place."},
  {q:"An index fund keeps costs low because:", o:["It only buys bonds","No one is paid to pick stocks","It's insured by the FDIC","It never falls"], a:1, why:"It just buys what's in the index."},
  {q:"A 5.75% load on $10,000 means:", o:["$575 never gets invested","$57.50 a year","Nothing if you hold 5 years","The fund grows 5.75% faster"], a:0, why:"$10,000 × 5.75% = $575 taken off the top."}
 ],
 practice:[
  {t:"num", q:"You invest $8,000 in a fund with a 5% load. How much actually gets invested?", a:7600, unit:"$", why:"$8,000 × 0.95 = $7,600."},
  {t:"num", q:"Your balance is $50,000. How much does a 1% yearly fee cost this year?", a:500, unit:"$", why:"$50,000 × 1% = $500."},
  {t:"num", q:"Your balance is $50,000. How much does a 0.04% fee cost this year?", a:20, unit:"$", why:"$50,000 × 0.04% = $20."},
  {t:"spot", q:"Which step in this fund check is a mistake?", steps:["Find the fee table in the summary prospectus","Note any sales load","Pick the fund with the best return last year","Compare expense ratios of three similar funds"], a:2, why:"Last year's return doesn't predict next year's. Costs do carry forward."},
  {t:"write", kind:"mistake", q:"A friend picked a fund because it 'returned 30% last year' and has a 1.2% fee and a 5% load. Explain the mistake and what to compare instead.", starter:"Last year's return ...", look:["Past returns don't predict future returns","The fee repeats every year and compounds","The load takes money off the top","Compare low-cost index funds of the same kind"]}
 ],
 sources:[["SEC Investor.gov: Understanding fees (the $100,000 example)","https://www.investor.gov/investing-basics/guiding-principles/understanding-fees"],["SEC: Investor bulletin, how fees and expenses affect your portfolio (PDF)","https://www.sec.gov/investor/alerts/ib_fees_expenses.pdf"],["SEC Investor.gov: Form CRS, the relationship summary","https://www.investor.gov/crs"]]},

"3.4": {title:"Asset allocation and rebalancing", mins:40, split:[4,12,25], exMins:25,
 skill:"Set a stock, bond, and cash mix that fits your time horizon, and write a rebalancing rule you'll follow in a bad year.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Rebalancing means selling some of what went <b>up</b> and buying what went <b>down</b>. It feels wrong. That's why you write the rule before the market moves, not during.</p></div>
<p><b>Asset allocation</b> is your split between stocks, bonds, and cash. It decides most of how bumpy your ride is. Fund choice (lesson 3.3) decides cost. Allocation decides risk.</p>
<h3>Pick a mix by time horizon and by how you'll act</h3>
${VIZ.stack({title:"Three starting mixes", sub:"Examples, not advice. Your real test is the 'drop' column below.", fmt:"%", pct:true, rows:[{label:"15+ years away", parts:[["Stocks",90],["Bonds",10]]},{label:"5 to 15 years", parts:[["Stocks",60],["Bonds",35],["Cash",5]]},{label:"Under 5 years", parts:[["Stocks",20],["Bonds",40],["Cash",40]]}]})}
<p>Now the gut check. In 2008, stocks fell 36.55% and 10-year Treasuries rose 20.10%. A 70/30 stock/bond mix fell about <b>19.6%</b>. A 100% stock mix fell <b>36.6%</b>. Look at your balance and ask: could I watch that number fall by that much and keep buying? If not, pick the milder mix. A mix you abandon in a crash does worse than a milder one you keep.</p>
<p>2022 was different: both fell about 18%. Bonds soften most drops, not all of them.</p>
<h3>The rebalancing rule</h3>
<p>Markets push your mix off target. That's called <b>drift</b>. Two common rules:</p>
<ul><li><b>Calendar:</b> check once a year (pick a date, like your birthday) and reset to target.</li>
<li><b>Band:</b> reset only when any part drifts more than 5 percentage points from target. Check it in your monthly review (lesson 2.6).</li></ul>
<p>The cheapest way to rebalance: point <b>new money</b> at whatever is under target. In a retirement account, selling has no tax. In a regular (taxable) brokerage account, selling a winner can create a <b>capital gain</b> and a tax bill, so new money comes first there.</p>
<p>For a seasonal storefront like Harbor Coffee Cart, the summer deposits are the natural rebalancing moment: big new money, pointed at what's under target.</p>`,
 example:`<p><b>Worked example: the Pine Coast owner's Roth IRA after a strong year.</b> Target: 70% stocks, 25% bonds, 5% cash. Band rule: 5 points.</p>
<ul><li>Holdings: stocks $34,000, bonds $9,000, cash $2,000. Total <b>$45,000</b>.</li>
<li>Stocks are $34,000 ÷ $45,000 = <b>75.6%</b>. That's 5.6 points over target, outside the band. Rebalance.</li>
<li>Target dollars: stocks 70% × $45,000 = $31,500. Bonds 25% = $11,250. Cash 5% = $2,250.</li>
<li>Trades: sell <b>$2,500</b> of stocks, buy <b>$2,250</b> of bonds, add <b>$250</b> to cash. It's a Roth IRA, so no tax.</li></ul>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's owner targets 80% stocks, 20% bonds, with a 5-point band. After a bad year: stocks $12,000, bonds $6,000.</p>
<p>1) What's the stock percent, and is it outside the band? 2) What trades bring it back? 3) If instead they add $3,000 of new money, all to stocks, is that enough?</p>
<details><summary>Check your answer</summary><p>1) $12,000 ÷ $18,000 = <b>66.7%</b>, 13.3 points under target. Outside. 2) Target stocks 80% × $18,000 = $14,400: buy <b>$2,400</b> of stocks, sell <b>$2,400</b> of bonds. 3) New total $21,000; stocks $15,000 = <b>71.4%</b>. Still 8.6 points under, so not enough alone. Add a $1,800 shift from bonds to reach 80% ($16,800 of $21,000).</p></details>`,
 exercise:{prompt:"Set your target mix and rebalancing rule, and test your current (or planned) holdings in the Allocation and rebalance tool.<br>\n<i>Time horizon: ___ years. Target: stocks ___%, bonds ___%, cash ___%. In a 2008-style year this mix falls about ___%, which on my balance is $___. I can live with that because ___. Rule: check on ___ (calendar) and whenever drift passes ___ points (band). New money goes to ___ first. Today's holdings: ___. Trades needed: ___.</i><br>\n<b>A strong answer has:</b> a mix that fits the horizon, the 2008 drop in dollars, a written calendar or band rule, new money used first in taxable accounts, and trades that add to zero.", tool:"alloc"},
 quiz:[
  {q:"Target is 60% stocks. After a rally, stocks are 68%. With a 5-point band you:", o:["Do nothing","Rebalance: sell stocks, buy bonds","Buy more stocks","Move everything to cash"], a:1, why:"8 points is outside the band."},
  {q:"In 2008, a 70/30 stock/bond mix fell about:", o:["37%","20%","5%","It rose"], a:1, why:"0.7 × −36.55% + 0.3 × 20.10% ≈ −19.6%."},
  {q:"The cheapest way to rebalance in a taxable account is:", o:["Sell winners","Point new money at what's under target","Wait for a crash","Switch funds every year"], a:1, why:"No sale, so no capital gain."},
  {q:"Most of a portfolio's risk comes from:", o:["Which brokerage you use","Its stock/bond/cash mix","The day of the week you buy","The fund's ticker"], a:1, why:"Allocation drives the ride."}
 ],
 practice:[
  {t:"num", q:"Stocks $40,000, bonds $10,000. What percent is stocks?", a:80, unit:"%", why:"$40,000 ÷ $50,000 = 80%."},
  {t:"num", q:"Same $50,000. Target is 70% stocks. How much stock do you sell to rebalance?", a:5000, unit:"$", why:"Target $35,000; $40,000 − $35,000 = $5,000."},
  {t:"num", q:"A 50/50 stock/bond mix in 2008 (stocks −36.55%, bonds +20.10%). About what percent did it fall?", a:8.2, tol:0.3, unit:"%", why:"0.5 × −36.55 + 0.5 × 20.10 = −8.2%."},
  {t:"order", q:"Put the yearly rebalancing check in order.", items:["Add up each part's dollars","Compute each part's percent of the total","Compare to target and the band","Direct new money first, then sell only if still outside"], why:"Measure, compare, use new money, then trade."},
  {t:"write", kind:"scenario", q:"Stocks just fell 30%. Your rule says buy stocks to get back to 70%. A coworker says wait until things calm down. Write what you'll do and why.", starter:"My rule was written for exactly this ...", look:["Follow the written rule","Rebalancing buys what's low","Waiting is market timing, which usually costs","The money's time horizon hasn't changed"]}
 ],
 sources:[["SEC Investor.gov: Beginner's guide to asset allocation, diversification, and rebalancing","https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset"],["NYU Stern (Damodaran): Annual returns 1928 to 2025 (2008 and 2022 figures)","https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html"],["IRS Topic 409: Capital gains and losses","https://www.irs.gov/taxtopics/tc409"]]},

"3.5": {title:"Investor protection: fees, conflicts, and scams", mins:55, split:[4,12,40], exMins:40, rw:true,
 skill:"Check any adviser or offer on BrokerCheck and the SEC's adviser search, read a Form CRS for fees and conflicts, and spot investment fraud.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> "Financial advisor" is not a license. Anyone can use the title. What matters is whether the person is <b>registered</b>, what they're paid, and whether they must act in your best interest. You can check all three for free in about 10 minutes.</p></div>
<h3>Who's who</h3>
<table class="t"><tr><th>Type</th><th>Paid by</th><th>Duty</th><th>Look up on</th></tr>
<tr><td>Broker (registered representative)</td><td>Commissions on what you buy, sometimes fees</td><td>"Best interest" when recommending (Regulation Best Interest)</td><td>FINRA BrokerCheck</td></tr>
<tr><td>Registered investment adviser</td><td>Fees: % of assets, hourly, or flat</td><td><b>Fiduciary</b>: must put your interest first the whole time</td><td>SEC adviser search (adviserinfo.sec.gov); small advisers through the Maine Office of Securities</td></tr>
<tr><td>Insurance agent</td><td>Commissions</td><td>Varies by product</td><td>Maine Bureau of Insurance license search</td></tr></table>
<p>Every registered broker or adviser must hand you a <b>Form CRS</b> (relationship summary): services, fees, conflicts, discipline history, and questions to ask. It's 2 to 4 pages. Read the fees and conflicts sections first.</p>
<h3>The 10-minute check</h3>
${VIZ.flow({title:"Check before you hand anyone money", sub:"Free. The person isn't told you looked.", steps:[{tag:"1", t:"Search the name", d:"BrokerCheck and the SEC adviser search. Not registered? Stop."},{tag:"2", t:"Disclosures", d:"Complaints, fines, firings. Check former firms too."},{tag:"3", t:"Form CRS", d:"How are they paid? What conflicts do they list?"},{tag:"4", t:"Ask in writing", d:"\"What will I pay in total, in dollars, each year?\""},{tag:"5", t:"Compare", d:"Against a low-cost index fund you could buy yourself (lesson 3.3)."}]})}
<h3>Red flags of investment fraud</h3>
<ul><li><b>Guaranteed</b> high returns, or returns that never go down.</li>
<li>Pressure to act now, or "keep this quiet."</li>
<li>An unregistered seller or an unregistered product.</li>
<li>Pitches through a group you belong to (church, club, business network). That's <b>affinity fraud</b>.</li>
<li>Trouble getting your money out, or payouts that come from new investors' money (a <b>Ponzi scheme</b>).</li>
<li>Payment by wire, gift card, or crypto to a person, not a registered firm.</li></ul>
<p>Business owners get targeted with "invest your business cash" pitches, AI trading bots, and fake shares in companies "about to go public". Same checks apply. Report fraud to the SEC (sec.gov/tcr) and the Maine Office of Securities.</p>`,
 example:`<p><b>Worked example: a pitch at a networking breakfast.</b> A fellow member tells the Pine Coast owner about a "private real estate fund" paying <b>2% a month, guaranteed</b>, minimum $10,000, "only a few spots left."</p>
<ul><li>2% a month compounds to 1.02<sup>12</sup> − 1 = <b>26.8% a year</b>, guaranteed. Stocks averaged 10% with 26 losing years. A guaranteed 26.8% isn't real.</li>
<li>BrokerCheck and the SEC adviser search: the person isn't listed. The fund isn't registered.</li>
<li>Red flags: guaranteed return, urgency, affinity (same business group), unregistered.</li>
<li>Action: decline in writing, don't send money, and report it to the Maine Office of Securities. Save the brochure.</li></ul>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's owner sees an ad for an "AI crypto trading bot" that "made 1% a day for 90 days." To join, wire $5,000 to the founder. Customer reviews look great.</p>
<p>1) What yearly return does 1% a day imply? 2) List at least three red flags. 3) What would you check first?</p>
<details><summary>Check your answer</summary><p>1) 1.01<sup>365</sup> ≈ <b>37.8 times your money</b> in a year (3,678%). Impossible to sustain. 2) Unrealistic steady returns, wire to a person, no registered firm, reviews that can be faked, urgency. 3) Search the founder and firm on BrokerCheck and the SEC adviser search; check the SEC's and Maine's investor alerts. Don't wire.</p></details>`,
 exercise:{prompt:"Check 2 real options you might use: an adviser or firm, and one product or brokerage. Record what you found in the Adviser check worksheet.<br>\n<i>Option 1: ___. Registered? ___ (BrokerCheck / SEC search link). Disclosures: ___. From Form CRS: paid by ___; total yearly cost on $___ is $___; conflicts listed: ___. Option 2: ___ (same items). Red flags found: ___. My decision: ___.</i><br>\n<b>A strong answer has:</b> a real lookup with what it showed, fees in dollars per year (not just %), at least one conflict quoted from a Form CRS, a comparison to a low-cost fund you could buy yourself, and a clear decision.", tool:"advcheck"},
 quiz:[
  {q:"\"Financial advisor\" on a business card means:", o:["They're a fiduciary","They're licensed by the SEC","Nothing by itself; check registration","They can't charge commissions"], a:2, why:"The title isn't a license."},
  {q:"A registered investment adviser's duty to you is:", o:["None","Fiduciary: your interest first","Only to their firm","Only on insurance"], a:1, why:"Advisers owe a fiduciary duty."},
  {q:"Which is the strongest sign of fraud?", o:["A 0.05% expense ratio","A guaranteed 2% a month","A Form CRS","A BrokerCheck listing"], a:1, why:"No real investment guarantees high returns."},
  {q:"Where do you find a firm's fees and conflicts in 2 to 4 pages?", o:["Form CRS","Form W-9","A press release","Form 1099"], a:0, why:"The relationship summary must list them."}
 ],
 practice:[
  {t:"num", q:"An adviser charges 1% a year on $80,000. How much is that per year?", a:800, unit:"$", why:"$80,000 × 1% = $800."},
  {t:"num", q:"A pitch promises 3% a month. About what yearly return is that, compounded? (Round to the nearest whole %.)", a:43, tol:1, unit:"%", why:"1.03^12 − 1 ≈ 42.6%."},
  {t:"order", q:"Put the adviser check in order.", items:["Search the name on BrokerCheck and the SEC adviser search","Read any disclosures","Read the Form CRS fees and conflicts","Ask for the total yearly cost in dollars, in writing"], why:"Registration first, then history, then costs."},
  {t:"spot", q:"Which reason to trust this offer is a mistake?", steps:["The firm is listed on BrokerCheck","The Form CRS lists its fees","A friend from my business group vouched for it, so I skipped the lookup","I compared its cost to an index fund"], a:2, why:"Affinity fraud spreads through trusted groups. Check anyway."},
  {t:"write", kind:"case", q:"Your uncle is about to put $25,000 into a 'guaranteed 15% a year' note sold by a man at his church. Write the message you'd send him.", starter:"Before you send anything, can we spend 10 minutes ...", look:["Guaranteed high return is a red flag","Affinity fraud uses trusted groups","Check registration of the seller and the product","Don't wire money; report if unregistered"]}
 ],
 sources:[["SEC: Investor alert, check out your financial professional","https://www.sec.gov/oiea/investor-alerts-bulletins/ia_checkfinpro.html"],["SEC Investor.gov: Form CRS","https://www.investor.gov/crs"],["FINRA: Ask and check","https://finra.org/investors/ask-and-check"],["SEC Investor.gov: Spotting and reporting investment scams","https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/spotting-and-reporting-investment-scams-targeting-older-investors"]]},

"3.6": {title:"Big purchases: car, home, and equipment", mins:45, split:[5,12,30], exMins:30, rw:true,
 skill:"Compare big purchases by total cost of ownership, including Maine sales and excise tax, loan interest, running costs, and resale value.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> "Can I afford the monthly payment?" is the wrong question. A lower payment often means a longer loan and more interest. The right question: <b>what does it cost me per month, all in, for as long as I own it?</b></p></div>
<h3>Total cost of ownership</h3>
<p>Total cost of ownership = price + taxes and fees + loan interest + running costs − what you sell it for at the end. Divide by months owned for a monthly number you can put in your budget.</p>
${VIZ.waterfall({title:"A $34,000 new car, kept 6 years in Maine", sub:"Worked example below. Resale value comes back at the end.", fmt:"$", rows:[["Price",34000,"total"],["Sales tax 5.5%",1870],["Loan interest",6483],["Excise tax, 6 years",2567],["Insurance, fuel, repairs",18000],["Resale value",-13000],["Total cost of ownership",49920,"total"]]})}
<h3>The Maine pieces people forget</h3>
<ul><li><b>Sales tax:</b> 5.5% of the price, paid when you register.</li>
<li><b>Excise tax:</b> paid to your town every year before you register. It's the car's original MSRP × a rate that falls with age: 2.4% in year 1, 1.75% in year 2, 1.35%, 1.0%, 0.65%, then 0.4% from year 6 on. A used car's excise is based on its age, not when you bought it.</li></ul>
<h3>Loans: the rate and the length both matter</h3>
<p>The Fed's latest survey (Q3 2026) shows new-car loans at banks averaging <b>7.54%</b> for 60 months and 7.17% for 72 months. A 30-year mortgage averaged <b>7.21%</b> in Freddie Mac's survey on December 3, 2026. Get a quote from a credit union before the dealer's offer. If you're self-employed, lenders want two years of tax returns for a mortgage (lesson 4.3).</p>
<h3>Business or personal?</h3>
<p>If a vehicle or equipment is for the business, the business course decides how it's paid for and deducted (Business course 2.2 for startup costs, 2.7 for mileage). Here you decide whether the purchase fits your <b>personal</b> plan. Rule of thumb from this course: all car costs under 15% of take-home pay, and keep the emergency fund whole after the down payment.</p>`,
 example:`<p><b>Worked example: new or 3-year-old car.</b> The Pine Coast owner needs a reliable car for client visits. Keep it 6 years, $4,000 down either way.</p>
<table class="t"><tr><th></th><th>A: New</th><th>B: 3 years old</th></tr>
<tr><td>Price (MSRP)</td><td>$34,000 ($34,000)</td><td>$22,000 ($33,000)</td></tr>
<tr><td>Sales tax 5.5%</td><td>$1,870</td><td>$1,210</td></tr>
<tr><td>Loan</td><td>$31,870 at 7.54%, 60 months: $639.22/mo</td><td>$19,210 at 9.5%, 48 months: $482.62/mo</td></tr>
<tr><td>Interest</td><td>$6,483</td><td>$3,956</td></tr>
<tr><td>Excise, 6 years</td><td>$2,567 (years 1 to 6)</td><td>$1,073 (years 4 to 9)</td></tr>
<tr><td>Insurance, fuel, repairs</td><td>$250/mo = $18,000</td><td>$310/mo = $22,320</td></tr>
<tr><td>Resale after 6 years</td><td>−$13,000</td><td>−$7,000</td></tr>
<tr><td><b>Total / per month</b></td><td><b>$49,920 / $693</b></td><td><b>$43,558 / $605</b></td></tr></table>
<p>B costs <b>$88 a month less</b> all in, even with a higher rate and more repairs. The 9.5% used-car rate is an example; get a real quote.</p>
<p>Now the rule check. Take-home is $3,400, so 15% is $510. A is 20% and B is 18%: <b>both are over</b>. The owner shops for a $15,000 to $18,000 car instead, and logs business miles, since client visits are deductible (Business course 2.7).</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner compares a 5-year-old $16,000 used truck (MSRP $27,000) with a new $28,000 one. Kept 5 years, $2,000 down on each. New: 7.17% for 72 months, MSRP $28,000, $220 a month to run, worth $12,000 at the end. Used (age 5 at purchase): 9.5% for 48 months, $280 a month to run, worth $6,000 at the end. The Big purchase cost tool gives these: new truck total <b>$39,170</b>; used truck total <b>$31,351</b>.</p>
<p>1) What's each per month? 2) What's the used truck's excise for its first year with this owner (age 5)? 3) Which should they choose if their take-home is $3,200 a month?</p>
<details><summary>Check your answer</summary><p>1) $39,170 ÷ 60 = <b>$653</b>; $31,351 ÷ 60 = <b>$523</b>. 2) $27,000 × 0.65% = <b>$175.50</b>. 3) 15% of $3,200 is $480. Both are over, the new one by a lot. The used truck is closer; a cheaper truck or a bigger down payment would bring it inside the rule.</p></details>`,
 exercise:{prompt:"Run one real or planned big purchase through the Big purchase cost tool: two options side by side.<br>\n<i>What I'm buying and why: ___. Option A: ___ (price $___, rate ___% from ___, term ___). Option B: ___. Years kept: ___. Total cost: A $___, B $___. Per month: A $___, B $___. Share of take-home: ___%. Emergency fund after the down payment: $___. My choice: ___ because ___.</i><br>\n<b>A strong answer has:</b> a real rate quote with where it came from, Maine sales and excise tax included, running costs and resale value, per-month cost compared to take-home, and an emergency fund still whole.", tool:"buy"},
 quiz:[
  {q:"Total cost of ownership includes:", o:["Only the price","Price, taxes, interest, running costs, minus resale","Only the monthly payment","Only the down payment"], a:1, why:"All costs while you own it, less what you get back."},
  {q:"Maine's vehicle excise tax is based on:", o:["What you paid","The original MSRP and the car's age","Your income","Miles driven"], a:1, why:"MSRP × a rate that falls with age."},
  {q:"Stretching a car loan from 60 to 84 months usually:", o:["Lowers total cost","Lowers the payment but raises total interest","Removes excise tax","Raises resale value"], a:1, why:"Longer loans pay interest for longer."},
  {q:"A good first step before the dealer's loan offer is:", o:["Accept it","Get a quote from a credit union or bank","Skip the down payment","Choose the longest term"], a:1, why:"A quote in hand gives you a number to beat."}
 ],
 practice:[
  {t:"num", q:"A new car's MSRP is $30,000. What's the first-year Maine excise tax at 2.4%?", a:720, unit:"$", why:"$30,000 × 0.024 = $720."},
  {t:"num", q:"Maine sales tax on a $20,000 car at 5.5%?", a:1100, unit:"$", why:"$20,000 × 0.055 = $1,100."},
  {t:"num", q:"Total cost of ownership is $36,000 over 5 years. What is it per month?", a:600, unit:"$", why:"$36,000 ÷ 60 = $600."},
  {t:"spot", q:"Which step in this car decision is a mistake?", steps:["Get a credit union quote first","Add Maine sales and excise tax","Pick the 84-month loan because the payment is lowest","Subtract resale value at the end"], a:2, why:"The lowest payment usually means the most interest."},
  {t:"write", kind:"explain", q:"Explain why a 3-year-old car can cost less per month all in, even with a higher loan rate and more repairs.", starter:"The new car loses the most value ...", look:["The new car loses value fastest in the first years","Lower price means less sales tax and interest","Excise falls with age","Compare total per month, not the rate alone"]}
 ],
 sources:[["Maine Revenue Services: Excise tax (vehicle rates by year)","https://www.maine.gov/revenue/taxes/property-tax/excise-tax"],["Federal Reserve G.19 Consumer Credit, terms of credit (November 2026 release)","https://www.federalreserve.gov/releases/g19/20261106/default.htm"],["Freddie Mac Primary Mortgage Market Survey","https://www.freddiemac.com/pmms"],["CFPB: Auto loans, what to know before you buy","https://www.consumerfinance.gov/consumer-tools/auto-loans/"]]},

"3.7": {title:"Your net worth growth plan", mins:45, split:[5,12,30], exMins:30,
 skill:"Set 1, 5, and 10 year net worth targets, find the monthly saving that reaches them, and track progress every quarter.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Income isn't wealth. A business that brings in $100,000 and spends $100,000 builds nothing. <b>Net worth</b> (lesson 1.1) only grows from what you keep and invest. That's why the plan is built on your saving per month, not your revenue.</p></div>
<p>This lesson pulls Level 3 together into the plan your capstone needs: a goal, a monthly amount, the accounts it goes into, and a way to check you're on track.</p>
<h3>Three numbers drive it</h3>
<ul><li><b>Starting net worth</b>, from your Net worth tracker. It can be negative.</li>
<li><b>Monthly saving and debt payoff.</b> Paying down $100 of debt raises net worth $100, same as saving it.</li>
<li><b>Real return</b> on what's invested (lesson 3.2: 5% is a cautious blend for a mostly-stock mix).</li></ul>
<h3>Savings rate</h3>
<p>Your <b>savings rate</b> = monthly saving and extra debt payoff ÷ take-home pay. It's the one lever you fully control. Owners with uneven income can set it as a % of the owner paycheck (lesson 2.1) so it rises and falls with pay.</p>
<h3>Targets you can check</h3>
<table class="t"><tr><th>When</th><th>What to set</th></tr>
<tr><td>1 year</td><td>A dollar amount and one milestone (emergency fund full, card debt gone)</td></tr>
<tr><td>5 years</td><td>A dollar amount and a savings rate</td></tr>
<tr><td>10 years</td><td>A dollar amount tied to a life goal (a house, a second location, freedom to say no to a client)</td></tr></table>
<p>Track it each quarter in your monthly review (lesson 2.6). Two quarters in a row below the line: raise saving, cut a cost, or move the target date. Don't raise the return assumption to make the chart look better.</p>
<p>Seasonal owners (a product seller with a holiday peak, a summer storefront) should judge the trend over 4 quarters, not 1. A slow quarter is expected; a slow year is a signal.</p>`,
 example:`<p><b>Worked example: the Pine Coast owner's year-2 plan.</b> Net worth today: <b>−$3,600</b> (the Level 1 example). With 8 clients, they can save and pay down $800 a month. Assume 5% real on the positive balance.</p>
<ul><li>1 year: about <b>$6,082</b>. Milestone: card debt gone, emergency fund at 3 months.</li>
<li>5 years: about <b>$49,838</b>.</li>
<li>10 years: about <b>$118,365</b>.</li>
<li>Monthly saving needed to reach $100,000 in 10 years: about <b>$682</b>. So $800 a month has room for a bad stretch.</li>
<li>Savings rate: $800 ÷ $3,400 take-home = <b>23.5%</b>.</li></ul>
${VIZ.line({title:"Pine Coast owner: net worth path", sub:"$800 a month, 5% real return on the positive balance. In today's dollars.", h:200, x:{t:"Year", fmt:"n"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Plan", pts:[[0,-3600],[1,6082],[2,16217],[3,26869],[4,38067],[5,49838],[6,62211],[7,75217],[8,88888],[9,103259],[10,118365]]}]})}
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner has $2,000 net worth and can save $350 a month (averaged over the season). Same 5% real return. The tool shows about $6,400 at 1 year, $26,369 at 5 years, and $57,643 at 10 years.</p>
<p>1) Their 10-year goal is $75,000. Will $350 a month get there? 2) The tool says $462 a month is needed. What's the gap per month? 3) Name two ways to close it.</p>
<details><summary>Check your answer</summary><p>1) No: $57,643 is about $17,400 short. 2) $462 − $350 = <b>$112 a month</b>. 3) Any two: raise prices or add a winter revenue line (Business course), cut a cost, put summer peak money in at a higher rate, or move the goal to year 12. Not: assume a higher return.</p></details>`,
 exercise:{prompt:"Build your net worth growth plan in the Net worth plan tool, using your Net worth tracker's latest total.<br>\n<i>Net worth today: $___. Monthly saving and extra debt payoff: $___. Take-home: $___. Savings rate: ___%. Real return assumed: ___%. Targets: 1 year $___ (milestone: ___), 5 years $___, 10 years $___ for ___. Needed per month for the 10-year goal: $___. Accounts it goes to, in order: ___. I check on: ___. If I'm under the line two quarters in a row, I will: ___.</i><br>\n<b>A strong answer has:</b> a real starting number from the tracker, a savings rate, a return no higher than 7% real (5% is cautious), targets for 1, 5, and 10 years with one tied to a life goal, the account order from lessons 3.1 to 3.4, and a specific fix rule.", tool:"nwplan"},
 quiz:[
  {q:"Paying $200 off a credit card changes net worth by:", o:["$0","+$200","−$200","Only after the card is closed"], a:1, why:"Debt goes down by $200, so net worth goes up by $200."},
  {q:"Take-home is $4,000 and you save $600. Savings rate is:", o:["6%","15%","60%","24%"], a:1, why:"$600 ÷ $4,000 = 15%."},
  {q:"You're under your plan two quarters in a row. Which fix is NOT okay?", o:["Raise monthly saving","Cut a cost","Raise the return assumption","Move the target date"], a:2, why:"Changing the assumption hides the gap; it doesn't close it."},
  {q:"Net worth grows from:", o:["Revenue","What you keep, pay down, and invest","Your credit limit","Your business's sales"], a:1, why:"Income only counts once it's kept."}
 ],
 practice:[
  {t:"num", q:"Take-home is $3,500. You save $500 and pay $200 extra on debt. What is your savings rate?", a:20, unit:"%", why:"$700 ÷ $3,500 = 20%."},
  {t:"num", q:"Net worth is −$5,000. You save and pay down $1,000 a month for 12 months with no return. Where do you end?", a:7000, unit:"$", why:"−$5,000 + $12,000 = $7,000."},
  {t:"order", q:"Put the quarterly check in order.", items:["Update the Net worth tracker","Compare to the plan line","Decide: on track, or apply the fix rule","Write one decision in the review log"], why:"Measure, compare, decide, record."},
  {t:"spot", q:"Which part of this plan is a mistake?", steps:["Start from the tracker's real number","Count extra debt payoff as saving","Assume 12% real so the 10-year goal is reached","Check each quarter in the monthly review"], a:2, why:"12% real is far above history. Use 7% or less."},
  {t:"write", kind:"explain", q:"Explain to a new business owner why a $120,000-revenue year can leave net worth unchanged.", starter:"Revenue is what comes in, but net worth ...", look:["Net worth changes only by what's kept","Costs, owner spending, and taxes can use it all","Savings rate is the lever","Track net worth, not revenue, for wealth"]}
 ],
 sources:[["SEC Investor.gov: Compound interest calculator","https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"],["Federal Reserve: Survey of Consumer Finances (net worth data)","https://www.federalreserve.gov/econres/scfindex.htm"]]},

"AI3": {title:"AI for monitoring: drift alerts, trends, and research checks", mins:45, split:[4,10,30], exMins:30, rw:true, ai:true,
 skill:"Set up AI help that watches your plan and alerts you, with no ability to trade or move money, and verify every research answer against a primary source.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> An AI that "manages your investments" isn't safer because it's fast. Most of the value in this level comes from <b>not acting</b>: holding through drops and rebalancing once a year. The right job for AI here is to <b>watch and warn</b>, never to buy or sell.</p></div>
<p>In AI1 and AI2 you used the autonomy ladder: Ask, Draft, Alert, Act. For investing, stop at <b>Alert</b>.</p>
${VIZ.flow({title:"Three monitoring jobs that fit", sub:"Each one reads totals you give it. None can log in or trade.", steps:[{tag:"1", t:"Drift alert", d:"Monthly: you paste holding totals; it computes % vs target and flags anything past your band."},{tag:"2", t:"Trend summary", d:"Quarterly: net worth and savings rate vs the plan line, in plain words."},{tag:"3", t:"Research assistant", d:"Answers questions, but every number must link to a primary source you then open."}]})}
<h3>Guardrails</h3>
<ul><li><b>Totals only.</b> Paste "stocks $34,000, bonds $9,000." Never account numbers, logins, or statement files. Same rule as the rest of this course.</li>
<li><b>No trading access.</b> Don't connect any AI tool to a brokerage login. Some apps offer it. Decline.</li>
<li><b>Show the math.</b> Ask for the formula with each result, and spot-check one number with the Allocation and rebalance tool.</li>
<li><b>Primary sources.</b> For any limit, rate, or rule, the AI must link IRS, SEC, FINRA, or the fund's prospectus. If it can't, treat the answer as a guess.</li>
<li><b>Dated.</b> Limits change every year. Ask, "What year is this number for?"</li></ul>
<h3>Common AI mistakes in this area</h3>
<p>Last year's contribution limits. Mixing up the SEP's 25% (for employees) with the self-employed 20%. Saying a SEP lowers self-employment tax. "Average return" quoted as if it were guaranteed. You now know enough to catch each one.</p>`,
 example:`<p><b>Worked example: a monthly drift alert prompt.</b> The Pine Coast owner writes this once, saves it, and pastes new totals each month:</p>
<pre class="note">My target: 70% stocks, 25% bonds, 5% cash. Band: 5 points.
This month's totals: stocks $34,000, bonds $9,000, cash $2,000.
1) Show each % with the math. 2) Say if any part is outside the band.
3) If so, list trades that use new money first. 4) Don't suggest
any other changes or products. 5) End with: "Check with your rule."</pre>
<p>AI's answer: stocks 75.6%, bonds 20.0%, cash 4.4%. Stocks are outside the band. Suggested: put the next $2,500 of contributions into bonds.</p>
<p><b>Verify:</b> the Allocation and rebalance tool shows the same percentages. But the owner's next $2,500 of contributions is 5 months away. Their rule says rebalance now inside the Roth IRA, with no tax. So they sell $2,500 of stocks themselves. The AI alerted; the human decided and acted.</p>
<h3>Your turn: finish this one</h3>
<p>An AI research assistant tells Balsam Box's owner: "As a self-employed person you can put 25% of profit in a SEP, so on $18,000 that's $4,500, and it lowers your self-employment tax too."</p>
<p>Find the two errors and the correct number.</p>
<details><summary>Check your answer</summary><p>Error 1: self-employed owners use about <b>20% of net SE earnings</b>, not 25% of profit. Net SE earnings: $18,000 − $1,272 = $16,728; × 20% = <b>$3,346</b>. Error 2: a SEP <b>doesn't lower SE tax</b>. Source to cite: IRS Publication 560, chapter 5.</p></details>`,
 exercise:{prompt:"Set up one AI monitoring job in the AI monitoring setup tool, run it once with real totals (no account numbers), and verify it.<br>\n<i>Job: ___. How often: ___. What I paste: ___. What it must return: ___. What it may not do: ___. First run result: ___. My check (tool or source): ___. Did they match? ___. One thing it got wrong or left out: ___. Decision I made myself: ___.</i><br>\n<b>A strong answer has:</b> a job at the Alert rung, totals only, a written list of what it can't do (no trading, no logins), one run with the output checked against a course tool or primary source, and a human decision.", tool:"aimonitor"},
 quiz:[
  {q:"The right autonomy rung for AI in investing is:", o:["Act: let it trade","Alert: watch and warn","None: never use AI","Draft: let it pick funds"], a:1, why:"Watch and warn; you decide and trade."},
  {q:"What should you paste into an AI drift check?", o:["Brokerage login","Statement PDFs","Holding totals by type","Account numbers"], a:2, why:"Totals only."},
  {q:"An AI says the 2026 IRA limit is $7,000. You should:", o:["Trust it","Ask what year it's for and check the IRS page","Use $7,000","Ignore IRAs"], a:1, why:"Limits change each year; 2026 is $7,500."},
  {q:"An AI says a SEP lowers SE tax. That's:", o:["True","False","True for LLCs only","True above $50,000"], a:1, why:"Retirement contributions don't lower SE tax."}
 ],
 practice:[
  {t:"num", q:"The AI reports stocks at 72%. Your totals: stocks $36,000, bonds $14,000. What is the right stock percent?", a:72, unit:"%", why:"$36,000 ÷ $50,000 = 72%. It matched."},
  {t:"spot", q:"Which part of this AI setup breaks the guardrails?", steps:["Paste holding totals monthly","Ask for the math with each result","Connect it to the brokerage so it can rebalance automatically","Check one number with the course tool"], a:2, why:"No trading access. Stop at Alert."},
  {t:"order", q:"Put a safe AI research check in order.", items:["Ask the question and require a primary source","Ask what year the number applies to","Open the source and find the number","Use it only if they match"], why:"Ask, date it, verify, then use."},
  {t:"write", kind:"mistake", q:"An AI tells you: 'Stocks average 10%, so plan on 10% a year.' Explain what's wrong and how you'd rewrite the assumption.", starter:"The 10% is a long-run average before inflation ...", look:["10% is before inflation; about 7% real","Many years are negative","Use a real return and test a lower number","Cite the data source"]}
 ],
 sources:[["SEC Investor.gov: Artificial intelligence and investment fraud","https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/artificial-intelligence-fraud"],["FINRA: Ask and check","https://finra.org/investors/ask-and-check"],["IRS Publication 560 (SEP rate for the self-employed)","https://www.irs.gov/publications/p560"]]},

"4.1": {title:"Entity choice and the S corp election", mins:50, split:[7,12,30], exMins:30, rw:true,
 skill:"Compare your total tax as a sole proprietor and as an S corporation with a reasonable salary, including the extra costs, and decide whether and when to elect.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> An S corp doesn't make profit tax-free. You still pay income tax on all of it. It can only save the self-employment-style tax (15.3%) on the part of profit <b>above a reasonable salary</b>, and you pay new costs to get that: payroll, a separate business tax return, and more of your time.</p></div>
<p>Your Business Owner Course set up the legal entity (Business course 2.1). This lesson is the tax question that comes after: once profit grows, should your one-owner LLC be taxed as an S corporation? It's usually the first big tax decision a profitable owner faces, often in year 2 or 3.</p>
<h3>How the money flows in each</h3>
${VIZ.flow({title:"Sole proprietor (default one-owner LLC)", sub:"All profit gets SE tax.", steps:[{tag:"1", t:"Profit", d:"Schedule C."},{tag:"2", t:"SE tax", d:"15.3% on 92.35% of profit (lesson 2.5)."},{tag:"3", t:"Income tax", d:"On profit minus half the SE tax, minus QBI."}]})}
${VIZ.flow({title:"S corporation", sub:"Only the salary gets payroll tax.", steps:[{tag:"1", t:"Salary (W-2)", d:"A reasonable wage for your work. 15.3% payroll tax, split between you and the company."},{tag:"2", t:"Rest of profit", d:"Passes to you on a K-1. No payroll or SE tax."},{tag:"3", t:"Income tax", d:"On salary + K-1 profit. QBI applies to the K-1 part only."}]})}
<h3>What "reasonable salary" means</h3>
<p>The IRS says pay for your personal services must be wages. It looks at your training, duties, hours, and what comparable businesses pay for the same work. A salary of $0 or a token amount invites an audit and back taxes. Use real wage data for your role and region, such as the Bureau of Labor Statistics wage estimates for Maine (Occupational Employment and Wage Statistics, at bls.gov/oes), and keep a one-page memo of how you chose the number.</p>
<h3>The costs people leave out</h3>
<ul><li>Payroll service and quarterly payroll filings (federal 941, Maine 941ME): estimate about $600 a year.</li>
<li>Business return: Form 1120-S and Maine 1120S-ME, due March 15. A CPA might charge about $1,500 more than for Schedule C. Both are estimates; get quotes.</li>
<li>Federal unemployment tax (about $42) and possibly Maine unemployment tax on your wages. Ask the Maine Department of Labor or your CPA whether it applies to you.</li>
<li>Smaller retirement room: the Solo 401(k) employer part becomes 25% of salary, not 20% of all net earnings.</li>
<li>Lower Social Security credit: future benefits are based on the salary, not total profit.</li></ul>
<h3>Timing</h3>
<p>File <b>Form 2553</b> within 2 months and 15 days of the start of the tax year it should apply to: <b>March 15, 2027</b> for 2027. There's relief for late elections, but don't plan on it. This is a <b>CPA review lesson</b>: run your numbers in the tool, then have a CPA or enrolled agent check them before you file.</p>`,
 example:`<p><b>Worked example: Pine Coast, year 3, $90,000 profit.</b> Single, 2026 rates, no other income.</p>
<table class="t"><tr><th></th><th>Sole proprietor</th><th>S corp, $50,000 salary</th></tr>
<tr><td>SE or payroll tax</td><td>$12,717</td><td>$7,650</td></tr>
<tr><td>Unemployment taxes</td><td>$0</td><td>$347</td></tr>
<tr><td>Payroll service + extra return</td><td>$0</td><td>$2,100</td></tr>
<tr><td>Federal income tax</td><td>$6,599</td><td>$8,106</td></tr>
<tr><td>Maine income tax</td><td>$3,968</td><td>$3,974</td></tr>
<tr><td><b>Total</b></td><td><b>$23,284</b></td><td><b>$22,177</b></td></tr></table>
<p>The S corp saves <b>$1,107</b> a year. Federal income tax goes <i>up</i> because the sole proprietor's deduction for half of SE tax disappears. And the Solo 401(k) room drops from $41,228 to $37,000. (At lower profits the two can be close; the tool shows both.)</p>
<p>Decision: $1,107 isn't worth the extra paperwork and risk yet. The owner sets a trigger: re-run the numbers when profit passes $110,000, or by February each year, before the March 15 deadline.</p>
${VIZ.bars({title:"S corp savings by profit level", sub:"After $2,100 of extra costs and unemployment taxes. Salary set at about 50% to 67% of profit.", fmt:"$", rows:[["$45,000 profit, $30,000 salary",-772],["$60,000 profit, $40,000 salary",-456],["$90,000 profit, $50,000 salary",1107],["$120,000 profit, $60,000 salary",3040]]})}
<h3>Your turn: finish this one</h3>
<p>Balsam Box grows to <b>$120,000</b> of profit. A reasonable salary for the work is $60,000. The tool shows: sole proprietor total tax <b>$34,414</b>; S corp total <b>$31,374</b> including $2,100 of extra costs.</p>
<p>1) What's the yearly saving? 2) What's the payroll tax on the salary? 3) What would you check before filing Form 2553?</p>
<details><summary>Check your answer</summary><p>1) $34,414 − $31,374 = <b>$3,040</b>. 2) $60,000 × 15.3% = <b>$9,180</b>, half paid by the company. 3) That $60,000 is defensible with wage data for the role, real quotes for payroll and the 1120-S, whether Maine unemployment tax applies, the lower Solo 401(k) room, and a CPA review. File by March 15.</p></details>`,
 exercise:{prompt:"Run your practice business's expected profit through the S corp comparison at a reasonable salary, then write a one-page entity memo.<br>\n<i>Expected profit: $___. Reasonable salary: $___, based on ___ (wage data source). Total tax as sole proprietor: $___. As S corp: $___ (extra costs used: $___, from quotes or estimates). Saving: $___. Retirement room change: ___. Decision: elect / don't elect / re-check when profit reaches $___. Deadline: ___. Questions for my CPA: ___.</i><br>\n<b>A strong answer has:</b> a salary backed by a named wage source, extra costs included, total tax compared under both, the retirement and Social Security trade-offs named, a decision with a profit trigger or a filing date, and at least two questions for a CPA.", tool:"scorp"},
 quiz:[
  {q:"An S corp election lowers tax mainly by:", o:["Making profit tax-free","Taking profit above a reasonable salary out of payroll and SE tax","Removing Maine income tax","Doubling the standard deduction"], a:1, why:"Only the self-employment-style tax on profit above salary is saved."},
  {q:"The deadline to elect S corp status for 2027 (calendar year) is:", o:["December 31, 2026","March 15, 2027","April 15, 2027","Any time in 2027"], a:1, why:"2 months and 15 days after the year starts."},
  {q:"Paying yourself a $0 salary from an S corp:", o:["Is the best strategy","Invites an audit and back payroll taxes","Is required","Raises Social Security benefits"], a:1, why:"Pay for your services must be reasonable wages."},
  {q:"Why can federal income tax go up after an S corp election?", o:["S corps pay a 21% tax","The deduction for half of SE tax goes away","QBI doubles","Maine adds a surtax"], a:1, why:"No SE tax means no half-SE-tax deduction."}
 ],
 practice:[
  {t:"num", q:"Salary is $40,000. What's the total payroll tax (employer + employee) at 15.3%?", a:6120, unit:"$", why:"$40,000 × 0.153 = $6,120."},
  {t:"num", q:"Sole proprietor tax is $18,500. S corp tax is $17,200 before $2,100 of extra costs. What's the real saving?", a:-800, unit:"$", why:"$18,500 − ($17,200 + $2,100) = −$800. It costs more."},
  {t:"spot", q:"Which step in this S corp plan is a mistake?", steps:["Compare total tax under both with real quotes","Set salary at $10,000 on $100,000 of profit to save the most","File Form 2553 by March 15","Have a CPA review the numbers first"], a:1, why:"A token salary isn't reasonable compensation."},
  {t:"order", q:"Put the S corp decision in order.", items:["Estimate next year's profit","Choose a reasonable salary with wage data","Compare total tax including extra costs","Decide and file Form 2553 by March 15 if it pays"], why:"Profit, salary, comparison, then deadline."},
  {t:"write", kind:"explain", q:"Explain to a friend with $45,000 of profit why an S corp might cost them money.", starter:"The S corp only saves tax on profit above your salary ...", look:["Only profit above a reasonable salary avoids payroll tax","At $45,000 that slice is small","Payroll, the extra return, and unemployment tax cost more than it saves","Federal income tax can rise too"]}
 ],
 sources:[["IRS: S corporation compensation and medical insurance issues (reasonable compensation)","https://www.irs.gov/businesses/small-businesses-self-employed/S-Corporation-Compensation-and-Medical-Insurance-Issues"],["IRS: Instructions for Form 2553","https://www.irs.gov/instructions/i2553/ch01.html"],["IRS: Late election relief","https://www.irs.gov/businesses/small-businesses-self-employed/late-election-relief"],["Business Owner Course, lesson 2.1: legal setup", window.BIZ]]},

"4.2": {title:"Tax-advantaged account strategy: HSAs, Roth conversions, and asset location", mins:40, split:[4,12,25], exMins:25,
 skill:"Choose the order to fill your accounts, use a slow business year for a cheap Roth conversion, and place investments where they're taxed least.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A slow business year isn't only bad news. When your income drops, your tax rate drops too, and that makes it the cheapest year to move money from a traditional (pre-tax) account into a Roth. Owners with uneven income get chances salaried people rarely do.</p></div>
<h3>The order to fill accounts</h3>
${VIZ.flow({title:"Where each new savings dollar goes", sub:"After the emergency fund is full and debt above 8% is gone (Levels 1 and 2).", steps:[{tag:"1", t:"HSA", d:"If your health plan is HSA-eligible: up to $4,400 (2026, self-only)."},{tag:"2", t:"Roth or traditional IRA", d:"$7,500. Lesson 3.1's rule picks which."},{tag:"3", t:"Solo 401(k) or SEP", d:"For bigger amounts."},{tag:"4", t:"Regular brokerage account", d:"No limit and no tax break, but no rules on withdrawals."}]})}
<h3>The HSA: three tax breaks</h3>
<p>A <b>health savings account</b> is deducted going in (income tax only for the self-employed, not SE tax), grows tax-free, and comes out tax-free for medical costs. From 2026, bronze and catastrophic Marketplace plans count as HSA-eligible. Pay small medical bills from your budget, keep the receipts, and let the HSA grow.</p>
<h3>Roth conversions in a slow year</h3>
<p>A <b>Roth conversion</b> moves money from a traditional IRA or SEP-IRA into a Roth IRA. You pay income tax on the amount now; after that it grows tax-free. The trick is converting only up to the top of a low bracket. Report it on Form 8606. You can't undo a conversion, so run the numbers first.</p>
<h3>Asset location</h3>
<p>Same mix (lesson 3.4), placed smartly:</p>
<ul><li><b>Bonds</b> go in traditional accounts (SEP, Solo 401(k), traditional IRA). Their interest would be taxed every year anywhere else.</li>
<li><b>Stocks</b> go in the Roth first (highest expected growth, all tax-free), then a regular brokerage account, where long-held gains get lower tax rates.</li></ul>
<p>Seasonal businesses (a holiday product seller, a summer storefront) can time the year's HSA and IRA deposits after the peak, as long as they land by April 15 of the next year.</p>
<p>This is a <b>CPA review lesson</b> for any conversion over a few thousand dollars.</p>`,
 example:`<p><b>Worked example: Pine Coast, a slow year 4.</b> Three clients leave; profit falls to <b>$14,000</b>. The owner has $15,000 in a SEP-IRA from good years. From the Tax set-aside planner, income tax is already $0.</p>
<ul><li>Convert about <b>$3,100</b>: extra tax <b>$0</b>. It fits under the standard deduction.</li>
<li>Convert <b>$8,000</b>: extra tax <b>$394</b>, a 4.9% rate.</li>
<li>Convert all <b>$15,000</b>: extra tax <b>$1,360</b>, a 9.1% rate.</li>
<li>Compare: converting $10,000 in a normal $48,000 year would cost <b>$1,599</b>, a 16% rate.</li></ul>
<p>Decision: convert the whole $15,000 at 9.1%. That money will likely be taxed at 15% or more if left until retirement. Pay the $1,360 from savings, not from the IRA.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner switches to a bronze plan for 2027, and it's HSA-eligible. They can save $4,000 more this year. Their Retirement account chooser says a traditional contribution saves about 9%.</p>
<p>1) Where should the $4,000 go first, and why? 2) They hold a bond fund and a stock fund. Which goes in the Roth IRA?</p>
<details><summary>Check your answer</summary><p>1) The <b>HSA</b> (up to $4,400): it's deducted going in, grows tax-free, and is tax-free for medical costs, the only account with all three. 2) The <b>stock fund</b> goes in the Roth, where its higher expected growth is never taxed. Bonds belong in a traditional account if they have one.</p></details>`,
 exercise:{prompt:"Write your account location plan, and test one Roth conversion amount in the Roth conversion planner (use a real traditional balance if you have one, or a planned one).<br>\n<i>My accounts in fill order: 1) ___ 2) ___ 3) ___ 4) ___. Yearly amount for each: ___. HSA-eligible plan? ___. What goes where: bonds in ___, stocks in ___. Conversion test: profit $___, convert $___, extra tax $___ (___%). Convert this year? ___ because ___. My trigger for a future conversion: profit under $___.</i><br>\n<b>A strong answer has:</b> a fill order that starts after the emergency fund, the HSA used only if the plan qualifies, bonds placed in traditional accounts, a conversion test with the actual rate from the tool, and a profit trigger for slow years.", tool:"convert"},
 quiz:[
  {q:"The HSA's three tax breaks are:", o:["Deduct, grow, withdraw tax-free for medical","Deduct, lower SE tax, grow","Grow, no limit, no rules","None for the self-employed"], a:0, why:"In, growth, and medical withdrawals are all tax-free."},
  {q:"The best year for a Roth conversion is usually:", o:["Your highest-profit year","A slow year with low taxable income","Any year, it doesn't matter","The year you retire, always"], a:1, why:"Low income means a low rate on the converted amount."},
  {q:"Where do bonds usually belong?", o:["Roth IRA","Regular brokerage account","Traditional or SEP account","HSA only"], a:2, why:"Their yearly interest is sheltered there."},
  {q:"A Roth conversion can be undone if markets fall.", o:["True","False"], a:1, why:"Conversions are permanent."}
 ],
 practice:[
  {t:"num", q:"Converting $12,000 adds $1,080 of tax. What rate is that?", a:9, unit:"%", why:"$1,080 ÷ $12,000 = 9%."},
  {t:"num", q:"The 2026 HSA limit for self-only coverage is $4,400. You've put in $2,600. How much more can you add?", a:1800, unit:"$", why:"$4,400 − $2,600 = $1,800."},
  {t:"order", q:"Put a new savings dollar's path in order.", items:["Full emergency fund and no debt above 8%","HSA if eligible","Roth or traditional IRA","Solo 401(k) or SEP","Regular brokerage account"], why:"Safety first, then the best tax breaks."},
  {t:"spot", q:"Which step in this conversion plan is a mistake?", steps:["Wait until profit for the year is mostly known","Convert up to the top of the 12% bracket","Pay the tax out of the IRA being converted","Report it on Form 8606"], a:2, why:"Paying from the IRA shrinks what grows tax-free. Pay from savings."},
  {t:"write", kind:"scenario", q:"Your business had a bad year: profit $15,000 instead of $60,000. Write what you'd do with your $20,000 traditional IRA and why.", starter:"A bad year means my tax rate is low, so ...", look:["Low income makes a conversion cheap","Run the tool to find the rate","Convert up to a low bracket","Pay tax from savings, not the IRA"]}
 ],
 sources:[["IRS Publication 969: Health Savings Accounts","https://www.irs.gov/publications/p969"],["IRS Publication 590-A: Contributions to IRAs (conversions)","https://www.irs.gov/publications/p590a"],["IRS: 401(k) and IRA limits for 2026","https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500"]]},

"4.3": {title:"Borrowing when you're self-employed", mins:45, split:[5,12,30], exMins:30,
 skill:"Build a loan-ready file, estimate what a lender will count as your income, and understand what a personal guarantee puts at risk.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> A lender doesn't count your revenue, or even what you feel you earn. It counts the <b>net profit on your tax returns</b>, usually averaged over two years. Every deduction that lowers your tax also lowers the income a lender sees.</p></div>
<h3>What a mortgage lender wants from an owner</h3>
<ul><li><b>Two years</b> of signed personal tax returns (and business returns if you have them). One year can work only if the business is 5+ years old, or if you just moved from a job doing the same work at the same or higher pay.</li>
<li>Your income is typically the <b>average</b> of those two years. If the recent year is lower, expect the lender to use the lower number or ask why.</li>
<li>Your <b>debt-to-income ratio</b>: all monthly debt payments, including the new housing payment, ÷ monthly income. Often 36% to 45%, sometimes up to 50% with automated approval.</li>
<li>Some non-cash deductions, like depreciation, can be added back. Ask the lender.</li></ul>
<h3>Plan it a year ahead</h3>
${VIZ.timeline({title:"Getting loan-ready", sub:"The returns that count are already filed by the time you apply.", items:[{w:"24 months out", t:"Clean books", d:"Business course 2.4. Separate accounts, every deduction real and documented."},{w:"12 months out", t:"Check the trend", d:"Will this year's return be equal or higher? Hold off on optional big deductions."},{w:"6 months out", t:"Credit and cash", d:"Utilization under 10%, no new accounts (lesson 2.3). Down payment in savings."},{w:"Apply", t:"Loan file", d:"Two returns, year-to-date profit and loss, statements, a letter explaining any dip."}]})}
<h3>Personal guarantees</h3>
<p>Business loans aren't really separate from you. For SBA loans, owners of 20% or more generally must sign a <b>personal guarantee</b>. That means if the business can't pay, the lender can come after your personal savings and property. The LLC doesn't protect you from a debt you guaranteed. Your Business Owner Course covers choosing business financing (Business course 4.3); here, count any guarantee as a possible personal debt in your net worth plan.</p>
<p>This works the same for a service, a product seller, or a storefront. A storefront with equipment loans and a lease often has <b>more</b> guarantees, so list them all.</p>
<p><b>Have it reviewed:</b> a free <b>Maine SBDC advisor</b> can review your loan file before you apply, and a CPA can confirm which add-backs your returns support.</p>`,
 example:`<p><b>Worked example: the Pine Coast owner applies for a mortgage in year 3.</b> Schedule C profit: year 1 $22,848, year 2 $48,000. Car payment $482.62. Taxes and insurance on the house about $350 a month. Rate 7.21% for 30 years (Freddie Mac, December 2026).</p>
<ul><li>Qualifying income: ($22,848 + $48,000) ÷ 24 = <b>$2,952 a month</b>.</li>
<li>At 45% debt-to-income: $2,952 × 0.45 = $1,328 for all debts.</li>
<li>Minus the car: $1,328 − $483 = $846 for housing. Minus taxes and insurance: <b>$496</b> for the loan payment.</li>
<li>That supports a loan of only about <b>$72,966</b>.</li></ul>
<p>Year 2 alone was $4,000 a month, but the lender averages. The plan: apply after year 3's return is filed (two strong years), pay off the car first, and keep deductions honest but not inflated.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's owner made $30,000 in year 1 and $24,000 in year 2 (fewer holiday orders). No other debts. Lender's limit: 45%.</p>
<p>1) What's the two-year average per month? 2) Since income dropped, the lender uses year 2 alone. What's that per month? 3) What's the most for all debts, including housing?</p>
<details><summary>Check your answer</summary><p>1) $54,000 ÷ 24 = <b>$2,250</b>. 2) $24,000 ÷ 12 = <b>$2,000</b>. 3) $2,000 × 0.45 = <b>$900 a month</b>. A letter explaining the dip, and a stronger year 3, would help most.</p></details>`,
 exercise:{prompt:"Build your loan-ready check in the Loan readiness tool for a loan you might want in the next 3 years (home, car, or business), then list your guarantees.<br>\n<i>Loan I'm planning: ___, about $___, in ___. Profit on my returns: year 1 $___, year 2 $___ (or planned). Qualifying income: $___/month. Other debts: $___/month. Debt-to-income limit used: ___%. Room for the new payment: $___. Loan it supports: $___. Gap to my goal: $___. Personal guarantees I've signed or would sign: ___. Three things I'll do before applying: ___.</i><br>\n<b>A strong answer has:</b> income from tax-return profit, not revenue, a two-year average with a note on any decline, all monthly debts counted, a loan amount from the tool, every guarantee listed, and three dated actions.", tool:"loanready"},
 quiz:[
  {q:"For a self-employed borrower, lenders usually count:", o:["Revenue","Net profit on your tax returns, averaged over two years","What you expect next year","Your bank balance"], a:1, why:"Returns are the proof of income."},
  {q:"Income was $40,000, then $50,000. Qualifying income per month is about:", o:["$4,167","$3,750","$3,333","$4,500"], a:1, why:"$90,000 ÷ 24 = $3,750."},
  {q:"A personal guarantee on a business loan means:", o:["The LLC protects you","The lender can collect from you personally","It's only a formality","Only the bank is at risk"], a:1, why:"You're personally on the hook."},
  {q:"A year before applying, the pro move is to:", o:["Max out every deduction","Keep deductions real and avoid shrinking that year's profit","Open new cards","Skip filing"], a:1, why:"That year's return becomes your income proof."}
 ],
 practice:[
  {t:"num", q:"Monthly income $5,000, debts $600, new housing payment $1,400. What is your debt-to-income ratio?", a:40, unit:"%", why:"($600 + $1,400) ÷ $5,000 = 40%."},
  {t:"num", q:"Two years of profit: $36,000 and $42,000. What is qualifying income per month?", a:3250, unit:"$", why:"$78,000 ÷ 24 = $3,250."},
  {t:"order", q:"Put the loan-ready steps in order.", items:["Clean, separate books","Check that this year's profit holds up","Lower card utilization and avoid new credit","Apply with two returns and a year-to-date profit and loss"], why:"Records, income, credit, then the application."},
  {t:"spot", q:"Which belief is the mistake?", steps:["Lenders average two years of profit","Depreciation can sometimes be added back","My LLC protects me from a loan I personally guaranteed","A drop in income needs an explanation"], a:2, why:"A guarantee makes it your personal debt."},
  {t:"write", kind:"case", q:"A friend plans to buy a home next spring and is about to buy a $15,000 work truck mostly to cut this year's taxes. Write your advice.", starter:"This year's return is the one your lender will see, so ...", look:["Lenders use profit from the returns","A big deduction shrinks qualifying income","Weigh the tax saved against borrowing power","Time the purchase after closing if possible"]}
 ],
 sources:[["Fannie Mae Selling Guide B3-3.2-01: Self-employed borrowers","https://selling-guide.fanniemae.com/sel/b3-3.2-01/underwriting-factors-and-documentation-self-employed-borrower"],["13 CFR 120.160: SBA loan guarantees by owners of 20% or more","https://www.ecfr.gov/current/title-13/chapter-I/part-120/subpart-A/subject-group-ECFRa096ec067b9c6cf/section-120.160"],["Freddie Mac Primary Mortgage Market Survey","https://www.freddiemac.com/pmms"],["Business Owner Course, lesson 4.3: financing growth", window.BIZ]]},

"4.4": {title:"Estate basics: will, beneficiaries, and powers of attorney", mins:55, split:[4,10,40], exMins:40, rw:true,
 skill:"Put a valid Maine will, current beneficiary forms, powers of attorney, and a business continuity note in place, and know where each is.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Your will doesn't control everything. Retirement accounts, HSAs, life insurance, and accounts marked "payable on death" go to whoever is on the <b>beneficiary form</b>, no matter what your will says. An old form can send money to an ex.</p></div>
<p>Estate planning isn't only for the rich. It answers three questions: who gets what, who decides for you if you can't, and who keeps the business running or closes it cleanly. You've opened accounts in Level 3. Each one asked for a beneficiary. This lesson makes sure those answers are right.</p>
<h3>The five documents</h3>
<table class="t"><tr><th>Document</th><th>What it does</th><th>Maine notes</th></tr>
<tr><td>Will</td><td>Says who gets property in your name alone and who manages it (the personal representative). Names a guardian for minor children.</td><td>Must be written, signed by you, and signed by two witnesses. A handwritten will is also valid if the signature and key parts are in your handwriting.</td></tr>
<tr><td>Beneficiary forms</td><td>Direct retirement accounts, HSAs, life insurance, and payable-on-death accounts.</td><td>Update after marriage, divorce, or a birth. Name a backup.</td></tr>
<tr><td>Financial power of attorney</td><td>Lets someone you choose pay your bills and run your money if you can't.</td><td>Maine has a statutory form; have it notarized.</td></tr>
<tr><td>Health care directive</td><td>Names who decides on your medical care and states your wishes.</td><td>Maine has a standard advance directive form.</td></tr>
<tr><td>Business continuity note</td><td>Who can access business accounts, how to reach clients, and what to do with the business.</td><td>Pair it with your LLC operating agreement (Business course 4.7).</td></tr></table>
<h3>Estate tax: probably not you</h3>
<p>The federal estate tax only applies above <b>$15 million</b> (2026). Maine's starts above <b>$7.16 million</b> for 2026. For most owners, the real risks are delays, family fights, and a business nobody can log into, not tax.</p>
<h3>Digital access</h3>
<p>List where your password manager's emergency access is set up, and who has it. Never write passwords in the will: wills become public in probate.</p>
<p>This is a lesson to finish with a <b>Maine attorney</b>, especially with children, a blended family, real estate, or a business with value.</p>`,
 example:`<p><b>Worked example: the Pine Coast owner's estate checklist.</b> Age 35, married, one child age 1, an LLC, a Roth IRA, a SEP-IRA, an HSA, and a $250,000 term life policy.</p>
<ul><li>Beneficiary forms: Roth IRA and SEP named their brother 4 years ago. <b>Updated</b> to spouse first, a trust for the child second.</li>
<li>Will: none. Booked a Maine attorney: will naming spouse as personal representative and a guardian, about $500 to $1,500 (an estimate; get quotes).</li>
<li>Financial power of attorney: spouse, with a sibling as backup.</li>
<li>Health care directive: Maine form, copies to spouse and doctor.</li>
<li>Business continuity note: client list location, how to send a "pausing service" email, who can access the business account, and the operating agreement's rule for what happens to the LLC.</li></ul>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner is single with no children. Their will (from 2019) leaves everything to their sister. Their SEP-IRA names an ex-partner. Their cart has a $7,500 SBA microloan they personally guaranteed.</p>
<p>1) Who gets the SEP-IRA if they die tomorrow? 2) What's the one fix to make this week? 3) What happens to the microloan?</p>
<details><summary>Check your answer</summary><p>1) The <b>ex-partner</b>: the beneficiary form wins over the will. 2) <b>Update the SEP beneficiary form</b> (sister, with a backup). 3) The debt doesn't vanish. The lender can claim it from the estate because of the guarantee, so the continuity note should say how the cart gets sold to pay it.</p></details>`,
 exercise:{prompt:"Complete your estate checklist in the Estate checklist tool. Record names and dates only; never account numbers or passwords.<br>\n<i>Will: ___ (date, witnesses, where kept). Beneficiaries, account by account (primary and backup): ___. Financial power of attorney: ___. Health care directive: ___. Guardian for children, if any: ___. Business continuity note: ___. Digital access set up with: ___. Next step and date: ___.</i><br>\n<b>A strong answer has:</b> every account listed with a primary and backup beneficiary, each of the five documents marked done or dated, the business note covering clients, accounts, and the LLC's next step, guarantees noted, and an attorney appointment if needed.", tool:"estate"},
 quiz:[
  {q:"Your will says your spouse gets everything; your IRA form names your brother. Who gets the IRA?", o:["Your spouse","Your brother","Split 50/50","The state"], a:1, why:"Beneficiary forms override the will."},
  {q:"A witnessed Maine will needs:", o:["One witness","Two witnesses","A judge","No signature"], a:1, why:"Signed by you and two witnesses."},
  {q:"Maine's estate tax starts above about (2026):", o:["$100,000","$1 million","$7.16 million","$15 million"], a:2, why:"$7,160,000 for 2026 deaths."},
  {q:"Who handles your money if you're in a coma?", o:["Your will's personal representative","The person named in your financial power of attorney","Your bank","Nobody"], a:1, why:"A will only works after death; a power of attorney works while you're alive."}
 ],
 practice:[
  {t:"num", q:"How many witnesses does a typed Maine will need?", a:2, unit:"", why:"Two witnesses (18-C §2-502)."},
  {t:"order", q:"Put this week's estate steps in order, most urgent first.", items:["Check every beneficiary form","Name a financial power of attorney","Write the business continuity note","Book an attorney for the will"], why:"Forms are free and fast; they move the most money."},
  {t:"spot", q:"Which estate step is a mistake?", steps:["Name a backup beneficiary on each account","List my passwords in my will","Give my health care agent a copy of my directive","Update forms after a divorce"], a:1, why:"Wills become public in probate. Use a password manager's emergency access."},
  {t:"write", kind:"teach", q:"Teach a new business owner the difference between a will and a financial power of attorney.", starter:"A will only works after you die, while ...", look:["A will works after death","A power of attorney works while you're alive but unable","Both name someone you trust","Business owners need both so bills and the business keep running"]}
 ],
 sources:[["Maine Revised Statutes, Title 18-C §2-502: Execution of wills","https://legislature.maine.gov/statutes/18-c/title18-csec2-502.html"],["Maine Revenue Services: Estate tax (Form 706ME), exclusion amounts","https://www1.maine.gov/revenue/taxes/income-estate-tax/estate-tax-706me"],["CFPB: Managing someone else's money (powers of attorney)","https://www.consumerfinance.gov/consumer-tools/managing-someone-elses-money/"],["Business Owner Course, lesson 4.7: valuation and exit", window.BIZ]]},

"4.5": {title:"Personal risk as you grow: umbrella, disability, and life", mins:45, split:[4,10,30], exMins:30, rw:true,
 skill:"Re-size your life and disability insurance as income and family change, and add umbrella liability coverage when your assets outgrow your auto and home limits.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Your LLC protects personal assets from many business debts. It does not protect them from a lawsuit about <b>you</b>: a car crash, a guest hurt at your home, your dog. That's personal liability, and it's what an umbrella policy is for.</p></div>
<p>Lesson 2.2 made your first disability and life decisions. Those were sized for a new business. Now the numbers have changed: more income to replace, more savings to protect, maybe a family. Business insurance stays in your Business Owner Course (Business course 4.5 risk register); this lesson is the personal side.</p>
<h3>Umbrella liability</h3>
<p>An <b>umbrella policy</b> pays after your auto or home liability limit runs out. $1 million of coverage averaged about <b>$383 a year</b> in one industry survey (one home, two cars). Insurers usually require higher limits on your auto and home policies first. Rule of thumb: once your net worth plus a few years of income is more than your auto liability limit, price an umbrella.</p>
<h3>Disability: re-check the benefit</h3>
<p>Long-term disability usually pays about <b>60%</b> of income after a waiting period (often 90 days). Re-check as income grows: is the monthly benefit still enough to cover your essential costs with the emergency fund carrying the wait? Look for "own occupation" wording and a policy you own personally.</p>
<h3>Life: a needs number, not a guess</h3>
${VIZ.waterfall({title:"Sizing term life insurance", sub:"Worked example below. Needs minus what's already there.", fmt:"$", rows:[["Debts to pay off",15000,"total"],["Years of family support",204000],["Child's education goal",40000],["Final costs",15000],["Savings and investments",-60000],["Coverage needed",214000,"total"]]})}
<p>No one depends on your income? You may need little or no life insurance. Disability and umbrella usually matter more for a single owner.</p>
<p>This applies the same to a service, product seller, or storefront owner. The storefront usually has the most public contact, so the umbrella question comes up sooner.</p>`,
 example:`<p><b>Worked example: Pine Coast owner, year 3.</b> Married, one child age 1. Income $60,000; essential costs $4,200 a month. Net worth $110,000. Auto liability limit $300,000.</p>
<ul><li><b>Life:</b> car loan $15,000 + support $12,000 × 17 years ($204,000) + education $40,000 + final costs $15,000 − investments $60,000 = <b>$214,000</b>. Buy a $250,000, 20-year term policy.</li>
<li><b>Disability:</b> $60,000 ÷ 12 = $5,000 a month. 60% = <b>$3,000</b>. Essentials are $4,200, so the gap is <b>$1,200 a month</b>. The spouse's income covers it; the emergency fund carries the 90-day wait.</li>
<li><b>Umbrella:</b> net worth $110,000 + 3 years of income $180,000 = $290,000, close to the $300,000 auto limit, and growing. Price a $1 million umbrella (about $383 a year).</li></ul>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner is single, no dependents. Income $36,000; essentials $2,400 a month. Disability policy pays 60%. Net worth $40,000; auto limit $100,000.</p>
<p>1) How much life insurance do they need? 2) What's the monthly disability gap? 3) Umbrella now?</p>
<details><summary>Check your answer</summary><p>1) Little or none: no one depends on the income. Maybe enough for final costs and the guaranteed microloan. 2) $3,000 × 60% = $1,800; gap = $2,400 − $1,800 = <b>$600 a month</b>. 3) $40,000 + $108,000 = $148,000, over the $100,000 auto limit. Raise the auto limit first, then price an umbrella.</p></details>`,
 exercise:{prompt:"Run your personal coverage review in the Personal risk check, using your real income, costs, and policies (or the ones you plan).<br>\n<i>Dependents: ___. Life need: $___; coverage today: $___; gap: $___. Disability: income $___/month, benefit ___%, essentials $___, gap $___/month, waiting period ___ days covered by $___ of savings. Net worth $___ + 3 years of income $___ vs auto limit $___: umbrella needed? ___. Quotes or costs: ___. Changes I'll make: ___.</i><br>\n<b>A strong answer has:</b> a needs-based life number (or a reason for none), a disability gap in dollars with the wait covered, an umbrella decision tied to limits, at least one real quote or a dated plan to get one, and business coverage left to the Business course.", tool:"riskcheck"},
 quiz:[
  {q:"Your LLC protects you from:", o:["A car crash lawsuit","Many business debts, not personal liability","Every lawsuit","Nothing"], a:1, why:"Personal liability needs personal insurance."},
  {q:"An umbrella policy pays:", o:["Before your auto policy","After your auto or home liability limit runs out","Only for business claims","Medical bills only"], a:1, why:"It sits on top of other liability coverage."},
  {q:"A single owner with no dependents usually needs the most:", o:["Large life insurance","Disability insurance","Whole life insurance","Nothing"], a:1, why:"Their income is the risk; no one else depends on it."},
  {q:"Income $6,000/month, benefit 60%, essentials $4,500. The disability gap is:", o:["$900","$1,500","$2,400","$0"], a:0, why:"$4,500 − $3,600 = $900."}
 ],
 practice:[
  {t:"num", q:"Income is $72,000 a year. What is a 60% disability benefit per month?", a:3600, unit:"$", why:"$72,000 ÷ 12 × 0.6 = $3,600."},
  {t:"num", q:"Needs: debts $20,000, support $180,000, final costs $15,000. Savings $40,000. What is the life insurance need?", a:175000, unit:"$", why:"$215,000 − $40,000 = $175,000."},
  {t:"spot", q:"Which step in this review is a mistake?", steps:["Re-size disability as income grows","Rely on my LLC for a car crash lawsuit","Price an umbrella once assets pass my auto limit","Use a needs number for life insurance"], a:1, why:"An LLC doesn't cover personal liability."},
  {t:"write", kind:"scenario", q:"A friend just had a baby and says, 'I'll get life insurance later, when we can afford it.' Write your advice with a rough number method.", starter:"Term life is cheapest while you're young and healthy, and ...", look:["A dependent creates the need now","Needs = debts + years of support + goals + final costs − savings","Term insurance is usually affordable","Disability matters too"]}
 ],
 sources:[["Maine Bureau of Insurance: consumer guides","https://www.maine.gov/pfr/insurance/"],["Progressive: Umbrella insurance cost (cites ACE Private Risk Services survey)","https://www.progressive.com/answers/umbrella-insurance-cost"],["Business Owner Course, lesson 4.5: risk register", window.BIZ]]},

"4.6": {title:"Financial independence math", mins:45, split:[5,12,30], exMins:30,
 skill:"Find your financial independence number, how your savings rate sets the timeline, and how a bad market early in retirement changes the plan.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Financial independence isn't a salary-sized number. It's set by your <b>spending</b>, not your income. Someone spending $30,000 a year needs far less than someone earning $100,000 and spending it all.</p></div>
<h3>The FI number</h3>
<p>A common starting point is the <b>4% rule</b>: in a 1994 study of American market history, William Bengen found that withdrawing 4% of a mixed portfolio in year one, then adjusting for inflation, lasted at least 30 years in every period tested. So:</p>
<p><b>FI number = yearly spending you need from investments × 25.</b></p>
<p>Social Security lowers it: subtract your estimated benefit from spending first. Find your estimate in your <i>my Social Security</i> account at ssa.gov. As a self-employed person, your SE tax is what earns those credits: in 2026, each $1,890 of earnings is one credit, up to 4 a year, and you need 40 to qualify. An S corp salary that's too low (lesson 4.1) shrinks this.</p>
<h3>Savings rate sets the clock</h3>
${VIZ.bars({title:"Years to financial independence, starting from $0", sub:"5% real return. Spending = income − savings. FI number = spending × 25.", fmt:"n", rows:[["Save 10%",52],["Save 20%",37],["Save 30%",28],["Save 50%",17]]})}
<h3>Sequence risk</h3>
<p>The order of returns matters once you're withdrawing. A crash in the first years of retirement does far more damage than the same crash 10 years in, because you're selling low to live. Test it: run your plan with two bad years at the start. Fixes: a lower withdrawal rate, a cash buffer of 1 to 2 years, or flexible spending in down years.</p>
<p>For business owners, FI can mean "work-optional": the business becomes a choice. A service owner can cut clients, a product seller can go seasonal, a storefront owner can sell (Business course 4.7).</p>`,
 example:`<p><b>Worked example: the Pine Coast owner at 35.</b> Spends $42,000 a year, saves $14,000 a year, has $20,000 invested. Social Security estimate at 67: $18,000 a year (an example; get your own). 5% real return.</p>
<ul><li>FI number with no Social Security: $42,000 × 25 = <b>$1,050,000</b>. Reached in about <b>31 years</b> (age 66).</li>
<li>After 67, Social Security covers $18,000: ($42,000 − $18,000) × 25 = <b>$600,000</b>. But if they stop work earlier, the years before 67 need full spending. Stopping at 58 adds about 9 × $18,000 = $162,000: target <b>$762,000</b>, reached in about <b>26 years</b> (age 61). In the tool: Social Security $18,000 and 9 bridge years.</li></ul>
${VIZ.bars({title:"Sequence test: $600,000, withdrawing $24,000 a year", sub:"5% real in normal years. Bad years: −30% then −10%.", fmt:"n", rows:[["No bad years: lasts 60+ years",60],["Bad years in year 11 and 12: lasts 45 years",45],["Bad years first: lasts 27 years",27]]})}
<p>Same average, very different result. The owner plans a 2-year cash buffer and will cut spending 10% after any down year.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's owner spends $30,000 a year and has $10,000 invested. They can save $8,000 a year, or $12,000 if they add a winter catering line. 5% real.</p>
<p>1) FI number (no Social Security)? 2) The tool shows 35 years at $8,000 and 29 at $12,000. How many years does the catering line save? 3) Name one way to test the plan for bad timing.</p>
<details><summary>Check your answer</summary><p>1) $30,000 × 25 = <b>$750,000</b>. 2) 35 − 29 = <b>6 years</b>. 3) Run it with two bad years at the start of withdrawals, or use a 3.5% withdrawal rate, or plan a 1 to 2 year cash buffer.</p></details>`,
 exercise:{prompt:"Build your FI projection in the Financial independence calculator, including a bad-market test.<br>\n<i>Yearly spending in today's dollars: $___. Social Security estimate (from ssa.gov): $___ at age ___. FI number: $___. Invested today: $___. Saving per year: $___ (savings rate ___%). Years to FI: ___. Bad-market test result: lasts ___ years vs ___. My protection plan: ___. One change that would cut the most years: ___.</i><br>\n<b>A strong answer has:</b> spending (not income) as the base, a Social Security estimate from your own account or marked as a guess, a real return of 5% to 7%, a bad-market test with the result, and a specific protection plan.", tool:"fi"},
 quiz:[
  {q:"You need $36,000 a year from investments. Your FI number at 4% is:", o:["$360,000","$900,000","$1,440,000","$144,000"], a:1, why:"$36,000 × 25 = $900,000."},
  {q:"What sets your FI number most?", o:["Income","Spending","Credit score","Business revenue"], a:1, why:"It's spending × 25."},
  {q:"Sequence risk is worst when a crash happens:", o:["20 years before retiring","In the first years of withdrawals","After you die","It doesn't matter when"], a:1, why:"You're selling low early, with less time to recover."},
  {q:"In 2026, one Social Security credit takes:", o:["$1,890 of earnings","$500","$10,000","One month of work"], a:0, why:"Up to 4 credits a year; 40 to qualify."}
 ],
 practice:[
  {t:"num", q:"Spending $50,000, Social Security $20,000. What is the FI number at 4%?", a:750000, unit:"$", why:"($50,000 − $20,000) × 25 = $750,000."},
  {t:"num", q:"A $900,000 portfolio at a 4% withdrawal rate gives how much the first year?", a:36000, unit:"$", why:"$900,000 × 0.04 = $36,000."},
  {t:"order", q:"Put these savings rates from slowest to fastest FI.", items:["10%","20%","30%","50%"], why:"52, 37, 28, and 17 years at 5% real."},
  {t:"spot", q:"Which step in this FI plan is a mistake?", steps:["Base the number on spending","Subtract a Social Security estimate","Assume 10% real returns to shorten the timeline","Test two bad years at the start"], a:2, why:"10% real is well above history. Use 5% to 7%."},
  {t:"write", kind:"explain", q:"Explain why two people with the same average return can run out of money at very different times.", starter:"When you're withdrawing, the order of returns ...", look:["Withdrawals turn early losses permanent","Bad years first leave less to recover","Same average, different order","A buffer or flexible spending helps"]}
 ],
 sources:[["Bengen (1994), Determining Withdrawal Rates Using Historical Data, Journal of Financial Planning","https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf"],["SSA: Quarter of coverage amounts ($1,890 in 2026)","https://www.ssa.gov/oact/COLA/QC.html"],["SSA: my Social Security, get your benefit estimate","https://www.ssa.gov/prepare/get-benefits-estimate"]]},

"4.7": {title:"Working with professionals: CPA, enrolled agent, attorney, and planner", mins:60, split:[4,10,45], exMins:45, rw:true,
 skill:"Pick the right professional for each job, verify credentials, ask the right questions, and get your long-range plan reviewed.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Hiring a pro isn't handing off responsibility. You still sign your tax return and own your decisions. The pro is most valuable when you show up with your numbers organized and specific questions, which is exactly what this course has trained you to do.</p></div>
<h3>Who does what</h3>
<table class="t"><tr><th>Pro</th><th>Best for</th><th>Verify at</th></tr>
<tr><td>Certified public accountant (CPA)</td><td>Tax returns, S corp setup and payroll, tax strategy, reviewing your books</td><td>Maine Board of Accountancy license search</td></tr>
<tr><td>Enrolled agent</td><td>Tax returns and IRS problems; licensed by the IRS itself</td><td>IRS directory of tax return preparers</td></tr>
<tr><td>Attorney</td><td>Wills, contracts, entity documents, disputes</td><td>Maine Board of Overseers of the Bar</td></tr>
<tr><td>Fee-only financial planner (fiduciary)</td><td>Whole-picture plan, investing, insurance; no commissions</td><td>SEC adviser search, CFP Board verification</td></tr>
<tr><td>Maine SBDC advisor</td><td>Business plans, loans, cash flow; free</td><td>mainesbdc.org</td></tr></table>
<p>CPAs, enrolled agents, and attorneys can all represent you before the IRS in an audit. Unlicensed preparers can't do that the same way.</p>
<h3>Questions to ask before hiring</h3>
<ul><li>How are you paid, and what will this cost in total? Get it in writing (an engagement letter).</li>
<li>How many one-owner businesses (or S corps, or Maine estates) do you work with?</li>
<li>Who does the work, you or staff? How fast do you answer questions in tax season?</li>
<li>For planners: are you a fiduciary at all times? May I see your Form CRS?</li></ul>
<h3>Show up ready</h3>
<p>Bring your capstone outputs: the Tax set-aside planner results, your entity memo (4.1), account location plan (4.2), estate checklist (4.4), risk review (4.5), and FI projection (4.6). A one-hour review of an organized file costs far less than paying someone to build it from scratch.</p>
<p>Which lessons to bring to whom: tax and entity (2.5, 3.1, 4.1, 4.2) to a CPA or enrolled agent; estate (4.4) to an attorney; the investing and FI plan (3.4, 4.6) to a fee-only planner; the business plan and loans (4.3, Business course 2.9) to the SBDC.</p>`,
 example:`<p><b>Worked example: the Pine Coast owner builds a team in year 3.</b></p>
<ul><li><b>CPA:</b> found two through referrals and a Maine CPA society list. Verified both licenses on the Maine board search. Asked about S corp experience and the total fee for a 1120-S, payroll setup, and personal return. Picked the one with a flat quote and a written engagement letter.</li>
<li><b>Attorney:</b> flat-fee will, powers of attorney, and health care directive for a couple. Checked bar status.</li>
<li><b>Planner:</b> wanted a one-time review, not ongoing management. Found an hourly fee-only planner, checked the SEC adviser search (no disclosures) and read the Form CRS. Two-hour review of the FI plan.</li>
<li><b>SBDC:</b> free review of the loan file before the mortgage application.</li></ul>
<p>Total cost was planned in the budget's sinking fund (lesson 1.4) instead of being a surprise.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's owner wants help with: an IRS notice about a missing 1099-K, a will, and whether to keep an old variable annuity with a 2.4% yearly fee. A friend recommends their "financial advisor" who sells insurance.</p>
<p>1) Who should handle each job? 2) What would you check about the friend's advisor?</p>
<details><summary>Check your answer</summary><p>1) IRS notice: <b>CPA or enrolled agent</b>. Will: <b>Maine attorney</b>. Annuity: <b>fee-only fiduciary planner</b>, who doesn't earn a commission for selling a replacement. 2) Registration on BrokerCheck and the SEC adviser search, how they're paid (likely commissions), their Form CRS conflicts, and the insurance license on the Maine Bureau of Insurance search.</p></details>`,
 exercise:{prompt:"Build your professional team list in the Team builder: at least a tax pro and one other, each verified, with questions asked. Then book one review of a capstone piece.<br>\n<i>Tax pro: ___ (CPA or enrolled agent), verified at ___, fee quote $___, questions asked and answers: ___. Second pro: ___ (attorney/planner/SBDC), verified at ___, fee $___. What I'll bring them: ___. Review booked for: ___ (date). What I want to leave with: ___.</i><br>\n<b>A strong answer has:</b> two real professionals with credential checks you ran, fees in dollars, at least three questions with their answers, the specific capstone pieces you'll bring, and a booked date. This is the Level 4 real-world proof.", tool:"team"},
 quiz:[
  {q:"Who is licensed directly by the IRS?", o:["CPA","Enrolled agent","Attorney","CFP"], a:1, why:"Enrolled agents pass the IRS's own exam."},
  {q:"For a will, you should see:", o:["An enrolled agent","A Maine attorney","A tax preparer","An insurance agent"], a:1, why:"Wills are legal documents."},
  {q:"A fee-only planner is paid:", o:["By commissions on products","Only by you, with fees","By the fund companies","Nothing"], a:1, why:"No commissions removes a big conflict."},
  {q:"The best way to lower a pro's bill is to:", o:["Bring organized numbers and specific questions","Ask them to start from scratch","Skip the engagement letter","Pay commissions instead"], a:0, why:"Less time sorting, more time advising."}
 ],
 practice:[
  {t:"num", q:"A planner charges $250 an hour. A review takes 2.5 hours. What does it cost?", a:625, unit:"$", why:"$250 × 2.5 = $625."},
  {t:"order", q:"Put the hiring steps in order.", items:["Pick the right type of pro for the job","Verify the license or registration","Ask fee and experience questions","Sign an engagement letter with the total cost"], why:"Type, verify, ask, then agree in writing."},
  {t:"spot", q:"Which hiring step is a mistake?", steps:["Check the Maine board license search","Ask for the fee in writing","Skip the check because a friend recommended them","Read the planner's Form CRS"], a:2, why:"Check everyone, even referrals."},
  {t:"write", kind:"scenario", q:"Write the email you'd send a CPA to set up a one-hour S corp review, including what you'll bring and three questions.", starter:"Hi, I run a one-owner LLC in Maine with about $___ of profit ...", look:["Says the business type and profit","Lists what you'll bring (tax comparison, salary basis)","Three specific questions","Asks for the fee in writing"]}
 ],
 sources:[["IRS: Understanding tax return preparer credentials and qualifications","https://www.irs.gov/tax-professionals/understanding-tax-return-preparer-credentials-and-qualifications"],["Maine Board of Accountancy","https://www1.maine.gov/pfr/professionallicensing/professions/accountancy"],["CFP Board: Verify a CFP professional","https://www.cfp.net/verify-a-cfp-professional"],["SEC: Check out your financial professional","https://www.sec.gov/oiea/investor-alerts-bulletins/ia_checkfinpro.html"]]},

"AI4": {title:"Multi-agent money operations: approvals, audit logs, and ROI", mins:45, split:[4,10,30], exMins:30, rw:true, ai:true,
 skill:"Design a money workflow where AI agents hand off tasks, every money-moving step needs your approval, every action is logged, and the setup proves it saves more than it costs.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> More agents doesn't mean less oversight. Each hand-off between agents is a new place for a mistake to hide. The more agents you run, the more you need written rules, a log, and checkpoints where a human says yes.</p></div>
<p>AI1 to AI3 used single assistants at the Ask, Draft, and Alert rungs. Here you design a small team: one agent gathers, one checks, one drafts, and <b>you approve</b>. Your Automation course teaches building agents; this lesson sets the money rules any build must follow.</p>
${VIZ.flow({title:"A month-end money workflow", sub:"Agents prepare. You approve anything that moves money or files anything.", steps:[{tag:"Agent 1", t:"Gather", d:"Reads exported totals and bills you saved to one folder."},{tag:"Agent 2", t:"Check", d:"Ties totals out, flags anything over your look-at rule (lesson 2.6)."},{tag:"Agent 3", t:"Draft", d:"Drafts the tax transfer, owner pay, and review summary."},{tag:"You", t:"Approve", d:"Read, compare to one source, then move the money yourself."},{tag:"Log", t:"Record", d:"Who did what, when, with what result."}]})}
<h3>The governance policy, in five rules</h3>
<ol><li><b>Least access:</b> agents read exported files only. No bank, card, brokerage, or IRS logins.</li>
<li><b>Human approval:</b> any money movement, filing, or message to a lender, the IRS, or Maine Revenue Services is done by you.</li>
<li><b>Audit log:</b> date, agent, input, output, check result, your decision. Keep a year.</li>
<li><b>Fail closed:</b> if a check fails or numbers don't tie out, the workflow stops and tells you. It never guesses.</li>
<li><b>Review:</b> each quarter, measure time saved and errors caught vs cost. Cut agents that don't earn their place.</li></ol>
<h3>ROI</h3>
<p>Return on investment = (hours saved × your hourly value − tool costs) ÷ tool costs. Count setup hours too. Count errors caught as a benefit only if a human would have missed them.</p>`,
 example:`<p><b>Worked example: Pine Coast's month-end, after 3 months.</b></p>
<ul><li>Before: the monthly review (lesson 2.6) took 90 minutes. Now: 35 minutes of checking and approving. Saved <b>55 minutes a month</b>.</li>
<li>Owner's hourly value: $60 (what a client hour earns). 55 minutes = $55 a month.</li>
<li>Tool costs: $20 a month. Setup: 6 hours once ($360), spread over 12 months = $30 a month.</li>
<li>ROI: ($55 − $20 − $30) ÷ $50 = <b>10%</b> in year 1. In year 2, with no setup cost: ($55 − $20) ÷ $20 = <b>175%</b>.</li>
<li>Log check: in month 2, Agent 2 flagged a $96 duplicate software charge. The owner confirmed it on the card website and got a refund.</li></ul>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's owner set up a 3-agent workflow for holiday order reconciliation. It saves 3 hours a month in November and December, and 30 minutes in other months. Hourly value $40. Tools $35 a month. No setup cost left.</p>
<p>1) Yearly time saved? 2) Yearly ROI? 3) What should the policy say about Agent 3, which wants to "auto-pay supplier invoices under $500"?</p>
<details><summary>Check your answer</summary><p>1) 2 × 3 + 10 × 0.5 = <b>11 hours</b>. 2) Benefit 11 × $40 = $440; cost 12 × $35 = $420; ROI = $20 ÷ $420 ≈ <b>5%</b>. Barely positive: consider running it only in Q4. 3) <b>No</b>: paying money needs human approval. The agent can draft the payment list; the owner pays.</p></details>`,
 exercise:{prompt:"Write your AI governance policy in the AI governance policy tool for one real or planned multi-step money workflow, and estimate its ROI.<br>\n<i>Workflow: ___. Agents and their jobs: ___. What each can read: ___. What none can do: ___. Approval points (me): ___. Log fields: ___. Fail-closed rule: ___. Hours saved per month: ___. My hourly value: $___. Costs: $___ a month + setup $___. ROI year 1: ___%; year 2: ___%. Quarterly review date: ___.</i><br>\n<b>A strong answer has:</b> agents with read-only access to exported files, every money movement and filing approved by you, a log with at least five fields, a fail-closed rule, an ROI with setup costs counted, and a review date.", tool:"aigov"},
 quiz:[
  {q:"In a multi-agent money workflow, who moves money?", o:["The last agent","Any agent with approval","You","The bank's AI"], a:2, why:"Every money movement is yours."},
  {q:"'Fail closed' means:", o:["The workflow guesses and continues","The workflow stops and tells you","It deletes the log","It retries forever"], a:1, why:"Stop on a failed check."},
  {q:"Hours saved worth $50 a month, tools $25 a month. ROI is:", o:["50%","100%","200%","25%"], a:1, why:"($50 − $25) ÷ $25 = 100%."},
  {q:"Which access is right for these agents?", o:["Bank login","Read-only exported files","Brokerage trading","IRS account"], a:1, why:"Least access."}
 ],
 practice:[
  {t:"num", q:"Saved 2 hours a month at $50 an hour; tools cost $40 a month. What is the monthly ROI as a %?", a:150, unit:"%", why:"($100 − $40) ÷ $40 = 150%."},
  {t:"spot", q:"Which rule breaks the governance policy?", steps:["Agents read exported files only","Every run is logged","Agent 3 auto-pays bills under $200","The workflow stops if totals don't tie out"], a:2, why:"Payments need human approval."},
  {t:"order", q:"Put the month-end workflow in order.", items:["Agent gathers exported totals","Agent checks and flags","Agent drafts transfers and summary","You approve and move money","Log the run"], why:"Gather, check, draft, approve, record."},
  {t:"write", kind:"mistake", q:"An owner's AI agents filed a Maine estimated payment from their bank automatically, and it was the wrong amount. Explain what went wrong in their setup and the fix.", starter:"The agent had access it should never have had ...", look:["Agents shouldn't have bank or tax-portal logins","Filing and paying need human approval","A check against the planner would have caught it","Add fail-closed rules and a log"]}
 ],
 sources:[["NIST AI Risk Management Framework","https://www.nist.gov/itl/ai-risk-management-framework"],["SEC Investor.gov: AI and investment fraud","https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/artificial-intelligence-fraud"]]}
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
"3.1":["Retirement accounts for the self-employed","Roth IRA, traditional IRA, SEP-IRA, Solo 401(k): what each saves you, and the April 2027 deadline.","Account choice with contribution plan"],
"3.2":["How investing works","Risk, return, diversification, and inflation from a century of data.","Your return assumption, tested"],
"3.3":["Index funds and fees","Read a prospectus fee table and compare expense ratios and loads.","Fund comparison of 3 real options"],
"3.4":["Asset allocation and rebalancing","Match stocks and bonds to time horizon and risk; set a rebalancing rule.","Allocation and rebalancing rule"],
"3.5":["Investor protection: fees, conflicts, and scams","Check an adviser on FINRA BrokerCheck and the SEC, read a fee disclosure, and spot investment fraud.","Adviser and product check on 2 real options"],
"3.6":["Big purchases: car, home, equipment","Total cost of ownership, mortgages, buy vs lease.","Decision analysis for one big purchase"],
"3.7":["Your net worth growth plan","Set 1, 5, and 10 year targets and the savings rate to hit them.","Net worth plan with projection"],
"AI3":["AI for monitoring","Drift alerts, trend summaries, and research checks, with no trading access.","One AI monitoring job, run and verified"],
"4.1":["Entity choice and the S corp election","Total tax as a sole proprietor vs an S corp with a reasonable salary, including extra costs.","Entity memo comparing total tax"],
"4.2":["Tax-advantaged account strategy","HSAs, Roth conversions in slow years, and asset location.","Account location plan with a conversion test"],
"4.3":["Borrowing when you're self-employed","What lenders count, debt-to-income, and personal guarantees. Pairs with Business course lesson 4.3.","Loan readiness file and guarantee list"],
"4.4":["Estate basics","Will, beneficiaries, powers of attorney, and a business continuity note (Business course lesson 4.7).","Estate checklist completed"],
"4.5":["Personal risk as you grow","Umbrella, disability, and life re-sized; business coverage stays in Business course lesson 4.5.","Personal coverage review with gaps and costs"],
"4.6":["Financial independence math","FI number, savings rate, Social Security, and sequence risk.","FI projection with a bad-market test"],
"4.7":["Working with professionals","CPA, enrolled agent, attorney, fee-only planner, and SBDC: verify, ask, and get reviewed.","Team list with a review booked"],
"AI4":["Multi-agent money operations","Approvals, audit logs, fail-closed rules, and an ROI review.","AI governance policy"]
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
 {q:"$10,000 earning 7% a year for 30 years grows to about:", o:["$31,000","$76,000","$210,000","$17,000"], a:1, lesson:"3.2"},
 {q:"An index fund's expense ratio is:", o:["Its yearly return","The yearly % of your money it charges in fees","Its risk score","Its tax rate"], a:1, lesson:"3.3"},
 {q:"With a Roth IRA, you generally:", o:["Deduct now, pay tax later","Pay tax now, withdraw tax-free in retirement","Never pay tax on anything","Can't withdraw until 80"], a:1, lesson:"3.1"},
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
 ["I contribute to a retirement account","3.1"],
 ["I have a will and named beneficiaries","4.4"]
]
};
