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

"2.1": {title:"Legal setup: structure, registration, and licenses", mins:40, split:[7,12,20], exMins:20, split:[7,12,15],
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
"2.2": {title:"Startup costs and funding", mins:45, split:[5,10,30], exMins:30, split:[5,10,15],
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
"2.3": {title:"Pricing and break-even", mins:40, split:[4,10,25], exMins:25, split:[4,10,15],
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
"2.4": {title:"Getting paid and keeping books", mins:50, split:[6,12,30], exMins:30, split:[6,12,15],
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
"2.5": {title:"The 13-week cash forecast", mins:55, split:[6,10,40], exMins:40, split:[6,10,15],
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
"2.6": {title:"Your first 10 customers", mins:45, split:[5,12,30], exMins:30, split:[5,12,15],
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
"2.7": {title:"Taxes for a new owner", mins:45, split:[5,12,30], exMins:30, split:[5,12,15],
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

"2.9": {title:"Your plan and a mentor's review", mins:55, split:[4,8,45], exMins:45, split:[4,8,15],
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
"AI2": {title:"AI for marketing and sales", mins:35, split:[4,8,25], exMins:25, split:[4,8,15], ai:true,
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
 sources:[["Intuit QuickBooks 2026 AI Impact Report","https://www.intuit.com/blog/global-stories/ai-impact-report/"],["Salesforce: State of Agentic AI takeaways for small business (Oct 2026)","https://www.salesforce.com/blog/small-business/takeaways-from-the-state-of-agentic-ai-report-for-smb/"]]}
},

// Levels 2-4: skills and assessments set; full lessons unlock after Level 1.
outlines: {
"3.1":["Reading financial statements","Read a real company's 10-K from SEC EDGAR.","5 ratios + one-page memo"],
"3.2":["Three-statement model","Link P&L, balance sheet, and cash flow.","Model that balances, 12 months"],
"3.3":["Monthly close and owner's dashboard","Close the books each month and track 5 to 7 numbers that run the business, including the weekly cash forecast.","Three monthly closes + a one-page dashboard"],
"3.4":["Payroll and the compliance calendar","Payroll taxes, Maine withholding and unemployment, and every yearly filing in one calendar.","Compliance calendar for 12 months"],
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
