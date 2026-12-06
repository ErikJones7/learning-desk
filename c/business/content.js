// Course content. Trusted, written by the course author.
window.COURSE = {
levels: [
 {id:"L1", n:1, title:"Validate", sub:"Prove a specific customer will pay before you spend.",
  lessons:["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8","AI1"],
  capstone:"Validation Report: customer, problem, interview evidence, market size, unit economics, test results, and a go, change, or stop decision.",
  checks:["Unit economics sheet shows contribution margin per customer","Test pass threshold was written down before the test ran","At least 10 interviews summarized"],
  proof:"First paying customer, paid pilot, or deposit from someone who is not a friend or family member."},
 {id:"L2", n:2, title:"Launch", sub:"Become legal, priced, booked, and selling to strangers.",
  lessons:["2.1","2.2","2.3","2.4","2.5","2.6","2.7","2.8","2.9","AI2"],
  capstone:"Launch Plan: mentor-reviewed business plan, setup checklist, startup budget, pricing sheet, first month of books, 13-week cash forecast, and first-year tax plan.",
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
"1.1": {title:"How businesses make money", mins:40, split:[8,16,15], exMins:15,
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
 refs:[{y:0, t:"Break-even"}], marks:[{x:3.3, t:"3.3 clients"},{x:8, t:"8 clients: $2,708"}]})}
<h3>Same idea, other businesses</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Balsam Box (products sold online and at fairs)</th><th>Harbor Coffee Cart (local food and drink)</th></tr><tr><td>Price</td><td>$28 balsam pillow</td><td>$5 drink</td></tr><tr><td>Cost of goods sold</td><td>$9.50 (fabric, filling, packaging, shipping supplies)</td><td>$1.30 (beans, milk, cup)</td></tr><tr><td>Gross profit and margin</td><td>$18.50, 66%</td><td>$3.70, 74%</td></tr><tr><td>Fees</td><td>$2.80 (10% marketplace and card)</td><td>$0.15 (3%: about half pay cash)</td></tr><tr><td>Contribution</td><td>$15.70 a pillow</td><td>$3.55 a drink</td></tr><tr><td>Fixed costs</td><td>$400 a month</td><td>$1,200 a month</td></tr><tr><td>Break-even</td><td>$400 ÷ $15.70 = 25.5, so 26 pillows a month</td><td>$1,200 ÷ $3.55 = 338.0, so 339 drinks a month</td></tr><tr><td>Profit at a good month</td><td>60 pillows: 60 × $15.70 − $400 = $542</td><td>500 drinks: 500 × $3.55 − $1,200 = $575</td></tr></table></div><p>Same formulas, very different businesses. The service needs 4 customers; the cart needs hundreds of sales, so location and repeat visits matter most.</p>`,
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

"1.2": {title:"Why businesses fail (and how not to)", mins:35, split:[7,14,15], exMins:15,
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
<li>Bigger agencies dropped prices (competition). <i>Fix: niche down, e.g. only contractors.</i></li></ol>
<h3>Same idea, other businesses</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Balsam Box (products sold online and at fairs)</th><th>Harbor Coffee Cart (local food and drink)</th></tr><tr><td>A likely failure</td><td>Fair sales were strong, but online listings got almost no views (channel)</td><td>The town denied a permit for the best spot after the cart was bought (legal)</td></tr><tr><td>Test or fix</td><td>List 5 pillows online first. Passes if 10 sell in 30 days, before buying big inventory</td><td>Get the permit and spot confirmed in writing before buying the cart</td></tr><tr><td>Another failure</td><td>Bought 300 pillows in October and ran out of cash in November (cash)</td><td>Winter sales fell by more than half (seasonality)</td></tr><tr><td>Fix</td><td>Buy in small batches as orders come in (lesson 2.5)</td><td>A winter plan: events, a second spot, or closing December to March with savings set aside</td></tr></table></div>`,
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
<p>Each reason is a claim you can check. If interviews show contractors rarely miss calls, Pain drops and the ranking changes. That's the scorer doing its job.</p>
<h3>Same idea, other businesses</h3>
<p>The five filters work for any idea, but <b>Pain</b> reads differently for consumer products. People don't buy a balsam pillow to stop a problem; they buy it for a <b>want</b>, like a Maine gift for someone far away. Score how strong and frequent that want is, and whether people already pay for something like it. A coffee cart scores Pain on a daily habit: people already buy coffee, so the question is whether your spot and drink beat their current stop.</p>`,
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

"1.4": {title:"Customer discovery interviews", mins:30, split:[4,13,15], exMins:15, rw:true,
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
<p>A roofer says: "I paid an agency $1,200 a month last year, got nothing, and I miss half my calls because I'm on a roof." That's a pain (missed calls), a budget ($1,200), and a failed alternative. Your offer just changed: missed-call text-back and follow-up, not social posts.</p>
<h3>Same idea, other businesses</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Balsam Box (products sold online and at fairs)</th><th>Harbor Coffee Cart (local food and drink)</th></tr><tr><td>Bad question</td><td>"Would you buy a balsam pillow?"</td><td>"Would you stop at a coffee cart here?"</td></tr><tr><td>Good questions</td><td>"Tell me about the last gift you sent to someone out of state. What was it, where did you buy it, and what did you spend?"</td><td>"Where did you get your last coffee on the way here? What did you pay? What would make you stop somewhere new?"</td></tr><tr><td>Watch, don't just ask</td><td>At a fair, count who picks up a pillow, who asks the price, and who buys</td><td>Count people passing the spot between 7 and 10 am on 3 different days</td></tr></table></div><p>Consumer interviews are shorter (3 to 5 minutes) and happen where buyers already are. Past behavior and money already spent still beat opinions.</p>`,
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
 zones:[{t:"empty corner", x:.62, y:.98}]})}
<h3>Same idea, other businesses</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Balsam Box (products sold online and at fairs)</th><th>Harbor Coffee Cart (local food and drink)</th></tr><tr><td>Who you can reach</td><td>6 holiday fairs × about 2,000 visitors = 12,000 people</td><td>About 800 people pass the spot each summer morning</td></tr><tr><td>× share who buy</td><td>3.75% (lesson 2.6's fair numbers) = 450 buyers</td><td>5% = 40 drinks a day</td></tr><tr><td>× what they spend</td><td>1.3 pillows × $28 = $36.40 each</td><td>× $5 = $200 a day</td></tr><tr><td>Season total</td><td>450 × $36.40 = $16,380 from fairs</td><td>× 90 summer days = $18,000</td></tr></table></div><p>Both are bottom-up: real counts you can check, times a share, times a price. Competitors also look different: for Balsam Box, other makers at the same fair and big online stores; for the cart, the nearest coffee shop and gas station.</p>`,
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
 rows:[["CAC (cost to win)", 400],["3× CAC (rule-of-thumb floor)", 1200],["LTV (lifetime contribution)", 7200]]})}
<h3>Same idea, other businesses</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Balsam Box (products sold online and at fairs)</th><th>Harbor Coffee Cart (local food and drink)</th></tr><tr><td>Contribution per sale</td><td>$15.70</td><td>$3.55</td></tr><tr><td>Repeat buying</td><td>About 20% buy again within a year, so 1.2 orders per customer</td><td>A regular comes twice a week for a 20-week season: 40 drinks</td></tr><tr><td>LTV</td><td>$15.70 × 1.2 = $18.84</td><td>$3.55 × 40 = $142</td></tr><tr><td>CAC</td><td>$250 fair booth ÷ 22 buyers = $11.36</td><td>A punch card's free 10th drink costs $1.30 a regular per 10 visits; signage is fixed</td></tr><tr><td>LTV:CAC</td><td>1.7 to 1, below the 3 to 1 floor</td><td>Very high, if people really come back</td></tr></table></div><p>Balsam Box's numbers show a common product problem: one-time buyers barely cover the cost of finding them. The fixes are more repeat orders (an email list for next holiday), a cheaper channel, or a higher average order (two-pillow bundles).</p>`,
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

"1.7": {title:"Validation tests", mins:30, split:[4,9,15], exMins:15, rw:true,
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
 value:2, vlabel:"Result: 2 pilots", ticks:["0","1","2","3","4","5+"]})}
<h3>Same idea, other businesses</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Balsam Box (products sold online and at fairs)</th><th>Harbor Coffee Cart (local food and drink)</th></tr><tr><td>Hypothesis</td><td>Gift buyers will pre-order balsam pillows at $28 before they exist in stock</td><td>Beach-goers will buy $5 drinks at this spot</td></tr><tr><td>Test</td><td>A pre-order page shared with 300 people for 2 weeks</td><td>A folding-table pop-up at the Saturday market for 3 weeks</td></tr><tr><td>Pass / change / stop</td><td>Pass: 20 orders. Change: 8 to 19. Stop: under 8</td><td>Pass: 60 drinks a day. Change: 30 to 59. Stop: under 30</td></tr><tr><td>Why it's cheap</td><td>No inventory bought until orders arrive</td><td>A $40 market fee instead of a $6,500 cart</td></tr></table></div>`,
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

"1.8": {title:"Managing yourself as a solo owner", mins:35, split:[4,10,20], exMins:20,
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
<p>That's 6 hours of sales out of 15, or 40%, with 1 hour left unplanned for overruns. Once you reach 4 clients, delivery grows and sales can drop toward a third.</p>
<h3>Same idea, other businesses</h3>
<p><b>Other businesses, same method:</b> a coffee cart owner's delivery hours are fixed by the cart's open hours (say 25 a week in summer), so sales and admin have to fit around them, and winter is when the building work happens. A product maker's week swings with the calendar: making stock in early fall, selling at fairs in November and December. Block the time before the season, not during it.</p>`,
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

"2.1": {title:"Legal setup: structure, registration, and licenses", mins:40, split:[7,12,20], exMins:20,
 skill:"Choose a legal structure for a reason you can explain, and list every registration, number, and license you need before your first sale.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> An LLC is <b>not</b> about splitting ownership. One person can own an LLC alone (a "single-member LLC"). Its main job is <b>liability</b>: it puts a legal wall between the business's debts and lawsuits and your personal things, like your car and savings. By default it doesn't even change your taxes: the IRS treats a one-owner LLC like a sole proprietorship, so you still file Schedule C (IRS Pub 583).</p></div>
<p>The wall only holds if you keep it up. Use a separate business bank account, sign contracts in the LLC's name, and never pay personal bills from the business. It also doesn't protect you from your own careless acts, or from a loan you personally guarantee.</p>
<h3>The five choices</h3>
<div class="scroll"><table class="t"><tr><th>Structure</th><th>Liability wall?</th><th>How it's taxed</th><th>Maine cost</th><th>Fits when</th></tr>
<tr><td>Sole proprietorship</td><td>No</td><td>Schedule C on your personal return</td><td>$0 (a name filing if you use a business name)</td><td>You're only testing: interviews, a few pre-sales, very low risk</td></tr>
<tr><td>Single-member LLC</td><td>Yes, if kept separate</td><td>Same as sole prop by default</td><td>$175 to form, $85 a year after</td><td>Most solo owners once real money, contracts, or customers' property are involved</td></tr>
<tr><td>Multi-member LLC</td><td>Yes</td><td>Partnership return (Form 1065)</td><td>Same fees</td><td>Two or more owners; needs a written operating agreement</td></tr>
<tr><td>S corporation election</td><td>Comes from the LLC or corporation</td><td>Owner gets a salary; can lower self-employment tax at higher profits</td><td>Payroll and extra tax filings</td><td>Later, when profit is steady and high (Money course, lesson 4.1)</td></tr>
<tr><td>C corporation</td><td>Yes</td><td>Taxed twice: company, then owners on dividends</td><td>Higher fees and filings</td><td>Raising money from investors</td></tr></table></div>
${VIZ.tree({q:"Before your first real sale, ask: could a customer, supplier, or accident cost you more than you could pay personally?", br:[{w:"No: still testing with interviews and a few small pre-sales", t:"Sole proprietorship for now", d:"Form the LLC before you sign contracts or hold inventory", tone:"wait"},{w:"Yes, or you're signing contracts, holding inventory, or serving the public", t:"Single-member LLC before the first sale", d:"$175 in Maine, plus $85 every year", tone:"good"},{w:"Two or more owners", t:"LLC plus a written operating agreement", d:"Decide shares, roles, and exits in writing first", tone:"good"}]})}
<h3>The setup order</h3>
${VIZ.flow({title:"Setup steps in the order you do them", vert:true, steps:[{t:"1. Check the name", d:"Search Maine's business entity records; check the web domain"},{t:"2. Form the LLC", d:"Certificate of Formation with the Secretary of State, $175"},{t:"3. Get an EIN", d:"Free from the IRS online, in minutes. Never pay a website for this."},{t:"4. Open a business bank account", d:"Bring your LLC papers and EIN"},{t:"5. Register for sales tax, if you sell taxable things", d:"Maine Revenue Services, before your first taxable sale"},{t:"6. Check town licenses and permits", d:"Food, vendor, and home-business rules are set locally"},{t:"7. Get insurance quotes", d:"General liability first; see lesson 2.8"},{t:"8. Put the annual report on your calendar", d:"Due June 1 each year, $85; $50 penalty if late", k:"trig"}]})}
<h3>Sales tax: who needs it</h3>
<p>Maine charges sales tax on goods and on a short list of services. From January 1, 2026 the rates are <b>5.5% general</b>, <b>8% prepared food</b>, and <b>9% lodging</b>. If you regularly sell taxable goods or services in Maine, register as a retailer before your first sale. Most marketing services aren't on Maine's taxable list, but confirm with Maine Revenue Services for your exact offer.</p>
<p>How often you file depends on how much tax you collect. Average <b>$600 or more a month</b>: file monthly. <b>$100 to $599</b>: quarterly. <b>Under $100 a month but over $50 a year</b>: twice a year. <b>Under $50 a year</b>: once a year. Returns are due by the 15th of the month after the period.</p>
<h3>What each kind of business needs</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Pine Coast Marketing (service)</th><th>Balsam Box (products sold online and at fairs)</th><th>Harbor Coffee Cart (local food)</th></tr>
<tr><td>Structure</td><td>Single-member LLC</td><td>Single-member LLC</td><td>Single-member LLC (hot liquids and the public: real risk)</td></tr>
<tr><td>EIN and bank account</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Sales tax</td><td>Usually not; confirm</td><td>Yes, 5.5%</td><td>Yes, 8% prepared food</td></tr>
<tr><td>Local license</td><td>Check home-business rules</td><td>Check craft fair and vendor rules</td><td>Food license, health inspection, and a town vendor permit</td></tr></table></div>
<p>Official filings happen on maine.gov and irs.gov. Ignore mailers that look official and charge fees for things like the annual report or an EIN.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's setup checklist.</b></p>
<div class="scroll"><table class="t"><tr><th>Item</th><th>Agency</th><th>Cost</th><th>Done by</th></tr>
<tr><td>Name search: "Pine Coast Marketing LLC"</td><td>Maine Secretary of State</td><td>$0</td><td>Week 1</td></tr>
<tr><td>Certificate of Formation</td><td>Maine Secretary of State</td><td>$175</td><td>Week 1</td></tr>
<tr><td>EIN</td><td>IRS, online</td><td>$0</td><td>Same day as approval</td></tr>
<tr><td>Business checking</td><td>Local bank or credit union</td><td>$0 (watch monthly fees)</td><td>Week 2</td></tr>
<tr><td>Sales tax</td><td>Maine Revenue Services</td><td>Not needed for this offer (confirmed by phone)</td><td>Week 2</td></tr>
<tr><td>Home-business rules</td><td>Town office</td><td>$0, no clients visit the home</td><td>Week 2</td></tr>
<tr><td>Insurance quotes</td><td>Agent</td><td>Quotes only</td><td>Week 3</td></tr>
<tr><td>Annual report reminder</td><td>Calendar</td><td>$85 each June 1</td><td>Set now</td></tr></table></div>
<p>Reason written down: "LLC because I'll sign client contracts and hold their account logins. If something goes wrong, the claim is against the business, not my car or savings."</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box sold 120 balsam pillows at $28 in Maine in its first 3 months. The first two steps are done:</p>
<ol><li>Taxable sales: 120 × $28 = $3,360.</li><li>Sales tax collected: $3,360 × 5.5% = $184.80 for the quarter.</li><li>Average tax per month: ___</li><li>Filing frequency: ___</li></ol>
<details><summary>Check your answer</summary><p>$184.80 ÷ 3 = $61.60 a month. That's under $100 a month but over $50 a year, so Balsam Box files <b>twice a year</b>. The $184.80 belongs to the state: it shouldn't be spent.</p></details>`,
 exercise:{prompt:"Make the registration checklist for your practice business. Estimates are fine; you don't file anything yet. First write your structure choice and one sentence on why, using the word <i>liability</i>. Then fill in one line per item:<br>\n<i>Item: ___. Agency: ___. Cost: $___. Needed before first sale? Yes/No. Done by: ___.</i><br>\n<b>A strong answer has:</b> a structure choice whose reason is about liability, not ownership; at least 7 lines (name, formation, EIN, bank, sales tax decision, local license check, insurance, annual report); real Maine costs ($175, $85); and a clear yes or no on sales tax with the rate if yes.<br>\n<b>Real-world step:</b> when you're about to make your first real sale, file the LLC and get the EIN, then write the date here."},
 quiz:[
  {q:"Sam starts a dog-walking business alone. A friend says she can't form an LLC because she has no partner. What's true?", o:["She's right: LLCs need two owners","One person can own an LLC; its main job is liability protection","An LLC is only for big companies","An LLC lowers her taxes automatically"], a:1, why:"A single-member LLC is common. It protects personal assets; by default it doesn't change taxes."},
  {q:"Which step should come first?", o:["Open the business bank account","Get the EIN","Form the LLC","Register for sales tax"], a:2, why:"The bank needs the LLC papers and EIN, and the EIN is issued to the LLC."},
  {q:"A coffee cart sells $3,000 of drinks a month in Maine. What rate applies?", o:["5.5%","8%","9%","No tax"], a:1, why:"Prepared food is taxed at 8%."},
  {q:"Which habit weakens your LLC's protection most?", o:["Filing the annual report on time","Paying personal bills from the business account","Using an EIN","Having insurance"], a:1, why:"Mixing money blurs the wall between you and the business."}
 ],
 practice:[
  {"t":"num","q":"Harbor Coffee Cart sells $2,400 of prepared drinks in July. How much Maine sales tax does it owe for July?","a":192,"unit":"$","why":"$2,400 × 8% = $192."},
  {"t":"num","q":"What will Pine Coast Marketing pay Maine in state filing fees in its first two years if it forms the LLC in January and files one annual report?","a":260,"unit":"$","why":"$175 to form + $85 for one annual report = $260."},
  {"t":"order","q":"Put these setup steps in order.","items":["Check the name is available","File the Certificate of Formation","Get the EIN","Open the business bank account","Register for sales tax if needed"],"why":"Each step needs the one before it: the EIN goes to the LLC, and the bank needs both."},
  {"t":"spot","q":"Which step in this owner's plan breaks the LLC's protection?","steps":["Formed Balsam Box LLC in March","Got an EIN the same day","Paid for inventory with personal credit card and deposited sales in personal checking","Registered with Maine Revenue Services"],"a":2,"why":"Mixing business and personal money weakens the liability wall. Use the business account for all business money."},
  {"t":"write","kind":"explain","q":"A friend says, \"I don't need an LLC, I'm the only owner.\" Explain in 2 or 3 sentences what an LLC is really for.","starter":"An LLC is for ... It means that if ...","look":["Names liability protection as the main purpose","Says one person can own an LLC","Gives an example of what's protected (personal savings, car, home)","Mentions keeping business money separate for it to work"]}
 ],
 sources:[["IRS Publication 583: Starting a business and keeping records","https://irs.gov/publications/p583"],["SBA: choose a business structure","https://www.sba.gov/business-guide/launch-your-business/choose-business-structure"],["IRS: get an employer identification number (free)","https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number"],["Maine statute 31 §1680: LLC filing fees ($175 formation, $85 annual report, $50 late penalty)","https://mainelegislature.org/statutes/31/title31sec1680.html"],["Maine Secretary of State: LLC forms","https://www.maine.gov/sos/corporations-commissions/i-need-a-business-form/limited-liability-company-forms"],["Maine Revenue Services: sales tax rates and due dates (2026)","https://www11.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates"],["Maine Revenue Services: sales tax FAQ (who registers, how often to file)","https://www.maine.gov/revenue/faq/sales-use-service-provider-tax"]]},
"2.2": {title:"Startup costs and funding", mins:45, split:[5,10,30], exMins:30,
 skill:"Build a startup budget that covers one-time costs and the months before you break even, and pick the cheapest way to fund it.",
 core:`<p>Most businesses start small. In Census data summarized by the SBA, the majority of new businesses started with under $50,000, and about three in four used personal or family savings. Your goal isn't the biggest budget; it's the <b>smallest amount that gets you to break-even without running out of cash</b>.</p>
<h3>What a startup budget includes</h3>
<p>People list the things they'll buy and stop. That misses the biggest cost: the months when the business runs but doesn't cover its bills yet. A full budget has three parts:</p>
<ol><li><b>One-time costs:</b> equipment, formation fees, first inventory, deposits, a website.</li>
<li><b>Ramp-up losses:</b> each month before break-even, fixed costs minus what sales contribute.</li>
<li><b>A cushion:</b> at least one month of fixed costs, because things take longer than planned.</li></ol>
<p class="formula">Startup cash needed = one-time costs + ramp-up losses + cushion</p>
<p>This is your first look at a big idea from lesson 2.5: <b>profit and cash run on different clocks</b>. You can have a good business and still need money to get through the first months.</p>
<h3>Ways to fund it, cheapest first</h3>
<div class="scroll"><table class="t"><tr><th>Source</th><th>Cost to you</th><th>Watch out for</th></tr>
<tr><td>Customers: pre-sales, deposits, billing in advance</td><td>Free</td><td>You must deliver what they paid for</td></tr>
<tr><td>Your savings</td><td>What the money could have earned</td><td>Keep your personal emergency fund separate (Money course, lesson 1.4)</td></tr>
<tr><td>Friends and family</td><td>Usually low</td><td>Put the terms in writing: loan or ownership, repayment, what happens if it fails</td></tr>
<tr><td>SBA microloan</td><td>Usually 8% to 13% interest</td><td>Up to $50,000 (average about $13,000), up to 7 years; can't refinance old debt or buy real estate</td></tr>
<tr><td>Bank loan, including SBA 7(a)</td><td>Interest plus fees</td><td>Usually needs a track record and a personal guarantee</td></tr>
<tr><td>Credit cards</td><td>Often 20% or more if you carry a balance</td><td>Only for short gaps you can repay in weeks</td></tr>
<tr><td>Investors</td><td>Part of your ownership</td><td>Rarely fit a small local business</td></tr></table></div>
<p><b>Rule:</b> borrow only for things that produce cash, like equipment that lets you sell more. Use the Loan calculator to see a loan's monthly payment and total interest before you sign.</p>`,
 example:`<p><b>Worked example: Harbor Coffee Cart</b> (sample estimates for a used cart).</p>
<div class="scroll"><table class="t"><tr><th>One-time costs</th><th>$</th></tr>
<tr><td>Used cart</td><td>6,500</td></tr><tr><td>Espresso machine and grinder</td><td>2,000</td></tr><tr><td>LLC, licenses, first insurance payment</td><td>800</td></tr><tr><td>First inventory (beans, milk, cups)</td><td>600</td></tr><tr><td><b>Total one-time</b></td><td><b>9,900</b></td></tr></table></div>
<p>Each $5 drink contributes $3.55 after ingredients and card fees. Fixed costs are $1,200 a month. Planned cups: 250, 300, then 350 by month 3.</p>
${VIZ.bars({title:"Ramp-up: monthly result before break-even", sub:"Contribution (cups × $3.55) minus $1,200 fixed costs.", fmt:"$2", rows:[["Month 1: 250 cups",-312.5],["Month 2: 300 cups",-135],["Month 3: 350 cups",42.5]]})}
<p>Ramp-up losses = $312.50 + $135 = <b>$447.50</b>. Cushion = one month of fixed costs, <b>$1,200</b>. Startup cash needed = $9,900 + $447.50 + $1,200 = <b>$11,547.50</b>.</p>
<p>Funding: $4,000 savings plus a $7,500 SBA microloan at 10% for 5 years. The Loan calculator shows about $159 a month. That payment is a new fixed cost, so break-even rises to about 383 cups. The owner notes: "Plan for 400 cups a month by month 4."</p>
<h3>Your turn: finish this one</h3>
<p>Pine Coast Marketing: one-time costs are $600 (LLC $175, website $150, software setup $275). Each client contributes $576 a month; fixed costs are $1,900 a month. Clients: 1 in month 1, 2 in month 2, 3 in month 3, 4 in month 4.</p>
<ol><li>Month 1 result: 1 × $576 − $1,900 = −$1,324</li><li>Month 2 result: 2 × $576 − $1,900 = −$748</li><li>Month 3 result: ___</li><li>Ramp-up losses (add the negative months): ___</li><li>Startup cash needed with a one-month cushion: ___</li></ol>
<details><summary>Check your answer</summary><p>Month 3: 3 × $576 − $1,900 = −$172. Month 4 is +$404, so it's not a loss. Ramp-up losses = $1,324 + $748 + $172 = $2,244. Startup cash needed = $600 + $2,244 + $1,900 = <b>$4,744</b>. Most of it is the ramp, not the stuff.</p></details>`,
 exercise:{prompt:"Write the startup budget for your practice business. Estimates are fine; label each as a quote or a guess. Use the Profit and break-even tool for your contribution, and the Loan calculator if you'd borrow.<br>\n<i>One-time costs: ___ (list each). Contribution per sale: $___. Fixed costs: $___ a month. Sales by month until break-even: ___. Ramp-up losses: $___. Cushion: $___. Startup cash needed: $___. Funding: ___ from ___, ___ from ___.</i><br>\n<b>A strong answer has:</b> at least 4 one-time items, ramp-up losses worked month by month, a cushion of at least one month of fixed costs, a total that adds up, and funding from the cheapest sources first, with any loan's monthly payment added to fixed costs.<br>\n<b>Real-world step:</b> get one real quote for your biggest cost and replace your guess.", tool:"loan"},
 quiz:[
  {q:"Which is most often missing from a beginner's startup budget?", o:["Equipment","The losses in the months before break-even","The business name","A logo"], a:1, why:"Ramp-up months cost real cash even when the plan is good."},
  {q:"An owner needs $3,000 to cover a 3-week gap before a big customer pays. Best option?", o:["A 7-year loan","Selling part of the business","A short-term source repaid in weeks, or a deposit from the customer","Ignore it"], a:2, why:"Match the funding to the need: a short gap needs short money, and customer money is cheapest."},
  {q:"An SBA microloan can be used for:", o:["Buying a building","Paying off old credit card debt","Equipment and working capital","Anything at all"], a:2, why:"Microloans cover working capital, inventory, supplies, and equipment, not real estate or old debt."}
 ],
 practice:[
  {"t":"num","q":"Balsam Box: one-time costs $1,800; ramp-up losses $650; cushion $400. Startup cash needed?","a":2850,"unit":"$","why":"$1,800 + $650 + $400 = $2,850."},
  {"t":"num","q":"A cart's fixed costs are $1,200 a month and a $159 loan payment is added. Each drink contributes $3.55. Break-even drinks per month (round up)?","a":383,"unit":"drinks","why":"($1,200 + $159) ÷ $3.55 = 382.8, so 383."},
  {"t":"spot","q":"Which line in this startup budget is wrong?","steps":["One-time costs: $5,000","Ramp-up losses: $2,000","Cushion: one month of fixed costs, $1,500","Minus the $6,000 loan, so startup cash needed is $2,500"],"a":3,"why":"A loan is how you fund the need, not something that shrinks it. Startup cash needed is $8,500; the loan covers $6,000 of it."},
  {"t":"write","kind":"explain","q":"Why should a startup budget include the months before break-even, not just the things you buy?","starter":"Because in the first months ...","look":["Fixed costs keep coming before sales cover them","Those losses need real cash","Says profit and cash arrive at different times, or that a good business can still run short","Mentions a cushion because ramps run slow"]}
 ],
 sources:[["SBA: calculate your startup costs","https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs"],["SBA: microloans (up to $50,000, average about $13,000)","https://www.sba.gov/loans/microloans/"],["SBA Office of Advocacy: capital access fact sheet (2015 Census data)","https://advocacy.sba.gov/wp-content/uploads/2019/06/Capital_Access_Fact_Sheet_FINAL.pdf"]]},
"2.3": {title:"Pricing and break-even", mins:40, split:[4,10,25], exMins:25,
 skill:"Set a price with three methods, calculate break-even, and see what a discount really costs.",
 core:`<p>Price is the strongest lever you have. A small change in price moves profit far more than the same change in costs, because every extra dollar of price is pure contribution.</p>
<h3>Three ways to set a price</h3>
<div class="scroll"><table class="t"><tr><th>Method</th><th>How</th><th>What it tells you</th></tr>
<tr><td>Cost-plus</td><td>Cost ÷ (1 − target margin)</td><td>Your <b>floor</b>. Never price below it.</td></tr>
<tr><td>Competitor</td><td>What buyers pay for the nearest alternative</td><td>The <b>anchor</b> buyers compare you to</td></tr>
<tr><td>Value</td><td>A share (often 10% to 20%) of what the result is worth to the buyer</td><td>Your <b>ceiling</b> when you can prove the result</td></tr></table></div>
<p><b>Rule:</b> start near the top of the range buyers still say yes to, then test with real offers. It's easier to discount than to raise prices on people who already know you.</p>
<p><b>Rules of thumb by type</b> (starting points, not laws): product makers often set wholesale near 2 × cost and retail near 2 × wholesale; cafes often aim for ingredient costs around a quarter to a third of the menu price; services price by the result and the hours it takes.</p>
<h3>Break-even, again</h3>
<p class="formula">Break-even units = fixed costs ÷ (price − variable cost per unit)</p>
<h3>What a discount really costs</h3>
<p>A discount comes straight out of contribution. To earn the same contribution after a discount, you must sell more:</p>
<p class="formula">Sales needed after discount = old contribution per unit ÷ new contribution per unit × old sales</p>`,
 example:`<p><b>Worked example: Balsam Box pillow.</b> Materials $6.00, packaging $1.50, shipping supplies $2.00: <b>$9.50</b> variable cost. Marketplace and card fees are about 10% of price. Fixed costs: $400 a month.</p>
<ul><li>Cost-plus floor at a 60% margin: $9.50 ÷ 0.40 = $23.75.</li><li>Competitors: $24 to $34 for similar pillows.</li><li>Price chosen: <b>$28</b>.</li><li>Contribution: $28 − $9.50 − $2.80 fees = <b>$15.70</b>.</li><li>Break-even: $400 ÷ $15.70 = 25.5, so <b>26 pillows a month</b>.</li></ul>
${VIZ.bars({title:"Pillows needed to earn $628 of contribution", sub:"$628 is what 40 pillows earn at full price. A 20% discount cuts each pillow's contribution from $15.70 to $10.66.", fmt:"n", rows:[["At $28 (full price)",40],["At $22.40 (20% off)",59,"48% more pillows"]]})}
<p>At $22.40 each pillow contributes $22.40 − $9.50 − $2.24 = $10.66. To earn what 40 full-price pillows earn ($628), Balsam Box must sell $628 ÷ $10.66 = 58.9, so <b>59 pillows: 48% more work</b> for the same money.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart: a drink sells for $5.00. Ingredients and cup cost $1.30. Card fees average 3% of price. Fixed costs are $1,200 a month.</p>
<ol><li>Card fee per drink: $5.00 × 3% = $0.15</li><li>Contribution per drink: ___</li><li>Break-even drinks per month: ___</li></ol>
<details><summary>Check your answer</summary><p>Contribution = $5.00 − $1.30 − $0.15 = $3.55. Break-even = $1,200 ÷ $3.55 = 338.03, so <b>339 drinks</b> (always round up). At about 22 working days, that's roughly 16 drinks a day.</p></details>`,
 exercise:{prompt:"Build the pricing sheet for your practice business's main offer with the Pricing tool and the Profit and break-even tool. Estimates are fine.<br>\n<i>Variable cost per sale: $___. Cost-plus floor: $___. Competitor range: $___ to $___ (name 2 competitors). Value to the buyer: $___ because ___. My price: $___. Contribution: $___. Break-even: ___ a month. A 10% discount would need ___ sales to earn the same.</i><br>\n<b>A strong answer has:</b> all three methods with real numbers, a price between the floor and the value ceiling with one sentence on why, break-even rounded up, and the discount math done.<br>\n<b>Real-world step:</b> quote your price to 3 real prospects and write down exactly what each said.", tool:"pricing"},
 quiz:[
  {q:"A product costs $12 to make and you want a 60% gross margin. What's the cost-plus price?", o:["$19.20","$20","$30","$7.20"], a:2, why:"$12 ÷ (1 − 0.60) = $12 ÷ 0.40 = $30."},
  {q:"Which method gives your price ceiling?", o:["Cost-plus","Competitor","Value to the buyer","Whatever feels right"], a:2, why:"Buyers rarely pay more than a share of what the result is worth to them."},
  {q:"Contribution falls from $20 to $15 after a discount. To earn the same, sales must rise by about:", o:["5%","25%","33%","50%"], a:2, why:"$20 ÷ $15 = 1.33, so a third more sales."}
 ],
 practice:[
  {"t":"num","q":"Fixed costs $900 a month. Price $45, variable cost $18. Break-even units per month (round up)?","a":34,"unit":"units","why":"$900 ÷ ($45 − $18) = $900 ÷ $27 = 33.3, so 34."},
  {"t":"num","q":"A $40 item has $16 variable cost. With a 25% discount, how many sales equal the contribution of 100 full-price sales? (Round up.)","a":172,"tol":1,"unit":"sales","why":"Old contribution: $40 − $16 = $24. New price $30, so contribution is $14. 100 × $24 ÷ $14 = 171.4, so 172 sales: 72% more work for the same money."},
  {"t":"spot","q":"Which step in this pricing plan is the mistake?","steps":["Cost per candle is $7","Competitors sell similar candles for $22 to $30","Set price at $9 so it sells fast","Contribution covers fixed costs at 50 candles a month"],"a":2,"why":"$9 is barely above cost and far below the market. It needs huge volume and signals low quality. Price inside the $22 to $30 band."},
  {"t":"write","kind":"scenario","q":"A prospect says your price is too high. Name two things to check before you lower it.","starter":"Before I lower the price, I'll check ...","look":["Whether this buyer is the right customer (budget, need)","Whether they understand the value or result","What a discount does to contribution and break-even","Whether other prospects said yes at this price"]}
 ],
 sources:[["SBA: break-even point","https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs/break-even-point"],["SBA: calculate your startup costs","https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs"]]},
"2.4": {title:"Getting paid and keeping books", mins:50, split:[6,12,30], exMins:30,
 skill:"Send invoices that get paid on time, choose payment methods by their real cost, and keep books that map straight onto your tax return.",
 core:`<h3>Getting paid</h3>
<p>A sale isn't finished until the money is in your account. Most late payments come from unclear invoices and loose terms, not from bad customers.</p>
<p><b>Every invoice needs:</b> your business name and contact, the customer's name, an invoice number, the date, what you delivered, the amount, the due date, and how to pay.</p>
<p><b>Terms that help a small business:</b> "Due on receipt" or "Net 15" (due in 15 days) instead of Net 30. Ask for a deposit (often 25% to 50%) before custom work. For monthly services, bill at the start of the month and use autopay.</p>
<h3>What each way of getting paid costs</h3>
<div class="scroll"><table class="t"><tr><th>Method</th><th>Typical fee (Square, 2026)</th><th>On an $800 invoice</th><th>On a $5 coffee</th></tr>
<tr><td>Card tapped in person</td><td>2.6% + 15¢</td><td>$20.95</td><td>$0.28</td></tr>
<tr><td>Card paid online or on an invoice</td><td>3.3% + 30¢</td><td>$26.70</td><td>n/a</td></tr>
<tr><td>Card number typed in by hand</td><td>3.5% + 15¢</td><td>$28.15</td><td>n/a</td></tr>
<tr><td>Bank transfer (ACH) on an invoice</td><td>About 1%</td><td>$8.00</td><td>n/a</td></tr>
<tr><td>Cash or check</td><td>$0, but takes time to deposit and track</td><td>$0</td><td>$0</td></tr></table></div>
<p>Notice the 15¢ fixed part. On a $5 coffee it's a big share of the price, so small-ticket businesses feel card fees more.</p>
<h3>Keeping books</h3>
<p><b>Bookkeeping</b> means recording every dollar in and out, sorted into categories, so you know your profit and can file taxes. A new small business usually uses the <b>cash method</b>: record income when you receive it and expenses when you pay them.</p>
<p><b>The big shortcut:</b> name your categories after the lines on IRS Schedule C. Then your tax return is almost done by itself.</p>
<div class="scroll"><table class="t"><tr><th>Your category</th><th>Schedule C line</th></tr>
<tr><td>Sales</td><td>Line 1, gross receipts</td></tr>
<tr><td>Inventory and ingredients you sell</td><td>Line 4, cost of goods sold</td></tr>
<tr><td>Ads and marketing</td><td>Line 8, advertising</td></tr>
<tr><td>Card and marketplace fees</td><td>Line 10, commissions and fees</td></tr>
<tr><td>Contractors</td><td>Line 11, contract labor</td></tr>
<tr><td>Insurance</td><td>Line 15</td></tr>
<tr><td>Loan interest (not the principal)</td><td>Line 16b</td></tr>
<tr><td>Software and office costs</td><td>Line 18, office expense</td></tr>
<tr><td>Licenses, permits, business taxes</td><td>Line 23, taxes and licenses</td></tr>
<tr><td>Supplies used up in the work</td><td>Line 22, supplies</td></tr>
<tr><td>Phone, internet, propane, power</td><td>Line 25, utilities</td></tr></table></div>
<p><b>Three things that are not expenses:</b> money you pay yourself (an <b>owner's draw</b>), the principal part of a loan payment, and sales tax you collected. Sales tax belongs to Maine: move it to a separate savings account when it comes in.</p>
<h3>The routine</h3>
${VIZ.timeline({title:"A bookkeeping routine that takes under an hour a week", items:[{w:"Daily", t:"Snap receipts", d:"Photo every receipt into your bookkeeping app or a folder"},{w:"Weekly, 15 minutes", t:"Sort transactions", d:"Give every bank and card line a category"},{w:"Weekly", t:"Chase invoices", d:"Anything past due gets a polite reminder"},{w:"Monthly", t:"Reconcile", d:"Your books' ending balance must match the bank statement to the penny", hot:1},{w:"Monthly", t:"Set aside taxes", d:"Move sales tax and an income-tax share to savings (lesson 2.7)"}]})}
<p><b>How long to keep records</b> (IRS Pub 583): in general, <b>3 years</b> after you file. Keep them <b>6 years</b> if you left out more than 25% of your income, and <b>7 years</b> if you claimed a bad debt or worthless stock. Keep payroll tax records <b>4 years</b>. Keep records for things you own, like equipment, until 3 years after you sell them.</p>`,
 example:`<p><b>Worked example: Harbor Coffee Cart's July, sorted to Schedule C.</b></p>
<div class="scroll"><table class="t"><tr><th>Transaction</th><th>$</th><th>Where it goes</th></tr>
<tr><td>Drink sales (960 drinks)</td><td>4,800</td><td>Line 1, gross receipts</td></tr>
<tr><td>Sales tax collected (8%)</td><td>384</td><td>Not income: owed to Maine, moved to savings</td></tr>
<tr><td>Beans, milk, cups</td><td>1,250</td><td>Line 4, cost of goods sold</td></tr>
<tr><td>Card fees (about half pay cash)</td><td>144</td><td>Line 10, commissions and fees</td></tr>
<tr><td>Town vendor permit</td><td>150</td><td>Line 23, taxes and licenses</td></tr>
<tr><td>Insurance</td><td>80</td><td>Line 15, insurance</td></tr>
<tr><td>Propane</td><td>60</td><td>Line 25, utilities</td></tr>
<tr><td>Loan payment $159: interest part</td><td>62.50</td><td>Line 16b, interest</td></tr>
<tr><td>Loan payment $159: principal part</td><td>96.50</td><td>Not an expense: it lowers the loan balance</td></tr>
<tr><td>Owner's draw</td><td>1,200</td><td>Not an expense: owner's equity</td></tr></table></div>
<p>July profit = $4,800 − $1,250 − $144 − $150 − $80 − $60 − $62.50 = <b>$3,053.50</b>. Cash left the account for the draw and the principal too, which is why the bank balance grew by less than the profit. The $384 of sales tax averages over $100 a month, so the cart files <b>quarterly</b>.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's November. Three lines are sorted. Sort the rest and find the profit.</p>
<ol><li>Pillow sales $2,800 → line 1</li><li>Fabric and filling for pillows sold $950 → line 4</li><li>Marketplace fees $280 → line 10</li><li>Craft fair booth $250 → ___</li><li>Shipping labels to customers $310 → ___</li><li>$500 transfer to the owner's personal account → ___</li><li>Profit: ___</li></ol>
<details><summary>Check your answer</summary><p>Booth fee: line 20b (rent of other business property) or line 27a (other expenses); either works if you're consistent. Shipping to customers: line 27a (other) or part of cost of goods sold, again pick one and stick with it. The $500 is an owner's draw, not an expense. Profit = $2,800 − $950 − $280 − $250 − $310 = <b>$1,010</b>.</p></details>`,
 exercise:{prompt:"Set up the books and the getting-paid plan for your practice business. Estimates are fine.<br>\n<i>Payment terms: ___. Deposit: ___%. Main way customers pay: ___, fee on a typical sale: $___. Chart of accounts (at least 8 categories, each with its Schedule C line): ___. Where sales tax money goes: ___. Weekly bookkeeping time and day: ___. Records kept in: ___, for ___ years.</i><br>\n<b>A strong answer has:</b> terms of Net 15 or shorter (or a deposit); the real fee worked out for your typical sale; at least 8 categories each tied to a Schedule C line; owner's draw, loan principal, and sales tax marked as not expenses; and a named weekly time.<br>\n<b>Real-world step:</b> after your first full month, reconcile your books to the bank statement and write the difference here (it should be $0)."},
 quiz:[
  {q:"Which of these is a business expense on Schedule C?", o:["Owner's draw","The principal part of a loan payment","Card processing fees","Sales tax you collected"], a:2, why:"Fees are a cost of doing business (line 10). The other three aren't expenses."},
  {q:"A client pays an $800 invoice. Which method costs you least?", o:["Card on the invoice","Card typed in by hand","Bank transfer (ACH)","They all cost the same"], a:2, why:"About $8 by ACH versus $26.70 to $28.15 by card."},
  {q:"You filed your return without problems. Generally, how long should you keep the records behind it?", o:["1 year","3 years","Forever","Until you close the business"], a:1, why:"3 years in general; longer in the special cases in IRS Pub 583."},
  {q:"Reconciling means:", o:["Sending invoices","Checking that your books match the bank statement","Paying taxes","Choosing a bank"], a:1, why:"Monthly, to the penny."}
 ],
 practice:[
  {"t":"num","q":"A customer pays a $1,200 invoice with a card online at 3.3% + 30¢. What's the fee?","a":39.9,"tol":0.01,"unit":"$","why":"$1,200 × 3.3% = $39.60, plus $0.30 = $39.90."},
  {"t":"num","q":"July sales $3,000; cost of goods sold $900; fees $90; owner's draw $1,000; insurance $60. What's July's profit?","a":1950,"unit":"$","why":"$3,000 − $900 − $90 − $60 = $1,950. The draw isn't an expense."},
  {"t":"spot","q":"Which bookkeeping entry is wrong?","steps":["Card fees $95 → line 10","Software $40 → line 18","Sales tax collected $220 → added to sales on line 1 and spent","Insurance $75 → line 15"],"a":2,"why":"Sales tax you collect belongs to Maine. Keep it in a separate account and send it with your return."},
  {"t":"order","q":"Put the monthly close steps in order.","items":["Sort every transaction into a category","Attach any missing receipts","Reconcile to the bank statement","Read the month's profit","Move sales tax and a tax share to savings"],"why":"You can't trust the profit until the books are sorted and match the bank."},
  {"t":"write","kind":"mistake","q":"A new owner says, \"My bank balance went up $2,000 this month, so that's my profit.\" What's wrong with that?","starter":"That's not quite right, because ...","look":["Bank balance and profit aren't the same","Owner's draws, loan principal, or sales tax move cash without being expenses or income","Customers' late payments or prepaid bills shift timing","Profit comes from the books, not the balance"]}
 ],
 sources:[["IRS Publication 583: Starting a business and keeping records (record retention)","https://irs.gov/publications/p583"],["IRS: How long should I keep records?","https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records"],["IRS Schedule C (Form 1040) and instructions","https://www.irs.gov/forms-pubs/about-schedule-c-form-1040"],["Square: payment processing fees (2026)","https://squareup.com/us/en/payments/pricing"],["Maine Revenue Services: sales tax filing frequency","https://www.maine.gov/revenue/faq/sales-use-service-provider-tax"]]},
"2.5": {title:"The 13-week cash forecast", mins:55, split:[6,10,40], exMins:40,
 skill:"Build a 13-week cash forecast, find the lowest week before it happens, and fix it with timing, not panic.",
 core:`<div class="card lime"><p><b>Clear up a common mix-up first.</b> Profit and cash are not the same thing, and the difference is <b>timing</b>. Profit counts a sale when you make it. Cash counts it when the money lands. You can buy inventory in October, sell it in December, and get paid in January. All quarter the business is profitable, and in November the bank account can still hit zero.</p></div>
<p>That's why so many profitable small businesses still close: they run out of cash. A <b>13-week cash forecast</b> shows every dollar you expect in and out, week by week, for the next quarter. Thirteen weeks is long enough to see trouble coming and short enough to forecast honestly.</p>
<h3>How to build one</h3>
<ol><li><b>Start</b> with the real bank balance today.</li>
<li><b>Cash in:</b> list each payment by the week you expect it to <i>arrive</i>, not the week you send the invoice.</li>
<li><b>Cash out:</b> list every payment by the week it leaves: suppliers, rent, software, insurance, loan payments, sales tax, estimated taxes, and your <b>owner's pay</b>.</li>
<li><b>Ending cash</b> = starting cash + cash in − cash out. It becomes next week's starting cash.</li>
<li><b>Find the lowest week.</b> That's the week to plan for, not the average.</li>
<li><b>Every Monday</b>, replace last week's forecast with what really happened and add a new week 13.</li></ol>
<h3>Pay yourself on purpose</h3>
<p>Put owner's pay on the forecast as a fixed line, even if it's small at first. If the business only works when you pay yourself nothing, you don't know yet whether it works. A common habit: pay yourself a set amount twice a month, and set aside tax money in the same week.</p>
<h3>Your cash floor</h3>
<p>Pick a <b>floor</b>, the lowest balance you'll allow, and treat any week below it as a problem to fix now. One month of fixed costs is a common starting floor.</p>
<h3>Ways to fix a low week</h3>
${VIZ.tree({q:"The forecast dips below your floor in week 7. What can you move?", br:[{w:"Bring cash in sooner", t:"Deposits, billing in advance, shorter terms, pre-orders", d:"The cheapest fix", tone:"good"},{w:"Send cash out later", t:"Ask suppliers for net 30, split a big order, move a purchase", d:"Free if the supplier agrees", tone:"good"},{w:"Cover the gap", t:"Savings or a small line of credit, repaid within weeks", d:"Costs interest; use last", tone:"wait"}]})}`,
 example:`<p><b>Worked example: Balsam Box's holiday quarter.</b> Starting cash $2,000. Pillows sell for $28; after 10% fees, $25.20 arrives the week after each sale. Fixed costs are $100 a week. Sales grow from 10 a week to 50 a week in December. The owner plans three inventory buys at $9.50 a pillow: $1,500 in week 1, $1,350 in week 3, and $1,425 in week 7, plus a $250 fair booth in week 9.</p>
${VIZ.line({title:"Balsam Box: ending cash by week", sub:"Same sales, same profit. Only the timing of inventory buys changes.", h:220, x:{t:"Week", fmt:"n"}, y:{fmt:"$", tick:"$k"}, endLabels:true,
 series:[{n:"Big early buys", pts:[[1,400],[2,552],[3,-646],[4,-494],[5,-342],[6,188],[7,-707],[8,-177],[9,103],[10,1263],[11,2423],[12,3583],[13,4743]]},{n:"Smaller buys", dash:true, pts:[[1,950],[2,1102],[3,1254],[4,456],[5,608],[6,1138],[7,243],[8,773],[9,1053],[10,2213],[11,3373],[12,4533],[13,5693]]}], refs:[{y:0, t:"$0"}]})}
<p>The quarter is profitable: 350 pillows contribute $5,495, minus $1,300 fixed and $250 for the booth, for <b>$3,945 profit</b>. Yet with big early buys, cash goes <b>below zero in weeks 3, 4, 5, 7, and 8</b>. The lowest point is <b>−$707 in week 7</b>. A card would bounce.</p>
<p><b>The fix is timing.</b> Buying in smaller batches ($950 in weeks 1 and 4, $1,425 in week 7) never drops below $243. Nothing about the product, price, or profit changed.</p>
<p><b>Why profit ($3,945) and the cash gain ($2,743 in the first plan) differ:</b> 100 pillows ($950) sit unsold in inventory, and $252 from week 13's sales hasn't arrived yet. $950 + $252 = $1,202, exactly the gap.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart, November, starting cash $1,800. Sales slow as the weather turns.</p>
<div class="scroll"><table class="t"><tr><th>Week</th><th>Cash in</th><th>Cash out</th><th>Ending cash</th></tr>
<tr><td>1</td><td>$1,400</td><td>$700</td><td>$2,500</td></tr>
<tr><td>2</td><td>$1,300</td><td>$1,670 (includes $950 annual insurance)</td><td>$2,130</td></tr>
<tr><td>3</td><td>$900</td><td>$710</td><td>$2,320</td></tr>
<tr><td>4</td><td>$800</td><td>$740</td><td>___</td></tr></table></div>
<p>What's week 4's ending cash, which week is lowest, and with a floor of $1,200 (one month of fixed costs), is the cart safe?</p>
<details><summary>Check your answer</summary><p>Week 4: $2,320 + $800 − $740 = <b>$2,380</b>. The lowest week is <b>week 2 ($2,130)</b>, because of the yearly insurance bill. All four weeks stay above the $1,200 floor. But cash in fell from $1,400 to $800: keep the forecast going into winter, when a cart may earn far less.</p></details>`,
 exercise:{prompt:"Build your first 13-week cash forecast for your practice business in the 13-week cash forecast tool. Estimates are fine; start from today's date.<br>\n<i>Starting cash: $___. Biggest cash-in weeks: ___. Biggest cash-out weeks and why: ___. Owner's pay: $___ every ___. Floor: $___. Lowest week: week ___, $___. If it's below the floor, my fix: ___.</i><br>\n<b>A strong answer has:</b> payments placed in the week they arrive (not the invoice week), owner's pay and tax set-asides as lines, yearly bills like insurance in their real week, a floor with a reason, and a specific fix for any week below it.<br>\n<b>Real-world step:</b> for 4 Mondays in a row, write last week's forecast next to what really happened and note the biggest miss.", tool:"cash"},
 quiz:[
  {q:"A business made a profit this quarter but its bank balance dropped. The most likely reason:", o:["The books are wrong","Cash went out before customers paid (timing)","Profit was fake","Taxes are always due quarterly"], a:1, why:"Inventory, prepaid bills, and slow payers move cash earlier or later than profit."},
  {q:"Which week should you plan around?", o:["The average week","The best week","The lowest week","Week 13"], a:2, why:"You run out of cash in one bad week, not on average."},
  {q:"Cheapest fix for a short cash dip:", o:["A long-term loan","Bring cash in sooner with deposits or shorter terms","Stop paying sales tax","Cut prices"], a:1, why:"Customer money costs nothing. Never use sales tax money."},
  {q:"An invoice sent in week 2 with Net 30 terms goes in which week?", o:["Week 2","About week 6","Week 13","It doesn't go in the forecast"], a:1, why:"Cash forecasts use the week money arrives: about 4 weeks later."}
 ],
 practice:[
  {"t":"num","q":"Starting cash $3,000. Week 1: $1,200 in, $2,100 out. Week 2: $500 in, $1,900 out. Ending cash after week 2?","a":700,"unit":"$","why":"$3,000 + $1,200 − $2,100 = $2,100. Then $2,100 + $500 − $1,900 = $700."},
  {"t":"num","q":"A quarter's profit is $4,000. $1,500 of products sit unsold, and customers still owe $700. About how much did cash rise? (Assume no draws, loans, or other timing.)","a":1800,"unit":"$","why":"$4,000 − $1,500 − $700 = $1,800. Cash spent on unsold stock and sales not yet paid explain the gap."},
  {"t":"spot","q":"Which line in this forecast is placed wrong?","steps":["Starting cash: today's bank balance","Client invoice sent week 1, Net 30: cash in week 1","Annual insurance: cash out in the week it's due","Owner's pay: $500 on weeks 2, 4, 6, and so on"],"a":1,"why":"A Net 30 invoice sent in week 1 arrives around week 5. Forecast it when the money lands."},
  {"t":"write","kind":"explain","q":"Explain to a friend why a profitable business can run out of cash.","starter":"Profit and cash happen at different times because ...","look":["Uses the word timing, or says profit and cash are counted at different times","Gives an example (inventory bought early, customers paying late, a yearly bill)","Says the fix is planning the lowest week or changing timing","Mentions a forecast or a cash floor"]}
 ],
 sources:[["SBA: manage your finances (cash flow)","https://www.sba.gov/business-guide/manage-your-business/manage-your-finances"],["IRS Publication 538: accounting periods and methods (cash vs accrual)","https://www.irs.gov/publications/p538"],["New Hampshire SBDC: 13-week cash flow template","https://www.nhsbdc.org/resource/cash-flow-template-13-week"]]},
"2.6": {title:"Your first 10 customers", mins:45, split:[5,12,30], exMins:30,
 skill:"Pick one channel that fits your business, run enough attempts to find out if it works, and keep a sales log that shows your real conversion rates.",
 core:`<p>Your first 10 customers almost never come from a website or ads. They come from <b>you, going to where buyers already are</b>, many times. The goal of this stage isn't scale; it's proof that strangers will pay, plus your real numbers for how many attempts it takes.</p>
<h3>Where the first customers come from</h3>
<div class="scroll"><table class="t"><tr><th>Business type</th><th>Best first channels</th></tr>
<tr><td>Service to businesses (Pine Coast Marketing)</td><td>Direct outreach to a short list, referrals from the people you interviewed, local business groups, partners who serve the same owners</td></tr>
<tr><td>Product sold online (Balsam Box)</td><td>Craft fairs and markets (fast feedback), one online marketplace, local shops that buy wholesale, gift buyers before holidays</td></tr>
<tr><td>Local consumer (Harbor Coffee Cart)</td><td>Location (foot traffic), events, partnering with a business that has crowds, a reason to come back like a punch card</td></tr></table></div>
<h3>Run it as a numbers test</h3>
<p>Every channel is a <b>funnel</b>: people drop out at each step. Count each step in a <b>sales log</b>, a simple list of every attempt and what happened.</p>
<p class="formula">Attempts needed = customers wanted ÷ (attempt-to-customer rate)</p>
<p>Use your own numbers as soon as you have 30 or more attempts. Until then, treat any rate as a guess.</p>
<h3>Rules that keep you legal</h3>
<ul><li><b>Business email:</b> under the CAN-SPAM Act, use honest subject lines, include your physical address, and honor opt-outs within 10 business days.</li>
<li><b>Texts:</b> marketing texts need permission first (TCPA; see lesson 2.8).</li>
<li><b>Reviews:</b> never write, buy, or fake reviews. The FTC's 2024 rule bans fake ones, including AI-written ones.</li></ul>
<h3>What counts</h3>
<p>For the Level 2 proof, a customer is a stranger who paid full price or a clearly stated discount. Friends and family are welcome, but they don't prove the market.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's first 100 attempts.</b> List: 100 local contractors and shops with weak online reviews. Channel: a short personal email, then a phone call 3 days later.</p>
${VIZ.funnel({title:"Pine Coast Marketing: first 100 attempts", stages:[["Contacted",100],["Replied or answered",22],["Had a 20-minute call",9],["Got a proposal",5],["Paid",3]]})}
<p>Attempt-to-customer rate = 3 ÷ 100 = <b>3%</b>. To reach 10 customers: 10 ÷ 0.03 = 333.3, so about <b>334 attempts</b>, or <b>234 more</b>. At 25 a week, that's about 10 weeks. The weakest step is reply to call (22 to 9), so the owner tests a new first line: a free 5-point review audit of their Google profile.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box at a holiday craft fair. About 600 people pass the booth. 15% stop. Of those who stop, 25% buy.</p>
<ol><li>People who stop: 600 × 15% = 90</li><li>Buyers: ___</li><li>Pass-to-buyer rate: ___</li><li>If the owner wants 60 buyers at the next fair, which change matters more: twice the foot traffic, or getting 40% of those who stop to buy? ___</li></ol>
<details><summary>Check your answer</summary><p>Buyers: 90 × 25% = 22.5, about <b>22</b>. Rate: 22.5 ÷ 600 = <b>3.75%</b>. Twice the foot traffic: 1,200 × 15% × 25% = 45. A 40% buy rate: 600 × 15% × 40% = 36. Neither reaches 60 alone, but doubling traffic does more. Doing both: 1,200 × 15% × 40% = <b>72</b>.</p></details>`,
 exercise:{prompt:"Write the plan for your first 10 customers and start the sales log. Estimates are fine until you have real attempts.<br>\n<i>Who exactly: ___. Channel: ___. First message or offer, in one sentence: ___. Steps in my funnel: ___. Guessed rate at each step: ___. Attempts needed for 10 customers: ___. Attempts per week: ___. Weeks needed: ___.</i><br>\nThen add your first sales log lines: <i>Date, who, channel, step reached, next action.</i><br>\n<b>A strong answer has:</b> one specific buyer group (not \"small businesses\"), one main channel, a funnel with at least 4 steps, the attempts math worked out, a weekly number you can keep, and at least 10 real log lines.<br>\n<b>Real-world step:</b> make 100 attempts, then replace every guessed rate with your real one and write your first stranger customer's name and date here."},
 quiz:[
  {q:"Which is the best first channel for a new local coffee cart?", o:["National ads","A spot with foot traffic and a reason to come back","A podcast","A long website"], a:1, why:"Local consumer businesses live on location and repeat visits."},
  {q:"After 100 attempts you have 2 customers. How many attempts for 10?", o:["200","500","1,000","50"], a:1, why:"10 ÷ 0.02 = 500."},
  {q:"Which email practice breaks the CAN-SPAM Act?", o:["Including your address","A misleading subject line","Honoring an unsubscribe","Saying who you are"], a:1, why:"Subject lines must be honest."},
  {q:"Your funnel shows 40 calls but only 2 proposals. What do you work on?", o:["More cold emails","The call: who you're talking to and what you offer","A new logo","Lower prices for everyone"], a:1, why:"Fix the weakest step first."}
 ],
 practice:[
  {"t":"num","q":"Funnel: 200 contacted, 30 replied, 12 calls, 4 customers. What's the attempt-to-customer rate, in percent?","a":2,"unit":"%","why":"4 ÷ 200 = 2%."},
  {"t":"num","q":"Your rate is 4%. You can make 30 attempts a week. How many weeks to get 10 customers? (Round up.)","a":9,"unit":"weeks","why":"10 ÷ 0.04 = 250 attempts. 250 ÷ 30 = 8.3, so 9 weeks."},
  {"t":"order","q":"Put the steps of a first-customer test in order.","items":["Pick one specific buyer group","Choose one channel where they already are","Write the first message or offer","Make attempts and log every one","Find the weakest step and change one thing"],"why":"Narrow first, then measure, then fix the weakest step."},
  {"t":"spot","q":"Which plan step is the mistake?","steps":["Target: owners of Portland-area auto repair shops","Channel: personal email, then a call","Count my mom's bakery and two friends as 3 of the 10 customers","Log every attempt in a spreadsheet"],"a":2,"why":"Friends and family don't prove strangers will pay. They're welcome, but they don't count toward the 10."},
  {"t":"write","kind":"scenario","q":"After 60 attempts you have 0 customers but 15 replies. What would you change, and what would you keep?","starter":"I'd keep ... and change ...","look":["Keeps the channel or list, because replies show interest","Looks at the step after the reply (call, offer, price)","Changes one thing at a time","Sets a number of attempts before judging again"]}
 ],
 sources:[["FTC: CAN-SPAM Act compliance guide for business","https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business"],["FTC: final rule banning fake reviews and testimonials (2024)","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"],["SBA: marketing and sales","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"]]},
"2.7": {title:"Taxes for a new owner", mins:45, split:[5,12,30], exMins:30,
 skill:"Estimate your self-employment and income tax, set aside the right share, and know every federal and Maine tax deadline in your first year.",
 core:`<p><b>This lesson is education, not tax advice.</b> A tax pro or the Maine SBDC can check your numbers.</p>
<h3>How your business is taxed</h3>
<p>A one-owner LLC or sole proprietorship doesn't pay its own income tax. Its profit lands on <b>your</b> return through two forms:</p>
${VIZ.flow({title:"From your books to your tax bill", steps:[{t:"Schedule C", d:"Sales minus expenses = net profit"},{t:"Schedule SE", d:"Self-employment tax on that profit"},{t:"Form 1040", d:"Income tax on all your income, minus half the SE tax"},{t:"Maine Form 1040ME", d:"Maine income tax on the same income"}]})}
<h3>Self-employment tax</h3>
<p>Employees split Social Security and Medicare tax with their employer. You're both, so you pay both halves: <b>15.3%</b> (12.4% Social Security plus 2.9% Medicare). It's figured on <b>92.35%</b> of your net profit, and only if that profit is <b>$400 or more</b>. You then deduct half of it on your income tax.</p>
<p class="formula">SE tax = net profit × 92.35% × 15.3%</p>
<p>That's Schedule SE, line 4a (profit × 92.35%), then lines 10 and 11 (12.4% and 2.9%), then line 12 (the tax). Line 13 is the half you deduct.</p>
<h3>Paying during the year</h3>
<p>Nobody takes tax out of your business income, so you pay it yourself in four <b>estimated tax</b> payments: federal with Form 1040-ES, Maine with Form 1040ES-ME. They're due <b>April 15, June 15, September 15, and January 15</b> of the next year (moved to the next business day if it's a weekend or holiday). If you still owe $1,000 or more when you file, you may owe a penalty. You avoid it by paying at least 90% of this year's tax, or 100% of last year's. (Make that 110% if last year's income was over $150,000.)</p>
<p><b>If you also have a job:</b> you can raise the tax taken from your paycheck (a new Form W-4) instead of, or as well as, making estimated payments.</p>
<p><b>Set-aside rule of thumb:</b> move <b>25% to 30% of profit</b> to a tax savings account every month. It's a starting guess: SE tax alone takes about 14% of profit.</p>
<h3>Deductions to track from day one</h3>
<ul><li><b>Business miles:</b> the 2026 standard rate started at 72.5 cents a mile. Keep a log: date, where, why, miles. Check irs.gov for the current rate.</li>
<li><b>Home office:</b> if a space is used only and regularly for business, the simple method is $5 a square foot, up to 300 square feet ($1,500).</li>
<li>Everything on your Schedule C lines from lesson 2.4.</li></ul>
<h3>Other first-year tax jobs</h3>
<div class="scroll"><table class="t"><tr><th>Job</th><th>When</th></tr>
<tr><td>Maine sales tax returns, if registered</td><td>By the 15th after each period (monthly, quarterly, twice a year, or yearly)</td></tr>
<tr><td>Get a Form W-9 from each contractor</td><td>Before the first payment</td></tr>
<tr><td>Form 1099-NEC to each contractor paid $2,000 or more in 2026</td><td>By January 31 (February 1 in 2027)</td></tr>
<tr><td>Form 1099-K from your card processor</td><td>You may get one if you had over $20,000 and 200 payments; report all income either way</td></tr>
<tr><td>Maine LLC annual report</td><td>June 1, $85</td></tr></table></div>`,
 example:`<p><b>Worked example: Pine Coast Marketing's first-year tax estimate.</b> Expected Schedule C net profit: <b>$20,000</b>.</p>
<div class="scroll"><table class="t"><tr><th>Schedule SE step</th><th>Line</th><th>$</th></tr>
<tr><td>Net profit from Schedule C</td><td>2</td><td>20,000.00</td></tr>
<tr><td>× 92.35%</td><td>4a</td><td>18,470.00</td></tr>
<tr><td>Social Security: × 12.4%</td><td>10</td><td>2,290.28</td></tr>
<tr><td>Medicare: × 2.9%</td><td>11</td><td>535.63</td></tr>
<tr><td><b>Self-employment tax</b></td><td>12</td><td><b>2,825.91</b></td></tr>
<tr><td>Half, deducted on your 1040 (Schedule 1)</td><td>13</td><td>1,412.96</td></tr></table></div>
<p>Income tax depends on the owner's other income and deductions. So for the total, the owner uses the 25% to 30% rule: 27% × $20,000 = <b>$5,400</b> a year. That's <b>$1,350</b> for each of the four estimated payments, split between the IRS and Maine on a tax pro's advice. Each month, $450 goes into tax savings.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart expects $14,000 of net profit.</p>
<ol><li>Line 4a: $14,000 × 92.35% = $12,929</li><li>SE tax, line 12: $12,929 × 15.3% = ___</li><li>Deductible half, line 13: ___</li><li>Monthly set-aside at 25% of profit: ___</li></ol>
<details><summary>Check your answer</summary><p>SE tax: $12,929 × 15.3% = <b>$1,978.14</b>. Half: <b>$989.07</b>. Set-aside: $14,000 × 25% = $3,500 a year, about <b>$292 a month</b>. The cart earns most in summer, so it should set aside more in July and August than in February.</p></details>`,
 exercise:{prompt:"Make the first-year tax plan for your practice business. Estimates are fine.<br>\n<i>Expected net profit: $___. SE tax (show 92.35% and 15.3%): $___. Half deducted: $___. Set-aside rate: ___%, or $___ a month, moved on ___ (day). Estimated tax dates: ___, ___, ___, ___. Paying through: estimated payments / paycheck withholding / both. Deductions I'll track and how: ___. Other deadlines (sales tax, 1099-NEC, annual report): ___.</i><br>\n<b>A strong answer has:</b> SE tax worked to the penny with the Schedule SE line numbers, a set-aside rule with a day it happens, all four estimated-tax dates, a mileage log or home-office plan, and every other deadline that applies to you.<br>\n<b>Real-world step:</b> open a separate tax savings account and make the first transfer; write the date here."},
 quiz:[
  {q:"Net profit $10,000. Self-employment tax is about:", o:["$1,530","$1,413","$2,000","$0"], a:1, why:"$10,000 × 92.35% × 15.3% = $1,412.96."},
  {q:"Which form do you use to pay federal estimated taxes?", o:["W-2","1040-ES","1099-NEC","W-9"], a:1, why:"Form 1040-ES vouchers or IRS Direct Pay."},
  {q:"Below what net profit is there no self-employment tax?", o:["$400","$2,000","$10,000","$600"], a:0, why:"Schedule SE applies at $400 or more."},
  {q:"You paid a contractor $2,500 in 2026. What do you owe them?", o:["Nothing","A Form 1099-NEC by early 2027","A W-2","Sales tax"], a:1, why:"$2,000 or more in 2026 triggers a 1099-NEC."}
 ],
 practice:[
  {"t":"num","q":"Net profit is $30,000. What's the self-employment tax (Schedule SE line 12)? Round to the nearest dollar.","a":4239,"tol":1,"unit":"$","why":"$30,000 × 92.35% = $27,705. × 15.3% = $4,238.87, about $4,239."},
  {"t":"num","q":"You set aside 28% of a $2,500 profit month. How much goes to tax savings?","a":700,"unit":"$","why":"$2,500 × 28% = $700."},
  {"t":"num","q":"A home office is 150 square feet, used only for the business. Simplified home-office deduction?","a":750,"unit":"$","why":"150 × $5 = $750 (the cap is 300 square feet)."},
  {"t":"order","q":"Put these in the order the money moves on your tax forms.","items":["Sales minus expenses on Schedule C","Net profit × 92.35% on Schedule SE","Self-employment tax at 15.3%","Half of it deducted on your Form 1040"],"why":"Schedule C feeds Schedule SE, which feeds Form 1040."},
  {"t":"write","kind":"mistake","q":"A new owner plans to \"just pay whatever I owe in April next year.\" What's wrong with that plan?","starter":"The problem is ...","look":["Estimated taxes are due four times a year","There's a penalty for underpaying by $1,000 or more","SE tax plus income tax can be a big bill with no money saved","Fix: monthly set-aside, quarterly payments, or more withholding from a job"]}
 ],
 sources:[["IRS: self-employment tax","https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes"],["IRS Schedule SE (Form 1040) and instructions","https://www.irs.gov/forms-pubs/about-schedule-se-form-1040"],["IRS Form 1040-ES: estimated tax for individuals","https://www.irs.gov/forms-pubs/about-form-1040-es"],["IRS Publication 334: Tax guide for small business","https://www.irs.gov/publications/p334"],["IRS: 2026 standard mileage rate (72.5 cents)","https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents"],["IRS: simplified home office deduction","https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction"],["IRS Form 1099-NEC","https://www.irs.gov/forms-pubs/about-form-1099-nec"],["Maine Revenue Services: individual income tax FAQ (estimated tax, 1040ES-ME)","https://www.maine.gov/revenue/faq/individual-income-tax"],["Maine statute 36 §5228: estimated tax payments","https://www.legislature.maine.gov/statutes/36/title36sec5228.html"]]},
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
<p>Client onboarding, reporting, and retention are covered in the Sales and Marketing course on your Learning Desk.</p>`,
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

"2.9": {title:"Your plan and a mentor's review", mins:55, split:[4,8,45], exMins:45,
 skill:"Turn your Level 1 and 2 documents into a lean business plan, and get it reviewed by a free outside advisor.",
 core:`<p>A plan isn't a 40-page essay. It's your evidence and numbers in one place, so that someone with experience can poke holes in it before the market does. You've already written most of it: each lesson in Levels 1 and 2 ended with a document.</p>
<h3>Why it's worth an hour of a stranger's time</h3>
<p>About 1 in 5 new businesses close in their first year. About half are gone by year 5 (Bureau of Labor Statistics). When CB Insights studied 111 failed startups' own write-ups, the top reasons were running out of cash (38%) and no market need (35%). A good plan answers both: proof of demand (Level 1) and a cash plan (lesson 2.5).</p>
<h3>The lean plan: 9 parts, about 2 pages plus your documents</h3>
<div class="scroll"><table class="t"><tr><th>Part</th><th>Where it comes from</th></tr>
<tr><td>1. Customer and problem</td><td>Lessons 1.2 and 1.3: interviews, quotes</td></tr>
<tr><td>2. Offer and price</td><td>Lesson 2.3 pricing sheet</td></tr>
<tr><td>3. Market size</td><td>Lesson 1.4</td></tr>
<tr><td>4. Competitors and why buyers will pick you</td><td>Lessons 1.4 and 2.3</td></tr>
<tr><td>5. How you'll get customers</td><td>Lesson 2.6 plan and sales log</td></tr>
<tr><td>6. Legal setup and risks</td><td>Lessons 2.1 and 2.8</td></tr>
<tr><td>7. Startup budget and funding</td><td>Lesson 2.2</td></tr>
<tr><td>8. Numbers: unit economics, break-even, 13-week cash forecast</td><td>Lessons 1.6, 2.3, 2.5</td></tr>
<tr><td>9. Milestones and what would make you stop or change</td><td>Lesson 1.7 tests; your own dates</td></tr></table></div>
<h3>Who reviews it, free</h3>
<ul><li><b>Maine SBDC</b> (Small Business Development Centers): free, one-on-one advising across Maine, including help with plans, financing, and cash flow.</li>
<li><b>SCORE</b>: free volunteer mentors, many of them retired owners, by video or in person.</li></ul>
<p><b>Get the most from the meeting:</b> send the plan a few days ahead, ask 3 specific questions, and write down every criticism without arguing. Then decide what you'll change.</p>`,
 example:`<p><b>Worked example: Harbor Coffee Cart's milestone section</b> (part 9), the part beginners most often skip.</p>
<div class="scroll"><table class="t"><tr><th>By</th><th>Milestone</th><th>If we miss it</th></tr>
<tr><td>May 15</td><td>Licenses, food inspection, and vendor permit done</td><td>Delay opening; don't buy beans yet</td></tr>
<tr><td>June 30</td><td>250 drinks a month</td><td>Test a second spot two days a week</td></tr>
<tr><td>August 31</td><td>400 drinks a month (above break-even of 383 with the loan)</td><td>Cut a weekday, add weekend events</td></tr>
<tr><td>October 31</td><td>Cash at or above $1,200 floor heading into winter</td><td>Close for winter, sell holiday gift cards</td></tr></table></div>
<p>Questions sent to the SBDC advisor: "Is 400 drinks a month realistic for this spot? What winter plan have you seen work for seasonal carts? Is my insurance quote normal?"</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's owner wrote three questions for a SCORE mentor. One is weak. Which, and how would you fix it?</p>
<ol><li>"Do you like my business?"</li><li>"My contribution is $15.70 a pillow. Is a 10% fee assumption right for the marketplace I picked?"</li><li>"I plan to buy inventory in three batches. Is that enough to avoid running out of cash in November?"</li></ol>
<details><summary>Check your answer</summary><p>Question 1 is weak: it asks for an opinion, not a check. Better: "Based on my sales log, which channel would you cut, and which would you double?"</p></details>`,
 exercise:{prompt:"Assemble your lean plan for your practice business from your Level 1 and 2 documents, then book a free review. Estimates are fine where you don't have real numbers yet; mark them.<br>\n<i>For each of the 9 parts, one or two sentences and the document it comes from: ___. Milestones (date, target, what I'll do if I miss it), at least 3: ___. Three specific questions for the reviewer: ___.</i><br>\n<b>A strong answer has:</b> all 9 parts, real numbers that match your earlier lessons, guesses clearly marked, milestones with a backup action each, and questions that ask for a check rather than an opinion.<br>\n<b>Real-world step:</b> request a free appointment with Maine SBDC or SCORE and send the plan. After the meeting, write the advisor's top 3 comments and what you'll change. This is the Level 2 mentor-review proof."},
 quiz:[
  {q:"In the CB Insights study, the top reason startups failed:", o:["Bad logo","Ran out of cash","Too many customers","Taxes"], a:1, why:"38% ran out of cash; 35% had no market need."},
  {q:"Which question makes the best use of a mentor?", o:["\"Is this a good idea?\"","\"My break-even is 383 drinks a month at this spot. Have you seen carts hit that here?\"","\"Can you write my plan?\"","\"Should I start a business?\""], a:1, why:"Specific numbers get specific, useful checks."},
  {q:"Maine SBDC advising costs:", o:["$150 an hour","Free","A share of your business","$50 a month"], a:1, why:"SBDC and SCORE advising are free."}
 ],
 practice:[
  {"t":"order","q":"Put these plan steps in order.","items":["Gather your Level 1 and 2 documents","Write the 9 parts with real numbers","Add milestones with backup actions","Send it to an advisor with 3 questions","Write down their comments and what you'll change"],"why":"Evidence first, then the plan, then outside review and changes."},
  {"t":"spot","q":"Which part of this plan is the problem?","steps":["Customer: owners of 5 to 20 person restaurants in Bangor","Price: $650 a month, based on my pricing sheet","Customers: \"Everyone will want this, so marketing won't be needed\"","Cash: 13-week forecast, lowest week $900 above my floor"],"a":2,"why":"No plan for getting customers, and no evidence. Use your lesson 2.6 channel, attempts, and rates."},
  {"t":"write","kind":"explain","q":"Why is a milestone with a \"what I'll do if I miss it\" column more useful than a milestone alone?","starter":"Because ...","look":["You decide calmly ahead of time instead of in a panic","It connects to cash or a stop or change decision","Makes it clear when the plan isn't working","Gives an example"]}
 ],
 sources:[["Maine Small Business Development Centers (free advising)","https://www.mainesbdc.org/"],["SCORE: find a free mentor","https://www.score.org/find-mentor"],["SBA: write your business plan (lean vs traditional)","https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan"],["BLS: business establishment age and survival data","https://www.bls.gov/bdm/bdmage.htm"],["CB Insights: the top reasons startups fail","https://www.cbinsights.com/research/startup-failure-reasons-top/"]]},
"AI2": {title:"AI for marketing and sales", mins:35, split:[4,8,25], exMins:25, ai:true,
 skill:"Set up two AI-assisted workflows for getting customers, each with a human approval step, a log, and the legal limits built in.",
 core:`<p>Level 2 is when you start reaching strangers, and that's where AI saves the most time: writing first drafts, sorting leads, and answering fast. It's also where AI can get you in legal trouble fastest, because it talks to the public in your name.</p>
<h3>Good workflows at rung 2 (it drafts, you approve)</h3>
<div class="scroll"><table class="t"><tr><th>Workflow</th><th>Pine Coast Marketing</th><th>Balsam Box</th><th>Harbor Coffee Cart</th></tr>
<tr><td>Content drafts</td><td>A week of posts per client from one interview</td><td>Product descriptions and holiday emails</td><td>This week's location and specials post</td></tr>
<tr><td>Lead sorting</td><td>Score inbound forms by fit, draft a reply</td><td>Sort wholesale inquiries from shops</td><td>Sort event and catering requests</td></tr>
<tr><td>Fast replies</td><td>Text back missed calls (with permission)</td><td>Draft answers to common shipping questions</td><td>Answer "where are you today?" messages</td></tr>
<tr><td>Follow-up</td><td>Draft a follow-up 3 days after a call</td><td>Thank-you and review request after delivery</td><td>Punch-card reminders to opted-in regulars</td></tr></table></div>
<h3>Legal limits that never move</h3>
<ul><li><b>No fake reviews or testimonials</b>, including AI-written ones (FTC 2024 rule; penalties per violation).</li>
<li><b>Honest claims:</b> AI-written ads must be true and backed up, just like ones you write (FTC Act).</li>
<li><b>Email:</b> CAN-SPAM rules apply to every message an agent sends (lesson 2.6).</li>
<li><b>Texts:</b> marketing texts need written consent first, and an easy STOP (TCPA; lesson 2.8).</li>
<li><b>Customer data:</b> give the tool only what the job needs.</li></ul>
<h3>Measure it</h3>
<p>Log each run: what the AI drafted, what you changed, and how long it took. If you edit more than half of the drafts heavily, the workflow isn't ready, or the instructions need work. Move up a rung only after a few clean weeks.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's lead-sorting workflow.</b></p>
${VIZ.flow({title:"Inbound lead workflow at rung 2", vert:true, steps:[{t:"Trigger", d:"A contact form comes in"},{t:"AI scores fit", d:"Business type, size, town, need: high, medium, or low, with one-line reasons"},{t:"AI drafts a reply", d:"High fit: offer a 20-minute call with a booking link. Low fit: polite referral."},{t:"Owner approves", d:"Reads the score and draft, edits, sends", k:"trig"},{t:"Log", d:"Score, edits made, minutes, and whether the lead booked"}]})}
<p>After 4 weeks: 31 leads, the AI's score matched the owner's judgment on 27 (87%), and replies went out in 2 hours instead of a day. Time saved: about 2 hours a week. The 4 misses were all companies outside Maine, so the owner added "Maine only" to the instructions.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart wants AI to post daily "where we are today" updates. Fill in the missing pieces:</p>
<ol><li>Trigger: the owner types the location and specials into a note each morning.</li><li>AI drafts: a short post for Instagram and Google.</li><li>Approval step: ___</li><li>What it must never do: ___</li><li>What to log: ___</li></ol>
<details><summary>Check your answer</summary><p>Approval: the owner reads and posts it, at least for the first few weeks. Never: invent specials, prices, or customer quotes, or reply to complaints on its own. Log: drafts, edits, time, and whether the post brought visits (ask customers or track a "say the word" special).</p></details>`,
 exercise:{prompt:"Design two AI workflows for getting customers in your practice business, using the AI opportunity finder to pick them. Estimates are fine.<br>\nFor each: <i>Workflow: ___. Trigger: ___. What AI does: ___. Approval step: ___. Never allowed: ___. Legal rule it touches (FTC, CAN-SPAM, TCPA): ___. What I log: ___. Hours saved a week: ___. Rung now: 2. Moves up when: ___.</i><br>\n<b>A strong answer has:</b> two workflows tied to your lesson 2.6 channel, a human approval before anything reaches a customer, the specific legal rule each one touches, a log with edits and time, and a clear test for moving up a rung.<br>\n<b>Real-world step:</b> run one workflow for 2 weeks and record how many drafts you changed heavily.", tool:"ai"},
 quiz:[
  {q:"An AI drafts five glowing customer reviews to post on your site. This is:", o:["Fine if they're realistic","Banned by the FTC's 2024 rule","Fine on social media only","Fine if a real customer agrees later"], a:1, why:"Fake reviews and testimonials, AI-written included, are banned."},
  {q:"Before an AI texts marketing messages to customers, you need:", o:["Nothing","Their prior written consent and an easy way to stop","A paid plan","Their address"], a:1, why:"The TCPA requires consent for marketing texts."},
  {q:"You heavily edit 8 of 10 AI drafts. What does that tell you?", o:["Move to rung 4","The workflow or instructions aren't ready","AI doesn't work","Stop logging"], a:1, why:"Fix the instructions and stay at rung 2."}
 ],
 practice:[
  {"t":"num","q":"An AI lead sorter matched your judgment on 34 of 40 leads. What's the match rate, in percent?","a":85,"unit":"%","why":"34 ÷ 40 = 85%."},
  {"t":"spot","q":"Which step in this workflow breaks a rule?","steps":["AI drafts a holiday email to customers who opted in","Owner reviews and edits it","AI adds two quotes from \"happy customers\" it wrote itself","Email includes the business address and an unsubscribe link"],"a":2,"why":"Made-up testimonials are fake reviews under the FTC rule."},
  {"t":"write","kind":"scenario","q":"Your missed-call text-back has run cleanly for 3 weeks with no edits. Would you move it up a rung? What would you check first?","starter":"I would ... but first I'd check ...","look":["Checks that every texted number gave consent","Looks at the log for any mistakes or complaints","Moves only one rung (to act with approval or act and report)","Keeps a daily log review"]}
 ],
 sources:[["FTC: final rule banning fake reviews and testimonials (2024)","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"],["FTC: advertising and marketing basics","https://www.ftc.gov/business-guidance/advertising-marketing"],["FTC: CAN-SPAM Act compliance guide","https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business"],["FCC: Telephone Consumer Protection Act and robocalls","https://www.fcc.gov/general/telemarketing-and-robocalls"]]},
"3.1": {title:"Reading financial statements", mins:55, split:[4,12,40], exMins:40,
 skill:"Read the three financial statements of any company, from a coffee cart to a public company, and work out the five ratios that show its health.",
 core:`<p>Every business, from a coffee cart to Starbucks, tells its story in the same three reports. Learn to read them once and you can read any company's.</p>
<div class="scroll"><table class="t"><tr><th>Statement</th><th>Question it answers</th><th>Covers</th><th>Key line</th></tr>
<tr><td><b>Income statement</b> (profit and loss, or P&amp;L)</td><td>Did we make money?</td><td>A period: a month or a year</td><td>Net income (profit)</td></tr>
<tr><td><b>Balance sheet</b></td><td>What do we own and owe right now?</td><td>One day</td><td>Assets = liabilities + equity</td></tr>
<tr><td><b>Cash flow statement</b></td><td>Where did the cash come from and go?</td><td>A period</td><td>Cash from operations</td></tr></table></div>
<p><b>Assets</b> are what the business owns (cash, inventory, equipment, money customers owe). <b>Liabilities</b> are what it owes (loans, unpaid bills, sales tax it holds). <b>Equity</b> is what's left for the owners. The balance sheet always balances, because every dollar of assets came either from someone the business owes or from the owners.</p>
<p>The cash flow statement has three parts: <b>operating</b> (running the business), <b>investing</b> (buying or selling equipment and other long-term assets), and <b>financing</b> (loans, repayments, and money owners put in or take out).</p>
<h3>Five ratios worth knowing</h3>
<div class="scroll"><table class="t"><tr><th>Ratio</th><th>Formula</th><th>Tells you</th></tr>
<tr><td>Gross margin</td><td>(Revenue − cost of goods sold) ÷ revenue</td><td>How much each sale leaves to cover everything else</td></tr>
<tr><td>Operating margin</td><td>Operating income ÷ revenue</td><td>How much is left after running the business</td></tr>
<tr><td>Net margin</td><td>Net income ÷ revenue</td><td>Profit per dollar of sales, after interest and taxes</td></tr>
<tr><td>Current ratio</td><td>Current assets ÷ current liabilities</td><td>Can it pay what's due within a year? Under 1 needs a reason.</td></tr>
<tr><td>Free cash flow</td><td>Cash from operations − spending on equipment and property</td><td>Cash the business really produces</td></tr></table></div>
<p><b>Where to find real ones:</b> every US public company files a yearly report, the <b>10-K</b>, free on the SEC's EDGAR site. The statements are in Item 8.</p>`,
 example:`<p><b>Worked example: Starbucks, fiscal 2025 vs 2024</b> (from its 10-K and year-end release; $ in millions).</p>
<div class="scroll"><table class="t"><tr><th>Line</th><th>Fiscal 2025</th><th>Fiscal 2024</th></tr>
<tr><td>Total net revenues</td><td>37,184.4</td><td>36,176.2</td></tr>
<tr><td>Product and distribution costs</td><td>11,658.2</td><td>11,180.6</td></tr>
<tr><td>Store operating expenses</td><td>17,058.9</td><td>15,286.5</td></tr>
<tr><td>Operating income</td><td>2,936.6</td><td>5,408.8</td></tr>
<tr><td>Net earnings</td><td>1,856.4</td><td>3,760.9</td></tr>
<tr><td>Current assets</td><td>7,382.3</td><td>6,847.4</td></tr>
<tr><td>Current liabilities</td><td>10,210.4</td><td>9,070.0</td></tr>
<tr><td>Cash from operations</td><td>4,747.5</td><td>6,095.6</td></tr>
<tr><td>Spending on property and equipment</td><td>2,305.5</td><td>2,777.5</td></tr></table></div>
<ul><li><b>Operating margin:</b> 2,936.6 ÷ 37,184.4 = <b>7.9%</b>, down from about 15.0%.</li>
<li><b>Net margin:</b> 1,856.4 ÷ 37,184.4 = <b>5.0%</b>.</li>
<li><b>Current ratio:</b> 7,382.3 ÷ 10,210.4 = <b>0.72</b>. Under 1, but customers pay at once and much of what it owes is gift cards and loyalty stars, which are paid back in coffee, not cash.</li>
<li><b>Free cash flow:</b> 4,747.5 − 2,305.5 = <b>$2,442.0 million</b>.</li></ul>
<p><b>What it says:</b> sales grew 2.8%, but store operating costs grew 11.6% (Starbucks spent heavily on staffing during its turnaround). The same lesson as a coffee cart: when costs grow faster than sales, profit shrinks fast. Notice also that cash from operations ($4,747.5M) is far above net earnings ($1,856.4M): depreciation and other non-cash costs lower profit without using cash.</p>
<h3>Your turn: finish this one</h3>
<p>Work out Starbucks's fiscal 2024 ratios from the table.</p>
<ol><li>Operating margin: 5,408.8 ÷ 36,176.2 = 15.0%</li><li>Net margin: ___</li><li>Current ratio: ___</li><li>Free cash flow: ___</li></ol>
<details><summary>Check your answer</summary><p>Net margin: 3,760.9 ÷ 36,176.2 = <b>10.4%</b>. Current ratio: 6,847.4 ÷ 9,070.0 = <b>0.75</b>. Free cash flow: 6,095.6 − 2,777.5 = <b>$3,318.1 million</b>. Every measure fell in 2025: net margin roughly halved.</p></details>`,
 exercise:{prompt:"Pick a public company in or near your practice business's industry (for a marketing service, try an agency or software company; for products, Etsy; for food, a restaurant chain). Find its latest 10-K on SEC EDGAR, Item 8.<br>\n<i>Company and year: ___. Revenue: $___. Gross margin: ___%. Operating margin: ___%. Net margin: ___%. Current ratio: ___. Free cash flow: $___. Biggest change from last year and the reason the 10-K gives: ___. One lesson for my own business: ___.</i><br>\n<b>A strong answer has:</b> numbers copied exactly with their units (thousands or millions), all five ratios worked out, a change explained in the company's own words (Item 7, management's discussion), and a lesson that names a number in your own plan."},
 quiz:[
  {q:"Which statement shows what a business owns and owes on one day?", o:["Income statement","Balance sheet","Cash flow statement","Tax return"], a:1, why:"The balance sheet is a snapshot: assets = liabilities + equity."},
  {q:"Buying a $6,500 cart with cash shows up on the cash flow statement under:", o:["Operating","Investing","Financing","It doesn't"], a:1, why:"Buying long-term equipment is investing."},
  {q:"A company's net income is $2M and cash from operations is $5M. A likely reason:", o:["Fraud","Non-cash costs like depreciation lower profit without using cash","It borrowed $3M","Taxes"], a:1, why:"Depreciation spreads an old purchase over years; the cash left when it was bought."},
  {q:"Current ratio of 0.5 means:", o:["Twice as much due within a year as current assets","Very healthy","Half of profit is cash","Nothing"], a:0, why:"Current assets cover only half of current liabilities."}
 ],
 practice:[
  {"t":"num","q":"Revenue $500,000; cost of goods sold $200,000. Gross margin, in percent?","a":60,"unit":"%","why":"($500,000 − $200,000) ÷ $500,000 = 60%."},
  {"t":"num","q":"Cash from operations $80,000; equipment purchases $30,000. Free cash flow?","a":50000,"unit":"$","why":"$80,000 − $30,000 = $50,000."},
  {"t":"num","q":"Assets $40,000; liabilities $25,000. What's equity?","a":15000,"unit":"$","why":"Assets = liabilities + equity, so equity = $40,000 − $25,000."},
  {"t":"order","q":"Put these cash flow items under operating, investing, financing, in that order.","items":["Cash collected from customers","Bought an espresso machine","Repaid part of a loan"],"why":"Running the business, then long-term assets, then money from lenders and owners."},
  {"t":"write","kind":"explain","q":"Explain to a friend why a company can report a profit while its cash goes down.","starter":"Because profit and cash ...","look":["Profit counts sales and costs when they happen; cash when money moves","Example: inventory bought, customers paying later, equipment bought","Loan repayments and owner draws use cash but aren't expenses","Points to the cash flow statement to see where cash went"]}
 ],
 sources:[["SEC: Beginners' guide to financial statements","https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements"],["SEC EDGAR: search company filings","https://www.sec.gov/edgar/search/"],["Starbucks fiscal 2025 Form 10-K","https://s203.q4cdn.com/326826266/files/doc_financials/2025/q4/SBUX-9-28-2025-10-K-FINAL.pdf"],["Starbucks Q4 and full fiscal year 2025 results (financial statements)","https://investor.starbucks.com/news/financial-releases/news-details/2025/Starbucks-Reports-Q4-and-Full-Fiscal-Year-2025-Results/default.aspx"]]},
"3.2": {title:"The three-statement model", mins:60, split:[4,10,45], exMins:45,
 skill:"Link your income statement, balance sheet, and cash flow so one change flows through all three, and prove it balances.",
 core:`<p>A <b>three-statement model</b> is a spreadsheet where the three statements feed each other. Change the price or one month's sales and you see profit, cash, and what you own and owe all move together. It's how banks and SBDC advisors check a plan.</p>
<h3>The links that hold it together</h3>
${VIZ.flow({title:"How the three statements connect each month", steps:[{t:"Income statement", d:"Net income for the month"},{t:"Cash flow statement", d:"Starts with net income, adds back depreciation, adjusts for timing, then loans and owner draws"},{t:"Balance sheet", d:"Ending cash from the cash flow; equity grows by net income minus draws"},{t:"Check", d:"Assets − liabilities − equity = $0", k:"trig"}]})}
<ol><li><b>Net income</b> from the income statement starts the cash flow statement and adds to equity.</li>
<li><b>Depreciation</b>: equipment is spread over its useful life. It lowers profit each month but used no cash this month, so the cash flow adds it back. On the balance sheet, equipment's value drops by the same amount.</li>
<li><b>Timing items</b>: money customers owe you, inventory, sales tax you hold, and bills you owe. If sales tax you hold goes up, cash is higher than profit by that much.</li>
<li><b>Financing</b>: loan principal and owner's draws use cash but aren't expenses. They lower the loan balance and equity.</li>
<li><b>Ending cash</b> on the cash flow must equal cash on the balance sheet.</li></ol>
<p>If the balance sheet doesn't balance, something was recorded on one statement but not its partner. Find it; don't force it.</p>`,
 example:`<p><b>Worked example: Harbor Coffee Cart's first July.</b> Opening day: the owner put in $4,000, borrowed $7,500, and spent $8,500 on the cart and machine. So the opening balance sheet is cash $3,000 + equipment $8,500 = $11,500, which equals the loan $7,500 + equity $4,000. The equipment is spread over 5 years: $8,500 ÷ 60 = <b>$141.67</b> of depreciation a month.</p>
<div class="scroll"><table class="t"><tr><th>Income statement, July</th><th>$</th></tr>
<tr><td>Drink sales</td><td>4,800.00</td></tr><tr><td>Cost of goods sold</td><td>−1,250.00</td></tr><tr><td>Card fees, permit, insurance, propane</td><td>−434.00</td></tr><tr><td>Interest</td><td>−62.50</td></tr><tr><td>Depreciation</td><td>−141.67</td></tr><tr><td><b>Net income</b></td><td><b>2,911.83</b></td></tr></table></div>
<div class="scroll"><table class="t"><tr><th>Cash flow statement, July</th><th>$</th></tr>
<tr><td>Net income</td><td>2,911.83</td></tr><tr><td>+ Depreciation (no cash used)</td><td>141.67</td></tr><tr><td>+ Sales tax collected, not yet paid</td><td>384.00</td></tr><tr><td><b>Cash from operations</b></td><td><b>3,437.50</b></td></tr><tr><td>Loan principal repaid</td><td>−96.50</td></tr><tr><td>Owner's draw</td><td>−1,200.00</td></tr><tr><td><b>Change in cash</b></td><td><b>2,141.00</b></td></tr><tr><td>Ending cash ($3,000 + $2,141)</td><td>5,141.00</td></tr></table></div>
<div class="scroll"><table class="t"><tr><th>Balance sheet, July 31</th><th>$</th></tr>
<tr><td>Cash</td><td>5,141.00</td></tr><tr><td>Equipment ($8,500 − $141.67)</td><td>8,358.33</td></tr><tr><td><b>Total assets</b></td><td><b>13,499.33</b></td></tr>
<tr><td>Loan ($7,500 − $96.50)</td><td>7,403.50</td></tr><tr><td>Sales tax owed to Maine</td><td>384.00</td></tr><tr><td>Equity ($4,000 + $2,911.83 − $1,200)</td><td>5,711.83</td></tr><tr><td><b>Liabilities + equity</b></td><td><b>13,499.33</b></td></tr></table></div>
<p>Difference: <b>$0</b>. It balances. The cash check agrees too: $3,000 + $4,800 + $384 − $1,250 − $434 − $62.50 − $96.50 − $1,200 = $5,141.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box starts a month with $2,000 cash and $2,000 equity. It buys 300 pillows of materials for $2,850 cash, sells 100 for $2,800 (paid at once), and pays $280 of fees and $400 of fixed costs. Cost of goods sold is 100 × $9.50 = $950. Net income = $2,800 − $950 − $280 − $400 = $1,170. Ending cash = $2,000 − $2,850 + $2,800 − $280 − $400 = $1,270.</p>
<ol><li>Inventory left (200 pillows' materials): ___</li><li>Total assets: ___</li><li>Equity: ___</li><li>Does it balance? ___</li></ol>
<details><summary>Check your answer</summary><p>Inventory: 200 × $9.50 = <b>$1,900</b>. Assets: $1,270 + $1,900 = <b>$3,170</b>. Equity: $2,000 + $1,170 = <b>$3,170</b>, no liabilities. It balances. Profit was $1,170, yet cash <b>fell</b> $730: the cash is sitting on the shelf as inventory.</p></details>`,
 exercise:{prompt:"Build 3 months of your practice business in the Three-statement model tool, starting from your startup budget (lesson 2.2) and cash forecast (lesson 2.5). Estimates are fine.<br>\n<i>Opening balance sheet: cash $___, equipment $___, loan $___, equity $___. Depreciation per month: $___. Each month: net income $___, cash from operations $___, ending cash $___, assets $___, liabilities + equity $___, difference $___.</i><br>\n<b>A strong answer has:</b> an opening balance sheet that balances, depreciation worked out, owner's draws and loan principal in financing (not expenses), ending cash that matches the balance sheet, and a $0 difference every month. If it didn't balance at first, say what you found.", tool:"three"},
 quiz:[
  {q:"Depreciation is added back on the cash flow statement because:", o:["It's a tax refund","It lowered profit but used no cash this month","It's a loan","It's revenue"], a:1, why:"The cash left when the equipment was bought."},
  {q:"An owner's draw of $1,000 lowers:", o:["Net income","Cash and equity","Revenue","Liabilities"], a:1, why:"Draws aren't expenses: they take cash out and reduce owner's equity."},
  {q:"Your model's balance sheet is off by exactly $500. The best next step:", o:["Add a $500 plug line","Look for a $500 item recorded on one statement but not its partner","Ignore it","Delete the balance sheet"], a:1, why:"A gap equal to one transaction points straight at it."}
 ],
 practice:[
  {"t":"num","q":"Equipment costs $12,000 and lasts 5 years. Monthly straight-line depreciation?","a":200,"unit":"$","why":"$12,000 ÷ 60 months = $200."},
  {"t":"num","q":"Net income $2,000; depreciation $150; sales tax held up $300; owner's draw $1,500; loan principal $100. Change in cash?","a":850,"unit":"$","why":"$2,000 + $150 + $300 = $2,450 from operations. Minus $1,500 and $100 = $850."},
  {"t":"spot","q":"Which entry breaks the model?","steps":["Net income $3,000 flows to the cash flow statement","Depreciation $200 is added back","Owner's draw $1,000 is listed as an expense on the income statement","Ending cash matches balance sheet cash"],"a":2,"why":"A draw isn't an expense. It belongs in financing and lowers equity directly."},
  {"t":"write","kind":"explain","q":"Why can a product business show a profit and still have less cash at the end of the month?","starter":"Because ...","look":["Inventory bought with cash isn't an expense until it sells","The cash is sitting on the balance sheet as inventory","Mentions timing","Uses the balance sheet or cash flow to show it"]}
 ],
 sources:[["SEC: Beginners' guide to financial statements","https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements"],["IRS Publication 946: How to depreciate property","https://www.irs.gov/publications/p946"],["SCORE Maine: 12-month cash flow projection template","https://www.score.org/me/maine/articles/12-month-cash-flow-projection/"]]},
"3.3": {title:"Monthly close and the owner's dashboard", mins:55, split:[3,10,40], exMins:40,
 skill:"Close your books every month in a set order, and run the business from one page of 5 to 7 numbers.",
 core:`<p>The <b>monthly close</b> is the routine that turns a month of transactions into numbers you can trust. A <b>dashboard</b> is the one page you read afterward to decide what to do next. Without the close, the dashboard is guessing.</p>
<h3>The close, in order (about 1 to 2 hours)</h3>
<ol><li>Sort every bank and card transaction into its category (lesson 2.4).</li>
<li>Match every invoice to a payment; list any that are overdue.</li>
<li><b>Reconcile</b> each account to the statement, to the penny.</li>
<li>Record depreciation and anything owed or prepaid that the bank doesn't show.</li>
<li>Read the income statement and balance sheet; check that it balances (lesson 3.2).</li>
<li>Move money: sales tax to its account, the tax set-aside (lesson 2.7), and owner's pay under your pay policy (Money course, lesson 2.1).</li>
<li>Update the dashboard and the 13-week cash forecast with real numbers.</li>
<li>Write one decision for next month.</li></ol>
<h3>The dashboard: 5 to 7 numbers</h3>
<div class="scroll"><table class="t"><tr><th>Number</th><th>Why</th></tr>
<tr><td>Revenue and gross margin</td><td>Are sales growing, and is each sale still profitable?</td></tr>
<tr><td>Net profit</td><td>After every cost, including owner's pay</td></tr>
<tr><td>Cash and weeks of runway</td><td>Runway = cash ÷ weekly fixed costs</td></tr>
<tr><td>Overdue invoices</td><td>Money earned but not collected</td></tr>
<tr><td>Customers gained and lost</td><td>Growth and churn (lesson 3.7)</td></tr>
<tr><td>One sales number</td><td>Attempts to customer rate, or visits per day</td></tr>
<tr><td>Owner hours</td><td>Is the business growing by using up your time?</td></tr></table></div>
<p><b>Rule:</b> give each number a target and a trigger, like "Runway under 8 weeks: cut a cost or bring in cash this month."</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing, October dashboard.</b></p>
<div class="scroll"><table class="t"><tr><th>Number</th><th>October</th><th>Target</th><th>Status</th></tr>
<tr><td>Revenue</td><td>6 clients × $800 = $4,800</td><td>$4,800</td><td>On target</td></tr>
<tr><td>Contribution and margin</td><td>6 × $576 = $3,456, 72%</td><td>70%+</td><td>OK</td></tr>
<tr><td>Net profit</td><td>$3,456 − $1,900 = $1,556</td><td>$1,200+</td><td>OK</td></tr>
<tr><td>Cash and runway</td><td>$5,200 ÷ ($1,900 × 12 ÷ 52 = $438.46 a week) = 11.9 weeks</td><td>8+ weeks</td><td>OK</td></tr>
<tr><td>Overdue invoices</td><td>1 invoice, $800, 12 days late</td><td>0</td><td>Act</td></tr>
<tr><td>Clients gained / lost</td><td>+1 / −1 (churn 1 ÷ 6 = 16.7%)</td><td>Under 5%</td><td>Act</td></tr>
<tr><td>Owner hours</td><td>38 delivery, 10 sales</td><td>Under 30 delivery</td><td>Watch</td></tr></table></div>
<p><b>Decision written for November:</b> "Call the late client this week and move them to autopay. Ask the client who left why, and add a monthly results call for everyone."</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart, August: 1,100 drinks sold. Contribution is $3.55 a drink; fixed costs are $1,200 a month. Cash at month end: $6,800.</p>
<ol><li>Revenue: 1,100 × $5 = $5,500</li><li>Net profit: ___</li><li>Weekly fixed costs: $1,200 × 12 ÷ 52 = $276.92</li><li>Weeks of runway: ___</li><li>One decision for September, when tourists leave: ___</li></ol>
<details><summary>Check your answer</summary><p>Profit: 1,100 × $3.55 − $1,200 = <b>$2,705</b>. Runway: $6,800 ÷ $276.92 = <b>24.6 weeks</b>. A good decision plans for the slowdown, like "Book 3 fall events by September 15" or "Set aside $1,500 for winter."</p></details>`,
 exercise:{prompt:"Write your monthly close checklist and your dashboard for your practice business. Estimates are fine until you have a real month.<br>\n<i>Close day each month: ___. My close steps, in order: ___. Dashboard numbers (5 to 7), each with a target and a trigger: ___. Last month's values (or estimates): ___. One decision for next month: ___.</i><br>\n<b>A strong answer has:</b> a set day, all 8 close steps adapted to your business, 5 to 7 numbers with targets and triggers (including runway and one sales number), and a decision that follows from a number.<br>\n<b>Real-world step:</b> do 3 real monthly closes in a row; write each month's decision and whether you did it.", tool:"cash"},
 quiz:[
  {q:"Which comes first in a monthly close?", o:["Read the dashboard","Sort and reconcile the transactions","Decide next month's goals","Pay yourself"], a:1, why:"Numbers aren't trustworthy until the books match the bank."},
  {q:"Cash $9,000; fixed costs $2,600 a month. About how many weeks of runway?", o:["3.5","15","34","9"], a:1, why:"Weekly fixed = $2,600 × 12 ÷ 52 = $600. $9,000 ÷ $600 = 15 weeks."},
  {q:"A good dashboard number has:", o:["Only the value","A value, a target, and a trigger for action","As many decimals as possible","No targets, to avoid pressure"], a:1, why:"The trigger turns a number into a decision."}
 ],
 practice:[
  {"t":"num","q":"Fixed costs $3,900 a month; cash $7,200. Weeks of runway? (One decimal.)","a":8,"tol":0.1,"unit":"weeks","why":"Weekly fixed = $3,900 × 12 ÷ 52 = $900. $7,200 ÷ $900 = 8.0 weeks."},
  {"t":"order","q":"Put the monthly close in order.","items":["Sort every transaction","Match invoices to payments","Reconcile to the statements","Read the statements and check they balance","Move sales tax, tax set-aside, and owner's pay","Update the dashboard and cash forecast","Write one decision for next month"],"why":"Trustworthy numbers first, then money moves, then decisions."},
  {"t":"spot","q":"Which dashboard line is weakest?","steps":["Runway: 9 weeks (target 8+; under 8, cut a cost)","Overdue invoices: $1,200 (target $0; over 14 days, call)","Social media followers: 1,340","Churn: 1 of 12 clients (target under 5%)"],"a":2,"why":"Followers don't tie to money or a decision. Use a sales number like leads to customers."},
  {"t":"write","kind":"scenario","q":"Your dashboard shows profit up but runway down from 12 weeks to 7. What would you check, and what would you do?","starter":"I'd check ... and then ...","look":["Checks overdue invoices or timing (customers paying late)","Checks inventory or a big purchase, loan payment, or draws","Uses the cash forecast to find the low week","Names a concrete fix (collect, delay, cut, bring cash in sooner)"]}
 ],
 sources:[["IRS Publication 583: recordkeeping","https://irs.gov/publications/p583"],["SBA: manage your finances","https://www.sba.gov/business-guide/manage-your-business/manage-your-finances"],["SEC: Beginners' guide to financial statements","https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements"]]},
"3.4": {title:"Payroll and the compliance calendar", mins:55, split:[4,12,40], exMins:40,
 skill:"Work out the full cost of a paycheck, know every payroll filing, and keep one calendar of every deadline your business has.",
 core:`<p><b>This lesson is education, not tax advice.</b> Most small employers use a payroll service, which files and pays most of this for you. You still need to know what it's doing, what it costs, and which deadlines are yours.</p>
<h3>What an employee really costs</h3>
<div class="scroll"><table class="t"><tr><th>Cost</th><th>Rate (2026)</th><th>Who pays</th></tr>
<tr><td>Wages</td><td>At least Maine's minimum wage, <b>$15.10 an hour</b> in 2026</td><td>You</td></tr>
<tr><td>Social Security and Medicare (FICA)</td><td>7.65% from the employee's pay, <b>plus 7.65% from you</b></td><td>Both</td></tr>
<tr><td>Federal unemployment (FUTA)</td><td>6.0% of the first $7,000, minus a credit of up to 5.4%: usually <b>0.6%, or $42 a worker</b></td><td>You</td></tr>
<tr><td>Maine unemployment (UC)</td><td>New employers: <b>2.54% combined</b> in 2026, on the first $12,000 of each worker's pay</td><td>You</td></tr>
<tr><td>Workers' compensation insurance</td><td>A premium set by job type and pay; get a quote</td><td>You</td></tr>
<tr><td>Federal and Maine income tax withholding</td><td>Set by the employee's W-4 and W-4ME</td><td>Taken from the employee's pay; you send it in</td></tr></table></div>
<p>Withheld taxes are the employee's money held in trust. Not sending them in is one of the most serious tax problems an owner can have: the IRS can hold you personally responsible, even with an LLC.</p>
<h3>Payroll filings</h3>
<div class="scroll"><table class="t"><tr><th>Filing</th><th>When</th></tr>
<tr><td>Federal tax deposits (withholding and FICA)</td><td>New employers usually deposit monthly, by the 15th of the next month (IRS Pub 15)</td></tr>
<tr><td>Form 941 (federal, quarterly)</td><td>April 30, July 31, October 31, January 31</td></tr>
<tr><td>Form 941ME (Maine withholding, quarterly)</td><td>Last day of the month after each quarter. Pay semiweekly instead if you withheld $18,000 or more in the prior year.</td></tr>
<tr><td>Form ME UC-1 (Maine unemployment, quarterly)</td><td>Last day of the month after each quarter</td></tr>
<tr><td>Form 940 (federal unemployment, yearly)</td><td>January 31</td></tr>
<tr><td>Forms W-2 and W-3</td><td>January 31</td></tr>
<tr><td>Maine new-hire report</td><td>Within 7 days of hiring</td></tr>
<tr><td>Form I-9 (work eligibility)</td><td>By the employee's third day of work</td></tr></table></div>`,
 example:`<p><b>Worked example: Harbor Coffee Cart hires a summer barista.</b> 20 hours a week × $16 an hour × 22 weeks = 440 hours, <b>$7,040</b> in wages.</p>
<div class="scroll"><table class="t"><tr><th>Cost</th><th>Math</th><th>$</th></tr>
<tr><td>Wages</td><td>440 × $16</td><td>7,040.00</td></tr>
<tr><td>Employer FICA</td><td>$7,040 × 7.65%</td><td>538.56</td></tr>
<tr><td>FUTA</td><td>$7,000 × 0.6%</td><td>42.00</td></tr>
<tr><td>Maine UC</td><td>$7,040 × 2.54%</td><td>178.82</td></tr>
<tr><td>Workers' comp</td><td>Sample quote</td><td>250.00</td></tr>
<tr><td><b>Total</b></td><td></td><td><b>8,049.38</b></td></tr></table></div>
<p>That's <b>1.14 times</b> the wages, or $18.29 for each $16 hour. To cover it, the cart needs $8,049.38 ÷ $3.55 = 2,268 more drinks over the season, about 103 a week. If the barista lets the cart stay open 2 extra days a week, that's realistic.</p>
<h3>Your turn: finish this one</h3>
<p>Pine Coast Marketing hires a part-time assistant: 15 hours a week × $20 an hour × 52 weeks = $15,600.</p>
<ol><li>Employer FICA: $15,600 × 7.65% = $1,193.40</li><li>FUTA: ___</li><li>Maine UC (only the first $12,000 counts): ___</li><li>Workers' comp quote: $150</li><li>Total yearly cost: ___</li></ol>
<details><summary>Check your answer</summary><p>FUTA: $7,000 × 0.6% = <b>$42</b>. Maine UC: $12,000 × 2.54% = <b>$304.80</b>. Total: $15,600 + $1,193.40 + $42 + $304.80 + $150 = <b>$17,290.20</b>, about 1.11 times wages. At $576 a client, that's $17,290.20 ÷ 12 ÷ $576 = 2.5, so the assistant pays for themselves if they free enough time for 3 more clients.</p></details>`,
 exercise:{prompt:"Build the 12-month compliance calendar for your practice business, and price your first hire even if it's a year away. Estimates are fine.<br>\n<i>First hire: role ___, hours ___, pay $___. Total yearly cost with FICA, FUTA, Maine UC, workers' comp: $___ (___ times wages). Sales needed to cover it: ___.</i><br>\nCalendar, one line per deadline: <i>Date: ___. What: ___. Agency: ___. Who does it (me or payroll service): ___.</i><br>\n<b>A strong answer has:</b> the full cost worked line by line with 2026 rates; a calendar covering estimated taxes, sales tax, the LLC annual report, 1099-NEC, and (if hiring) payroll deposits, 941, 941ME, ME UC-1, 940, W-2, new-hire reports and I-9; and a named reminder system."},
 quiz:[
  {q:"An employee earns $1,000. How much FICA do you, the employer, pay on top?", o:["$0","$76.50","$153","$62"], a:1, why:"7.65% employer share. The employee pays another 7.65% from their pay."},
  {q:"When must a Maine employer report a new hire?", o:["Within 7 days","Within 30 days","At year end","Never"], a:0, why:"Maine requires new-hire reports within 7 days."},
  {q:"Withheld income tax that you hold before sending it in is:", o:["Your money until you file","The employee's money held in trust","A business expense","Optional"], a:1, why:"Failing to send it in can make you personally liable."},
  {q:"Maine's 2026 minimum wage is:", o:["$7.25","$14.65","$15.10","$16.00"], a:2, why:"$15.10 an hour from January 1, 2026."}
 ],
 practice:[
  {"t":"num","q":"Wages $10,000 for one worker. Maine UC at 2.54% on the first $12,000: how much?","a":254,"unit":"$","why":"$10,000 is under $12,000, so $10,000 × 2.54% = $254."},
  {"t":"num","q":"Wages $25,000. FUTA at 0.6% on the first $7,000: how much?","a":42,"unit":"$","why":"Only the first $7,000 counts: $7,000 × 0.6% = $42."},
  {"t":"num","q":"Wages $20,000; employer FICA 7.65%; FUTA $42; Maine UC on $12,000 at 2.54%; workers' comp $300. Total cost? (Round to the dollar.)","a":22177,"tol":1,"unit":"$","why":"$20,000 + $1,530 FICA + $42 FUTA + $304.80 Maine UC ($12,000 × 2.54%) + $300 = $22,176.80, about $22,177.","hint":"Add all five lines. Maine UC only counts the first $12,000."},
  {"t":"order","q":"Put a new hire's first steps in order.","items":["Make the offer and agree on pay","Collect Form W-4 and Maine W-4ME","Complete Form I-9 by day 3","Report the new hire to Maine within 7 days","Run the first payroll"],"why":"Paperwork before pay; I-9 and the new-hire report have hard deadlines."},
  {"t":"write","kind":"mistake","q":"An owner says, \"I'll pay her $16 an hour, so she costs me $16 an hour.\" What's missing?","starter":"She'll cost more because ...","look":["Employer FICA 7.65%","Federal and Maine unemployment taxes","Workers' compensation insurance","Gives a total multiplier, about 1.1 to 1.2 times wages before benefits"]}
 ],
 sources:[["IRS Publication 15 (Circular E): Employer's tax guide","https://www.irs.gov/publications/p15"],["IRS Topic 759: Form 940, federal unemployment tax","https://www.irs.gov/taxtopics/tc759"],["Maine DOL: 2026 unemployment tax rates (new employer 2.54% combined)","https://www.maine.gov/unemployment/docs/2026/employers/uitaxrates2026.pdf"],["Maine statute 26 §1221: unemployment contributions and wage base","https://legislature.maine.gov/legis/statutes/26/title26sec1221.html"],["Maine Revenue Services: income tax withholding FAQ (941ME, payment schedule)","https://www.maine.gov/revenue/faq/income-tax-withholding"],["Maine DHHS: new hire reporting FAQ (7 days)","https://www.maine.gov/dhhs/ofi/programs-services/child-support-services/employers/new-hire-faq"],["Maine DOL: minimum wage ($15.10 in 2026)","https://www.maine.gov/labor/labor_laws/minimumwagefaq/"],["USCIS: Form I-9","https://www.uscis.gov/i-9"]]},
"3.5": {title:"Marketing and sales systems", mins:50, split:[4,10,35], exMins:35,
 skill:"Measure each way you get customers by its cost per customer and payback, then put more money and time into the ones that pay back fastest.",
 core:`<p>In lesson 2.6 you found your first channel by hand. Now you have enough customers to compare channels with numbers, and to run the winners on a schedule instead of on willpower. The detailed craft of each channel (ads, SEO, email, sales calls) lives in the Sales and Marketing course on your Learning Desk. This lesson is the owner's view: which channels earn their keep.</p>
<h3>Four numbers per channel</h3>
<div class="scroll"><table class="t"><tr><th>Number</th><th>Formula</th></tr>
<tr><td>Conversion rate</td><td>Customers ÷ people reached (or leads)</td></tr>
<tr><td><b>CAC</b> (customer acquisition cost)</td><td>(Money spent + your hours × your hourly value) ÷ new customers</td></tr>
<tr><td>Payback</td><td>CAC ÷ contribution per month (or per first order, for products)</td></tr>
<tr><td>LTV:CAC</td><td>Lifetime contribution ÷ CAC (lesson 1.6; 3 to 1 is a common floor)</td></tr></table></div>
<p><b>Count your time.</b> A channel that costs $0 but takes 30 hours isn't free. Use a fair hourly value, like what you'd pay someone else to do it.</p>
<h3>Make it a system</h3>
<ul><li>Track every new customer's source (ask "How did you hear about us?" and use tracked links).</li>
<li>Give each channel a weekly quota: attempts, posts, events.</li>
<li>Review the numbers monthly at your close (lesson 3.3). Move budget from the worst payback to the best.</li>
<li>Test one change at a time and set the pass bar first (lesson 1.7).</li></ul>`,
 example:`<p><b>Worked example: Pine Coast Marketing, last quarter.</b> Owner time is valued at $25 an hour. Contribution is $576 a client per month.</p>
<div class="scroll"><table class="t"><tr><th>Channel</th><th>Spend + time</th><th>New clients</th><th>CAC</th><th>Payback</th></tr>
<tr><td>Direct outreach</td><td>$0 + 30 h × $25 = $750</td><td>3</td><td>$250</td><td>$250 ÷ $576 = 0.4 months</td></tr>
<tr><td>Google Ads</td><td>$600 + 5 h × $25 = $725</td><td>2</td><td>$362.50</td><td>0.6 months</td></tr>
<tr><td>Referral gift cards</td><td>$200 + 0 h</td><td>2</td><td>$100</td><td>0.2 months</td></tr></table></div>
${VIZ.bars({title:"Cost to win one client, by channel", sub:"Lower is better. All three pay back in under a month at $576 contribution.", fmt:"$2", rows:[["Referrals",100],["Direct outreach",250],["Google Ads",362.5]]})}
<p>All three work. Referrals are cheapest but limited by how many happy clients there are, so the owner makes referral asks a step in every month-3 results call, keeps outreach at 25 contacts a week, and caps ads at $600 a quarter until outreach slows.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box, holiday season. Each first order averages 1.3 pillows, so it contributes 1.3 × $15.70 = $20.41. Owner time is valued at $20 an hour.</p>
<ol><li>Craft fair: $250 booth + 8 hours × $20 = $410, 22 buyers. CAC = $410 ÷ 22 = $18.64</li><li>Instagram ads: $150, 6 buyers. CAC = ___</li><li>Which channel's CAC is covered by the first order's $20.41? ___</li></ol>
<details><summary>Check your answer</summary><p>Ads: $150 ÷ 6 = <b>$25.00</b>. The fair ($18.64) pays back on the first order; ads ($25.00) lose $4.59 on the first order and only pay off if buyers come back. Next test: ads only to past buyers and their friends, or a two-pillow bundle to raise the first order.</p></details>`,
 exercise:{prompt:"Build the channel scorecard for your practice business. Use real numbers from your lesson 2.6 sales log where you have them; estimates are fine otherwise, and mark them.<br>\n<i>Hourly value of my time: $___. For each channel (at least 2): spend $___, hours ___, people reached ___, customers ___, conversion ___%, CAC $___, payback ___ months (or first-order cover: yes/no), LTV:CAC ___. Weekly quota for each: ___. Where I'll move time or money next month, and why: ___.</i><br>\n<b>A strong answer has:</b> time counted in CAC, payback worked for every channel, a weekly quota you can keep, and a reallocation decision that follows from the numbers.", tool:"unit"},
 quiz:[
  {q:"A channel costs $0 in cash but 40 hours of your time to win 2 customers, at $25 an hour. CAC?", o:["$0","$500","$1,000","$40"], a:1, why:"40 × $25 = $1,000 ÷ 2 customers = $500 each."},
  {q:"CAC $300, contribution $150 a month. Payback?", o:["0.5 months","2 months","3 months","Never"], a:1, why:"$300 ÷ $150 = 2 months."},
  {q:"Two channels have the same CAC. Which do you grow?", o:["The one with customers who stay longer","Either","The newer one","The one you enjoy"], a:0, why:"Longer-staying customers have higher LTV, so a better LTV:CAC."}
 ],
 practice:[
  {"t":"num","q":"Ads spend $900 plus 6 hours at $30 an hour wins 4 customers. CAC?","a":270,"unit":"$","why":"$900 + $180 = $1,080 ÷ 4 = $270."},
  {"t":"num","q":"CAC $270; contribution $90 a month. Payback in months?","a":3,"unit":"months","why":"$270 ÷ $90 = 3 months."},
  {"t":"spot","q":"Which step in this channel review is wrong?","steps":["Outreach: 120 attempts, 4 customers, 3.3% conversion","Outreach CAC counted as $0 because it's free","Ads: $500 for 2 customers, CAC $250","Move next month's extra hours to the channel with faster payback"],"a":1,"why":"Outreach costs your time. Count hours × hourly value."},
  {"t":"write","kind":"scenario","q":"Your cheapest channel (referrals) can't produce more than 1 customer a month, and you need 4. What do you do?","starter":"I'd ...","look":["Keeps referrals running (they're cheapest)","Adds or grows the next-best channel by payback","Sets a weekly quota and a review date","Considers ways to make referrals more frequent (asking at a set moment)"]}
 ],
 sources:[["SBA: marketing and sales","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"],["FTC: advertising and marketing basics","https://www.ftc.gov/business-guidance/advertising-marketing"]]},
"3.6": {title:"SOPs: writing down how the work is done", mins:55, split:[3,8,45], exMins:45,
 skill:"Write standard operating procedures that someone else can follow on the first try, and test them with a real person.",
 core:`<p>A <b>standard operating procedure (SOP)</b> is a written recipe for a task that repeats. It's how a business stops living only in the owner's head. You'll need SOPs before you can hand work to a contractor (lesson 3.9) or an employee (lesson 3.8), take a vacation, or let an AI tool draft parts of the job (lesson AI3).</p>
<h3>Which tasks get an SOP first</h3>
<p>Ones that repeat often, cost money or customers when done wrong, or that you want to hand off soon. Start with three.</p>
<h3>What a good SOP has</h3>
<ol><li><b>Name and goal</b>: what "done right" looks like.</li>
<li><b>When it runs</b>: the trigger or schedule.</li>
<li><b>What you need</b>: logins, tools, templates, supplies.</li>
<li><b>Steps</b>: numbered, one action each, starting with a verb. Add a screenshot or photo where a step is easy to get wrong.</li>
<li><b>Checks</b>: how to know each key step worked.</li>
<li><b>If something goes wrong</b>: who to call, what to do.</li>
<li><b>Owner and date</b>: who keeps it current.</li></ol>
<h3>The test that counts</h3>
<p>Hand the SOP to someone who has never done the task. Watch without helping. Every question they ask or mistake they make is a missing step. Fix it and test again. An SOP isn't done until someone else can follow it cold.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing, "Monthly client report" SOP.</b></p>
<ul><li><b>Goal:</b> each client gets a one-page report by the 3rd showing calls, reviews, and posts, with one recommendation.</li>
<li><b>When:</b> 1st business day of each month.</li>
<li><b>Need:</b> Google Business Profile access, call-tracking login, report template.</li></ul>
<ol><li>Open the report template and save a copy named "Client – Month Year."</li><li>From the call-tracking tool, copy last month's calls and missed calls.</li><li>From Google Business Profile, copy new reviews and the average rating.</li><li>Paste last month's numbers beside them for comparison.</li><li>Write one recommendation in one sentence, based on the biggest change.</li><li>Check: every number has a source and month label.</li><li>Send to the client by the 3rd; log it in the client tracker.</li></ol>
<p><b>Test:</b> a friend followed it. They got stuck at step 3 (where to find reviews), so the owner added a screenshot. Second try: done in 25 minutes with no questions.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart's opening SOP has gaps. The owner wrote: "1. Set up the cart. 2. Turn on the machine. 3. Open." Rewrite it so a new barista could follow it, using the parts of a good SOP. What's missing?</p>
<details><summary>Check your answer</summary><p>A stronger version: <b>Goal:</b> open on time, safe, and ready to serve. <b>Need:</b> keys, propane, ice, milk from the cooler, cash float. <b>Steps:</b> 1. Park and level the cart. 2. Connect and check propane for leaks. 3. Wash hands at the hand sink. 4. Turn on the espresso machine; wait 20 minutes to heat. 5. Check the milk fridge is at 41°F or below; log it. 6. Pull and taste a test shot. 7. Count the cash float. 8. Put up the sign and menu. <b>If wrong:</b> machine won't heat, call the owner. Food-safety steps follow the FDA Food Code, which Maine uses.</p></details>`,
 exercise:{prompt:"Write 3 SOPs for your practice business with the SOP builder, then test one with a real person. Estimates are fine for timing.<br>\n<i>For each: name, goal, when it runs, what's needed, numbered steps starting with verbs, checks, what to do if it goes wrong, owner. Test: who tried it, where they got stuck, what I changed, time on the second try.</i><br>\n<b>A strong answer has:</b> tasks chosen for a reason (frequent, costly if wrong, or about to be handed off); one action per step; at least one check; and a real test with the changes it caused.<br>\n<b>Real-world step:</b> have someone else follow one SOP cold and write down every question they ask.", tool:"sop"},
 quiz:[
  {q:"Which task should get an SOP first?", o:["Something you did once","A weekly task that loses a client if done wrong","Your five-year vision","Choosing a logo"], a:1, why:"Frequent and costly when wrong."},
  {q:"Your tester asks three questions at step 4. That means:", o:["The tester isn't smart enough","Step 4 is missing information","SOPs don't work","Delete step 4"], a:1, why:"Each question is a missing step or detail."},
  {q:"A good SOP step looks like:", o:["\"Handle the report\"","\"Copy last month's calls from the call-tracking tool into row 2\"","\"Do what feels right\"","\"See me\""], a:1, why:"One clear action that starts with a verb."}
 ],
 practice:[
  {"t":"order","q":"Put these SOP-writing steps in order.","items":["Pick a task that repeats and matters","Do the task yourself and note each action","Write numbered steps with checks","Have someone else follow it while you watch","Fix every spot where they got stuck"],"why":"Write from real work, then test with a real person."},
  {"t":"spot","q":"Which SOP step needs rewriting?","steps":["Open the client tracker","Make the report look good","Paste the numbers into row 2","Send it by the 3rd"],"a":1,"why":"\"Look good\" isn't an action. Name what to check or change."},
  {"t":"write","kind":"teach","q":"Explain to a new contractor why your SOPs have a \"check\" after key steps.","starter":"The checks are there so that ...","look":["Catch mistakes before the customer sees them","Let the person confirm they did it right without asking","Gives an example check","Says checks make it safe to hand off work"]}
 ],
 sources:[["FDA Food Code (used by Maine for food safety)","https://www.fda.gov/food/retail-food-protection/fda-food-code"],["SBA: manage your business","https://www.sba.gov/business-guide/manage-your-business"]]},
"3.7": {title:"Keeping customers", mins:50, split:[4,10,35], exMins:35,
 skill:"Measure churn or repeat rate, find out why customers leave, and make three changes that keep more of them.",
 core:`<p>Winning a customer costs money (lesson 3.5). Keeping one costs much less, and every extra month or repeat order is almost pure contribution. Bain research summarized in Harvard Business Review found that raising customer retention by 5 percentage points raised profits by 25% to 95% in the industries studied.</p>
<h3>Measure it</h3>
<div class="scroll"><table class="t"><tr><th>Business type</th><th>Measure</th><th>Formula</th></tr>
<tr><td>Monthly service</td><td><b>Churn rate</b></td><td>Customers lost this month ÷ customers at the start of the month</td></tr>
<tr><td></td><td>Average lifetime</td><td>1 ÷ monthly churn (10% churn → 10 months)</td></tr>
<tr><td>Products and local shops</td><td><b>Repeat rate</b></td><td>Customers who buy again within a set time ÷ all customers</td></tr></table></div>
<p class="formula">LTV = contribution per month × average lifetime (service), or contribution per order × orders per customer (products)</p>
<h3>Find out why</h3>
<ul><li>Ask every customer who leaves, within a week: "What made you decide to stop?" Write down their words.</li>
<li>Check when people leave. Many leave at the same point (month 3, after the first order), which tells you where to fix.</li>
<li>Survey current customers twice a year: what would make you leave, and what would make you tell a friend.</li></ul>
<h3>Common fixes</h3>
<p>Show results early and often (a monthly report), set expectations at the start (onboarding), make re-buying easy (reminders, subscriptions, punch cards), and ask happy customers for referrals and reviews at a set moment. Sales conversations for renewals and upsells are in the Sales and Marketing course.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing.</b> Started the month with 10 clients and lost 1: churn = 1 ÷ 10 = <b>10%</b>. Average lifetime = 1 ÷ 0.10 = 10 months. LTV = $576 × 10 = <b>$5,760</b>.</p>
<p>Exit calls showed both clients who left in the last quarter left at month 3 and said, "I couldn't tell if it was working." The owner added a results call at the end of month 1 and month 3, with the monthly report (lesson 3.6). If churn falls to 5%, lifetime becomes 20 months and LTV <b>$11,520</b>: the same clients, twice the value.</p>
${VIZ.bars({title:"Lifetime value of one Pine Coast client", sub:"$576 contribution a month ÷ monthly churn.", fmt:"$", rows:[["At 10% monthly churn",5760],["At 5% monthly churn",11520,"twice the value"]]})}
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart gave out 300 punch cards in June. 120 of those customers came back within 30 days. Each visit contributes $3.55, and returning customers average 6 visits a season.</p>
<ol><li>Repeat rate: ___</li><li>Contribution from returning customers: 120 × 6 × $3.55 = ___</li><li>If one change raised the repeat rate to 50%, how many more returning customers? ___</li></ol>
<details><summary>Check your answer</summary><p>Repeat rate: 120 ÷ 300 = <b>40%</b>. Contribution: 120 × 6 × $3.55 = <b>$2,556</b>. At 50%: 150 returning, so <b>30 more</b>, worth 30 × 6 × $3.55 = $639 more a season.</p></details>`,
 exercise:{prompt:"Write the retention report for your practice business. Use real customers if you have them; estimates are fine otherwise, and mark them.<br>\n<i>Measure I use (churn or repeat rate) and why: ___. Current value: ___. Average lifetime or orders per customer: ___. LTV: $___. When customers leave (which month or after which order): ___. Their reasons, in their words: ___. Three changes, each with what it should move and by how much: ___. How I'll ask for referrals and reviews, and when: ___.</i><br>\n<b>A strong answer has:</b> the right measure for your type of business, LTV worked from it, reasons from real customers (or a plan to collect them), three specific changes tied to when people leave, and a set moment for asking for referrals.<br>\n<b>Real-world step:</b> call or message one customer who left and record their reason word for word."},
 quiz:[
  {q:"You start the month with 20 clients and lose 2. Monthly churn?", o:["2%","10%","20%","18%"], a:1, why:"2 ÷ 20 = 10%."},
  {q:"Monthly churn of 4% means an average lifetime of about:", o:["4 months","25 months","40 months","96 months"], a:1, why:"1 ÷ 0.04 = 25 months."},
  {q:"Best time to learn why customers leave:", o:["At year end","Within a week of leaving, in their words","Never: it's awkward","From a competitor"], a:1, why:"Fresh, exact reasons point to the fix."}
 ],
 practice:[
  {"t":"num","q":"Contribution $400 a month; monthly churn 8%. LTV?","a":5000,"unit":"$","why":"Lifetime = 1 ÷ 0.08 = 12.5 months. $400 × 12.5 = $5,000."},
  {"t":"num","q":"500 first-time buyers; 90 buy again within a year. Repeat rate, in percent?","a":18,"unit":"%","why":"90 ÷ 500 = 18%."},
  {"t":"spot","q":"Which retention step is weakest?","steps":["Measure churn monthly at the close","Call every client who leaves within a week","Offer a 50% discount to anyone who says they're leaving","Add a results call at month 3, when most clients leave"],"a":2,"why":"A blanket discount trains people to threaten to leave and cuts contribution. Fix the reason they're leaving."},
  {"t":"write","kind":"case","q":"A client says, \"I can't tell if your work is doing anything.\" What would you change in how you serve all clients?","starter":"I'd change ...","look":["Agree on measurable results at the start","Show those results on a schedule (report or call)","Connect the work to money the client cares about (calls, sales)","Ask for feedback before month 3"]}
 ],
 sources:[["Harvard Business Review: The value of keeping the right customers (2014)","https://hbr.org/2014/10/the-value-of-keeping-the-right-customers"],["SBA: marketing and sales (customer retention)","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"]]},
"3.8": {title:"Your first employee", mins:50, split:[4,10,35], exMins:35,
 skill:"Decide whether a role is an employee or a contractor under federal and Maine rules, price it, and hire legally.",
 core:`<p><b>This lesson is education, not legal advice.</b> Maine's rules are stricter than the IRS's, so check a borderline role with the Maine Department of Labor or an attorney.</p>
<h3>Employee or contractor?</h3>
<p>It's not your choice to label it; it depends on how the work really happens. The IRS looks at three areas:</p>
<ul><li><b>Behavior:</b> do you control how, when, and where the work is done, or train the person?</li>
<li><b>Money:</b> who provides tools, can the person make or lose money, do they serve other clients?</li>
<li><b>Relationship:</b> is it ongoing, part of your core work, with benefits or a written contract?</li></ul>
<p>Maine uses its own, tougher test for unemployment insurance and workers' compensation. Roughly, a contractor must be free from your control, run an established business of their own, and meet several more conditions. If you set the schedule, provide the tools, and the work is your core service, treat them as an employee. Getting it wrong can mean back taxes, penalties, and unpaid unemployment and workers' comp claims.</p>
<h3>Before the first paycheck</h3>
${VIZ.flow({title:"Hiring steps", vert:true, steps:[{t:"Price the role", d:"Full cost from lesson 3.4, and the sales it needs"},{t:"Register as an employer", d:"Federal EIN, Maine withholding and unemployment accounts"},{t:"Get workers' comp insurance", d:"Required for most Maine employers from the first employee"},{t:"Set up payroll", d:"A payroll service handles deposits and most filings"},{t:"Hire", d:"Offer letter, W-4, W-4ME"},{t:"Day 1 to 3", d:"Form I-9 by day 3", k:"trig"},{t:"Within 7 days", d:"Maine new-hire report", k:"trig"},{t:"Train with SOPs", d:"Lesson 3.6"}]})}
<h3>Is it worth it?</h3>
<p>Hire when the role pays for itself: it frees your time to sell more, or lets the business serve more customers than you can alone. Use the Contractor math tool's logic: full cost per month vs the extra contribution it makes possible.</p>`,
 example:`<p><b>Worked example: Harbor Coffee Cart's barista.</b> The owner sets the hours, provides the cart and machine, and trains the person to make drinks the cart's way. Making drinks is the core of the business. On every test this is an <b>employee</b>, not a contractor.</p>
<p>Full cost (lesson 3.4): <b>$8,049.38</b> for a 22-week season. Break-even: $8,049.38 ÷ $3.55 = 2,268 extra drinks, about <b>103 a week</b>. The barista lets the cart open Saturday and Sunday mornings, which the owner's event history says should sell about 150 drinks a weekend. Decision: hire, and review after 6 weeks of real numbers.</p>
<h3>Your turn: finish this one</h3>
<p>Pine Coast Marketing wants help with monthly reports. Option A: a freelance designer who has other clients, uses their own software, sets their own hours, and invoices per report at $60. Option B: a part-time assistant at $20 an hour, 15 hours a week, working the owner's schedule with the owner's tools.</p>
<ol><li>Which is likely a contractor and which an employee? ___</li><li>Option B's full yearly cost (lesson 3.4): ___</li><li>Option A for 8 clients' reports a month: ___ a year</li></ol>
<details><summary>Check your answer</summary><p>A is likely a <b>contractor</b>: their own business, tools, hours, and clients. B is an <b>employee</b>: your schedule, your tools, your core work. B costs <b>$17,290.20</b> a year. A costs 8 × $60 × 12 = <b>$5,760</b>, and is the better first step until there's more work than one freelancer can handle.</p></details>`,
 exercise:{prompt:"Plan your practice business's first hire. Estimates are fine; you don't have to hire yet.<br>\n<i>Role and tasks: ___. Employee or contractor, with my reason on behavior, money, and relationship: ___. Full yearly cost: $___. Extra contribution needed and how the role creates it: ___. Hiring checklist with dates: ___. SOPs they'll train with: ___. When I'll hire (a number that triggers it): ___.</i><br>\n<b>A strong answer has:</b> a classification argued on all three IRS areas with a note on Maine's stricter test, the full cost from lesson 3.4, the break-even sales, every legal step in order, and a trigger based on a dashboard number.", tool:"contractor"},
 quiz:[
  {q:"You set the person's schedule, provide all tools, and train them on your method. They're most likely:", o:["A contractor","An employee","A partner","A volunteer"], a:1, why:"Control over how, when, and with what is the clearest sign of an employee."},
  {q:"Maine's test for unemployment and workers' comp is:", o:["Looser than the IRS's","Stricter than the IRS's","The same","Optional"], a:1, why:"Maine requires more conditions before someone counts as a contractor."},
  {q:"Calling a worker a contractor when they're really an employee can lead to:", o:["Nothing","Back taxes, penalties, and claims for unemployment or workers' comp","A tax refund","Lower insurance"], a:1, why:"Misclassification is expensive to fix later."}
 ],
 practice:[
  {"t":"num","q":"An employee's full cost is $9,000 a year. Each sale contributes $15. How many extra sales a year to break even?","a":600,"unit":"sales","why":"$9,000 ÷ $15 = 600."},
  {"t":"order","q":"Put these hiring steps in order.","items":["Price the role and set a hiring trigger","Register as an employer and get workers' comp","Make the offer; collect W-4 and W-4ME","Complete Form I-9 by day 3","Report the new hire within 7 days"],"why":"Set up before you hire; I-9 and new-hire reports have hard deadlines."},
  {"t":"spot","q":"Which fact points most strongly to an employee?","steps":["Sends invoices","Has other clients","Works the hours you set, with your equipment, doing your core service","Has a business card"],"a":2,"why":"Control plus your tools plus core work is the classic employee pattern."},
  {"t":"write","kind":"scenario","q":"Your cart's barista asks to be paid as a contractor to avoid paperwork. What do you say, and why?","starter":"I'd say ...","look":["The label depends on how the work happens, not preference","You set the hours and provide the tools, so it's employment","Maine's test is stricter still","Risks: back taxes, penalties, uncovered injuries"]}
 ],
 sources:[["IRS: independent contractor or employee?","https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee"],["Maine DOL: employee misclassification","https://www.maine.gov/labor/misclass/"],["Maine Workers' Compensation Board","https://www.maine.gov/wcb/"],["Maine DHHS: new hire reporting (7 days)","https://www.maine.gov/dhhs/ofi/programs-services/child-support-services/employers/new-hire-faq"],["USCIS: Form I-9","https://www.uscis.gov/i-9"]]},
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
<p>Client onboarding and reporting workflows your contractors will follow are in the Sales and Marketing course on your Learning Desk.</p>`,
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
 sources:[["Intuit QuickBooks 2026 AI Impact Report","https://www.intuit.com/blog/global-stories/ai-impact-report/"],["Salesforce: State of Agentic AI takeaways for small business (Oct 2026)","https://www.salesforce.com/blog/small-business/takeaways-from-the-state-of-agentic-ai-report-for-smb/"]]},
"AI3": {title:"AI for operations and finance", mins:40, split:[3,8,30], exMins:30, ai:true,
 skill:"Use AI to sort transactions, chase invoices, answer routine questions, and draft SOPs, with checks that catch its mistakes before they cost money.",
 core:`<p>Level 3 is where the routine work piles up: books, invoices, customer questions, procedures. AI can take a big share of it, as long as you check the parts that touch money, taxes, or upset customers.</p>
<div class="scroll"><table class="t"><tr><th>Job</th><th>What AI does</th><th>Starting rung</th><th>Your check</th></tr>
<tr><td>Sorting transactions</td><td>Suggests a category for each bank line</td><td>2 (you approve)</td><td>Review every line over $100 and every owner transfer; reconcile yourself</td></tr>
<tr><td>Chasing invoices</td><td>Drafts a polite reminder at 3, 10, and 20 days late</td><td>3 (one-click send)</td><td>You send; no threats, no fees not in the contract</td></tr>
<tr><td>Routine questions</td><td>Answers hours, location, shipping, order status</td><td>3 to 4, with a log</td><td>Complaints, refunds, and anything upset go to you</td></tr>
<tr><td>Drafting SOPs</td><td>Turns a screen recording or voice memo into numbered steps</td><td>2</td><td>Test with a real person (lesson 3.6)</td></tr>
<tr><td>Month-end summary</td><td>Drafts the dashboard notes from your numbers</td><td>2</td><td>Check every number against the books</td></tr></table></div>
<h3>Guardrails that don't move</h3>
<ul><li>No AI moves money, pays bills, files taxes, or runs payroll by itself.</li>
<li>Owner's draws, loan payments, and sales tax are where AI sorting goes wrong most. Check them every month.</li>
<li>Don't paste Social Security numbers, bank logins, or employee records into AI tools.</li>
<li>Measure accuracy: how many suggestions you changed. Move up a rung only after a few clean months.</li></ul>`,
 example:`<p><b>Worked example: Balsam Box, November books.</b> The owner let an AI tool suggest categories for 140 transactions and reviewed them.</p>
<ul><li>128 of 140 were right: <b>91% accuracy</b>.</li>
<li>Of the 12 wrong, 5 were owner's draws labeled "office expense," which would have overstated expenses by $2,500 and understated profit and tax.</li>
<li>4 were marketplace payouts labeled as sales without fees split out.</li>
<li>3 were small supply purchases put in the wrong line, which didn't change profit.</li></ul>
<p>Time: 25 minutes to review vs 90 minutes by hand. The owner added two rules ("transfers to my personal account are owner's draws"; "split marketplace payouts into sales and fees") and stayed at rung 2.</p>
<h3>Your turn: finish this one</h3>
<p>Pine Coast Marketing wants AI to chase late invoices. Fill in the workflow:</p>
<ol><li>Trigger: an invoice is 3 days past due in the bookkeeping app.</li><li>AI drafts: ___</li><li>Approval step: ___</li><li>Never allowed: ___</li><li>What to log: ___</li></ol>
<details><summary>Check your answer</summary><p>AI drafts a short, friendly reminder with the invoice number, amount, due date, and payment link. You approve with one click (rung 3). Never: threaten, add late fees the contract doesn't allow, or contact anyone but the billing contact. Log: date sent, days late, when paid. After a month, compare average days late before and after.</p></details>`,
 exercise:{prompt:"Map AI onto your practice business's operations with the AI opportunity finder. Estimates are fine.<br>\n<i>For 3 operations or finance jobs: what AI does, starting rung, my check, data it may and may not see, hours saved a week, accuracy measure, and the result that moves it up a rung: ___.</i><br>\n<b>A strong answer has:</b> at least one finance job with owner's draws and sales tax called out as checks, no AI moving money, a privacy line for each job, a way to measure accuracy, and a clear test for moving up.<br>\n<b>Real-world step:</b> run AI category suggestions on one month of your transactions and record how many you changed.", tool:"ai"},
 quiz:[
  {q:"AI suggested categories for 200 transactions and you changed 30. Accuracy?", o:["70%","85%","15%","30%"], a:1, why:"170 ÷ 200 = 85%."},
  {q:"Which AI mistake changes your taxes?", o:["A $12 supply in the wrong supply line","An owner's draw labeled as an expense","A typo in a memo","Sorting by date"], a:1, why:"Draws aren't expenses; calling them one understates profit and tax."},
  {q:"Which job should AI never do alone?", o:["Draft a reminder","Pay a vendor","Suggest categories","Summarize a call"], a:1, why:"Money movement always needs a person."}
 ],
 practice:[
  {"t":"num","q":"Reviewing AI-sorted books takes 20 minutes instead of 80 by hand, every week. Hours saved in a year? (52 weeks.)","a":52,"unit":"hours","why":"60 minutes saved × 52 weeks = 3,120 minutes = 52 hours."},
  {"t":"spot","q":"Which part of this AI setup breaks a guardrail?","steps":["AI suggests categories; I approve them weekly","AI drafts invoice reminders; I click send","AI pays recurring software bills when they arrive","AI drafts SOPs from my voice memos; a friend tests them"],"a":2,"why":"No AI moves money on its own."},
  {"t":"write","kind":"explain","q":"Why check owner's draws and sales tax lines every month even when AI sorting is 95% accurate?","starter":"Because ...","look":["Those mistakes change profit, taxes, or what you owe the state","A few big errors matter more than many small ones","95% accuracy can still hide a costly error","Fix with a rule and keep checking"]}
 ],
 sources:[["Intuit QuickBooks 2026 AI Impact Report","https://www.intuit.com/blog/global-stories/ai-impact-report/"],["IRS Publication 583: recordkeeping","https://irs.gov/publications/p583"],["FTC: protecting personal information, a guide for business","https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business-0"]]},
"4.1": {title:"Strategy and moats", mins:50, split:[4,8,40], exMins:40,
 skill:"Name what protects your business from competitors, test it against real cases, and decide where to focus for the next three years.",
 core:`<p><b>Strategy</b> is choosing where you'll compete and how you'll win, and just as much, what you won't do. A <b>moat</b> is anything that makes it hard for a competitor to take your customers even if they copy your offer.</p>
<h3>Five forces that squeeze profit</h3>
<p>Michael Porter's model asks who can take profit from you: <b>competitors</b> already in the market, <b>new entrants</b>, <b>substitutes</b> (a different way to get the same job done), <b>buyers</b> who can push prices down, and <b>suppliers</b> who can push costs up. A strong position is one where these five are weak.</p>
<h3>Moats a small business can really build</h3>
<div class="scroll"><table class="t"><tr><th>Moat</th><th>Example</th></tr>
<tr><td>Reputation in a niche</td><td>"The marketing firm for Maine contractors," with 60 five-star reviews</td></tr>
<tr><td>Switching costs</td><td>Your system holds a client's call history, review links, and templates</td></tr>
<tr><td>Location</td><td>The only coffee at the beach parking lot, with a permit others can't get</td></tr>
<tr><td>Cost advantage</td><td>AI and SOPs let you serve a client in 4 hours, not 10</td></tr>
<tr><td>Relationships and referrals</td><td>Partners who send you work every month</td></tr>
<tr><td>Brand and trust</td><td>A guarantee customers believe</td></tr></table></div>
<p><b>Moats wear out.</b> When the market changes, an advantage can turn into a cost. Check yours every year.</p>`,
 example:`<p><b>Two real cases.</b></p>
<p><b>L.L.Bean (Freeport, Maine).</b> For about a century, its 100% satisfaction guarantee let customers return anything, any time. The trust it built was a moat: shoppers paid more because they took no risk. In February 2018 the company limited returns to one year with a receipt, saying some people were using the guarantee "well beyond its original intent," such as returning worn-out items or things bought at yard sales. <b>Lesson:</b> a generous promise is a moat until it's abused. Write limits into it from the start.</p>
<p><b>Blockbuster.</b> In 2000, Netflix's founders offered to sell their company to Blockbuster for $50 million and were turned down. Blockbuster's moat was thousands of stores near customers. As renting moved to mail and then streaming, those stores became a cost that a rival didn't carry. Blockbuster filed for bankruptcy in 2010. Its later CEO has argued the end came more from debt and timing than one bad meeting. <b>Lesson:</b> ask every year, "What would make my advantage useless?"</p>
<h3>Applied to the practice businesses</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Moat to build</th><th>What could make it useless</th></tr>
<tr><td>Pine Coast Marketing</td><td>Contractor niche, reviews, switching costs from the system it runs</td><td>Software that does it all for $50 a month</td></tr>
<tr><td>Balsam Box</td><td>Maine-made brand, gift buyers' email list</td><td>A cheaper copy on a big marketplace</td></tr>
<tr><td>Harbor Coffee Cart</td><td>Best location, regulars</td><td>Losing the permit; a café opening next door</td></tr></table></div>
<h3>Your turn: finish this one</h3>
<p>Score Harbor Coffee Cart on the five forces (high pressure, medium, or low): Competitors: medium (one café 10 minutes away). New entrants: ___. Substitutes: ___. Buyers: low (each buys one drink at a time). Suppliers: ___.</p>
<details><summary>Check your answer</summary><p>New entrants: <b>medium to high</b>, since another cart can start for about $10,000, unless the permit for the spot is limited. Substitutes: <b>medium</b>, since people can bring coffee from home or buy at a gas station. Suppliers: <b>low</b>, since beans and milk have many sellers. The strongest lever is protecting the spot, for example a multi-year permit or a deal with the parking lot owner.</p></details>`,
 exercise:{prompt:"Write a one-page strategy memo for your practice business. Estimates are fine.<br>\n<i>Where we compete (who, where, what): ___. What we won't do: ___. Five forces, each scored with one reason: ___. Our moat today and the moat we'll build in 3 years: ___. What could make it useless, and the early sign we'd watch: ___. Comparison to L.L.Bean or Blockbuster, or another real case you research: ___. Three priorities for the next year: ___.</i><br>\n<b>A strong answer has:</b> a narrow, specific choice of customer; at least one thing you'll say no to; all five forces scored with reasons; a moat that's real for a small business; a named threat with an early warning sign; and a lesson drawn from a real case."},
 quiz:[
  {q:"Which is a moat?", o:["A nice logo","Clients whose call history and templates live in your system","Working hard","Low prices anyone can match"], a:1, why:"Switching costs make leaving costly even if a rival copies you."},
  {q:"In Porter's model, a substitute is:", o:["A competitor with the same product","A different way to get the same job done","A supplier","A new employee"], a:1, why:"For a coffee cart, home-brewed coffee is a substitute."},
  {q:"What does the L.L.Bean case teach about guarantees?", o:["Never offer one","A generous promise builds trust but needs limits written in","Guarantees are illegal","Customers never abuse them"], a:1, why:"It built a moat for decades, then needed limits."}
 ],
 practice:[
  {"t":"spot","q":"Which part of this strategy is weakest?","steps":["We serve owner-run contractors within 45 minutes of Portland","We won't take restaurants or national chains","Our moat: we work harder than anyone","Our threat: all-in-one software at $50 a month"],"a":2,"why":"Effort isn't a moat; anyone can claim it. Name switching costs, niche reputation, or a cost advantage."},
  {"t":"order","q":"Put these strategy steps in order.","items":["Choose who you serve and what you won't do","Score the five forces","Name your moat and what could make it useless","Set three priorities for the year","Review it all again in 12 months"],"why":"Choice first, then pressure, then protection, then action."},
  {"t":"write","kind":"case","q":"A big online platform starts selling balsam pillows at $18. What would Balsam Box do?","starter":"I would ...","look":["Doesn't race to the bottom on price","Leans on a moat: Maine-made brand, story, gift buyers' list, custom orders","Moves toward buyers who value what the platform can't offer","Checks the numbers: contribution at any new price"]}
 ],
 sources:[["Harvard Business Review: The five competitive forces that shape strategy (Porter, 2008)","https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy"],["NPR: L.L. Bean scraps legendary lifetime return policy (2018)","https://www.npr.org/sections/thetwo-way/2018/02/09/584493046/l-l-bean-scraps-legendary-lifetime-return-policy"],["CNBC: how Netflix almost lost the movie rental wars to Blockbuster (2020)","https://www.cnbc.com/2020/09/22/how-netflix-almost-lost-the-movie-rental-wars-to-blockbuster.html"],["Fortune: former Blockbuster CEO says Netflix did not kill Blockbuster (2024)","https://fortune.com/2024/03/08/netflix-did-not-kill-blockbuster-former-ceo-james-keyes"]]},
"4.2": {title:"Leading a team", mins:50, split:[4,8,40], exMins:40,
 skill:"Set clear goals, hand off work with the right amount of control, and run a short weekly meeting built on your dashboard.",
 core:`<p>Gallup found that only <b>31%</b> of US employees were engaged at work in 2025, and that managers account for at least <b>70%</b> of the difference in engagement between teams. In a small business, you are the manager, so how you lead is the biggest factor in how well your team works.</p>
<h3>Four habits</h3>
<ol><li><b>Clear goals:</b> each person knows the 1 to 3 numbers they own and what good looks like.</li>
<li><b>Delegation with the right control:</b> match the level to the person's skill and the task's risk.</li>
<li><b>A weekly team meeting:</b> 30 minutes, same day and time, run from the dashboard (lesson 3.3).</li>
<li><b>Monthly one-on-ones:</b> 20 minutes per person about how they're doing, what's in their way, and what they want to learn.</li></ol>
<h3>Five levels of delegation</h3>
${VIZ.flow({title:"How much to hand off", sub:"Move up a level as trust and skill grow. Same idea as the AI autonomy ladder.", steps:[{tag:"1", t:"Do as I say", d:"Follow the SOP exactly"},{tag:"2", t:"Look into it", d:"Research and report back"},{tag:"3", t:"Recommend", d:"Suggest; I decide"},{tag:"4", t:"Decide and tell me", d:"Act, then report"},{tag:"5", t:"Own it", d:"Full authority within limits", k:"stop"}]})}
<h3>The weekly meeting agenda</h3>
<ol><li>Good news, one each (2 minutes).</li><li>Dashboard numbers: on or off target (5 minutes).</li><li>Last week's commitments: done or not (5 minutes).</li><li>The biggest problem, solved together (15 minutes).</li><li>New commitments, each with a name and date (3 minutes).</li></ol>`,
 example:`<p><b>Worked example: Harbor Coffee Cart with three part-time baristas.</b> Goals: Maya owns the morning rush (drinks per hour, target 45); Jon owns opening and closing checks (SOP checklist 100% done); Ana owns the punch-card program (repeat rate, target 45%). Delegation: Maya at level 4 for scheduling swaps, Jon at level 1 for food safety steps (high risk), Ana at level 3 for new promotions.</p>
<p>Monday 2:00 to 2:30 pm meeting, week 6: drinks per hour 38 (off target). Problem solved together: the milk steaming station is across from the register, causing a bottleneck. Commitment: Maya moves the station and times the rush next Saturday.</p>
<h3>Your turn: finish this one</h3>
<p>Pine Coast Marketing has an assistant (reports) and a contractor (ad setup). For each task, choose a delegation level and say why: (a) sending monthly reports using the SOP; (b) choosing which client gets a discount; (c) picking ad keywords for a new client.</p>
<details><summary>Check your answer</summary><p>(a) <b>Level 4</b> once the SOP has been tested: low risk, clear checks. (b) <b>Level 3 at most</b>: pricing affects contribution, so you decide. (c) <b>Level 3</b> at first (recommend, you approve), moving to 4 after a few clients go well.</p></details>`,
 exercise:{prompt:"Plan how you'll lead your practice business's first team, even if it's one person plus contractors. Estimates are fine.<br>\n<i>For each person or role: the 1 to 3 numbers they own, targets, delegation level for their main tasks and why: ___. Weekly meeting day, time, and agenda: ___. One-on-one schedule and three questions I'll ask: ___. How I'll know a person is ready for the next delegation level: ___.</i><br>\n<b>A strong answer has:</b> numbers tied to your dashboard, delegation levels matched to risk, a 30-minute meeting with a fixed agenda, and a clear test for moving someone up.<br>\n<b>Real-world step:</b> run 4 weekly meetings (with a contractor or partner counts) and keep the commitments list."},
 quiz:[
  {q:"Gallup says managers account for at least what share of differences in team engagement?", o:["10%","30%","70%","100%"], a:2, why:"At least 70%."},
  {q:"A new hire handling food safety should start at which delegation level?", o:["1: follow the SOP exactly","3: recommend","5: own it","No level"], a:0, why:"High risk and new: follow the procedure."},
  {q:"The main purpose of the weekly meeting is to:", o:["Share news only","Check numbers, solve the biggest problem, and set commitments","Fill time","Grade people"], a:1, why:"Short, numbers-first, ends with names and dates."}
 ],
 practice:[
  {"t":"order","q":"Put the weekly meeting agenda in order.","items":["Good news","Dashboard numbers","Last week's commitments","Biggest problem, solved together","New commitments with names and dates"],"why":"Warm up, check facts, follow up, solve, commit."},
  {"t":"spot","q":"Which leadership habit is the problem?","steps":["Each barista owns one number with a target","Monthly 20-minute one-on-ones","Owner makes every decision, even schedule swaps, to keep control","Weekly 30-minute meeting from the dashboard"],"a":2,"why":"Keeping every low-risk decision makes you the bottleneck and teaches people not to think. Delegate schedule swaps at level 4."},
  {"t":"write","kind":"scenario","q":"A team member misses the same commitment two weeks in a row. What do you do?","starter":"I would ...","look":["Talk privately, not in the meeting","Ask what's in the way (time, skill, unclear task)","Agree on a fix and a new date","Adjust the delegation level or support if needed"]}
 ],
 sources:[["Gallup: US employee engagement indicator","https://www.gallup.com/394373/indicator-employee-engagement.aspx"],["SBA: manage your business","https://www.sba.gov/business-guide/manage-your-business"]]},
"4.3": {title:"Financing growth", mins:55, split:[3,10,40], exMins:40,
 skill:"Compare at least three ways to fund growth by their total cost and risk, and explain what you give up with each.",
 core:`<p>Growth usually needs cash before it brings cash back: a hire, equipment, inventory, a second location. The question isn't just "can I get the money?" but "what does each dollar really cost, and what do I give up?"</p>
<div class="scroll"><table class="t"><tr><th>Option</th><th>Typical terms (2026)</th><th>Cost</th><th>What you give up</th></tr>
<tr><td>Profits you've kept (retained earnings)</td><td>Grows as you save</td><td>Slower growth</td><td>Time</td></tr>
<tr><td>Business line of credit</td><td>Borrow and repay as needed</td><td>Interest only on what you use</td><td>Often a personal guarantee</td></tr>
<tr><td>SBA microloan</td><td>Up to $50,000, up to 7 years</td><td>About 8% to 13%</td><td>Monthly payments</td></tr>
<tr><td>SBA 7(a) loan</td><td>Up to $5 million; up to 10 years for equipment and working capital, 25 for real estate</td><td>Capped at prime + 3% to 6.5%, depending on size</td><td>Personal guarantee, collateral, fees</td></tr>
<tr><td>Equipment loan</td><td>Secured by the equipment</td><td>Interest</td><td>The equipment, if you default</td></tr>
<tr><td>Equity (selling ownership)</td><td>Investor buys a share</td><td>A share of every future profit and sale price</td><td>Ownership and some control</td></tr></table></div>
<h3>Cap table</h3>
<p>A <b>cap table</b> lists who owns what share of the business. If you sell 20% for $40,000, the business is being valued at $200,000, and from then on 20% of every profit distribution and sale price goes to the investor.</p>
<p><b>Rules:</b> borrow only for things that produce cash; match the loan's length to the asset's life; keep a cushion so a slow month doesn't make you miss a payment; and use the Loan calculator for the total cost, not just the monthly payment.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing needs $40,000</b> to hire an assistant and fund 6 months of slower growth. Profit is about $80,000 a year.</p>
<div class="scroll"><table class="t"><tr><th>Option</th><th>Math</th><th>Total cost</th></tr>
<tr><td>SBA 7(a), 10.5%, 7 years</td><td>Loan calculator: $674.43 a month × 84 = $56,651.86</td><td><b>$16,651.86</b> interest</td></tr>
<tr><td>Sell 20% for $40,000</td><td>20% of $80,000 profit = $16,000 a year, every year</td><td><b>$112,000</b> over 7 years, plus 20% of any sale</td></tr>
<tr><td>Save it: $5,000 a month</td><td>8 months of profit set aside</td><td><b>$0</b>, but the hire waits 8 months</td></tr></table></div>
<p>Decision: start saving now and take a smaller SBA microloan for the gap, because equity is the most expensive option by far for a profitable small business. Equity makes sense when you need partners' skills, not just their money.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart wants a second espresso machine for $6,000 to serve the morning rush faster. Options: an equipment loan at 9% for 3 years, or a credit card at 24% paid off over 12 months.</p>
<ol><li>Equipment loan payment (use the Loan calculator): about $190.80 a month; total interest about $868.74</li><li>Credit card payment over 12 months: about $567.36 a month; total interest: ___</li><li>Which fits better and why? ___</li></ol>
<details><summary>Check your answer</summary><p>Card: $567.36 × 12 = $6,808.29, so about <b>$808.29</b> interest. The totals are close, but the card's $567 a month is a heavy fixed cost, about 160 extra drinks a month just for the payment. The <b>equipment loan</b> matches the machine's multi-year life and keeps monthly cash safe.</p></details>`,
 exercise:{prompt:"Write the financing case for your practice business's next growth step. Use the Loan calculator. Estimates are fine.<br>\n<i>What the money is for, and how it produces cash: ___. Amount: $___. Three options, each with terms, monthly payment, total cost over the life, and what I give up: ___. Effect on break-even and on my cash floor: ___. My choice and why: ___.</i><br>\n<b>A strong answer has:</b> at least 3 options with total cost (not just payments), equity costed as a share of future profit, loan length matched to the asset's life, the new payment added to fixed costs, and a choice that follows from the numbers.", tool:"loan"},
 quiz:[
  {q:"You sell 25% of your business for $50,000. What value does that imply for the whole business?", o:["$50,000","$125,000","$200,000","$250,000"], a:2, why:"$50,000 ÷ 25% = $200,000."},
  {q:"Best match for a 2-month cash gap before a big seasonal payment:", o:["A 10-year loan","A line of credit repaid when the payment arrives","Selling ownership","Nothing"], a:1, why:"Short need, short money."},
  {q:"The SBA 7(a) program's maximum loan is:", o:["$50,000","$500,000","$5 million","No limit"], a:2, why:"$5 million for a 7(a) loan."}
 ],
 practice:[
  {"t":"num","q":"A $20,000 loan has a $425 monthly payment for 60 months. Total interest?","a":5500,"unit":"$","why":"$425 × 60 = $25,500. Minus $20,000 = $5,500."},
  {"t":"num","q":"An investor owns 15% of a business that makes $60,000 profit a year, all paid out. What does the investor get each year?","a":9000,"unit":"$","why":"15% × $60,000 = $9,000."},
  {"t":"spot","q":"Which financing choice is the mistake?","steps":["Line of credit for a 6-week inventory gap","SBA 7(a) loan over 10 years for equipment that lasts 10 years","A 5-year loan to cover one month of payroll","Saving profits for a hire next spring"],"a":2,"why":"A one-month gap needs short money (a line of credit), not 5 years of payments."},
  {"t":"write","kind":"explain","q":"Why is selling equity usually the most expensive way for a profitable small business to raise money?","starter":"Because ...","look":["The investor shares every future profit, with no end date","They also share the sale price","A loan's cost ends when it's repaid","Gives a number example"]}
 ],
 sources:[["SBA: 7(a) loans","https://www.sba.gov/funding-programs/loans/7a-loans"],["SBA: microloans","https://www.sba.gov/loans/microloans/"],["SBA: combined 7(a) and 504 limit raised to $10 million (July 2026)","https://legacy.sba.gov/article/2026/07/07/small-businesses-now-eligible-10-million-sba-financing"],["SBA: fund your business","https://www.sba.gov/business-guide/plan-your-business/fund-your-business"]]},
"4.4": {title:"Scaling operations", mins:50, split:[4,10,35], exMins:35,
 skill:"Find the step that limits how much your business can serve, and plan what has to change at twice and five times today's volume.",
 core:`<p>Every business has a <b>bottleneck</b>: the one step with the least capacity. The whole business can only go as fast as that step. Adding capacity anywhere else is wasted money. This idea comes from Eliyahu Goldratt's theory of constraints.</p>
<h3>How to find and fix it</h3>
<ol><li><b>Map the steps</b> a customer's order goes through.</li>
<li><b>Measure capacity</b> of each: units per hour, clients per month, orders per day.</li>
<li><b>Find the lowest one.</b> That's the bottleneck.</li>
<li><b>Get the most from it</b> before spending: never let it sit idle, move other work off it, use an SOP.</li>
<li><b>Add capacity</b> there: a person, a machine, AI, or a partner.</li>
<li><b>Look again.</b> The bottleneck moves to the next-lowest step.</li></ol>
<h3>Plan at 2x and 5x</h3>
<p>At <b>2x</b>, the fix is usually more of what you have: another person, a second machine. At <b>5x</b>, the business often has to change shape: a second location, a manager, a new system, or saying no to some customers. Plan both before you need them.</p>`,
 example:`<p><b>Worked example: Harbor Coffee Cart's morning rush.</b></p>
${VIZ.bars({title:"Drinks per hour each step can handle", sub:"The rush brings 50 customers an hour. The lowest bar limits the whole cart.", fmt:"n", rows:[["Taking orders and payment",70],["Espresso machine (2 groups)",60],["One barista making drinks",40,"bottleneck"]]})}
<ul><li><b>Today:</b> the barista (40 an hour) is the bottleneck. 10 customers an hour walk away, about 20 lost drinks each morning, or $71 of contribution.</li>
<li><b>Fix:</b> a second barista at peak hours: drink-making rises to 80 an hour. Now the machine (60) is the bottleneck, which still covers today's 50.</li>
<li><b>At 2x (100 an hour):</b> the machine and the register both limit. Add a second machine and a mobile-order screen.</li>
<li><b>At 5x:</b> one cart can't do it. Plan a second cart at another spot, with a lead barista and the SOPs from lesson 3.6.</li></ul>
<h3>Your turn: finish this one</h3>
<p>Pine Coast Marketing: the owner has 120 hours a month for delivery. Each client takes 10 hours of the owner's time (4 hours with AI and SOPs, once set up). Sales can bring 2 new clients a month. The assistant can handle 6 hours of each client's work if trained.</p>
<ol><li>Clients the owner can serve today at 10 hours each: 120 ÷ 10 = 12</li><li>With AI and SOPs (4 hours each): ___</li><li>With the assistant taking 6 of the 10 hours, before AI: ___</li><li>Which is the next bottleneck after delivery? ___</li></ol>
<details><summary>Check your answer</summary><p>With AI and SOPs: 120 ÷ 4 = <b>30 clients</b>. With the assistant: owner time drops to 4 hours a client, also <b>30</b>, though the assistant's own hours (6 × 30 = 180 a month) would need more than one person. Next bottleneck: <b>sales</b>. At 2 new clients a month, reaching 30 takes about 9 more months, before counting clients who leave.</p></details>`,
 exercise:{prompt:"Write the capacity plan for your practice business. Estimates are fine.<br>\n<i>Steps a customer's order goes through: ___. Capacity of each (per hour, day, or month): ___. Bottleneck today: ___. How I'll get more from it before spending: ___. At 2x volume, what limits and what I'll add: ___, cost $___. At 5x volume, how the business changes shape: ___.</i><br>\n<b>A strong answer has:</b> every step measured in the same unit, the bottleneck named with numbers, a no-cost improvement first, and specific changes with costs at 2x and 5x, including the next bottleneck after each fix."},
 quiz:[
  {q:"Steps can handle 50, 30, and 80 orders a day. What can the business ship?", o:["160","50","30","80"], a:2, why:"The lowest step, 30, limits the whole."},
  {q:"Adding capacity to a step that isn't the bottleneck:", o:["Speeds everything up","Wastes money","Moves the bottleneck","Is always smart"], a:1, why:"Output stays limited by the bottleneck."},
  {q:"After you fix the bottleneck, it:", o:["Disappears forever","Moves to the next-lowest step","Stays the same","Doubles"], a:1, why:"There's always a next constraint."}
 ],
 practice:[
  {"t":"num","q":"Packing handles 40 orders a day, printing labels 100, and making products 25. Orders the business can ship a day?","a":25,"unit":"orders","why":"Making products, at 25, is the bottleneck."},
  {"t":"num","q":"A barista makes 40 drinks an hour; 55 customers come during the rush hour. How many walk away each rush hour?","a":15,"unit":"customers","why":"55 − 40 = 15."},
  {"t":"order","q":"Put the bottleneck steps in order.","items":["Map the steps","Measure each step's capacity","Find the lowest","Get the most from it before spending","Add capacity there","Look for the next bottleneck"],"why":"Measure first, squeeze before you spend, then repeat."},
  {"t":"write","kind":"scenario","q":"Balsam Box can sew 25 pillows a day but sells 40 a day in December. What would you do before buying another sewing machine?","starter":"Before spending, I'd ...","look":["Make sure sewing never sits idle (cut fabric ahead, batch work)","Move other work (packing, labels) off the person sewing","Build stock in fall before the rush","Then consider a second machine or a trained helper, with costs"]}
 ],
 sources:[["Lean Enterprise Institute: what's your company's bottleneck?","https://www.lean.org/the-lean-post/articles/whats-your-companys-bottleneck/"],["SBA: manage your business","https://www.sba.gov/business-guide/manage-your-business"]]},
"4.5": {title:"Legal risk, insurance, and your brand", mins:55, split:[3,10,40], exMins:40,
 skill:"List the risks that could seriously hurt your business, rank them, and cover each with insurance, a contract, a process, or a registration.",
 core:`<p><b>This lesson is education, not legal advice.</b> Review your list once a year with an insurance agent and, for contracts and trademarks, an attorney.</p>
<p>A <b>risk register</b> is a table of what could go wrong, how likely it is, how bad it would be, and what you're doing about it. Score likelihood and impact from 1 to 5; multiply them; work on the highest scores first.</p>
<h3>Four ways to handle a risk</h3>
<ul><li><b>Avoid:</b> stop the risky activity (don't store customer card numbers).</li>
<li><b>Reduce:</b> a process or SOP that makes it less likely (food-safety checks, backups).</li>
<li><b>Transfer:</b> insurance or a contract clause moves the cost to someone else.</li>
<li><b>Accept:</b> small risks you can afford, written down on purpose.</li></ul>
<h3>Insurance a growing small business considers</h3>
<div class="scroll"><table class="t"><tr><th>Type</th><th>Covers</th></tr>
<tr><td>General liability</td><td>Injuries and property damage to others (a customer burned by coffee)</td></tr>
<tr><td>Professional liability (errors and omissions)</td><td>Claims that your advice or service caused a loss</td></tr>
<tr><td>Cyber</td><td>Data breaches and hacked accounts</td></tr>
<tr><td>Commercial property and inventory</td><td>Your equipment and stock</td></tr>
<tr><td>Commercial auto</td><td>Vehicles used for the business</td></tr>
<tr><td>Workers' compensation</td><td>Employee injuries (required for most Maine employers)</td></tr>
<tr><td>Umbrella</td><td>Extra coverage above other policies</td></tr>
<tr><td>Key person</td><td>The business if you can't work</td></tr></table></div>
<h3>Protecting your brand and ideas</h3>
<ul><li><b>Trademark:</b> protects your business name or logo for what you sell. A federal application with the USPTO costs <b>$350 per class</b> of goods or services (from January 2025). Maine also registers marks through the Secretary of State. Search before you pick a name.</li>
<li><b>Copyright:</b> your written content, photos, and designs are protected when created; registration helps if you ever sue.</li>
<li><b>Trade secrets:</b> recipes, prompts, client lists. Protect them with confidentiality clauses and limited access.</li></ul>
<p>Customer data security and Maine's data breach law are covered in the AI Automation course, lesson 2.3.</p>`,
 example:`<p><b>Worked example: Balsam Box's risk register.</b></p>
<div class="scroll"><table class="t"><tr><th>Risk</th><th>Likely (1–5)</th><th>Impact (1–5)</th><th>Score</th><th>Response</th></tr>
<tr><td>Holiday inventory unsold</td><td>3</td><td>4</td><td>12</td><td>Reduce: small batches, pre-orders (lesson 2.5)</td></tr>
<tr><td>Marketplace account suspended</td><td>2</td><td>5</td><td>10</td><td>Reduce: own website and email list as backup</td></tr>
<tr><td>Copycat uses the "Balsam Box" name</td><td>2</td><td>4</td><td>8</td><td>Transfer: trademark search and USPTO filing, $350 for one class</td></tr>
<tr><td>Customer allergic reaction to balsam</td><td>1</td><td>5</td><td>5</td><td>Reduce: label; Transfer: product liability coverage</td></tr>
<tr><td>Fair booth damaged by weather</td><td>2</td><td>2</td><td>4</td><td>Accept: tent weights; small loss</td></tr></table></div>
<p>Top action this quarter: build the email list so a marketplace suspension (score 10) can't stop sales.</p>
<h3>Your turn: finish this one</h3>
<p>Score and respond to two Pine Coast Marketing risks: (a) a client's Google account is hacked while you manage it; (b) a client says your ad advice cost them $20,000.</p>
<details><summary>Check your answer</summary><p>(a) Likely 2, impact 4, score <b>8</b>. Reduce: password manager, two-factor login, access only as needed. Transfer: cyber insurance. (b) Likely 2, impact 5, score <b>10</b>. Transfer: professional liability (E&amp;O) insurance and a contract limit of liability (lesson 2.8). Reduce: written approvals before spending client money.</p></details>`,
 exercise:{prompt:"Build the risk register for your practice business. Estimates are fine.<br>\n<i>At least 8 risks across: customers, money, people, data, legal, brand, and you (illness, burnout). For each: likelihood 1–5, impact 1–5, score, response (avoid, reduce, transfer, accept) with the specific action, owner, and review date. Insurance I'll get quotes for: ___. Name and trademark plan: ___.</i><br>\n<b>A strong answer has:</b> at least 8 risks including data and key-person risk, scores multiplied correctly, at least one of each response type, specific actions (not \"be careful\"), and an insurance and trademark plan.<br>\n<b>Real-world step:</b> get one insurance quote and do a USPTO trademark search on your business name; write what you found."},
 quiz:[
  {q:"A risk has likelihood 4 and impact 3. Its score?", o:["7","12","1","43"], a:1, why:"4 × 3 = 12."},
  {q:"Buying insurance is which kind of response?", o:["Avoid","Reduce","Transfer","Accept"], a:2, why:"It moves the cost of a loss to the insurer."},
  {q:"A client says your advice cost them money. Which insurance responds?", o:["General liability","Professional liability (E&O)","Commercial auto","Umbrella only"], a:1, why:"E&O covers claims about your professional service."},
  {q:"A USPTO trademark application's base fee is:", o:["$50 total","$350 per class","$1,000 per class","Free"], a:1, why:"$350 per class of goods or services since January 2025."}
 ],
 practice:[
  {"t":"num","q":"A trademark application covers 2 classes (products and online retail). Base USPTO fee?","a":700,"unit":"$","why":"2 × $350 = $700."},
  {"t":"spot","q":"Which risk response is weakest?","steps":["Data breach: password manager, two-factor login, cyber insurance","Unsold inventory: small batches and pre-orders","Owner gets sick for a month: \"I'll be careful\"","Copycat name: trademark search and filing"],"a":2,"why":"\"Be careful\" isn't an action. Use SOPs a helper can follow, savings, or key-person or disability coverage."},
  {"t":"order","q":"Put the risk register steps in order.","items":["List what could go wrong","Score likelihood and impact","Multiply to rank","Choose avoid, reduce, transfer, or accept","Name an owner and review date"],"why":"Rank before you act; assign before you forget."},
  {"t":"write","kind":"case","q":"Harbor Coffee Cart's biggest risk is losing its permit for the beach lot. How would you handle it?","starter":"I'd ...","look":["Reduce: keep inspections and paperwork perfect, good relations with the town and lot owner","Seek a longer permit or a written agreement","Backup: a second spot and event bookings","Notes it can't be insured away"]}
 ],
 sources:[["SBA: get business insurance","https://www.sba.gov/business-guide/launch-your-business/get-business-insurance"],["USPTO: summary of 2025 trademark fee changes ($350 per class)","https://www.uspto.gov/trademarks/fees-payment-information/summary-2025-trademark-fee-changes"],["Maine Secretary of State: marks (trademarks) information","https://www.maine.gov/sos/corporations-commissions/maine-marks-information"],["US Copyright Office: copyright basics","https://www.copyright.gov/what-is-copyright/"],["Maine Workers' Compensation Board","https://www.maine.gov/wcb/"]]},
"4.6": {title:"Expansion and buying a business", mins:55, split:[3,10,40], exMins:40,
 skill:"Choose the right way to grow, and judge whether buying an existing business pays, with a go or no-go analysis.",
 core:`<h3>Four ways to grow</h3>
<div class="scroll"><table class="t"><tr><th></th><th>Current products</th><th>New products</th></tr>
<tr><td><b>Current customers</b></td><td>Sell more to them (lowest risk)</td><td>New offer for the same customers</td></tr>
<tr><td><b>New customers or places</b></td><td>Same offer, new market or location</td><td>New offer, new market (highest risk)</td></tr></table></div>
<p>This grid comes from Igor Ansoff. Risk rises as you move away from what you know. Most small businesses should grow in the top-left first.</p>
<h3>Buying a business</h3>
<p>Buying can be faster than building: customers, staff, and cash flow from day one. In 2025, small businesses sold through BizBuySell had a <b>median sale price of $350,000</b>, median yearly cash flow of $158,950, and sold for an <b>average of 2.61 times cash flow</b>. Many are financed with SBA 7(a) loans, where the buyer usually puts in at least 10%.</p>
<p><b>Due diligence</b> means checking that the business is what the seller says before you sign:</p>
<ul><li>3 years of tax returns, matched to the bank statements</li><li>Customer list: how many, how concentrated (one customer over 20% of sales is a risk)</li><li>Leases, permits, and licenses: do they transfer to you?</li><li>Staff: who stays, and who holds the key knowledge</li><li>Equipment age and condition</li><li>Why the owner is really selling</li></ul>
<p class="formula">Owner's income after buying = cash flow − yearly loan payments − pay for any manager you need</p>`,
 example:`<p><b>Worked example: Harbor Coffee Cart's owner looks at a café for sale.</b> Price $180,000. Seller's yearly cash flow (before owner pay): $70,000, so the price is 2.57 times cash flow, near the 2025 average.</p>
<ul><li>Down payment 10%: $18,000.</li><li>SBA 7(a) loan $162,000 at 10.5% for 10 years: <b>$2,185.95 a month</b>, $26,231.36 a year.</li><li>Owner works it full-time, so no manager: income = $70,000 − $26,231.36 = <b>$43,768.64</b> a year.</li></ul>
<p><b>Due diligence findings:</b> tax returns show $62,000, not $70,000 (the seller counted some personal spending as "add-backs" without receipts). The lease has 2 years left. One catering client is 25% of sales.</p>
<p>At $62,000: income = $62,000 − $26,231.36 = $35,768.64, less than the cart earns with fewer hours. <b>Decision: no-go at $180,000.</b> Offer $150,000, tied to a 5-year lease and a 6-month seller transition.</p>
<h3>Your turn: finish this one</h3>
<p>Pine Coast Marketing could grow three ways: (a) add a $300-a-month review-management add-on for current clients; (b) open in New Hampshire with the same offer; (c) start selling websites to restaurants. Place each on the grid and rank them by risk.</p>
<details><summary>Check your answer</summary><p>(a) Current customers, new product: <b>moderate risk, but lowest of the three</b>, since you know these buyers. (b) New market, current product: moderate. (c) New customers and new product: <b>highest risk</b>. Start with (a); test (b) with a few calls first.</p></details>`,
 exercise:{prompt:"Write a go or no-go analysis for one way to grow your practice business, or for buying a real business listed for sale in Maine. Estimates are fine.<br>\n<i>Option and where it sits on the growth grid: ___. Cost: $___. Funding (lesson 4.3): ___. Extra yearly contribution or cash flow: $___. Payback: ___ months. For a purchase: price ÷ cash flow = ___ times; loan payment $___; my income after the loan: $___. Top 5 due-diligence checks: ___. Go, no-go, or go-if (with conditions): ___.</i><br>\n<b>A strong answer has:</b> the option placed on the grid, numbers that tie to your own model, payback or income after debt worked out, specific risks checked, and a decision with conditions."},
 quiz:[
  {q:"Which growth move is usually lowest risk?", o:["New product for new customers","Selling more of the current offer to current customers","Buying an unrelated business","Moving to a new state"], a:1, why:"You know both the customer and the offer."},
  {q:"A business with $100,000 cash flow sells for $250,000. The multiple is:", o:["0.4","2.5","25","$150,000"], a:1, why:"$250,000 ÷ $100,000 = 2.5."},
  {q:"One customer makes up 40% of a business you're buying. That's:", o:["A strength","A concentration risk to price in","Irrelevant","Required"], a:1, why:"If that customer leaves, cash flow falls 40%."}
 ],
 practice:[
  {"t":"num","q":"Cash flow $90,000 a year; loan payments $30,000 a year; manager $0. Owner's income?","a":60000,"unit":"$","why":"$90,000 − $30,000 = $60,000."},
  {"t":"num","q":"A business's cash flow is $120,000 and businesses like it sell at 2.6 times. Estimated price?","a":312000,"unit":"$","why":"$120,000 × 2.6 = $312,000."},
  {"t":"spot","q":"Which due-diligence step is missing a check?","steps":["Matched 3 years of tax returns to bank statements","Confirmed the lease transfers, with 5 years left","Took the seller's word on add-backs without receipts","Checked no customer is over 20% of sales"],"a":2,"why":"Add-backs need proof. Unproven ones inflate cash flow and the price."},
  {"t":"write","kind":"scenario","q":"A seller says, \"The business makes $80,000, it's just not all on the tax returns.\" How do you respond?","starter":"I'd say ...","look":["You'll pay for what can be proven (tax returns, bank deposits)","Unreported income is a legal and tax risk, not value","Price off verified cash flow","Ask for proof or walk away"]}
 ],
 sources:[["BizBuySell: 2025 year in review (median sale $350,000; 2.61 times cash flow)","https://www.bizbuysell.com/blog/2025-year-in-review/"],["SBA: buy an existing business or franchise","https://www.sba.gov/franchise"],["SBA: 7(a) loans","https://www.sba.gov/funding-programs/loans/7a-loans"]]},
"4.7": {title:"Valuation and exit", mins:55, split:[3,10,40], exMins:40,
 skill:"Value a small business two ways, and plan how you'll eventually leave it on your terms.",
 core:`<p>Your business is probably your biggest asset. Knowing what it's worth guides decisions years before you sell: a business that runs without you, with clean books and steady customers, is worth far more.</p>
<h3>Method 1: multiple of SDE</h3>
<p><b>Seller's discretionary earnings (SDE)</b> is the cash flow one full-time owner gets: net profit plus the owner's own pay, plus interest, depreciation, and one-time or personal costs you can prove.</p>
<p class="formula">Value ≈ SDE × multiple</p>
<p>Small businesses sold through BizBuySell went for an average of 2.61 times cash flow in 2025. Multiples are higher for businesses with recurring revenue, many customers, documented systems, and a team; lower for ones that depend on the owner.</p>
<h3>Method 2: discounted cash flow (DCF)</h3>
<p>A dollar years from now is worth less than a dollar today, especially from a risky small business. DCF adds up future cash flows, each shrunk by a <b>discount rate</b> that reflects risk (small businesses often use 20% to 30%).</p>
<p class="formula">Today's value of a future amount = amount ÷ (1 + discount rate)<sup>years</sup></p>
<p>Use both methods. If they're far apart, an assumption is off.</p>
<h3>Ways to exit</h3>
<ul><li><b>Sell</b> to an outside buyer, often with SBA financing and a transition period.</li>
<li><b>Sell to employees or a manager</b>, sometimes paid over time.</li>
<li><b>Pass to family.</b></li>
<li><b>Keep it and hire a manager</b>, taking profits as an owner.</li>
<li><b>Close</b> and sell the equipment: the lowest value.</li></ul>
<p>The personal side (taxes on a sale, retirement, estate) is in the Money course, lessons 4.1 and 4.4.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing, year 4.</b> Revenue $240,000.</p>
<div class="scroll"><table class="t"><tr><th>SDE build-up</th><th>$</th></tr>
<tr><td>Schedule C net profit (owner's pay is included, as with any sole owner)</td><td>92,000</td></tr>
<tr><td>+ Depreciation</td><td>3,000</td></tr><tr><td>+ Loan interest</td><td>1,000</td></tr><tr><td>+ One-time website rebuild (receipts)</td><td>4,000</td></tr><tr><td><b>SDE</b></td><td><b>100,000</b></td></tr></table></div>
<p><b>Multiple method:</b> $100,000 × 2.61 = <b>$261,000</b>. Range at 2 to 3 times: $200,000 to $300,000.</p>
<p><b>DCF method:</b> a buyer would hire a manager at $55,000, leaving $45,000 a year, growing 5% a year. Discount rate 25%. The next 5 years' cash flows ($47,250 to $57,433) are worth <b>$137,447</b> today. The years after that, valued at year 5 as $57,433 × 1.05 ÷ (25% − 5%) = $301,522, are worth $98,803 today. Total: <b>$236,250</b>.</p>
<p>The two methods land close ($236,000 to $261,000). To raise the value: more clients on annual contracts, a trained manager, and SOPs, so a buyer isn't buying the owner's job.</p>
<h3>Your turn: finish this one</h3>
<p>Harbor Coffee Cart: net profit $14,000, depreciation $1,700, loan interest $700. Seasonal, owner-run businesses like it often sell for 1.5 to 2.5 times SDE.</p>
<ol><li>SDE: ___</li><li>Value range: ___</li><li>One change that would raise the multiple: ___</li></ol>
<details><summary>Check your answer</summary><p>SDE: $14,000 + $1,700 + $700 = <b>$16,400</b>. Range: <b>$24,600 to $41,000</b>. The cart, permit, and regulars are most of the value, so a multi-year permit or a lead barista who stays would raise it most.</p></details>`,
 exercise:{prompt:"Value your practice business two ways, using your three-statement model's numbers or a year-3 estimate. Estimates are fine.<br>\n<i>SDE build-up, line by line: ___. Multiple I'll use and why: ___. Value by multiple: $___. DCF: yearly cash flow to a buyer after paying a manager $___, growth ___%, discount rate ___%, value $___. Why the two differ: ___. My preferred exit and rough timing: ___. Three things that would raise the value most: ___.</i><br>\n<b>A strong answer has:</b> SDE built from real lines with proof noted, a multiple justified by your business's traits, a DCF with a manager's pay taken out, both values compared, and value drivers tied to lessons you've done (SOPs, retention, team)."},
 quiz:[
  {q:"Net profit $50,000, depreciation $5,000, interest $2,000, one-time legal bill $3,000. SDE?", o:["$50,000","$55,000","$60,000","$45,000"], a:2, why:"$50,000 + $5,000 + $2,000 + $3,000 = $60,000."},
  {q:"Which raises a small business's multiple most?", o:["The owner does everything personally","Recurring customers, a team, and written systems","A new logo","More debt"], a:1, why:"Buyers pay more when the business runs without the seller."},
  {q:"$10,000 two years from now, at a 25% discount rate, is worth today about:", o:["$10,000","$8,000","$6,400","$5,000"], a:2, why:"$10,000 ÷ 1.25² = $6,400."}
 ],
 practice:[
  {"t":"num","q":"SDE $80,000; multiple 2.5. Value?","a":200000,"unit":"$","why":"$80,000 × 2.5 = $200,000."},
  {"t":"num","q":"$20,000 a year from now at a 25% discount rate is worth how much today?","a":16000,"unit":"$","why":"$20,000 ÷ 1.25 = $16,000."},
  {"t":"spot","q":"Which SDE add-back is wrong?","steps":["Depreciation $4,000","Loan interest $1,500","Owner's family vacation \"for networking,\" no business purpose","One-time equipment repair with receipts $2,000"],"a":2,"why":"Add-backs must be real business costs a buyer won't have. A personal vacation run through the books isn't proof of earnings and is a tax problem."},
  {"t":"write","kind":"explain","q":"Why is a business that depends on its owner worth less to a buyer?","starter":"Because ...","look":["Customers or skills may leave when the owner leaves","The buyer must replace the owner's work and pay for it","Risk is higher, so the multiple and DCF value fall","Fix: SOPs, team, recurring contracts"]}
 ],
 sources:[["BizBuySell: 2025 year in review (2.61 times cash flow)","https://www.bizbuysell.com/blog/2025-year-in-review/"],["SBA: close or sell your business","https://www.sba.gov/business-guide/manage-your-business/close-or-sell-your-business"],["SEC: Beginners' guide to financial statements","https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements"]]},
"AI4": {title:"AI governance: policies, audits, and return", mins:50, split:[3,10,35], exMins:35, ai:true,
 skill:"Write an AI policy for your business, keep an inventory of every AI tool and agent, audit them, and prove each one earns its cost.",
 core:`<p>By Level 4 you may have several AI tools and agents, some handing work to each other. Without rules, nobody knows what each one can see or do, and mistakes repeat quietly. <b>Governance</b> is the set of rules and checks that keeps AI useful and safe. (Building multi-agent systems is taught in the AI Automation course, lesson 4.8. This lesson is the owner's oversight.)</p>
<h3>Four parts</h3>
<ol><li><b>Policy (one page):</b> what AI may and may not do, what data it may see, who approves new tools, and how customers reach a human. Staff sign it.</li>
<li><b>Inventory:</b> a list of every AI tool and agent: its job, rung on the autonomy ladder (lesson AI1), data it can reach, owner, and monthly cost.</li>
<li><b>Audits:</b> monthly, sample its work (say 20 items), count errors, and read any complaints. Quarterly, check access: remove what it no longer needs.</li>
<li><b>Return on investment:</b> hours saved × your hourly value, plus extra sales, minus tool cost and checking time. Cut tools that don't pay.</li></ol>
<p>The US government's NIST AI Risk Management Framework organizes the same idea as <b>govern, map, measure, manage</b>. You don't need the whole framework, but its four verbs are a good checklist.</p>
<p class="formula">Monthly ROI = (hours saved × hourly value + extra contribution) − (tool cost + checking time × hourly value)</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's AI inventory and quarterly review.</b> Owner time is valued at $50 an hour.</p>
<div class="scroll"><table class="t"><tr><th>Tool or agent</th><th>Rung</th><th>Hours saved a month</th><th>Cost + checking</th><th>Monthly ROI</th><th>Errors in audit</th></tr>
<tr><td>Post drafting</td><td>2</td><td>24</td><td>$60 + 4 h ($200)</td><td>$1,200 − $260 = $940</td><td>1 of 20</td></tr>
<tr><td>Missed-call text-back</td><td>4</td><td>8 + 1 extra client ($576)</td><td>$90 + 1 h ($50)</td><td>$400 + $576 − $140 = $836</td><td>0 of 20</td></tr>
<tr><td>Transaction sorting</td><td>2</td><td>5</td><td>$30 + 1 h ($50)</td><td>$250 − $80 = $170</td><td>3 of 20</td></tr>
<tr><td>Report-writing agent</td><td>2</td><td>2</td><td>$120 + 2 h ($100)</td><td>$100 − $220 = −$120</td><td>6 of 20</td></tr></table></div>
<p><b>Decisions:</b> keep the first three. The report agent loses $120 a month and has a 30% error rate, so stop it and rewrite its instructions before trying again. Remove its access to client accounts today.</p>
<h3>Your turn: finish this one</h3>
<p>Balsam Box's customer-question agent saves 10 hours a month at $20 an hour, costs $40 a month, and takes 2 hours a month to check. Its audit found 2 wrong answers out of 20, both about shipping dates during the holidays.</p>
<ol><li>Monthly ROI: ___</li><li>Error rate: ___</li><li>Keep, change, or stop? ___</li></ol>
<details><summary>Check your answer</summary><p>ROI: 10 × $20 − ($40 + 2 × $20) = $200 − $80 = <b>$120</b>. Error rate: 2 ÷ 20 = <b>10%</b>. <b>Change:</b> keep it, but add the holiday shipping cutoffs to its instructions and send any shipping-date question to the owner in December.</p></details>`,
 exercise:{prompt:"Write the AI governance pack for your practice business. Estimates are fine.<br>\n<i>One-page AI policy: may do ___; may never do ___; data it may and may not see ___; who approves new tools ___; how customers reach a human ___. Inventory of every AI tool or agent: job, rung, data, owner, cost: ___. Audit plan: sample size, how often, who checks: ___. ROI for each tool with the formula: ___. One tool to keep, change, or stop, and why: ___.</i><br>\n<b>A strong answer has:</b> a policy that keeps money, signing, hiring, and tax filings with a person; an inventory with data access listed; a sampling audit with a number; ROI that subtracts checking time; and a decision that follows from the numbers.", tool:"ai"},
 quiz:[
  {q:"An AI tool saves 6 hours a month at $40 an hour, costs $50, and takes 1 hour to check. Monthly ROI?", o:["$240","$190","$150","$200"], a:2, why:"$240 − ($50 + $40) = $150."},
  {q:"Why audit a sample of an agent's work every month?", o:["To slow it down","To catch errors and drift before customers do","It's required by law for all businesses","To raise its rung automatically"], a:1, why:"Quiet repeated errors are the main risk."},
  {q:"The NIST AI framework's four functions are:", o:["Plan, do, check, act","Govern, map, measure, manage","Build, test, ship, sell","Ask, draft, act, report"], a:1, why:"Govern, map, measure, manage."}
 ],
 practice:[
  {"t":"num","q":"An agent saves 12 hours a month at $30 an hour, costs $100 a month, and takes 3 hours to check. Monthly ROI?","a":170,"unit":"$","why":"12 × $30 = $360. Minus $100 and 3 × $30 = $90. $360 − $190 = $170."},
  {"t":"num","q":"An audit of 25 agent replies finds 4 errors. Error rate, in percent?","a":16,"unit":"%","why":"4 ÷ 25 = 16%."},
  {"t":"spot","q":"Which line in this AI policy is a problem?","steps":["AI drafts; a person approves anything sent to customers","Customers can always reach a person by phone or email","Agents may approve refunds under $500 on their own","Staff may not paste customer payment data into AI tools"],"a":2,"why":"Refunds move money. Keep money decisions with a person."},
  {"t":"write","kind":"explain","q":"Why should ROI subtract the time you spend checking an AI tool's work?","starter":"Because ...","look":["Checking time is a real cost","A tool can look profitable but lose money once checking is counted","Gives a number example","Better instructions can cut checking time and raise ROI"]}
 ],
 sources:[["NIST: AI Risk Management Framework","https://www.nist.gov/itl/ai-risk-management-framework"],["FTC: keep your AI claims in check (2023)","https://www.ftc.gov/business-guidance/blog/2023/02/keep-your-ai-claims-check"],["Salesforce: State of Agentic AI takeaways for small business (Oct 2026)","https://www.salesforce.com/blog/small-business/takeaways-from-the-state-of-agentic-ai-report-for-smb/"]]}
},

// Levels 2-4: skills and assessments set; full lessons unlock after Level 1.
outlines: {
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
