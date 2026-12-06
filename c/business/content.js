// Course content. Trusted, written by the course author.
window.COURSE = {
levels: [
 {id:"L1", n:1, title:"Validate", sub:"Prove a specific customer will pay before you spend.",
  lessons:["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8","AI1"],
  capstone:"Validation Report: customer, problem, interview evidence, market size, unit economics, test results, and a go, change, or stop decision.",
  checks:["Unit economics sheet shows contribution margin per customer","Test pass threshold was written down before the test ran","At least 10 interviews summarized"],
  proof:"First paying customer, paid pilot, or deposit from someone who is not a friend or family member."},
 {id:"L2", n:2, title:"Launch", sub:"Become legal, priced, booked, and selling to strangers.",
  lessons:["2.1","2.2","2.3","2.4","2.5","2.6","2.7","2.8","AI2"],
  capstone:"Launch Plan: mentor-reviewed business plan, setup checklist, pricing sheet, startup budget, first month of books.",
  checks:["Break-even is calculated from your own costs","Estimated-tax plan names the 4 due dates","Plan has written mentor feedback"],
  proof:"Registered business, 10 paying customers who are not friends or family, and a plan reviewed by a mentor (SCORE counts)."},
 {id:"L3", n:3, title:"Operate", sub:"Run on numbers and written systems, and cover every cost.",
  lessons:["3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","AI3"],
  capstone:"Owner's Operating System: three-statement model, 13-week cash forecast, KPI dashboard, SOPs, compliance calendar.",
  checks:["Balance sheet balances every month","Forecast vs actual tracked 4 weeks","SOPs tested by another person"],
  proof:"A break-even month: revenue covers every cost, including a set owner's pay, shown in reconciled books."},
 {id:"L4", n:4, title:"Scale", sub:"Grow profitably without doing the daily work yourself.",
  lessons:["4.1","4.2","4.3","4.4","4.5","4.6","4.7","AI4"],
  capstone:"3-Year Growth Plan: strategy, model, financing case, org plan, risk register, valuation.",
  checks:["Financing case compares at least 3 options with total cost","Valuation uses 2 methods","Risk register covers insurance, contracts, IP"],
  proof:"3 profitable months in a row, the business running 2 weeks without you, growth plan reviewed by a mentor, banker, or advisor."}
],

lessons: {
"1.1": {title:"How businesses make money", mins:40, split:[7,16,15], exMins:15,
 skill:"Calculate revenue, gross margin, contribution margin, and net profit for any simple business.",
 core:`<p>Every business is one machine: money comes in from customers, some goes straight back out to deliver what they bought, and what's left pays for everything else. Profit is what survives all of it.</p>
<table class="t"><tr><th>Line</th><th>What it is</th></tr>
<tr><td>Revenue</td><td>Price × units sold (or clients × monthly fee)</td></tr>
<tr><td>− Cost of goods sold (COGS)</td><td>Costs to make or deliver each sale: materials, shipping, contractor hours on that job</td></tr>
<tr><td>= Gross profit</td><td>Gross margin % = gross profit ÷ revenue</td></tr>
<tr><td>− Other variable costs</td><td>Card fees, sales commissions, per-order packaging</td></tr>
<tr><td>= Contribution margin</td><td>What each sale contributes toward fixed costs</td></tr>
<tr><td>− Fixed costs</td><td>Rent, software, insurance, your base pay: costs that don't change with sales</td></tr>
<tr><td>= Operating profit</td><td>Then subtract interest and taxes to reach net profit</td></tr></table>
<p><b>Four business models</b> you'll see over and over: <b>service</b> (sell time or expertise, high margin, hard to scale), <b>product</b> (sell things, inventory and shipping risk), <b>subscription or retainer</b> (recurring revenue, the most valuable kind), and <b>marketplace or arbitrage</b> (connect or resell, thin margins, volume game).</p>
<p><b>Margins as a percent.</b> Your diagnostic got the dollars right ($40 − $16 = $24) and break-even right (250 units), but left the percent blank. The percent is one more step: divide the dollars left by the price. $24 ÷ $40 = 0.60, and 0.60 × 100 = <b>60%</b>. Read it as "60 cents of every dollar is left after delivery." Percents let you compare a $40 candle with an $800 retainer on the same scale.</p>
<h3>How to estimate when you haven't started anything</h3>
<p>You don't need a running business to do this math. Every owner estimates first and corrects later. A guess with a reason beats a blank, because a written guess can be checked and a blank can't. Use these three moves:</p>
<ol><li><b>Price: borrow it.</b> Look up what 3 similar businesses charge (their websites, Google, Upwork, Fiverr, or a quick call). Start in the middle of what you find.</li>
<li><b>Cost to deliver one sale: list it.</b> Write every step of doing the work once for one customer. Put a dollar figure next to each tool, supply, or contractor hour. Note your own hours too, even if you don't pay yourself yet.</li>
<li><b>Fixed costs: list your subscriptions.</b> Phone, website, software, insurance, plus a base pay for you. These are bills you'd pay with zero customers.</li></ol>
<p>Then write a <b>low, likely, and high</b> for anything you're unsure of, and run the likely one. You'll replace these guesses with real answers in lesson 1.4 (interviews) and 1.6 (unit economics). That's the plan, not a failure.</p>`,
 example:`<p><b>Worked example: a local marketing service.</b> You manage social posts and Google reviews for small Maine businesses at $800 a month per client.</p>
<ul><li>COGS per client: $150 freelance design + $50 software seats = $200. Gross profit $600, gross margin 75%.</li>
<li>Card fees 3% ($24). Contribution margin = $576 per client per month.</li>
<li>Fixed costs: $300 software, $100 insurance, $1,500 base pay for you = $1,900 a month.</li>
<li>Break-even clients = $1,900 ÷ $576 = 3.3, so <b>4 clients</b>. At 8 clients, operating profit = 8 × $576 − $1,900 = <b>$2,708 a month</b>.</li></ul>
<p><b>Where those numbers came from, starting from zero.</b> Nobody handed us $800 or $200. Here's the estimating, step by step, exactly as you'd do it:</p>
<ol><li><b>Price.</b> Searched three local social media and reviews services. Say they charged about $500, $800, and $1,200 a month. The middle is $800, so likely = $800 (low $500, high $1,200).</li>
<li><b>Cost per client.</b> Listed one month of work: 12 posts designed by a freelancer (about $150), a share of design and scheduling software ($50). That's $200. My own time, about 6 hours, is noted but paid from the fixed "base pay" line.</li>
<li><b>Fixed costs.</b> Listed bills I'd pay with zero clients: software $300, insurance $100, base pay $1,500. Total $1,900.</li>
<li><b>Run it.</b> Typed 800, 200, 3, 1,900 into the Profit & break-even tool. Break-even: 4 clients.</li>
<li><b>Write the surprise.</b> "I only need 4 clients to cover my base pay. The real risk is whether 4 owners will pay $800, so that's what I'll ask about in interviews."</li></ol>
<p>Compare a candle shop selling $30 candles with $12 COGS and $6 shipping: contribution $12 each, so it needs 159 candles a month to cover the same $1,900. Same fixed costs, very different effort. That's why model choice matters.</p>
${VIZ.waterfall({title:"Where $800 from one client goes each month", sub:"Read down: each cost comes off the price until what's left is the contribution.", fmt:"$",
 rows:[["Price", 800, "total"],["Delivery: design + software", -200],["Card fees (3%)", -24],["Contribution per client", 576, "total"]]})}
${VIZ.line({title:"Operating profit by number of clients", sub:"Each client adds $576; fixed costs of $1,900 are paid first. Hover to read any point.", h:240,
 x:{t:"Clients", fmt:"n", ticks:[0,2,4,6,8,10]}, y:{fmt:"$"}, area:false,
 series:[{n:"Monthly operating profit", pts:[0,1,2,3,4,5,6,7,8,9,10].map(n => [n, n*576-1900])}],
 refs:[{y:0, t:"Break-even"}], marks:[{x:3.3, t:"3.3 clients"},{x:8, t:"8 clients: $2,708"}]})}`,
 exercise:{prompt:`Use your practice business, the AI-assisted marketing service for local Maine businesses (or any idea you'd rather test). It doesn't exist yet, so <b>estimates are the whole point</b>: follow the three moves above, then run your numbers in the Profit & break-even tool. Copy these lines and fill in the blanks:<br>
<i>My price is $___ a month per client, because ___ (where the number came from).<br>
Cost to deliver one client for a month: $___ (list the items).<br>
Fixed costs a month: $___ (list the bills).<br>
Contribution per client: $___. Break-even: ___ clients.<br>
What surprised me: ___. The number I'm least sure of is ___, and I'll check it by ___.</i><br>
<b>A strong answer has:</b> all three numbers with a reason for each, the tool's break-even result, one surprise, and the one number you'll check first.`, tool:"profit"},
 quiz:[
  {q:"A service sells for $500 with $150 in delivery costs. What is the gross margin?", o:["30%","70%","$500","35%"], a:1, why:"($500 − $150) ÷ $500 = 70%."},
  {q:"Which cost is fixed?", o:["Shipping per order","Card processing fees","Monthly business insurance","Materials per unit"], a:2, why:"Insurance is paid whether you sell 0 or 1,000 units."},
  {q:"Contribution margin is $40 a unit and fixed costs are $2,000 a month. Break-even is:", o:["40 units","50 units","80 units","2,040 units"], a:1, why:"$2,000 ÷ $40 = 50 units."},
  {q:"Why is recurring (subscription or retainer) revenue valued highly?", o:["It has no costs","It is predictable, so you can plan and borrow against it","It is tax-free","Customers can't cancel"], a:1, why:"Predictability lowers risk, which raises value."},
  {q:"You haven't started your business and don't know what to charge. Best first step?", o:["Leave the price blank until you have customers","Look up what 3 similar businesses charge and start in the middle","Pick the highest price you can imagine","Wait until you finish the course"], a:1, why:"A borrowed price with a reason is a checkable guess. Interviews in 1.4 then confirm or correct it."},
  {q:"An item sells for $50 and costs $20 to deliver. What is the gross margin as a percent?", o:["30%","40%","60%","$30"], a:2, why:"$50 − $20 = $30, and $30 ÷ $50 = 0.60 = 60%."}
 ],
 practice:[
  {"t":"num","q":"A retainer is $1,200 a month and delivering it costs $300 a month. What is the gross margin as a percent?","a":75,"unit":"%","hint":"Dollars left ÷ price, then × 100.","why":"$1,200 − $300 = $900, and $900 ÷ $1,200 = 0.75 = 75%."},
  {"t":"num","q":"Each client contributes $450 a month. Fixed costs are $2,700 a month. How many clients do you need to break even?","a":6,"unit":"clients","why":"$2,700 ÷ $450 = 6 clients."},
  {"t":"order","q":"Put the profit steps in order, from the top of the income statement to the bottom.","items":["Revenue: price × units sold","Subtract cost of goods sold to get gross profit","Subtract other variable costs (card fees, commissions) to get contribution margin","Subtract fixed costs to get operating profit","Subtract interest and taxes to get net profit"],"why":"Costs come off in order of how closely they track each sale: per-sale costs first, fixed costs next, interest and taxes last."},
  {"t":"spot","q":"Someone works out break-even for a $600-a-month service with $150 delivery cost, 3% card fees, and $2,000 of fixed costs. Which step is wrong?","steps":["Gross profit = $600 − $150 = $450","Card fee = 3% of $600 = $18","Contribution = $450 − $18 = $432","Break-even = $2,000 ÷ $600 = 3.3, so 4 clients"],"a":3,"why":"Break-even divides fixed costs by the contribution per sale ($432), not the price. $2,000 ÷ $432 = 4.6, so 5 clients."},
  {"t":"write","kind":"explain","q":"In your own words, what's the difference between gross margin and contribution margin? Why does break-even use contribution?","starter":"Gross margin only subtracts..., but contribution also subtracts...","look":["Gross margin subtracts only the cost to make or deliver the sale","Contribution also subtracts other per-sale costs like card fees or commissions","Contribution is what's really left from each sale to pay fixed costs, so it's what break-even divides by"]},
  {"t":"write","kind":"scenario","q":"A friend says: \"My candle shop sold $5,000 last month, so I made $5,000.\" What two questions would you ask them, and why?","look":["Revenue isn't profit","Asks what each candle cost to make and ship (cost of goods sold)","Asks about fixed costs like rent, software, or booth fees","Explains that profit is what's left after all of these"]}
 ],
 sources:[["SBA business guide: plan your business","https://www.sba.gov/business-guide"]]},

"1.2": {title:"Why businesses fail (and how not to)", mins:35, split:[6,14,15], exMins:15,
 skill:"Explain why most new businesses fail and spot those risks in your own idea.",
 core:`<p>Start with the honest numbers. The US Bureau of Labor Statistics tracks every new business location. Of those opened in March 2013, about <b>80% survived year one</b>, about <b>51% survived five years</b>, and <b>34.7% were still open after ten</b>.</p>
<div class="bars" data-bars='[["Year 1",79.6],["Year 5",50.6],["Year 10",34.7]]'></div>
<p>Why do they close? CB Insights studied 431 venture-backed shutdowns since 2023 (fast-growth startups, not typical Main Street firms, but the patterns rhyme):</p>
<div class="bars" data-bars='[["Ran out of capital",70],["Poor product-market fit",43],["Bad timing or market",29],["Unsustainable unit economics",19]]'></div>
<p>"Ran out of money" is usually the <i>last</i> cause, not the first. The root cause is almost always one of three things: <b>nobody wanted it enough</b> (fit), <b>each sale lost money</b> (unit economics), or <b>cash ran out before profit arrived</b> (cash planning). Levels 1 and 3 of this course exist to kill those three.</p>
<p><b>The pre-mortem.</b> Imagine it's two years from now and your business has failed. Write down why. This flips optimism into risk-spotting, and each risk becomes something you test cheaply now.</p>
<h3>The five risk types, in plain words</h3>
<table class="t"><tr><th>Type</th><th>What it really means</th><th>It is not</th></tr>
<tr><td>Fit</td><td>Not enough customers want this badly enough to pay for it</td><td>Looking unprofessional. A polished business nobody needs still fails on fit.</td></tr>
<tr><td>Unit economics</td><td>Each sale costs too much (money or your hours) to deliver</td><td>Low total sales</td></tr>
<tr><td>Cash</td><td>Money runs out before profit arrives: slow payers, big upfront costs</td><td>Being unprofitable (profitable businesses can still run out of cash)</td></tr>
<tr><td>Competition</td><td>Buyers pick someone else, or do it themselves, or do nothing</td><td>Only big companies. "Do nothing" is your biggest competitor.</td></tr>
<tr><td>Other</td><td>You: time, consistency, skills, health. Plus legal, timing, and losing clients (retention).</td><td></td></tr></table>
<h3>How to write a cheap test</h3>
<p>A fix you can't check is a hope. A cheap test has four parts: <b>an action, a number, a deadline, and a pass line.</b> Template: <i>"I will [action] by [date]. It passes if [number]."</i> Example: "I will ask 10 owners about marketing by Dec 20. It passes if 3 or more say it's a top-3 problem."</p>
<p><b>Test bank.</b> When you don't know how to test a risk, start from one of these and adapt it. That's allowed; pros reuse tests too.</p>
<ul><li><b>Fit:</b> 10 short owner conversations; pass if 3+ name the problem unprompted. Or offer a paid pilot to 5; pass if 1 says yes.</li>
<li><b>Unit economics:</b> time yourself doing the work once for a pretend client; pass if it takes under the hours your price allows.</li>
<li><b>Cash:</b> write your startup costs; pass if under $500. Bill monthly in advance, card on file; pass if no invoice is ever over 7 days late.</li>
<li><b>Competition:</b> list 5 competitors' prices and reviews; pass if you can name one thing buyers complain about that you'll do better.</li>
<li><b>Retention:</b> send each client a one-page monthly results report; pass if 4 of 5 renew after month 3.</li>
<li><b>You (consistency):</b> do the daily business action 5 days a week for 3 weeks; pass if you miss no more than 3 days.</li></ul>`,
 example:`<p><b>Pre-mortem for the marketing service:</b></p>
<ol><li>Owners said "sounds great" but wouldn't pay $800 (fit). <i>Test: offer a $400 paid pilot to 5 owners by Jan 15. Passes if 1 says yes.</i></li>
<li>Each client took 25 hours a month, so the real hourly rate fell below $20 (unit economics). <i>Test: time-track the first 2 clients. Passes if each takes under 10 hours a month.</i></li>
<li>Clients churned after 3 months because results weren't visible (retention). <i>Test: a monthly results report from day one. Passes if 4 of 5 clients renew after month 3.</i></li>
<li>Two clients paid 60 days late and rent was due (cash). <i>Fix: card on file, billed in advance.</i></li>
<li>Bigger agencies dropped prices (competition). <i>Fix: niche down, e.g. only contractors.</i></li></ol>`,
 exercise:{prompt:`Write your own pre-mortem for your practice business: 5 reasons it failed, each tagged fit, unit economics, cash, competition, or other, with one cheap test for each. No business yet is fine: you're predicting, not reporting. Stuck on a test? Adapt one from the test bank above. Use this line for each risk:<br>
<i>Risk: ___. Type: ___. Test: I will ___ by ___. It passes if ___.</i><br>
<b>A strong answer has:</b> 5 different risks, each tagged with the right type, and every test has an action, a number, a deadline, and a pass line. No "I don't know" fixes.`},
 quiz:[
  {q:"Roughly what share of new US business establishments are still open after 5 years (BLS)?", o:["About 10%","About 50%","About 80%","About 95%"], a:1, why:"50.6% of establishments born in 2018 were still open in 2023."},
  {q:"In the CB Insights study, why is 'ran out of capital' called a final cause?", o:["It's the rarest reason","Something else, like poor fit, usually caused the cash to run out","Investors are always at fault","It only applies to big companies"], a:1, why:"Money runs out because of an earlier problem."},
  {q:"A pre-mortem asks you to:", o:["Estimate revenue","Imagine the business failed and explain why","Write a mission statement","Pick a legal structure"], a:1, why:"It surfaces risks while they're cheap to test."},
  {q:"Which of these is a cheap test, not just a fix?", o:["Be more professional","Work harder on marketing","Ask 10 owners by Friday; pass if 3+ name the problem","Get better at sales"], a:2, why:"It has an action, a number, a deadline, and a pass line, so you'll know if it worked."},
  {q:"Your risk is 'not many people wanted my service.' Which type is it, and what checks it?", o:["Competition; lower your price","Fit; talk to owners and see if they name the problem or pay for a pilot","Cash; borrow money","Other; build a nicer website"], a:1, why:"Fit is about wanting it enough to pay. Only customer evidence checks it."}
 ],
 practice:[
  {"t":"num","q":"Using the BLS figure (50.6% still open after 5 years), out of 1,000 new businesses, about how many are still open after 5 years?","a":506,"tol":6,"unit":"businesses","why":"1,000 × 0.506 = 506."},
  {"t":"order","q":"Put the steps of a pre-mortem in order.","items":["Imagine it's two years from now and the business has failed","List every reason it could have failed","Tag each reason: fit, unit economics, cash, competition, or other","Keep the 5 most likely or most damaging","Write a cheap test with a pass line for each","Run the cheapest test first"],"why":"Imagine first, then list, sort, narrow, and turn each risk into a test you can actually run."},
  {"t":"spot","q":"Here's part of a pre-mortem. Which risk has the wrong tag?","steps":["Owners liked the idea but wouldn't pay for it. Tag: fit","Each client took 25 hours a month, so I earned under $20 an hour. Tag: unit economics","Two clients paid 60 days late and rent was due. Tag: competition","A cheaper agency opened in town and took my leads. Tag: competition"],"a":2,"why":"Late payments leaving you short for rent is a cash risk, not competition. The fix is billing in advance with a card on file."},
  {"t":"write","kind":"mistake","q":"This fix can't be checked: \"Get better at marketing.\" Rewrite it as a cheap test with an action, a number, a deadline, and a pass line.","starter":"I will ... by ... It passes if ...","look":["A specific action (e.g. send 30 outreach messages)","A deadline","A number and a pass line decided in advance","Small enough to do in a week or two"]},
  {"t":"write","kind":"explain","q":"Why is \"ran out of money\" usually not the real reason a business failed? Give an example of what might have caused it.","look":["Cash running out is the last step, not the cause","Names an earlier cause: weak fit, money-losing sales, or slow-paying customers","Gives a concrete example"]}
 ],
 sources:[["BLS: 34.7% of establishments born in 2013 still operating in 2023","https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm"],["BLS Business Employment Dynamics: establishment age and survival","https://www.bls.gov/bdm/bdmage.htm"],["CB Insights: top reasons startups fail","https://www.cbinsights.com/blog/startup-failure-reasons-top/"]]},

"1.3": {title:"Finding and choosing an idea", mins:45, split:[4,14,25], exMins:25,
 skill:"Generate ideas and choose one with a scoring filter.",
 core:`<p>Good ideas come from three places: <b>problems you've seen</b> (something annoying, slow, or expensive), <b>skills you have</b> (or can learn in weeks), and <b>gaps</b> (a service the big city has that your town doesn't). The goal isn't an original idea. It's a proven need you can serve better, closer, or more specifically.</p>
<p><b>An idea is a customer, a problem, and an offer.</b> "Marketing," "Amazon FBA," or "affiliate marketing" are business models or channels, not ideas yet, because they don't say who pays or for what. Turn each one into a sentence: <i>"I help [who] with [problem] by [offer]."</i></p>
<ul><li>"Selling AI to businesses" becomes "I help Maine roofers stop losing jobs from missed calls by texting back every missed call within 2 minutes."</li>
<li>"Affiliate marketing" becomes "I help new kayak buyers in Maine pick gear by reviewing local rental-shop kayaks, paid by affiliate links."</li>
<li>"TikTok Shop" becomes "I help Maine craft makers sell online by running their TikTok Shop for a share of sales."</li></ul>
<p>Write 20 ideas fast (10 is enough to start), then put them in the Idea scorer, where Claude scores each 1 to 5 on five filters.</p>
<h3>Why the scores aren't arbitrary</h3>
<p>You're not measuring anything precisely. You're <b>ranking</b> ideas against each other. In the Idea scorer, Claude scores your ideas against these anchors, so a 4 means the same thing every time and the scores aren't your own guesses. Your job is to check its reasons in interviews:</p>
<table class="t"><tr><th>Filter</th><th>5</th><th>3</th><th>1</th></tr>
<tr><td>Pain</td><td>They already spend money or hours on it every month, and complain about it</td><td>Annoying, but they live with it</td><td>Nice to have; nobody's asked for it</td></tr>
<tr><td>Ability to pay</td><td>Businesses that already pay for similar help</td><td>Could pay, but tight budgets</td><td>No money or no budget for it</td></tr>
<tr><td>Your edge</td><td>You have the skill and know buyers personally</td><td>You can learn it in weeks, or know a few buyers</td><td>No skill, contacts, or interest</td></tr>
<tr><td>Startup cost</td><td>Under $500</td><td>$2,000 to $5,000</td><td>Over $20,000</td></tr>
<tr><td>Speed to first sale</td><td>Days to 2 weeks</td><td>1 to 3 months</td><td>A year or more</td></tr></table>
<p>If you can't decide between two numbers, pick the lower one and write what would raise it. That question becomes an interview question in 1.4.</p>
<p>Add the scores. Your top 3 go to customer interviews in the next lesson. Data point for Maine: of its 160,215 small businesses, 125,923 have no employees (SBA Advocacy, 2025). Lots of owner-operators who are short on time is a market in itself.</p>`,
 example:`<table class="t"><tr><th>Idea</th><th>Pain</th><th>Pay</th><th>Edge</th><th>Cost</th><th>Speed</th><th>Total</th></tr>
<tr><td>AI follow-up for contractors</td><td>5</td><td>4</td><td>3</td><td>5</td><td>4</td><td><b>21</b></td></tr>
<tr><td>Google reviews service</td><td>4</td><td>3</td><td>3</td><td>5</td><td>5</td><td><b>20</b></td></tr>
<tr><td>Vacation rental turnovers</td><td>4</td><td>4</td><td>2</td><td>4</td><td>3</td><td>17</td></tr>
<tr><td>Maine-made products online</td><td>2</td><td>3</td><td>3</td><td>2</td><td>3</td><td>13</td></tr>
<tr><td>Retail arbitrage</td><td>1</td><td>3</td><td>2</td><td>3</td><td>5</td><td>14</td></tr></table>
<p><b>How the top idea got its scores,</b> one filter at a time:</p>
<ul><li><b>Pain 5:</b> contractors miss calls while on jobs, and every missed call can be a lost job worth hundreds of dollars.</li>
<li><b>Pay 4:</b> they already pay for ads and lead services, so there's a budget. Not 5, because many are small one-truck businesses.</li>
<li><b>Edge 3:</b> no contractor contacts yet, but the setup can be learned in weeks (see the Automation course).</li>
<li><b>Cost 5:</b> a texting service and software run under $100 a month.</li>
<li><b>Speed 4:</b> a first pilot could start within a month of the first conversations.</li></ul>
<p>Each reason is a claim you can check. If interviews show contractors rarely miss calls, Pain drops and the ranking changes. That's the scorer doing its job.</p>`,
 exercise:{prompt:`List at least 10 ideas (20 is the goal), each written as <i>"I help [who] with [problem] by [offer]."</i> Open the Idea scorer tool, replace the 5 sample ideas with yours, and tap Submit so Claude scores each one using the anchors table. When the scores are back, paste your top 3 here, using this line for each:<br>
<i>Idea: ___. Total: ___. Highest score: ___ and do you agree? ___. Lowest score: ___ and do you agree? ___. Question to ask in interviews: ___.</i><br>
<b>A strong answer has:</b> 10+ ideas that each name a customer and a problem, Claude's scores for each, a reason you agree or disagree with the highest and lowest score on each top idea, and one interview question per idea.`, tool:"ideas"},
 quiz:[
  {q:"Which idea source is usually strongest?", o:["A totally new invention","A problem real customers already spend time or money on","Whatever is trending online","An idea with no competitors"], a:1, why:"Existing spending proves the need."},
  {q:"No competitors at all usually means:", o:["A guaranteed win","There may be no market, so check carefully","You should raise money","You can charge anything"], a:1, why:"Competition often proves demand exists."},
  {q:"Why score 'speed to first sale'?", o:["Speed is irrelevant","Fast real feedback cuts risk and builds cash","It lowers taxes","Investors require it"], a:1, why:"Real sales are the best evidence."},
  {q:"Which of these is a business idea, not just a model or channel?", o:["Amazon FBA","Affiliate marketing","I help Maine dentists fill cancelled appointments with an automatic waitlist text","E-commerce"], a:2, why:"It names who pays, their problem, and the offer. The others could be anything."},
  {q:"You can't decide if an idea's Pain is a 3 or a 4. What should you do?", o:["Skip scoring; it's arbitrary","Pick 4 to be optimistic","Pick 3, and note what you'd need to hear in interviews to raise it","Average all your scores"], a:2, why:"Scores are checkable guesses. The doubt becomes an interview question."}
 ],
 practice:[
  {"t":"num","q":"An idea scores Pain 4, Ability to pay 3, Edge 2, Startup cost 5, Speed 4. What is its total?","a":18,"unit":"points","why":"4 + 3 + 2 + 5 + 4 = 18 out of 25."},
  {"t":"order","q":"Put the idea-choosing steps in order.","items":["Write each idea as \"I help [who] with [problem] by [offer]\"","Get each scored on the five filters using the anchors","Write a reason for each idea's highest and lowest score","Pick your top 3","Turn any doubtful score into an interview question"],"why":"Sharpen, score, justify, narrow, then take the doubts into interviews."},
  {"t":"spot","q":"Idea: \"I help Maine dentists fill cancelled appointments with an automatic waitlist text.\" Which score breaks the anchors?","steps":["Pain 4: each cancellation is lost money, every week","Ability to pay 4: dental offices already pay for software","Startup cost 1: texting software costs about $50 a month","Speed 3: a first pilot in 1 to 3 months"],"a":2,"why":"Startup cost under $500 scores a 5, not a 1. A 1 is for ideas that cost over $20,000 to start."},
  {"t":"write","kind":"teach","q":"Turn \"Amazon FBA\" (or any model from your own list) into a real idea sentence. Then name the filter it's weakest on and why.","starter":"I help ... with ... by ...","look":["Names a specific customer","Names a problem they have","Names the offer","Names the weakest filter with a concrete reason"]},
  {"t":"write","kind":"explain","q":"Why does an idea with no competitors at all worry experienced owners?","look":["Competitors are evidence that people already pay for this","No competitors can mean no market","Says to check carefully before assuming a win"]}
 ],
 sources:[["SBA Office of Advocacy: Maine 2025 small business profile","https://advocacy.sba.gov/wp-content/uploads/2025/06/Maine_2025-State-Profile.pdf"]]},

"1.4": {title:"Customer discovery interviews", mins:30, split:[3,13,15], exMins:15, rw:true,
 skill:"Run customer interviews that avoid leading questions.",
 core:`<p>People are polite. Ask "Would you buy this?" and most say yes, then never buy. Good interviews ask about <b>what people already did</b>, not what they might do.</p>
<p><b>Rules</b></p>
<ul><li>Talk about their life, not your idea. Don't pitch until the end, if at all.</li>
<li>Ask about specific past events: "Tell me about the last time you..."</li>
<li>Follow the money and time: "What have you tried? What did it cost?"</li>
<li>Compliments are noise. Commitments (time, money, an intro) are signal.</li>
<li>Talk less than 30% of the time. Write down exact words they use.</li></ul>
<p>Rob Fitzpatrick's book <i>The Mom Test</i> is the classic on this. The Interview script tool builds a script for your customer, and the Unit economics tool later uses what you learn about budgets.</p>
<h3>Words you'll hear</h3>
<p>A <b>leading question</b> pushes someone toward the answer you want ("Wouldn't it be great if..."). A <b>hypothetical</b> asks about an imagined future ("Would you buy..."). People answer both politely and inaccurately. <b>Signal</b> is information you can trust because it cost the person something; <b>noise</b> is everything else, like compliments.</p>
<h3>Who to talk to, and how to get the meeting</h3>
<p>Talk to people who match your customer exactly: for the marketing service, owners of small Maine businesses in the niche you're testing. Friends and family don't count unless they are that customer, because they'll be kind instead of honest. Find them on Google Maps, in local Facebook groups, at the chamber of commerce, or by walking in when it's quiet. A simple ask works: <i>"I'm researching how local contractors get new jobs. I'm not selling anything. Could I ask you a few questions for 15 minutes?"</i></p>
<h3>How one interview runs (about 15 to 20 minutes)</h3>
<ol><li><b>Set up (1 min):</b> thank them, say why you're asking, and that there are no wrong answers.</li>
<li><b>Their world (5 min):</b> how the business works and where new customers come from.</li>
<li><b>The last time (5 min):</b> "Tell me about the last time you..." Get the story: what happened, what they did, what it cost.</li>
<li><b>Money and time (3 min):</b> "What have you tried? What did you pay? What happened?"</li>
<li><b>Wrap up (2 min):</b> "Who else should I talk to?" If there's real pain, ask for a small commitment: a follow-up call, an intro, or a pilot.</li></ol>
<p><b>Right after:</b> within an hour, log their exact words, any money or hours they named, and any commitment. Memory turns quotes into what you hoped they said.</p>`,
 example:`<p><b>Bad:</b> "Would you pay $800 a month for someone to handle your marketing?" (Hypothetical, leading, invites a polite yes.)</p>
<p><b>Good:</b> "How did your last 5 customers find you?" ... "What have you spent on marketing this year?" ... "What happened with that?" ... "What's the most annoying part of getting new jobs?"</p>
<p>A roofer says: "I paid an agency $1,200 a month last year, got nothing, and I miss half my calls because I'm on a roof." That's a pain (missed calls), a budget ($1,200), and a failed alternative. Your offer just changed: missed-call text-back and follow-up, not social posts.</p>`,
 exercise:{prompt:"Build your script with the Interview script tool. Run at least 3 interviews this week (10 by the end of Level 1). Log each here: who, what they said in their own words, money or time they've spent, and any commitment.", tool:"interview"},
 quiz:[
  {q:"Which question is best?", o:["Would you use an app that does X?","How much would you pay for X?","Tell me about the last time you dealt with X.","Don't you think X is a problem?"], a:2, why:"It asks about a real past event."},
  {q:"An owner says 'Great idea, I'd totally use that.' This is:", o:["Strong validation","A compliment, so weak evidence","A signed contract","Proof of a market"], a:1, why:"Only commitments count."},
  {q:"Strongest signal from an interview:", o:["They smiled a lot","They asked to pay for a pilot or introduced you to someone","They liked your logo","They said it's a good idea"], a:1, why:"Commitment costs them something."}
 ],
 practice:[
  {"t":"order","q":"Put the parts of a customer interview in order.","items":["Thank them and say why you're asking","Ask how their business works and where customers come from","Ask about the last time the problem happened","Ask what they've tried and what it cost","Ask who else you should talk to, or for a small commitment"],"why":"Warm up, learn their world, get a real story, follow the money, then ask for a next step."},
  {"t":"spot","q":"Which of these interview questions breaks the rules?","steps":["Tell me about the last time you missed a job lead.","What did you do about it?","What did that cost you?","Wouldn't an automatic text-back be great for you?"],"a":3,"why":"It's leading and pitches your idea, so you'll get a polite yes that means nothing."},
  {"t":"num","q":"Your rule is to talk less than 30% of the time. In a 20-minute interview, what's the most you should talk, in minutes?","a":6,"unit":"minutes","why":"20 × 0.30 = 6 minutes. They talk for at least 14."},
  {"t":"write","kind":"mistake","q":"Rewrite this as a question about the past: \"Would you pay $500 a month for a service that answers your missed calls?\"","look":["Asks about a real past event, not an imagined future","Doesn't mention your idea or price","Likely to reveal cost, time, or what they already tried"]},
  {"t":"write","kind":"scenario","q":"An owner says: \"Sounds great, I'd totally use that, send me some info.\" What does that tell you, and what would you say next?","look":["It's a compliment, so it's weak evidence","Asks for a commitment: a pilot, a deposit, a follow-up time, or an intro","Or goes back to their past behavior to test if the pain is real"]}
 ],
 sources:[["Rob Fitzpatrick, The Mom Test (book)","https://www.momtestbook.com/"]]},

"1.5": {title:"Market size and competition", mins:40, split:[5,9,25], exMins:25,
 skill:"Size a market from the bottom up and map competitors.",
 core:`<p>Investors talk about TAM, SAM, and SOM. For an owner, only one question matters: <b>how many customers can I realistically reach, and what are they worth?</b> Build it bottom up:</p>
<p class="formula">Reachable customers × expected win rate × annual revenue per customer = realistic year-one revenue</p>
<p>Top-down ("the US marketing market is $400 billion, I'll get 0.001%") feels exciting and tells you nothing.</p>
<p><b>Competitor map.</b> List 5 real alternatives, including "do nothing" and "do it themselves." For each note price, who they serve, and their weakness, then place them on two axes such as price (low to high) and specialization (general to niche). Find the empty corner where your customer is underserved.</p>
<h3>The terms, with one example</h3>
<p>Investors split a market three ways. Using contractors and marketing as the example:</p>
<ul><li><b>TAM</b> (total addressable market): everyone who could ever buy this kind of thing. Every US contractor paying for marketing.</li>
<li><b>SAM</b> (serviceable available market): the part you could actually serve. Contractors within driving distance in southern Maine.</li>
<li><b>SOM</b> (serviceable obtainable market): the part you can realistically win soon. The ones you'll contact this year × the share who'll sign.</li></ul>
<p>Only SOM pays your bills, which is why owners build it <b>bottom up</b>, from real counts. That share who'll sign is your <b>win rate</b>: clients won ÷ prospects contacted. With no history, test the answer at 1%, 2%, and 5%. If the business only works at 5%, it's fragile.</p>
<p><b>Where to get the counts:</b> a Google Maps search for the business type plus a town gives a quick list you can count. The Census Bureau's County Business Patterns lists how many businesses of each type are in each county. Your own outreach list is the best count of all, because it's people you can actually reach.</p>
<p><b>Reading a competitor map.</b> Draw two lines that matter to buyers, like price (low to high) and specialization (general to one niche). Put each competitor where it sits. An empty area where customers still have a need is your opening. An empty area with no need is just empty.</p>`,
 example:`<p>Contractors (roofing, plumbing, HVAC, electrical) within 45 minutes of Portland: say a Google Maps search finds 600. You can contact all 600. If 2% sign at $800 a month, that's 12 clients, or <b>$115,200 a year</b>. That's a real business for one person, before even leaving southern Maine.</p>
<p>Competitors: national agencies ($1,500+, generic), freelancers on Upwork (cheap, unreliable), all-in-one software (DIY, owners don't have time), a local web designer (sites only), and doing nothing. Empty corner: done-for-you, contractor-only, mid-price.</p>
${VIZ.flow({title:"Bottom-up sizing, step by step", steps:[{t:"600 contractors", d:"Google Maps, within 45 min of Portland", k:"trig"},{t:"× 2% win rate", d:"= 12 clients"},{t:"× $800 a month", d:"= $9,600 a month"},{t:"× 12 months", d:"= $115,200 a year"}]})}
${VIZ.quad({title:"Competitor map: where the empty corner is", sub:"Placement is a judgment from the list above, not measured data.", ax:[["Low price","High price"],["General","Niche"]],
 pts:[{n:"Doing nothing", x:.06, y:.08},{n:"Upwork freelancers", x:.18, y:.26},{n:"All-in-one software (DIY)", x:.3, y:.44},{n:"Local web designer", x:.58, y:.62, l:1},{n:"National agencies $1,500+", x:.9, y:.18, l:1},{n:"You: contractor-only, done-for-you", x:.56, y:.88, me:1}],
 zones:[{t:"empty corner", x:.62, y:.98}]})}`,
 exercise:{prompt:"Use the Market sizing tool for your business. Then list 5 competitors (include 'do nothing') with price, who they serve, and a weakness. Name your empty corner in one sentence. No data yet? Find competitors by searching Google Maps for your service plus a Maine town; their websites and reviews give you price and weakness. Write 'estimate' next to any number you guessed, and why.", tool:"market"},
 quiz:[
  {q:"Bottom-up sizing starts from:", o:["Total industry revenue","Customers you can actually reach","Your revenue goal","Competitors' revenue"], a:1, why:"Reachable customers anchor it in reality."},
  {q:"Which belongs on a competitor list?", o:["Only direct copies of you","Any alternative, including doing nothing","Only big companies","Only local firms"], a:1, why:"Customers compare you to every option."}
 ],
 practice:[
  {"t":"num","q":"You can reach 400 contractors, expect a 3% win rate, and charge $800 a month ($9,600 a year). What's realistic year-one revenue?","a":115200,"unit":"$","hint":"Clients = reachable × win rate. Then × yearly revenue per client.","why":"400 × 0.03 = 12 clients, and 12 × $9,600 = $115,200."},
  {"t":"num","q":"You need 6 clients and can contact 300 businesses. What win rate do you need, as a percent?","a":2,"unit":"%","why":"6 ÷ 300 = 0.02 = 2%."},
  {"t":"spot","q":"Which step makes this market estimate unrealistic?","steps":["Google Maps shows 500 plumbers within an hour's drive","I can contact all 500 over three months","Half of them will sign, since everyone needs marketing","Revenue = clients × $9,600 a year"],"a":2,"why":"A 50% win rate is a wish. New services usually win a few percent of cold contacts. Test 1%, 2%, and 5% instead."},
  {"t":"write","kind":"case","q":"List 4 alternatives a Maine roofer uses instead of hiring a marketing service, including \"do nothing.\" Give one weakness for each.","look":["Includes doing nothing or doing it themselves","Includes at least one paid alternative (agency, freelancer, software)","Each has a specific weakness a buyer would feel"]}
 ],
 sources:[["SBA business guide: market research and competitive analysis","https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis"]]},

"1.6": {title:"Unit economics", mins:35, split:[4,11,20], exMins:20,
 skill:"Model unit economics for one sale and one customer.",
 core:`<p>Unit economics answers: <b>do I make money on each customer, after counting what it cost to win them?</b> Your diagnostic answer on lifetime value was right: you shouldn't spend more to win a customer than they return.</p>
<ul><li><b>CAC</b> (customer acquisition cost) = marketing and sales spend ÷ new customers won</li>
<li><b>Monthly contribution</b> = monthly revenue per customer − variable costs to serve them</li>
<li><b>Lifetime</b> (months) ≈ 1 ÷ monthly churn rate (5% churn ≈ 20 months)</li>
<li><b>LTV</b> (lifetime value) = monthly contribution × lifetime months</li>
<li><b>LTV:CAC</b>: a common rule of thumb is 3:1 or better</li>
<li><b>Payback</b> = CAC ÷ monthly contribution. Under 12 months is healthy for small firms; shorter is safer for cash.</li></ul>
<h3>Each piece, in plain words</h3>
<ul><li><b>Churn</b> is the share of customers who cancel each month. 8 of 100 clients leaving in a month is 8% churn.</li>
<li><b>Why lifetime ≈ 1 ÷ churn:</b> if 10% leave every month, the average client stays about 10 months. Lower churn, longer lifetime.</li>
<li><b>CAC</b> counts everything you spent to win customers, including your own outreach hours at a fair rate. Leaving your time out makes CAC look free when it isn't.</li>
<li><b>LTV uses contribution, not price.</b> An $800 client who costs $224 to serve gives you $576 a month, not $800. Using the price makes every number look better than it is.</li>
<li><b>Payback</b> is how many months of a client's contribution it takes to earn back what you spent to win them. Until then, that client has cost you cash.</li>
<li><b>LTV:CAC</b> compares what a client is worth to what they cost to win. 3:1 means each $1 spent winning clients returns $3 of contribution over their lifetime.</li></ul>
<p><b>Which input to doubt first:</b> churn. A new business has no history, and a small change moves LTV a lot: 5% churn gives a 20-month lifetime, 10% gives 10. Test it by asking owners how long they stayed with past vendors.</p>`,
 example:`<p>Marketing service: $800 a month, $224 to serve (COGS + fees), so $576 contribution. You spend $300 on ads and 20 hours of outreach (valued at $25 an hour, $500) to win 2 clients: CAC = $400. Churn 8% a month means about 12.5 months average lifetime.</p>
<p>LTV = $576 × 12.5 = <b>$7,200</b>. LTV:CAC = 18:1. Payback = 0.7 months. Excellent, <i>if</i> the churn and hours assumptions hold. That's what the first clients will test.</p>
${VIZ.bars({title:"What one client is worth vs what it cost to win them", sub:"LTV is 18 times CAC. The common floor is 3 times.", fmt:"$", lab:"Measure",
 rows:[["CAC (cost to win)", 400],["3× CAC (rule-of-thumb floor)", 1200],["LTV (lifetime contribution)", 7200]]})}`,
 exercise:{prompt:"Fill in the Unit economics tool with your best guesses, then mark which input you're least sure about and how you'll test it. Start from your 1.1 numbers and what you heard in 1.4 interviews. For each input, write where it came from (an interview, a competitor's site, or your own estimate), and give your least-sure input a cheap test with a pass line, like in 1.2.", tool:"unit"},
 quiz:[
  {q:"Monthly churn is 10%. Average customer lifetime is about:", o:["10 months","1 month","100 months","5 months"], a:0, why:"1 ÷ 0.10 = 10 months."},
  {q:"CAC is $600 and monthly contribution is $150. Payback is:", o:["2 months","4 months","6 months","10 months"], a:1, why:"$600 ÷ $150 = 4 months."},
  {q:"LTV:CAC of 1:1 means:", o:["Very healthy","You roughly break even on each customer before overhead, so trouble","Infinite profit","Nothing"], a:1, why:"Overhead still has to be paid."}
 ],
 practice:[
  {"t":"num","q":"Monthly churn is 4%. About how many months does the average client stay?","a":25,"unit":"months","why":"1 ÷ 0.04 = 25 months."},
  {"t":"num","q":"Monthly contribution is $500 and the average client stays 20 months. What is LTV?","a":10000,"unit":"$","why":"$500 × 20 = $10,000."},
  {"t":"num","q":"CAC is $900 and monthly contribution is $300. How many months until payback?","a":3,"unit":"months","why":"$900 ÷ $300 = 3 months."},
  {"t":"spot","q":"Which step in this LTV math is wrong?","steps":["Price is $800 a month; cost to serve is $250","Churn is 10%, so lifetime is about 10 months","LTV = $800 × 10 = $8,000","CAC is $1,000, so LTV:CAC is 8:1"],"a":2,"why":"LTV uses contribution ($800 − $250 = $550), not price. LTV = $5,500, and LTV:CAC is 5.5:1."},
  {"t":"write","kind":"explain","q":"Why should your own outreach hours count in CAC, even if you don't pay yourself yet?","look":["Your time has a real cost: it could earn money elsewhere","Leaving it out makes winning clients look cheaper than it is","Once you hire help for sales, that cost becomes real cash"]}
 ],
 sources:[["SBA: calculate your startup costs and finances","https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs"]]},

"1.7": {title:"Validation tests", mins:25, split:[3,9,15], exMins:15, rw:true,
 skill:"Design and run a validation test with pass criteria set in advance.",
 core:`<p>A validation test asks real people to take a real action that costs them something. Set the bar <b>before</b> you start, or you'll talk yourself into any result.</p>
<ol><li><b>Hypothesis:</b> "[Customer] will pay [price] for [offer]."</li>
<li><b>Test:</b> pre-sale, paid pilot, deposit, landing page with a real checkout, or direct offers.</li>
<li><b>Pass threshold:</b> e.g. "2 paid pilots from 50 contacts."</li>
<li><b>Deadline:</b> 2 to 4 weeks.</li>
<li><b>Decision:</b> pass means go; close means change one thing and retest; far off means stop or pivot.</li></ol>
<p>Cheapest strong tests for service businesses: a paid pilot (discounted first month), or a deposit to reserve a start date.</p>
<h3>The words, and how strong each test is</h3>
<p>A <b>hypothesis</b> is a sentence you can prove wrong: who will pay what for which offer. A <b>pass threshold</b> (or pass line) is the result you decide in advance counts as yes. A <b>pivot</b> means changing a core part of the idea, like the customer or the offer, and testing again.</p>
<p>Evidence gets stronger the more it costs the person: saying it's a good idea (weakest), joining a list, booking a call, paying a deposit, paying for a pilot (strongest). Aim for tests at the strong end.</p>
<p><b>Setting the pass line from your numbers.</b> Work back from break-even. If you need 4 clients and expect about half of paying pilots to stay on, you want about 8 pilots over time. For a first two-week test of 50 contacts, 3 paid pilots (6%) is a fair bar. If you get 1 or 2, change <b>one</b> thing (the niche, the price, or the offer) and retest, so you know what made the difference.</p>`,
 example:`<p><b>Hypothesis:</b> Southern Maine contractors will pay $300 for a 30-day missed-call follow-up pilot.<br><b>Test:</b> 50 calls, emails, and visits from a Google Maps list.<br><b>Pass:</b> 3 paid pilots by Dec 31. <b>Change:</b> 1 to 2. <b>Stop:</b> 0.<br><b>Result (sample):</b> 2 pilots, 6 "call me in spring." Decision: change. Retest in January with HVAC only, since heating calls peak then.</p>
${VIZ.zones({title:"The decision was set before the test ran", sub:"Paid pilots out of 50 contacts. The result lands in the Change zone.", max:6,
 zones:[{to:1, t:"Stop", r:"0 pilots", tone:"bad"},{to:3, t:"Change", r:"1 to 2 pilots", tone:"wait"},{to:6, t:"Pass", r:"3 or more pilots", tone:"good"}],
 value:2, vlabel:"Result: 2 pilots", ticks:["0","1","2","3","4","5+"]})}`,
 exercise:{prompt:"Plan your test in the Validation planner tool, set the threshold now, run it, and record the result and decision here. Passing this is your Level 1 real-world proof.", tool:"validate"},
 quiz:[
  {q:"When should you set the pass threshold?", o:["After seeing results","Before the test starts","Never","When an investor asks"], a:1, why:"Otherwise you'll move the goalposts."},
  {q:"Strongest validation:", o:["500 social media likes","50 email signups","3 paid pilots","Friends saying they'd buy"], a:2, why:"Money changed hands."}
 ],
 practice:[
  {"t":"order","q":"Order this evidence from weakest to strongest.","items":["They say it's a great idea","They join your email list","They book a call with you","They pay a deposit to reserve a start date","They pay for a pilot month"],"why":"The more it costs them in time or money, the more you can trust it."},
  {"t":"num","q":"You'll contact 60 owners, and your pass line is 5% buying a paid pilot. How many pilots do you need to pass?","a":3,"unit":"pilots","why":"60 × 0.05 = 3."},
  {"t":"spot","q":"Which step breaks the rules of a validation test?","steps":["Hypothesis: Portland dentists will pay $400 a month for waitlist texts","Test: offer a $200 paid pilot to 40 offices; pass line is 3 pilots by Jan 31","After two weeks there's 1 pilot, so I decide 1 was a fine bar and call it a pass","I record the numbers and the decision"],"a":2,"why":"Moving the pass line after you see the result is how people talk themselves into anything. 1 of 3 is a \"change\" result: change one thing and retest."},
  {"t":"write","kind":"scenario","q":"Write a hypothesis, a pass line, and your change and stop lines for one idea from 1.3.","starter":"[Customer] will pay [price] for [offer]. Pass: ... Change: ... Stop: ...","look":["Names a specific customer, price, and offer","Pass line is a number with a deadline","Change and stop lines are set before the test","The test asks for money or a real commitment"]}
 ],
 sources:[["SBA business guide: plan your business","https://www.sba.gov/business-guide"]]},

"1.8": {title:"Managing yourself as a solo owner", mins:35, split:[3,10,20], exMins:20,
 skill:"Plan your week, protect time for the work that grows the business, and spot burnout early.",
 core:`<p>In a one-person business, <b>your hours are the inventory</b>. Every hour goes to one of four buckets, and the mix decides whether the business grows:</p>
<table class="t"><tr><th>Bucket</th><th>What it is</th><th>Early-stage guide</th></tr>
<tr><td>Delivery</td><td>Doing the paid work for clients</td><td>Grows with clients</td></tr>
<tr><td>Sales</td><td>Outreach, calls, follow-up</td><td>About a third of your hours until your pipeline is full</td></tr>
<tr><td>Admin</td><td>Invoices, books, email, scheduling</td><td>Under 15%; batch it and hand it to AI where safe</td></tr>
<tr><td>Learning</td><td>This course and practice</td><td>Fixed: your 5 hours a week</td></tr></table>
<p><b>Four habits that do most of the work</b></p>
<ol><li><b>Time blocking.</b> Put work on the calendar like meetings. Protect two 90-minute blocks a week for sales, because it's the first thing that gets skipped.</li>
<li><b>One 90-day goal.</b> Tie it to your level's real-world proof, such as a first paying customer. Then pick 3 priorities each week and 1 top task each day.</li>
<li><b>Batching.</b> Do email, invoices, and posting in one block, not all day. Switching between tasks costs focus.</li>
<li><b>A 30-minute weekly review.</b> Every Friday: check your numbers, what moved, what's stuck, and set next week's 3 priorities.</li></ol>
<p><b>Burnout is a business risk.</b> The World Health Organization defines burn-out as a syndrome from chronic workplace stress that hasn't been managed, with three signs: <b>exhaustion</b>, <b>growing distance or cynicism about the work</b>, and <b>feeling less effective</b>. Guardrails: set working hours, keep one full day off, track your hours so you see creep, and when two signs show up for two weeks, cut scope before you cut sleep.</p>
<p><b>Where AI helps:</b> draft your weekly plan from your notes, triage your inbox into "reply, schedule, ignore," and turn call recordings into task lists. You still choose the priorities.</p>`,
 example:`<p><b>Sample week while starting the marketing service</b> (15 hours alongside other commitments):</p>
<ul><li>Monday 6–8 pm: sales block, 20 outreach messages</li>
<li>Tuesday 6–8 pm: course lesson</li>
<li>Wednesday 6–8 pm: sales block, follow-ups and calls</li>
<li>Thursday 6–8 pm: client delivery (pilot client's posts and review requests)</li>
<li>Friday 6–6:30 pm: weekly review</li>
<li>Saturday 9 am–12 pm: course exercise</li>
<li>Saturday 12–12:30 pm: admin batch (invoices, books)</li>
<li>Saturday 1–3 pm: sales, discovery calls and drop-in visits</li>
<li>Sunday: off</li></ul>
${VIZ.stack({title:"The sample week, 15 hours", sub:"Same split as the Time budget tool's example, so you can change it there.", fmt:v => v + " h",
 rows:[{label:"", parts:[["Sales",6],["Learning",5],["Delivery",2],["Admin and review",1],["Unplanned",1]]}]})}
<p>That's 6 hours of sales out of 15, or 40%, with 1 hour left unplanned for overruns. Once you reach 4 clients, delivery grows and sales can drop toward a third.</p>`,
 exercise:{prompt:"Fill in the Time budget tool with your real week. Then write your 90-day goal, this week's 3 priorities, and your working-hours guardrail here.", tool:"time"},
 quiz:[
  {q:"Early on, which bucket most needs protected calendar time?", o:["Admin","Sales","Email","Social media scrolling"], a:1, why:"Without sales time there's no next client, and it's the first thing skipped."},
  {q:"Which is one of the WHO's three signs of burn-out?", o:["Working on weekends once","Feeling cynical or distant about your work","Having a busy month","Taking a vacation"], a:1, why:"The three are exhaustion, mental distance or cynicism, and reduced effectiveness."},
  {q:"A good weekly review ends with:", o:["A longer to-do list","Next week's 3 priorities","Checking social media","Nothing in particular"], a:1, why:"It turns what you learned into next week's focus."}
 ],
 practice:[
  {"t":"num","q":"You work 15 hours a week on the business. Early on, about a third should go to sales. How many hours is that?","a":5,"unit":"hours","why":"15 ÷ 3 = 5 hours."},
  {"t":"order","q":"Put the Friday weekly review in order.","items":["Check your numbers for the week","Note what moved forward","Note what's stuck and why","Pick next week's 3 priorities","Block time on the calendar for them"],"why":"Look at facts first, then decide, then protect the time."},
  {"t":"spot","q":"Which line in this plan breaks a burnout guardrail?","steps":["Working hours: 6 to 8 pm on weekdays","Sunday is fully off","Two 90-minute sales blocks every week","When I've been exhausted for two weeks, I'll sleep less to fit in more client work"],"a":3,"why":"The guardrail is to cut scope before you cut sleep. Less sleep makes the other two burnout signs worse."},
  {"t":"write","kind":"scenario","q":"You have 3 clients, and you've skipped both sales blocks for two weeks because delivery ran over. What do you change this week, and why?","look":["Spots that sales is being squeezed, which stops growth","Protects sales time, e.g. moves it earlier or makes it shorter but fixed","Looks at why delivery ran over: batching, an SOP, AI drafting, or scope","Sets a check for next week's review"]}
 ],
 sources:[["World Health Organization: burn-out an occupational phenomenon (ICD-11)","https://www.who.int/news-room/detail/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases"]]},

"2.8": {title:"Client contracts and legal protection", mins:45, split:[3,12,30], exMins:30,
 skill:"Write a service agreement, follow the marketing laws your service touches, and protect your personal assets.",
 core:`<p><b>This lesson is education, not legal advice.</b> Have your agreement template reviewed once by a Maine small-business attorney; SCORE mentors can point you to one.</p>
<p><b>Two layers of protection.</b> Your LLC (lesson 2.1) separates business debts from personal assets, but only if you keep them separate: a business bank account, contracts in the LLC's name, and no paying personal bills from it. Your <b>contract</b> protects each client relationship.</p>
<h3>Service agreement checklist</h3>
<table class="t"><tr><th>Clause</th><th>What it says</th></tr>
<tr><td>Parties and scope</td><td>Your LLC and the client; exact deliverables (e.g. 12 posts a month, review requests, missed-call follow-up) and what's not included</td></tr>
<tr><td>Fees and payment</td><td>Monthly fee, billed in advance, card or ACH on file, late fee, pause of work if unpaid</td></tr>
<tr><td>Term and termination</td><td>Month to month, either side can end with 30 days' written notice</td></tr>
<tr><td>Client duties and approvals</td><td>Client gives access and info on time and approves content before it publishes</td></tr>
<tr><td>Ownership</td><td>Client owns the content they paid for; your templates, tools, and methods stay yours</td></tr>
<tr><td>Confidentiality and data</td><td>Both sides protect private info; you use client data only for the service, and access is removed when it ends</td></tr>
<tr><td>No guaranteed results</td><td>You promise the work, not a number of leads or rankings</td></tr>
<tr><td>Limitation of liability</td><td>Your total liability is capped, commonly at fees paid in the last 3 months</td></tr>
<tr><td>Client warranties</td><td>Client's claims, offers, and materials are true and theirs to use</td></tr>
<tr><td>Governing law and signature</td><td>Maine law; signed by both (e-signature is fine)</td></tr></table>
<h3>Laws your marketing service touches</h3>
<ul><li><b>Reviews.</b> The FTC's 2024 rule on consumer reviews bans fake reviews (including AI-generated ones), paying for reviews of a set sentiment, undisclosed insider reviews, and suppressing negative reviews. The FTC can seek civil penalties from knowing violators. Practical rule: <b>ask every customer, never only the happy ones, and never write reviews.</b></li>
<li><b>Texting.</b> The Telephone Consumer Protection Act (TCPA) governs automated calls and texts. Marketing texts need the person's prior written consent, and every opt-out must be honored. New FCC rules adopted in September 2026 let businesses name their opt-out methods, but replies with standard keywords like STOP must still be honored. A text-back to someone who just called is informational; sales follow-ups are marketing.</li>
<li><b>Privacy.</b> Collect only the data you need. Use delegated access or a password manager rather than shared passwords. Don't paste a client's customer data into an AI tool unless your agreement allows it.</li></ul>
<h3>Insurance and filings</h3>
<p>Ask an agent about <b>general liability</b>, <b>professional liability (errors and omissions)</b>, which matters most when clients rely on your advice, and <b>cyber</b> coverage if you hold client logins. In Maine, LLCs file an annual report with the Secretary of State by June 1; the fee for domestic entities is $85, and late filing brings a penalty that can't be waived.</p>
<p>Client onboarding, reporting, and retention are covered in the <a href="https://claude.ai/artifact/6YakYcLHv2wHxXCChEPf9Y" target="_blank" rel="noopener">Sales and Marketing Course</a>.</p>`,
 example:`<p><b>Where contracts pay off:</b> a roofing client's nephew posts five glowing reviews of the business, and the client asks you to "add a few more." Your agreement's client warranties and your review policy let you say no in writing, and you explain the FTC rule. Two months later the client stops paying. Because you billed in advance with a card on file and a 30-day notice clause, you lose at most one month, not three.</p>
<p><b>Sample scope language:</b> "Provider will publish up to 12 social posts per month on Facebook and Instagram, send review requests to every customer Client provides, and reply to missed calls with Client's approved text. Paid ads, website changes, and photography are not included."</p>`,
 exercise:{prompt:"Use the Service agreement builder to draft your agreement. Then list which insurance you'll ask about and your review and texting policies in one sentence each.", tool:"contract"},
 quiz:[
  {q:"A client asks you to send review requests only to customers who rated them 5 stars. Under the FTC rule this is:", o:["Smart marketing","A form of review suppression or manipulation, so don't do it","Fine if disclosed","Required"], a:1, why:"Selectively soliciting or hiding reviews misrepresents what customers think. Ask everyone."},
  {q:"What keeps your LLC's protection strong?", o:["Using your personal card for business","Separate bank account and contracts in the LLC's name","Not having contracts","Paying taxes late"], a:1, why:"Mixing money can let creditors reach personal assets."},
  {q:"A limitation of liability clause:", o:["Guarantees results","Caps how much you can owe if something goes wrong","Sets your price","Lets the client cancel any time"], a:1, why:"It limits your exposure to a set amount."},
  {q:"Before sending marketing texts to a business's customers you need:", o:["Nothing","Their prior written consent, plus honoring opt-outs","Only a phone number","A Facebook page"], a:1, why:"TCPA rules require consent for marketing texts."}
 ],
 practice:[
  {"t":"spot","q":"Which part of this review policy breaks the FTC rule?","steps":["Ask every customer for a review after the job","Send the review link only to customers who rated us 5 stars","Never write reviews for the client, by person or by AI","Staff who post reviews must say they work there"],"a":1,"why":"Asking only happy customers is a form of review suppression. Ask everyone."},
  {"t":"num","q":"Your contract caps your liability at fees paid in the last 3 months. A client pays $900 a month. What's the most you could owe?","a":2700,"unit":"$","why":"3 × $900 = $2,700."},
  {"t":"write","kind":"scenario","q":"A client wants to text a promotion to 300 past customers. What do you need before you send it?","look":["Prior written consent from each person for marketing texts","A working opt-out, and STOP replies honored","Notes that a reply to someone who just called is different from a promotion","Checks the contract and client warranties cover it"]},
  {"t":"write","kind":"explain","q":"Your LLC protects your personal assets. Name two things that could weaken that protection.","look":["Mixing personal and business money (paying personal bills from the business account)","Signing contracts in your own name instead of the LLC's","Missing required filings like Maine's annual report"]}
 ],
 sources:[["FTC: final rule banning fake reviews and testimonials (Aug 2024)","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"],["McGuireWoods: the FCC's new TCPA opt-out rules (Oct 2026)","https://www.mcguirewoods.com/client-resources/alerts/2026/10/the-fccs-new-tcpa-rules-give-businesses-opt-out-control/"],["Maine Secretary of State: annual reports due June (fee and penalty)","https://www11.maine.gov/sos/news/2024/AnnualReportsDueMondayJune3.html"],["SBA: choose a business structure","https://www.sba.gov/business-guide/launch-your-business/choose-business-structure"]]},

"3.9": {title:"Hiring and leading contractors", mins:35, split:[4,10,20], exMins:20,
 skill:"Decide when to hire help, classify and pay contractors correctly, and lead them to consistent quality.",
 core:`<p><b>When to hire.</b> Hire when you're at capacity and an hour of help costs less than what your freed hour earns. If a designer costs $30 an hour and an hour of your sales time wins work worth $100 or more, every delivery hour you hand off makes you money.</p>
<p><b>Contractor or employee?</b> The label you choose doesn't decide it; the relationship does. The IRS looks at three things:</p>
<ol><li><b>Behavioral control:</b> do you control <i>how</i> the work is done, or only the result?</li>
<li><b>Financial control:</b> who supplies tools, covers expenses, and can make or lose money on the job?</li>
<li><b>Type of relationship:</b> written contract, benefits, how permanent it is, and whether the work is core to your business.</li></ol>
<p>Contractors control their own methods and hours; you define outcomes and deadlines. When unsure, either side can file IRS Form SS-8 for a determination. State tests can be stricter, so check Maine's rules before treating anyone as a contractor long term.</p>
<p><b>Paperwork.</b> Get a Form W-9 before the first payment. File Form 1099-NEC for anyone you pay $2,000 or more for services in 2026 (it was $600 for payments before 2026). Use a contractor agreement covering scope, rate, deadlines, <b>assignment of the work to you</b>, confidentiality, and not taking your clients.</p>
<h3>Hiring well</h3>
<ol><li><b>Scorecard:</b> 3 to 5 outcomes the role must deliver (e.g. "12 on-brand posts per client a month, on time, under 2 revisions").</li>
<li><b>Paid trial:</b> a small real project at their full rate. Judge the work, not the interview.</li>
<li><b>References:</b> ask one past client, "Would you hire them again? What should I watch for?"</li>
<li><b>Start small:</b> one client, then expand.</li></ol>
<h3>Leading them</h3>
<p>Leadership for a small owner is four things done consistently: <b>clear expectations</b> (your SOPs from 3.6 and a written brief), <b>the resources to do it</b> (access, examples, brand guides), <b>fast specific feedback</b> ("the second post's headline is off-brand because..."), and <b>follow-through</b> (praise and repeat work for great output, a clear conversation and an end date if quality doesn't improve). Pay on time, every time; reliable pay buys you reliable people.</p>
<p><b>Agent or person?</b> Use an AI agent first for repetitive drafting, and a person for judgment, taste, and client relationships. Often the best setup is a contractor who edits and approves what an agent drafts.</p>
<p>Client onboarding and reporting workflows your contractors will follow are in the <a href="https://claude.ai/artifact/6YakYcLHv2wHxXCChEPf9Y" target="_blank" rel="noopener">Sales and Marketing Course</a>.</p>`,
 example:`<p>At 8 clients you spend about 4 hours per client a month on post design. A freelance designer at $30 an hour does it in 4 hours per client: $120 per client, $960 a month. You free 32 hours a month. Put 12 of them into sales and win 2 more clients at $800: <b>+$1,600 a month</b> for $960 of cost, plus 20 hours back for yourself. The contractor sets their own hours and tools, works for other clients too, and invoices you monthly, which fits the contractor side of the IRS test.</p>
${VIZ.waterfall({title:"Does the designer pay for themselves?", sub:"Per month at 8 clients, using the Contractor math tool's example.", fmt:"$",
 rows:[["Revenue from 2 new clients", 1600, "total"],["Designer: 4 h × $30 × 8 clients", -960],["Monthly gain", 640, "total"]]})}`,
 exercise:{prompt:"Run the Contractor math tool for one task you'd hand off. Then write a 3-outcome scorecard and a paid trial project for that role.", tool:"contractor"},
 quiz:[
  {q:"Which points toward an employee, not a contractor?", o:["They invoice you","You set their hours and tell them exactly how to do the work","They have other clients","They use their own software"], a:1, why:"Controlling how and when the work is done is behavioral control."},
  {q:"In 2026, you must file a 1099-NEC for a contractor when you pay them at least:", o:["$100","$600","$2,000","$10,000"], a:2, why:"The threshold rose to $2,000 for payments made in 2026."},
  {q:"Best way to test a contractor before committing:", o:["A long interview","A small paid trial on real work","Ask for free samples","Hire for a year up front"], a:1, why:"Real work at their real rate shows quality and reliability."}
 ],
 practice:[
  {"t":"num","q":"A designer charges $35 an hour and takes 5 hours per client a month. You have 6 clients. What's the monthly cost?","a":1050,"unit":"$","why":"$35 × 5 × 6 = $1,050."},
  {"t":"spot","q":"Which fact points toward this person being an employee, not a contractor?","steps":["They invoice you monthly","They use their own software and computer","They also work for other clients","You set their hours, 9 to 5, and require your exact process"],"a":3,"why":"Controlling when and how the work is done is behavioral control, which points to an employee."},
  {"t":"order","q":"Put the hiring steps in order.","items":["Write a 3 to 5 outcome scorecard","Find candidates through referrals or job boards","Run a small paid trial on real work","Ask one past client about them","Start them on one client, then expand"],"why":"Define success first, test with real work, check, and start small."},
  {"t":"write","kind":"scenario","q":"Your contractor's posts have been off-brand twice. Write what you'd say to them.","look":["Specific feedback with an example (what's off and why)","Points to the standard: SOP, brand guide, or examples","A clear next step and a date to check again","Respectful and direct"]}
 ],
 sources:[["IRS: independent contractor (self-employed) or employee?","https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee"],["IRS Topic 762: independent contractor vs employee","https://www.irs.gov/taxtopics/tc762"],["IRS: am I required to file a Form 1099?","https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return"]]},

"AI1": {title:"Where and how to use agentic AI", mins:35, split:[5,10,20], exMins:20, ai:true,
 skill:"Map your business's tasks, choose the ones AI agents should help with, and set safe limits.",
 core:`<p><b>Chatbot vs agent.</b> A chatbot answers when you ask. An <b>agent</b> works toward a goal over several steps and uses tools: it reads your inbox, updates a spreadsheet or CRM, drafts and sends follow-ups, and reports back. That's powerful, and it's why limits matter.</p>
<p><b>Where small businesses use it.</b> Intuit's 2026 survey of more than 34,000 owners found 77% of US small businesses use AI regularly (up from 48% in mid-2024), mostly in <b>marketing, admin, and customer service</b>. The top barriers were privacy, fear of errors, and not knowing what AI can do. Salesforce's 2026 agentic AI report found 63% of organizations hit agent errors from stale or wrong data, and advises starting with one bounded use case.</p>
<table class="t"><tr><th>Function</th><th>Good agent jobs</th><th>Keep a human on</th></tr>
<tr><td>Research (L1)</td><td>Summarize interview notes, scan competitors' sites and reviews, build lead lists</td><td>Deciding what the evidence means</td></tr>
<tr><td>Marketing (L2)</td><td>Draft posts, ad variants, emails; repurpose one piece into ten</td><td>Final approval, claims, brand voice</td></tr>
<tr><td>Sales (L2–3)</td><td>Qualify inbound leads, text back missed calls, schedule, draft follow-ups</td><td>Pricing exceptions, closing</td></tr>
<tr><td>Customer service (L3)</td><td>Answer routine questions after hours, route tickets, request reviews</td><td>Complaints, refunds, anything emotional</td></tr>
<tr><td>Bookkeeping (L3)</td><td>Categorize transactions, chase invoices, flag odd spending</td><td>Reconciling, filing taxes, paying anyone</td></tr>
<tr><td>Operations (L3–4)</td><td>Draft SOPs from recordings, reorder alerts, meeting notes and task lists</td><td>Changes to how the work is done</td></tr>
<tr><td>Finance and strategy (L4)</td><td>First-draft forecasts, scenario runs, summarize contracts</td><td>Signing, borrowing, hiring, firing</td></tr></table>
<p><b>The autonomy ladder.</b> Move a task up one rung only after it runs cleanly at the rung below for a few weeks:</p>
${VIZ.flow({title:"The autonomy ladder", sub:"Risk and trust rise left to right. Climb one rung at a time.", steps:[
 {tag:"Rung 1", t:"Ask", d:"You chat, you act."},{tag:"Rung 2", t:"Draft", d:"The agent prepares, you approve every item."},{tag:"Rung 3", t:"Act with approval", d:"The agent acts after a one-click OK."},{tag:"Rung 4", t:"Act and report", d:"The agent acts; you review a daily log."},{tag:"Rung 5", t:"Autonomous", d:"Only low-risk, reversible, high-volume tasks.", k:"stop"}]})}
<p><b>Guardrails that never move:</b> no agent moves money, signs, hires, or makes legal or tax filings on its own. Don't give it customer data it doesn't need. Check every number it produces against the source. Keep a log. Give customers a clear path to a human.</p>`,
 example:`${VIZ.timeline({title:"How the marketing service climbs the ladder", items:[{w:"Week 1 · rung 2", t:"Summarize interview notes", d:"You read every summary"},{w:"Month 2 · rung 2", t:"Draft weekly posts", d:"You approve in one Monday batch"},{w:"Month 4 · rung 4", t:"Text back missed calls", d:"Approved script; you check the log daily", hot:1}]})}
<p><b>Marketing service, week 1:</b> an agent reads 10 interview notes and lists repeated pains with quotes (rung 2). <b>Month 2:</b> it drafts each client's weekly posts and you approve them in one batch on Monday (rung 2). <b>Month 4:</b> it texts back contractors' missed calls with a booking link, using an approved script, and you check the log daily (rung 4, low risk, reversible). Owner time saved: about 6 hours a week per client, which raises your capacity from 8 to about 12 clients.</p>
<p>That last point is the business case: AI matters most when it changes your <b>unit economics</b> (hours to serve each client) or <b>capacity</b>, not when it's merely interesting.</p>`,
 exercise:{prompt:"Use the AI opportunity finder tool: list 8 recurring tasks in your business with hours a week, then pick your top 2. No clients yet? List the tasks you expect to do each week for 4 clients (finding leads, writing posts, answering messages, sending reports, bookkeeping) and estimate the hours. For each, write the rung you'll start on, the data it needs, and the guardrail.", tool:"ai"},
 quiz:[
  {q:"What makes an AI 'agentic'?", o:["It writes long answers","It takes multi-step actions with tools toward a goal","It runs on a phone","It's free"], a:1, why:"Tools plus multi-step action."},
  {q:"Best first agent project:", o:["Full autonomous bookkeeping","One bounded, repetitive, low-risk task with a human approving output","Letting it negotiate prices","Replacing all customer service at once"], a:1, why:"Start narrow, prove it, then expand."},
  {q:"Which should an agent never do alone?", o:["Draft a social post","Summarize notes","Send a payment to a vendor","Sort emails"], a:2, why:"Money movement always needs a human."},
  {q:"The most common cause of agent errors in the Salesforce report:", o:["Slow internet","Stale, missing, or wrong data","Too many users","Bad fonts"], a:1, why:"63% hit data-quality errors."}
 ],
 practice:[
  {"t":"order","q":"Put the rungs of the autonomy ladder in order, from least to most independent.","items":["Ask: you chat, you act","Draft: the agent prepares, you approve every item","Act with approval: it acts after your one-click OK","Act and report: it acts, you review a daily log","Autonomous: only for low-risk, reversible, high-volume tasks"],"why":"Climb one rung at a time, after a few clean weeks on the rung below."},
  {"t":"num","q":"AI saves you 6 hours a week per client, and each client used to take 10 hours a week. If you have 40 hours a week for delivery, how many clients can you serve with AI?","a":10,"unit":"clients","why":"Each client now takes 10 − 6 = 4 hours. 40 ÷ 4 = 10 clients, up from 4."},
  {"t":"spot","q":"Which agent plan breaks a guardrail?","steps":["Agent drafts weekly posts; I approve them on Monday","Agent texts back missed calls with an approved script; I check the log daily","Agent pays contractor invoices automatically when they arrive","Agent summarizes interview notes with quotes; I read every summary"],"a":2,"why":"No agent moves money on its own. Paying invoices needs a person."},
  {"t":"write","kind":"teach","q":"Explain the difference between a chatbot and an agent to a business owner who's never used either, in 3 sentences or fewer.","look":["A chatbot answers when you ask","An agent works toward a goal over several steps and uses tools (email, spreadsheets, texts)","Mentions why that needs limits or a human check"]}
 ],
 sources:[["Intuit QuickBooks 2026 AI Impact Report","https://www.intuit.com/blog/global-stories/ai-impact-report/"],["Salesforce: State of Agentic AI takeaways for small business (Oct 2026)","https://www.salesforce.com/blog/small-business/takeaways-from-the-state-of-agentic-ai-report-for-smb/"]]}
},

// Levels 2-4: skills and assessments set; full lessons unlock after Level 1.
outlines: {
"2.1":["Legal structure and registration","Choose sole prop, LLC, S corp, or C corp; register in Maine; get an EIN; find licenses.","Structure memo + completed registration checklist"],
"2.2":["Lean business plan","Write a plan a lender or mentor can follow.","8–12 page plan with written mentor feedback"],
"2.3":["Startup costs and funding","Budget your launch and compare funding options.","Startup budget + 3 funding options with total cost"],
"2.4":["Pricing and break-even","Price with cost-plus, competitor, and value methods.","Pricing sheet with break-even units and revenue"],
"2.5":["Brand and offer","Write a clear offer: who, promise, price, proof.","One-page offer"],
"2.6":["First 10 customers","Outreach plus one marketing channel.","Sales log of 100+ attempts with conversion rates"],
"2.7":["Books, banking, and taxes","Separate finances, keep books, plan estimated taxes.","One reconciled month + quarterly tax plan"],
"AI2":["AI for marketing and sales","Content drafting agents, lead qualification, missed-call follow-up, with approval steps.","Two agent workflows running at rung 2 with a log"],
"3.1":["Reading financial statements","Read a real company's 10-K from SEC EDGAR.","5 ratios + one-page memo"],
"3.2":["Three-statement model","Link P&L, balance sheet, and cash flow.","Model that balances, 12 months"],
"3.3":["Cash flow forecasting","Run a 13-week cash forecast weekly.","4 weeks of forecast vs actual"],
"3.4":["Taxes and compliance","Income, self-employment, sales, and payroll taxes; Maine filings.","Compliance calendar"],
"3.5":["Marketing and sales systems","Funnel metrics: CAC, conversion, LTV.","Funnel dashboard from real data"],
"3.6":["SOPs and operations","Document processes so others can run them.","3 SOPs tested by another person"],
"3.7":["Customer retention","Measure and reduce churn; get referrals.","Retention report + 3 changes"],
"3.8":["First hire","Employee vs contractor, hiring, onboarding.","Hiring plan with total cost"],
"AI3":["AI for operations and finance","Bookkeeping categorization, invoice chasing, support triage, SOP drafting.","AI ops map with rungs, guardrails, and hours saved"],
"4.1":["Strategy and moats","Build lasting advantage, through case studies.","Strategy memo vs 2 real cases"],
"4.2":["Leading a team","Goals, delegation, weekly KPI meeting.","Org chart + 4 weekly meetings"],
"4.3":["Financing growth","SBA loans, credit lines, equity, cap tables.","Financing case comparing 3 options"],
"4.4":["Scaling operations","Find the bottleneck at 2x and 5x volume.","Capacity plan"],
"4.5":["Legal risk","Insurance, contracts, IP.","Risk register"],
"4.6":["Expansion and acquisitions","New products, places, or buying a business.","Go/no-go analysis"],
"4.7":["Valuation and exit","Earnings multiples and DCF.","Valuation using 2 methods"],
"AI4":["Multi-agent workflows and governance","Agents that hand work to each other; policies, audits, ROI tracking.","AI governance policy + ROI review"]
},

diagnostic: [
 {area:"Profit", q:"A product sells for $40 and costs $16 to make and ship. What is its gross margin as a percent?", o:["40%","24%","60%","$24"], a:2, why:"$40 − $16 = $24 left, and $24 ÷ $40 = 0.60 = 60%.", l:"1.1"},
 {area:"Profit", q:"Monthly fixed costs are $6,000 and each unit contributes $24. How many units a month to break even?", o:["250","150","400","6,024"], a:0, why:"$6,000 ÷ $24 = 250 units.", l:"1.1"},
 {area:"Customers", q:"What's the strongest way to find out if people will pay for an idea before you build it?", o:["Ask friends if they like it","A survey asking \"Would you buy this?\"","Ask for a paid pilot, deposit, or pre-order","Build it and see what happens"], a:2, why:"Only a real commitment, usually money, shows they'll pay. Opinions are polite guesses.", l:"1.7"},
 {area:"Market", q:"Bottom-up market sizing starts from:", o:["The total US market × a small percent","The customers you can actually reach × your expected win rate","An investor's estimate","How many people search for it online"], a:1, why:"Start from real counts you can reach, not a big total figure.", l:"1.5"},
 {area:"Legal", q:"What is the main difference between a sole proprietorship and an LLC?", o:["An LLC needs two or more owners","An LLC is a separate legal entity that can shield your personal assets from business debts","A sole proprietor pays no tax","An LLC can't be sued"], a:1, why:"Liability. One person can own an LLC, and it can protect personal savings if you keep finances separate.", l:"2.1"},
 {area:"Tax", q:"You earn $50,000 of profit from your own business. What do you likely owe, and when?", o:["Only income tax, all in April","Nothing until profit passes $100,000","Income tax plus about 15.3% self-employment tax, paid in quarterly estimates","Sales tax only"], a:2, why:"No employer withholds for you, so you pay income tax and self-employment tax in four estimated payments (April, June, September, January).", l:"2.7"},
 {area:"Finance", q:"How can a profitable business run out of money?", o:["It can't: profit is cash","Customers pay later than the bills are due","Profitable businesses never borrow","Taxes are always zero on profit"], a:1, why:"Timing. You can book a sale now and get paid in 60 days while rent is due today.", l:"3.3"},
 {area:"Finance", q:"What are the three main financial statements?", o:["Budget, invoice, receipt","Income statement, balance sheet, cash flow statement","Tax return, bank statement, pay stub","Sales report, payroll, inventory list"], a:1, why:"Income statement (profit over time), balance sheet (what's owned and owed on a date), cash flow statement (cash in and out).", l:"3.1"},
 {area:"Operations", q:"What is an SOP, and why would an owner write one?", o:["A sales goal for the quarter","A legal form for hiring","Written step-by-step instructions so anyone can do a task the same way","A software subscription"], a:2, why:"A standard operating procedure lets someone else do the work to your standard, so you can hand it off.", l:"3.6"},
 {area:"Growth", q:"What does customer lifetime value (LTV) tell you about acquisition spending?", o:["Spend as much as it takes to win a customer","What one customer brings in over the whole relationship, so you shouldn't spend more than that to win them","How long a customer has been with you","Your total yearly revenue"], a:1, why:"LTV caps what you can afford to spend to win a customer. Lesson 1.6 adds payback and the 3:1 rule of thumb.", l:"1.6"}
],
diagnosticWritten: [
 ["Gross margin on a $40 item costing $16","$24, I don't know","Half right","$24 is correct. As a percent: 24 ÷ 40 = 60%.","1.1"],
 ["Break-even units at $6,000 fixed","250","Correct","$6,000 ÷ $24 = 250 units.","1.1"],
 ["How to test if people will pay","I don't know","Gap","Ask for a real commitment: a paid pilot, deposit, or pre-order.","1.7"],
 ["A business you admire and why customers pick it","I don't admire any business","Gap","Studying winners is a core skill; Lesson 1.5 has you map 5.","1.5"],
 ["Sole proprietorship vs LLC","LLC is split ownership","Incorrect","The key difference is liability: an LLC is a separate legal entity that can shield personal assets. One person can own an LLC.","2.1"],
 ["Taxes on $50,000 of self-employment profit","I don't know, February maybe?","Gap","Income tax plus about 15.3% self-employment tax, paid in quarterly estimates (mid-April, June, September, and January).","2.7"],
 ["Profit vs cash","Overspending","Partly right","Timing is the core: you can book a sale now and get paid in 60 days while rent is due today.","3.3"],
 ["The three financial statements","I don't know any of them","Gap","Income statement, balance sheet, cash flow statement.","3.1"],
 ["What an SOP is","I don't know","Gap","A standard operating procedure: written steps so anyone can do a task the same way.","3.6"],
 ["Lifetime value vs acquisition cost","Lifetime spend; don't spend more to get them than they return","Correct","Exactly. Lesson 1.6 adds payback and the 3:1 rule of thumb.","1.6"]
]
};
