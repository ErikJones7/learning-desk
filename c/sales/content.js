// Course content. Trusted, written by the course author.
(() => {
const B = "https://claude.ai/artifact/N6XpPSbpCLeL3RM7oTBhiN";
const boc = (lesson, label) => `<a href="${B}" target="_blank" rel="noopener">Business Owner Course ${lesson}${label ? ": " + label : ""}</a>`;
window.COURSE = {
boc: B,
levels: [
 {id:"L1", n:1, title:"Message", sub:"Know who buys and why, and say it so they act.",
  lessons:["1.1","1.2","1.3","1.4","1.5","1.6","1.7","AI1"],
  capstone:"Positioning and Offer Pack for your own service: research summary (10 switch interviews or 100 mined reviews), positioning statement, offer with pricing tiers, one landing page in AIDA or PAS form, a discovery call script, and a tracking plan with UTM links and a target cost per lead.",
  checks:["Every claim in the copy points to a quote or number from your research","Target cost per lead is calculated backwards from the funnel tool","Copy passes the FTC check in lesson 1.5 (no unproven claims, no fake or incentivized reviews)"],
  proof:"5 discovery calls held with real Maine business owners who are not friends or family, each scored 14 of 20 or better on the call scorecard, and one landing page live with tracked visits. If your business sells to consumers: 20 logged counter, phone, or message conversations using ask, recommend, close (lesson 1.6) instead of the 5 calls."},
 {id:"L2", n:2, title:"Channels", sub:"Get attention and leads from search, social, email, and ads.",
  lessons:["2.1","2.2","2.3","2.4","2.5","2.6","2.7","AI2"],
  capstone:"Channel Test Report: a $300 to $500 test across 2 channels with a written hypothesis, targeting, creative, tracking, daily log, and a keep, change, or kill decision per channel.",
  checks:["Every link in the test carries UTM tags","Pass threshold (target cost per lead) was written before spending","Email list practices meet CAN-SPAM"],
  proof:"One campaign hits its target cost per lead with at least 20 qualified leads, for you or a pilot client."},
 {id:"L3", n:3, title:"Sales", sub:"Prospect, run discovery, handle objections, and close.",
  lessons:["3.1","3.2","3.3","3.4","3.5","3.6","3.7","AI3"],
  capstone:"Recorded mock sales call (20 to 30 minutes, with a business owner or a role-play partner) scored on the call scorecard, plus a live pipeline of 30 or more prospects with stage conversion rates.",
  checks:["Call scorecard 16 of 20 or better","Pipeline shows conversion between every stage","Proposal uses value-based pricing with three options"],
  proof:"A signed client paying at least $500 a month (or a $1,000 project) who is not a friend or family member."},
 {id:"L4", n:4, title:"Mastery", sub:"Deliver marketing as a paid service and prove results.",
  lessons:["4.1","4.2","4.3","4.4","4.5","4.6","4.7","AI4"],
  capstone:"Client 90-Day Growth Plan and Results Report: research, strategy, budget split, test calendar, attribution setup, and a monthly report showing what changed and what you'll do next.",
  checks:["Report ties marketing spend to revenue, not just clicks","At least one A/B test reported with sample size and confidence","Budget split justified with evidence"],
  proof:"A client renews after 90 days, or a campaign holds its target cost per lead for 3 months, plus a written case study the client approves."}
],

lessons: {
"1.1": {title:"How the revenue engine works", mins:35, split:[6,14,15], exMins:15,
 skill:"Map any business's path from stranger to paying client, and work backwards from a revenue goal to the leads and budget it needs.",
 core:`<p><b>Marketing</b> creates and captures demand: it gets the right people to notice you, trust you, and raise their hand. <b>Sales</b> turns a raised hand into a signed agreement. In a small business you do both, and you'll do both for clients, so you need to see them as one system.</p>
<p>That system is a <b>funnel</b>: each stage loses people, and each stage has a conversion rate you can measure and improve.</p>
<table class="t"><tr><th>Stage</th><th>What happens</th><th>Number to track</th></tr>
<tr><td>Reach</td><td>People see your ad, post, listing, or email</td><td>Impressions, cost per click (CPC)</td></tr>
<tr><td>Visit</td><td>They click to your page or profile</td><td>Click-through rate (CTR)</td></tr>
<tr><td>Lead</td><td>They give contact info or call</td><td>Conversion rate, cost per lead (CPL)</td></tr>
<tr><td>Meeting</td><td>They book and show up to a call</td><td>Booking rate, show rate</td></tr>
<tr><td>Client</td><td>They sign and pay</td><td>Close rate, customer acquisition cost (CAC)</td></tr></table>
<p><b>Work backwards.</b> Pros never start with "let's run some ads." They start with the goal and divide by each rate: clients needed ÷ close rate = calls needed, calls ÷ show rate = bookings, bookings ÷ booking rate = leads, leads ÷ conversion rate = clicks, clicks × CPC = budget. That tells you what a lead is <i>worth</i> before you spend a dollar.</p>
<p><b>The one trap: rates are decimals.</b> 25% means 0.25, so dividing by 25% is the same as multiplying by 4. Work one step at a time and check that each number <b>gets bigger</b> as you move up the funnel, since more people enter than come out. Example: 4 clients ÷ 0.25 close rate = 16 calls held; 16 ÷ 0.80 show rate = 20 calls booked. If you get a smaller number, you multiplied instead of divided.
<p><b>Awareness levels.</b> Copywriter Eugene Schwartz sorted buyers by how much they already know: <i>unaware</i> of the problem, <i>problem-aware</i>, <i>solution-aware</i>, <i>product-aware</i>, and <i>most aware</i> (ready to buy). Someone searching "Portland HVAC marketing agency" is solution-aware. A roofer scrolling Facebook is often unaware. Each level needs a different message, and mismatching them is the most common reason ads "don't work."</p>
<p>You already know unit economics and LTV from ${boc("1.6", "Unit economics")}. This course builds on that: CAC is the funnel's output.</p>
<div class="card lime"><h3 style="margin-top:0">When buyers are consumers: the funnel with no sales call</h3>
<p>A café, a gift shop, a dog groomer, or a house cleaner sells to people, not businesses. There's usually <b>no discovery call</b>. The listing, menu, website, or counter does the selling, and the funnel is shorter:</p>
<table class="t"><tr><th>Stage</th><th>What happens</th><th>Number to track</th></tr>
<tr><td>Reach</td><td>They see your Google profile, post, sign, or ad</td><td>Profile views, impressions</td></tr>
<tr><td>Action</td><td>They tap directions, call, book online, or walk in</td><td>Actions on your profile, bookings, foot traffic</td></tr>
<tr><td>First purchase</td><td>They buy once</td><td>New customers, average order</td></tr>
<tr><td>Return</td><td>They come back and tell friends</td><td>Repeat rate, visits per year</td></tr></table>
<p>The backwards math works the same way, but two numbers matter more than close rate: <b>average order</b> and <b>how often they come back</b>. A café customer worth $6 once is worth $6 × 2 visits a month × 12 months = $144 a year if they return. Raising the repeat rate is usually cheaper than buying more first visits.</p></div>`,
 example:`<p><b>Worked example: your own first 2 clients a month from Google search ads.</b> Rates below use the WordStream 2025 median for all industries (CPC $5.26, conversion rate 7.52%). The close, show, and booking rates are guesses for a new service; you'll replace them with your own data.</p>
<ul><li>Goal: 2 new clients a month. Close rate on calls: 25%. So you need 2 ÷ 0.25 = <b>8 calls held</b>.</li>
<li>Show rate 80%: 8 ÷ 0.80 = <b>10 calls booked</b>.</li>
<li>30% of leads book a call: 10 ÷ 0.30 = 33.3, so about <b>34 leads</b>.</li>
<li>7.52% of clicks become leads: 33.3 ÷ 0.0752 = <b>443 clicks</b>.</li>
<li>443 × $5.26 = <b>$2,330 a month</b> in ads. CAC = $2,330 ÷ 2 = <b>$1,165</b> per client.</li></ul>
${VIZ.funnel({title:"The funnel behind 2 clients a month", sub:"Read up from the bottom: each stage is the one below divided by its rate.", fmt:"n1",
 stages:[["Clicks ($2,330 at $5.26)", 443.3],["Leads", 33.3],["Calls booked", 10],["Calls held", 8],["Clients", 2]],
 rates:["7.52% of clicks become leads","30% of leads book","80% show up","25% close"]})}
<p>At $800 a month and $576 contribution, that CAC pays back in about 2 months, which is acceptable, but the budget is more than you want to risk. That's the lesson: paid search works, but early on, referrals and direct outreach (Level 3) win clients for far less. You'd only find that out by doing the math first.</p>`,
 drill:`<ol><li>Open the Funnel calculator. Change the close rate from 25% to 40%. Write down the new budget. Which single rate moved the budget most?</li>
<li>Pick 3 local businesses you've seen advertise (a dentist, a contractor, a restaurant). For each, name the awareness level of their audience and the funnel stage their ad targets.</li></ol>`,
 exercise:{prompt:"Set a 6-month client goal for your marketing service (1 new client a month is a fine start). Run it through the Funnel calculator. No real rates yet? Keep the worked example's rates and say so; you'll replace them with your own. Write down the leads, calls, and budget it needs, which rate you're least sure of, and how you'll find the real number.", tool:"funnel"},
 quiz:[
  {q:"You want 4 clients, close 25% of calls held, and 80% of booked calls show up. How many calls must you book?", o:["16","20","25","5"], a:1, why:"4 ÷ 0.25 = 16 held, then 16 ÷ 0.80 = 20 booked. Each step up the funnel gets bigger."},
  {q:"You need 3 clients and close 30% of calls held. How many calls must you hold?", o:["9","10","1","30"], a:1, why:"3 ÷ 0.30 = 10 calls."},
  {q:"Cost per lead is $60 and 1 in 5 leads becomes a client. What is the CAC from ads alone?", o:["$12","$60","$300","$65"], a:2, why:"$60 × 5 leads per client = $300."},
  {q:"A roofer scrolling Facebook who hasn't thought about marketing is at which awareness level?", o:["Most aware","Product-aware","Solution-aware","Unaware"], a:3, why:"They don't yet see a problem, so a hard sell won't land."},
  {q:"Why do pros work the funnel backwards from the goal?", o:["It sounds better to clients","It shows what each lead is worth and what budget is needed before spending","Ad platforms require it","It removes the need to track"], a:1, why:"Backwards math sets targets you can test against."}
 ],
 practice:[
  {"t":"num","q":"You want 3 clients a month. You close 30% of calls held and 75% of booked calls show up. How many calls must be booked?","a":13.33,"tol":0.7,"unit":"calls","hint":"Work up one step at a time: clients ÷ close rate, then ÷ show rate.","why":"3 ÷ 0.30 = 10 calls held; 10 ÷ 0.75 = 13.3, so book about 14."},
  {"t":"num","q":"You need 40 leads. 8% of clicks become leads, and each click costs $4. What's the monthly ad budget?","a":2000,"unit":"$","why":"40 ÷ 0.08 = 500 clicks; 500 × $4 = $2,000."},
  {"t":"order","q":"Put the funnel stages in order, from first contact to paying.","items":["Reach: they see your ad, post, or listing","Visit: they click to your page or profile","Lead: they give contact info or call","Meeting: they book and show up to a call","Client: they sign and pay"],"why":"Each stage is smaller than the one before it."},
  {"t":"spot","q":"Which step of this backwards funnel math is wrong? Goal: 2 clients, 25% close rate, 80% show rate.","steps":["Calls held = 2 ÷ 0.25 = 8","Calls booked = 8 × 0.80 = 6.4","Leads = calls booked ÷ booking rate","Clicks = leads ÷ conversion rate"],"a":1,"why":"Going up the funnel, divide by the rate: 8 ÷ 0.80 = 10 booked. The number should get bigger, not smaller."},
  {"t":"write","kind":"scenario","q":"Name the awareness level of each person, and what your ad should say first: (a) a dentist searching \"dental marketing Portland Maine\"; (b) a plumber who's never thought about missed calls.","look":["(a) is solution-aware: lead with why you're the right choice among options","(b) is unaware: start with the problem, e.g. how many jobs voicemail loses","Explains that the message must match what they already know"]},
  {"t": "num", "q": "A café wants 120 new customers a month. It guesses 40% of people who tap \"directions\" on its Google profile come in and buy, and 5% of profile views tap directions. How many profile views does it need each month?", "a": 6000, "tol": 50, "unit": "views", "hint": "Work up: customers ÷ 0.40 = direction taps, then ÷ 0.05.", "why": "120 ÷ 0.40 = 300 direction taps; 300 ÷ 0.05 = 6,000 profile views."}
 ],
 sources:[["WordStream/LocalIQ: Google Ads benchmarks 2025 (16,446 campaigns)","https://www.wordstream.com/blog/2025-google-ads-benchmarks"],["Eugene Schwartz, Breakthrough Advertising (1966), chapter on the five stages of awareness","https://en.wikipedia.org/wiki/Eugene_Schwartz"]]},

"1.2": {title:"Customer research from raw material", mins:30, split:[4,13,15], exMins:15, rw:true,
 skill:"Run a switch interview and mine reviews to collect the exact words customers use, then sort them into pushes, pulls, anxieties, and habits.",
 core:`<p>Great copy is mostly <b>found, not written</b>. The rawest material is what customers already say: in interviews, in reviews, in sales calls, in the questions they ask. Pros collect that "voice of customer" (VOC) before writing anything.</p>
<p><b>Jobs to be done and the switch interview.</b> People don't buy a marketing service. They "hire" it to make progress: "get my phone ringing in the slow season," "stop losing jobs to the guy with 200 reviews." Bob Moesta's switch interview reconstructs the moment someone switched from one solution to another, like a documentary. You ask about the <i>first thought</i> ("when did you first realize you needed help?"), the <i>passive looking</i>, the <i>active looking</i>, the <i>decision</i>, and the <i>first use</i>.</p>
<p>Every switch is shaped by <b>four forces</b>:</p>
${VIZ.forces({title:"The four forces on every switch", sub:"A switch happens only when the top row outweighs the bottom row.", cells:[
 {to:1, t:"Push of the situation", d:"\"Winter is dead and I had to lay off a guy.\""},{to:1, t:"Pull of the new solution", d:"\"My cousin's shop gets calls from Google every week.\""},
 {to:0, t:"Anxiety of the new", d:"\"I paid an agency once and got nothing but reports.\""},{to:0, t:"Habit of the present", d:"\"Word of mouth has always been enough.\""}]})}
<p>Your marketing must strengthen push and pull, and <b>shrink anxiety and habit</b>. Most beginners only talk about pull.</p>
<p><b>Review mining.</b> Google, Yelp, and Facebook reviews of businesses (and of marketing agencies) are free VOC. Read 50 to 100 reviews, copy exact phrases into a sheet, and tag each one: push, pull, anxiety, habit, or outcome. Pay special attention to 3-star reviews. They hold the most specific complaints. Reviews matter to buyers too: in BrightLocal's 2025 survey of 1,026 US consumers, 74% read reviews on two or more sites before choosing a local business.</p>
<p>The ${boc("1.4", "Customer discovery interviews")} lesson covered problem interviews. This goes deeper: switch interviews with people who <i>already bought</i>, and mining the words for copy.</p>`,
 example:`<p><b>Mining reviews of Maine marketing agencies (illustrative, paraphrased).</b> You read 60 Google reviews of agencies serving Maine businesses and tag phrases:</p>
<table class="t"><tr><th>Phrase</th><th>Force</th></tr>
<tr><td>"finally someone who answers the phone"</td><td>Anxiety (past agencies ghosted)</td></tr>
<tr><td>"we were booked through October"</td><td>Pull (outcome)</td></tr>
<tr><td>"monthly report was just vanity numbers"</td><td>Anxiety</td></tr>
<tr><td>"didn't have to learn any of it myself"</td><td>Pull (effort removed)</td></tr>
<tr><td>"locked into a 12-month contract"</td><td>Anxiety</td></tr></table>
<p><b>Pattern:</b> the biggest anxieties are being ignored, paying for reports with no calls, and long contracts. So your offer should promise a reply within one business day, report on calls and booked jobs (not likes), and run month to month. You didn't invent that. The market told you.</p>`,
 drill:`<ol><li>Pull 30 Google reviews (any rating) of one Maine business type you'd like to serve, such as HVAC or dental. Copy 15 exact phrases into the Swipe file with the tag "VOC" and a force label.</li>
<li>Role-play the switch interview with the tutor: ask it to play a plumber who hired an agency last year, and practice getting to the "first thought" moment.</li></ol>`,
 exercise:{prompt:"Generate your switch interview script, then run it with 2 business owners who bought any outside help (marketing, bookkeeping, a website) in the past 2 years. Record their four forces here, with exact quotes.", tool:"jtbd"},
 quiz:[
  {q:"In the four forces, 'I paid an agency once and got nothing' is:", o:["Push","Pull","Anxiety","Habit"], a:2, why:"It's fear about the new solution, which works against switching."},
  {q:"Who should you interview for a switch interview?", o:["Anyone who might buy someday","People who recently switched to a solution","Only your friends","Competitors"], a:1, why:"Recent switchers can reconstruct a real decision, not guess at a hypothetical."},
  {q:"Why are 3-star reviews especially useful?", o:["They're the most common","They often hold the most specific, balanced complaints","Google ranks them first","They're always fake"], a:1, why:"Mixed reviews explain exactly what fell short."},
  {q:"Most beginner marketing focuses only on:", o:["Pull","Habit","Anxiety","Push and anxiety"], a:0, why:"Beginners pitch benefits and ignore the fears and habits blocking the switch."}
 ],
 practice:[
  {"t":"order","q":"Put the moments of a switch interview in order.","items":["First thought: when they first realized they needed help","Passive looking: noticing options without acting","Active looking: comparing and asking around","Deciding: choosing one and paying","First use: what happened when they started"],"why":"You're reconstructing their story like a documentary, in the order it happened."},
  {"t":"spot","q":"These review phrases were tagged with a force. Which tag is wrong?","steps":["\"Our last agency never called back\": anxiety","\"We've always gotten work by word of mouth\": habit","\"Phones were dead all winter\": push","\"Locked into a 12-month contract\": pull"],"a":3,"why":"A long contract is a worry that stops people switching, so it's anxiety. Pull is the attraction of the new solution."},
  {"t":"num","q":"You tag 80 review phrases. 20 are anxiety. What percent of phrases are anxiety?","a":25,"unit":"%","why":"20 ÷ 80 = 0.25 = 25%."},
  {"t":"write","kind":"explain","q":"Why does most beginner marketing only talk about pull, and what does it miss?","look":["Pull is the shiny benefits of your offer","It ignores anxiety (fear of switching) and habit (comfort with the current way)","Those two often decide whether someone buys","Gives an example of reducing anxiety, like month-to-month terms"]},
  {"t":"write","kind":"mistake","q":"Rewrite this switch-interview question so it gets a real story: \"Would you ever hire a marketing company?\"","look":["Asks about a real past decision","Aims for the first thought or a specific moment","Doesn't pitch or ask about the future"]}
 ],
 sources:[["Clayton Christensen et al., 'Know Your Customers' Jobs to Be Done', Harvard Business Review (2016)","https://hbr.org/2016/09/know-your-customers-jobs-to-be-done"],["BrightLocal Local Consumer Review Survey 2025","https://www.brightlocal.com/learn/local-consumer-review-survey-2025/"]]},

"1.3": {title:"Positioning", mins:35, split:[2,12,20], exMins:20,
 skill:"Write a positioning statement that names your real competitive alternatives, your unique strengths, the value they create, and the best-fit customer.",
 core:`<p>Positioning is the <b>context</b> that makes your offer obviously the right choice for a specific buyer. Without it, you're "a marketing person," compared on price with every nephew who knows Instagram.</p>
<p>April Dunford's method, from <i>Obviously Awesome</i>, works in this order. The order matters:</p>
<ol><li><b>Competitive alternatives.</b> What would the customer do if you didn't exist? Usually not another agency. It's "do nothing," "my nephew," "boost a post myself," or "a big national agency."</li>
<li><b>Unique attributes.</b> What do you have that those alternatives don't? (Local, fast replies, AI-assisted so you're cheaper, focus on one trade.)</li>
<li><b>Value.</b> What does each attribute let the customer do? Translate features to outcomes.</li>
<li><b>Best-fit customers.</b> Who cares the most about that value? Be specific: trade, size, location, situation.</li>
<li><b>Market category.</b> The frame that makes your value obvious ("missed-call follow-up for Maine contractors" vs "digital marketing agency").</li></ol>
<p><b>Niching works</b> because it lets you be the obvious choice. "Marketing for HVAC companies in southern Maine" beats "marketing for small businesses" on every page of the funnel: higher click-through, higher close rate, and you get better faster because every client teaches you about the next one.</p>
<p>Write it as: <i>For [best-fit customer] who [situation], [your service] is the [category] that [key value]. Unlike [main alternative], we [unique attribute].</i></p>`,
 example:`<p><b>Positioning the AI-assisted marketing service.</b></p>
<table class="t"><tr><th>Step</th><th>Answer</th></tr>
<tr><td>Alternatives</td><td>Owner does it at night; a relative; a Portland agency at $2,500+ a month; nothing (word of mouth)</td></tr>
<tr><td>Unique attributes</td><td>AI handles missed-call text-back and review requests within minutes; one niche; month to month; reports booked jobs</td></tr>
<tr><td>Value</td><td>Fewer lost leads, more reviews, no time spent, no long contract risk</td></tr>
<tr><td>Best fit</td><td>Owner-operated HVAC, plumbing, and electrical shops in Cumberland and York counties with 2 to 10 trucks, busy enough to miss calls</td></tr>
<tr><td>Category</td><td>Lead follow-up and reviews service for trades</td></tr></table>
<p><b>Statement:</b> For owner-run HVAC and plumbing shops in southern Maine who miss calls when they're on a job, our service is the lead follow-up and reviews system that turns missed calls into booked jobs and more 5-star reviews. Unlike a Portland agency, we're month to month and report booked jobs, not likes.</p>
<p>This is a guess to test. Your switch interviews (1.2) either confirm the alternatives and anxieties or change them.</p>`,
 drill:`<ol><li>Write 3 different positioning statements for 3 different niches (trades, dental, short-term rentals). Ask the tutor which one has the strongest unique attribute, and why.</li>
<li>Find 3 Maine marketing agencies' home pages. In one line each, write who they're for and what category they claim. Note how many say "all businesses."</li></ol>`,
 exercise:{prompt:"Build your positioning with the Positioning canvas. Paste your statement here, and list the evidence (quotes or numbers) behind each part. Mark anything that's still a guess.", tool:"positioning"},
 quiz:[
  {q:"In Dunford's method, what do you define first?", o:["Market category","Your logo","Competitive alternatives","Price"], a:2, why:"Everything else is relative to what the customer would otherwise do."},
  {q:"The most common competitive alternative for a small business owner is often:", o:["A big ad agency","Doing nothing or doing it themselves","A university","A bank"], a:1, why:"Inertia is your toughest competitor."},
  {q:"Why does a narrow niche usually raise close rates?", o:["It's cheaper to print","The buyer sees you as the specialist built for them","It avoids taxes","It removes the need for proof"], a:1, why:"Specific fit makes you the obvious choice."},
  {q:"'AI-assisted' is a unique attribute. Its value to a client might be:", o:["We use AI","Replies to missed calls in under 2 minutes, at a lower monthly price","AI is the future","It sounds modern"], a:1, why:"Value is what the attribute lets the customer get or avoid."}
 ],
 practice:[
  {"t":"order","q":"Put April Dunford's positioning steps in order.","items":["Competitive alternatives","Unique attributes","Value","Best-fit customers","Market category"],"why":"Start from what buyers would do without you, and end with the frame that makes your value obvious."},
  {"t":"spot","q":"Which line of this positioning statement is weakest?","steps":["For owner-run HVAC shops in southern Maine who miss calls on jobs","our service is the lead follow-up and reviews system","that helps businesses grow and succeed online","Unlike a Portland agency, we're month to month and report booked jobs"],"a":2,"why":"\"Grow and succeed online\" is vague and could be anyone. Name a specific value, like turning missed calls into booked jobs."},
  {"t":"write","kind":"teach","q":"Explain to a friend why \"marketing for HVAC companies in southern Maine\" can win more clients than \"marketing for small businesses.\"","look":["The buyer sees a specialist built for them","Higher click-through and close rates","You learn faster because each client is like the next","Mentions the trade-off: fewer total prospects"]},
  {"t":"write","kind":"scenario","q":"Write a positioning statement for a different niche (dental offices or short-term rentals) using the template: For [who] who [situation], [service] is the [category] that [value]. Unlike [alternative], we [attribute].","look":["Specific best-fit customer and situation","A real alternative, often do nothing or DIY","A value, not a feature","An attribute the alternative doesn't have"]}
 ],
 sources:[["April Dunford, Obviously Awesome (2019), and her positioning resources","https://pagetwo.com/book/obviously-awesome/"]]},

"1.4": {title:"Offer design", mins:35, split:[4,13,20], exMins:20,
 skill:"Build an offer with a clear outcome, proof, risk reversal, and three price tiers, and score how much it reduces the buyer's risk and effort.",
 core:`<p>An offer is more than a price. It's the full package: <b>what they get, what result they can expect, how fast, how much work it takes them, what happens if it doesn't work, and what it costs.</b> A strong offer can turn the same traffic into twice the clients.</p>
<p><b>The value equation.</b> Alex Hormozi (<i>$100M Offers</i>) frames perceived value as:</p>
<div class="formula">Value = (Dream outcome × Perceived likelihood of achieving it) ÷ (Time delay × Effort and sacrifice)</div>
<p>You raise value by making the outcome bigger and more believable (proof, specifics) and by cutting the wait and the work. For a busy owner, "you do nothing but approve a text once a week" is worth a lot.</p>
<p><b>Risk reversal.</b> Remove the buyer's biggest anxiety (from your research in 1.2). Options: month to month, a pilot at a lower price, a performance guarantee ("if we don't book 5 extra jobs in 60 days, the next month is free"), or a setup fee refund. Only promise what you control and can measure.</p>
<p><b>Three tiers.</b> Offer good, better, best. Most buyers pick the middle, and the top tier makes it look reasonable (anchoring). Each tier should differ by outcome, not just a longer list.</p>
<p>Price from value, not cost. You cover cost-plus, competitor, and value pricing in ${boc("2.3", "Pricing and break-even")}; the Pricing tool there gives your floor.</p>
<div class="card lime"><h3 style="margin-top:0">Offers for consumer buyers</h3>
<p>The value equation still works when you sell to people instead of businesses. The tools look different:</p>
<ul><li><b>Bundles:</b> coffee and a pastry for less than both apart. A bundle raises the average order and makes the choice easy.</li>
<li><b>Good, better, best:</b> a dog groomer's Bath ($45), Full groom ($70), and Spa day ($95). Most people pick the middle.</li>
<li><b>First-visit offer:</b> lowers the risk of trying you. Make it something that brings them back, like a free drink on the second visit, not a deep discount that trains them to wait for sales.</li>
<li><b>Loyalty:</b> a punch card or "every 6th wash free" targets the repeat rate, the biggest lever from lesson 1.1.</li>
<li><b>Guarantee:</b> "If you don't love the cut, we'll fix it free within 7 days." Keep it specific and keep your word.</li></ul>
<p><b>The rules for "free" and "sale."</b> The FTC's guide on the word "free" says to state any conditions clearly up front ("free with any purchase over $20"), and not to raise the regular price to cover the free item. Don't announce a sale off a "regular" price you never actually charged. Seasonal urgency is fine when it's true ("apple cider donuts through October").</p></div>`,
 example:`<p><b>Offer for HVAC and plumbing shops.</b></p>
<table class="t"><tr><th>Tier</th><th>Outcome</th><th>Includes</th><th>Price</th></tr>
<tr><td>Starter</td><td>Never lose a missed call</td><td>Missed-call text-back, booking link, monthly call report</td><td>$400/mo</td></tr>
<tr><td><b>Growth</b></td><td>More calls and more 5-star reviews</td><td>Starter + review requests after each job + Google Business Profile posts weekly</td><td><b>$800/mo</b></td></tr>
<tr><td>Dominate</td><td>Own local search in your town</td><td>Growth + Google Ads management (ad spend separate) + quarterly strategy call</td><td>$1,500/mo</td></tr></table>
<p><b>Risk reversal:</b> month to month; first 30 days at half price; if the reviews system doesn't add 10 new Google reviews in 60 days, month 3 is free. <b>Proof:</b> none yet, so offer the first 3 clients a founding rate in exchange for a case study. Never invent results or testimonials.</p>
<p><b>Value check:</b> one extra furnace install is worth $5,000 or more to the shop. If Growth produces 2 extra jobs a month, $800 is cheap.</p>`,
 drill:`<ol><li>In the Offer builder, score your offer on all four value levers. Change one lever (for example, add a guarantee) and watch the score move.</li>
<li>Write 3 guarantees for your service. Cross out any you can't measure or don't control.</li></ol>`,
 exercise:{prompt:"Build your three-tier offer in the Offer builder. Paste the output here. For each tier, name the anxiety from your research it answers.", tool:"offer"},
 quiz:[
  {q:"Which change raises perceived value in the value equation?", o:["Longer onboarding","Making the client do more work","Showing proof the result is likely","Hiding the price"], a:2, why:"Perceived likelihood is in the numerator."},
  {q:"Why include a high top tier most clients won't buy?", o:["To confuse buyers","It anchors the middle tier as reasonable","It's required by law","To lower prices"], a:1, why:"Anchoring makes the middle option feel like the sensible pick."},
  {q:"A good guarantee should be:", o:["As big as possible","Something you control and can measure","Unconditional on everything","Kept secret"], a:1, why:"A guarantee you can't keep becomes a refund problem and a trust problem."},
  {q:"With no clients yet, the honest way to get proof is:", o:["Write sample testimonials","Offer early clients a founding rate in exchange for a case study","Buy reviews","Copy another agency's results"], a:1, why:"Fake or borrowed results are deceptive, and the FTC rule bans fake testimonials."}
 ],
 practice:[
  {"t":"spot","q":"Which guarantee should you cross out?","steps":["Month to month, cancel with 30 days' notice","First 30 days at half price","If we don't add 10 Google reviews in 60 days, month 3 is free","We guarantee you'll double your revenue this year"],"a":3,"why":"You don't control the client's revenue and can't measure your share of it. Only promise what you control."},
  {"t":"order","q":"Order these from least to most perceived value for a busy owner, all at the same price.","items":["A report of what was posted","Posts done for you, you approve each one","Posts done for you, approve once a week in one batch","Same as above, plus a guarantee on new reviews"],"why":"Less effort for them and more certainty of the result both raise perceived value."},
  {"t":"num","q":"One extra furnace install is worth $5,000 to a shop. If your $800 Growth plan brings 2 extra installs a month, how many dollars of jobs does the shop get per $1 it pays you?","a":12.5,"tol":0.1,"unit":"dollars","why":"2 × $5,000 = $10,000. $10,000 ÷ $800 = $12.50 of jobs per $1."},
  {"t":"write","kind":"explain","q":"Why do three tiers usually sell more than one price, even though most people pick the middle?","look":["The top tier anchors the middle as reasonable","Buyers compare options instead of deciding yes or no","Tiers should differ by outcome, not just a longer list"]},
  {"t": "write", "kind": "build", "q": "Build an offer for a consumer business you could start (a groomer, café, cleaner, or shop): three options, one first-visit offer, and one guarantee.", "look": ["Three options that differ by result, not just by more stuff", "A first-visit offer that brings people back rather than only discounting", "A guarantee that is specific and that you control", "Any \"free\" offer states its conditions up front, and no fake sale prices"], "starter": "Option 1:\\nOption 2 (the one most should pick):\\nOption 3:\\nFirst-visit offer:\\nGuarantee:"}
 ],
 sources:[["FTC Guide Concerning Use of the Word \"Free\" and Similar Representations, 16 CFR Part 251", "https://www.ftc.gov/legal-library/browse/rules/guide-concerning-use-word-free-similar-representations"],["Alex Hormozi, $100M Offers (2021): the value equation","https://www.acquisition.com/"],["FTC Rule on the Use of Consumer Reviews and Testimonials (2024)","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"]]},

"1.5": {title:"Direct response copywriting", mins:40, split:[4,13,25], exMins:25,
 skill:"Write a headline, ad, and landing page using AIDA or PAS, built from customer language, specific claims, and real proof, that passes an FTC check.",
 core:`<p><b>Direct response copy</b> asks the reader to do one thing now: call, book, reply. Its success is measured, not admired. Two structures cover most of what you'll write:</p>
<table class="t"><tr><th>AIDA</th><th>PAS</th></tr>
<tr><td><b>Attention</b>: a headline that stops the right person<br><b>Interest</b>: why this matters to them<br><b>Desire</b>: the outcome, with proof<br><b>Action</b>: one clear next step</td>
<td><b>Problem</b>: name it in their words<br><b>Agitate</b>: what it costs them<br><b>Solution</b>: your offer as the way out, with proof and a call to action</td></tr></table>
<p>Use PAS for problem-aware readers, AIDA when you need to build interest first.</p>
<p><b>Rules that separate pros from amateurs:</b></p>
<ul><li><b>Steal their words.</b> Use the exact phrases from your VOC research. "Missed calls" beats "lead capture optimization."</li>
<li><b>Be specific.</b> "Replies to missed calls in 90 seconds" beats "fast response." Specific numbers feel true.</li>
<li><b>One reader, one action.</b> Write to one owner. Ask for one thing.</li>
<li><b>Headline does 80% of the work.</b> Write 10 before you pick one.</li>
<li><b>Proof beats claims.</b> Screenshots, numbers, named reviews, case studies.</li></ul>
<p><b>The law.</b> FTC rules apply to you and to work you do for clients. Ads must be truthful, not misleading, and claims must be backed by evidence <i>before</i> you make them. The FTC's 2024 rule (effective October 21, 2024) bans fake reviews and testimonials, including AI-generated ones, buying positive reviews, undisclosed insider reviews, and fake follower counts, and lets the FTC seek civil penalties. The Endorsement Guides require clear disclosure when a reviewer got paid, free product, or has a connection to the business.</p>
<div class="card lime"><h3 style="margin-top:0">How to: put up a simple landing page and a Google Business Profile</h3>
<p>The Level 1 proof needs a live page. You don't need a developer.</p>
<p><b>Landing page (about 2 hours)</b></p>
<ol><li>Pick a builder with a free or cheap plan and a built-in form: Google Sites, Carrd, Wix, or Squarespace all work. Check current prices on their sites.</li>
<li>Build one page, top to bottom: headline, the problem in the customer's words, your offer, proof (real only), one button (call, book, or a short form), and your name, town, phone, and email.</li>
<li>Connect the form so entries reach your email, then send yourself a test entry.</li>
<li>Optional: buy a domain name and connect it with the builder's own steps.</li>
<li>Open the page on your phone. Most local visitors will see it there first.</li>
<li>Add Google Analytics (how-to in lesson 1.7) and use UTM links when you share it.</li></ol>
<p><b>Google Business Profile (about 1 hour, plus verification)</b></p>
<ol><li>Go to business.google.com, sign in, and add your business. If it already exists, claim it.</li>
<li>Use your real business name. Google's guidelines don't allow extra keywords or towns in the name, and profiles that add them can be suspended.</li>
<li>Pick the most specific primary category, then a few secondary ones.</li>
<li>Choose an address if customers come to you, or a service area if you go to them (you can hide your home address).</li>
<li>Add your phone, website, and hours, then verify. Google picks the method (often a short video, sometimes a call, text, or postcard), and it can take a few days.</li>
<li>Add real photos, your services with prices, and a first post. Then ask real customers for reviews, with no payment or reward tied to a good rating (FTC rule, lesson 1.5).</li></ol></div>`,
 example:`<p><b>PAS Google Business Profile post for a plumbing client.</b></p>
<p><i>Problem:</i> "Called a plumber and got voicemail?"<br>
<i>Agitate:</i> "When your basement's taking on water, waiting for a call back isn't an option."<br>
<i>Solution:</i> "At [Shop], every call gets a text back within 2 minutes, day or night, with a link to book. Licensed in Maine since 2009. Book now: [link]"</p>
<p><b>FTC check:</b> "within 2 minutes" is true only if the system is live and tested. "Licensed since 2009" must be verifiable. You would <b>not</b> write "Portland's #1 plumber" without evidence, and you would not post a "customer quote" you made up.</p>
<p><b>Headline variants for your own landing page</b> (test them later, in 1.7): "Stop losing jobs to voicemail." / "Every missed call, texted back in 2 minutes." / "More 5-star reviews for Maine trades, without asking awkwardly."</p>`,
 drill:`<ol><li>Write 10 headlines for your landing page in 10 minutes. Use at least 3 exact phrases from your research. Save the best 3 to the Swipe file.</li>
<li>Rewrite this vague line 3 ways using specifics: "We help businesses grow online."</li>
<li>Paste one draft into the tutor and ask it to flag any claim that needs proof under FTC rules.</li></ol>`,
 exercise:{prompt:"Use the Copy drafter to write a PAS landing page for your own service, using VOC phrases from lesson 1.2. Paste the final version here, and list each claim with the evidence behind it.", tool:"copy"},
 quiz:[
  {q:"PAS stands for:", o:["Price, Audience, Sale","Problem, Agitate, Solution","Promise, Action, Scarcity","Proof, Ask, Send"], a:1, why:"Problem, Agitate, Solution."},
  {q:"Which line is stronger direct response copy?", o:["Leading-edge digital solutions","We help businesses grow","Every missed call texted back in 2 minutes","Quality you can trust"], a:2, why:"Specific, concrete, and tied to a pain the reader feels."},
  {q:"Under FTC rules, when must you have evidence for an ad claim?", o:["Only if a customer complains","Before you make the claim","Within 90 days","Never, for small businesses"], a:1, why:"Substantiation is required before the claim runs."},
  {q:"A client asks you to have AI write 20 five-star reviews. Under the FTC's 2024 rule this is:", o:["Fine if they're realistic","Fine if posted slowly","Prohibited, and civil penalties can apply","Only a Google policy issue"], a:2, why:"The rule bans fake reviews, explicitly including AI-generated ones."}
 ],
 practice:[
  {"t":"order","q":"Put the parts of PAS in order, with what each does.","items":["Problem: name it in their words","Agitate: show what it costs them","Solution: your offer as the way out","Call to action: one clear next step"],"why":"PAS starts from the pain the reader already feels."},
  {"t":"spot","q":"Which line of this ad needs to come out before it runs?","steps":["Called a plumber and got voicemail?","When water's coming in, waiting for a call back isn't an option","Every call gets a text back within 2 minutes (system live and tested)","Voted Portland's #1 plumber! (no award or survey behind it)"],"a":3,"why":"Claims need evidence before you make them. An unsupported \"#1\" claim is deceptive under FTC rules."},
  {"t":"write","kind":"mistake","q":"Rewrite \"We help businesses grow online\" into one specific line a Maine contractor would care about.","look":["Specific customer or situation","A concrete outcome or number they'd feel","Uses customer words, not marketing jargon","Every claim is something you could prove"]},
  {"t":"write","kind":"scenario","q":"A client asks you to have AI write 15 five-star reviews \"to get started.\" What do you tell them, and what do you offer instead?","look":["It's banned under the FTC's 2024 rule, with civil penalties","Offers a real alternative: ask every customer for a review","Keeps the relationship: explains it protects their business"]},
  {"t": "order", "q": "Put the Google Business Profile setup steps in order.", "items": ["Sign in at business.google.com and add or claim the business", "Enter the real business name, with no extra keywords", "Choose the primary category", "Set an address or a service area", "Add phone, website, and hours, then verify", "Add photos, services, and a first post, then ask real customers for reviews"], "why": "Name, category, and location come first because verification checks them. Reviews come once the profile is live."}
 ],
 sources:[["Google: guidelines for representing your business on Google", "https://support.google.com/business/answer/3038177"],["Google Business Profile Help: add or claim your Business Profile", "https://support.google.com/business/answer/2911778"],["FTC: Advertising and marketing basics (truth in advertising)","https://www.ftc.gov/business-guidance/advertising-marketing/advertising-marketing-basics"],["FTC: final rule banning fake reviews and testimonials (Aug 2024)","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"],["Federal Register: Trade Regulation Rule on the Use of Consumer Reviews and Testimonials, 16 CFR Part 465","https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials"],["FTC: Endorsement Guides, what people are asking","https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking"]]},

"1.6": {title:"Discovery calls", mins:30, split:[4,13,15], exMins:15, rw:true,
 skill:"Run a 20-minute discovery call that uncovers and quantifies the prospect's problem, handles an objection, and books a clear next step.",
 core:`<p>A discovery call is where most small deals are won or lost. Its job isn't to pitch. It's to <b>find out whether there's a costly problem you can solve, and help the owner see the cost themselves.</b></p>
<p><b>SPIN.</b> Neil Rackham's team studied 35,000 sales calls and found that in larger sales, the best sellers asked four kinds of questions in order:</p>
<table class="t"><tr><th>Type</th><th>Purpose</th><th>Example</th></tr>
<tr><td><b>S</b>ituation</td><td>Facts (keep few)</td><td>"How do new jobs come in today?"</td></tr>
<tr><td><b>P</b>roblem</td><td>Find difficulties</td><td>"What happens to calls when you're on a roof?"</td></tr>
<tr><td><b>I</b>mplication</td><td>Make the cost real</td><td>"How many of those callers go to someone else? What's a typical job worth?"</td></tr>
<tr><td><b>N</b>eed-payoff</td><td>Let them state the value</td><td>"If every missed call got a text in 2 minutes, what would that mean for the slow season?"</td></tr></table>
<p><b>What recordings show.</b> Gong analyzed 519,000 recorded discovery calls: the most successful asked <b>11 to 14 questions</b> and went deep on <b>3 to 4 problems</b> rather than skimming many. In a separate look at 326,000 calls, sellers talked about 57% of the time on won deals vs 62% on lost ones. Listen more than feels natural.</p>
<p><b>Call structure (20 minutes):</b> 1) Set an agenda and ask permission ("If it's not a fit, I'll tell you"). 2) Situation, briefly. 3) Problem and implication: quantify the cost. 4) Need-payoff. 5) Summarize their words back. 6) Next step with a date.</p>
<p><b>Objections.</b> Use LAER: <b>Listen</b> fully, <b>Acknowledge</b> ("that makes sense"), <b>Explore</b> with a question ("when you say too expensive, compared to what?"), then <b>Respond</b>. Most objections are anxiety or habit from the four forces in disguise. The Objection bank has responses for the common ones.</p>
<div class="card lime"><h3 style="margin-top:0">When there's no discovery call: ask, recommend, close</h3>
<p>At a counter, on the phone, or in a booking message, you get 1 to 3 minutes, not 20. The same idea works in small form: understand before you suggest.</p>
<ol><li><b>Ask 2 or 3 questions</b> about the person and the use, not the product. "Who's it for? What's the occasion? What did you have in mind to spend?"</li>
<li><b>Recommend one thing</b> and say why, in their words. "Since you ride gravel roads on weekends, this one. The wider tires are the reason."</li>
<li><b>Handle the objection with LAER</b>, short form. "That makes sense. Is it the price, or not sure it's the right fit?"</li>
<li><b>Ask for the sale or the next step.</b> "Want me to ring it up, or hold it till Saturday?"</li></ol>
<p><b>Price-shopping phone calls.</b> For consumer services (cleaning, landscaping, grooming), the first question is often "How much?" Answer with a range, then ask 2 questions to give a real price: "Most homes run $120 to $180. How many bedrooms, and when was it last deep-cleaned?" A bare number invites them to hang up and compare. A question keeps the conversation going and gets you the facts for a real quote.</p>
<p><b>Your Level 1 proof if you sell to consumers:</b> instead of 5 discovery calls with owners, log 20 counter, phone, or message conversations using this pattern. Note what you asked, what you recommended, and whether they bought.</p></div>`,
 example:`<p><b>Excerpt: discovery with a Scarborough plumber (role-play).</b></p>
<p><i>You:</i> When you're under a sink and the phone rings, what happens?<br>
<i>Owner:</i> Goes to voicemail. I call back at night.<br>
<i>You:</i> How many people leave a message vs hang up?<br>
<i>Owner:</i> Honestly, most hang up. Maybe 5 a week.<br>
<i>You:</i> Of those, how many would you guess end up calling someone else?<br>
<i>Owner:</i> Probably all of them, if it's urgent.<br>
<i>You:</i> What's an average job worth to you?<br>
<i>Owner:</i> Four hundred, more for water heaters.<br>
<i>You:</i> So if even half of those 5 were real jobs, that's around $1,000 a week walking to someone else?<br>
<i>Owner:</i> ...Yeah. I hadn't put it that way.</p>
<p>Notice: no pitch yet. The owner calculated the cost ($4,000 a month) and said it out loud. An $800 service now looks small. Then: "Would it make sense for me to show you how the text-back works on Thursday at 4?"</p>`,
 drill:`<ol><li>Generate your call script. Read it aloud 3 times, timing yourself. Cut anything that takes more than 20 minutes.</li>
<li>Objection reps: open the Objection bank, press "Practice," and answer 5 random objections out loud using LAER. Then type your best one and ask the tutor to grade it.</li>
<li>Role-play a full call with the tutor (ask it to play a skeptical owner). Write it up in the Call scorecard; Claude scores it.</li></ol>`,
 exercise:{prompt:"Book and hold one real discovery call with a Maine business owner (it can be a practice call; tell them you're learning). Score it on the Call scorecard. Write here: the 3 problems you found, the cost they named, the objection, and the next step.", tool:"callscript"},
 quiz:[
  {q:"In SPIN, which questions make the cost of a problem real?", o:["Situation","Problem","Implication","Need-payoff"], a:2, why:"Implication questions explore consequences and cost."},
  {q:"Gong's analysis of 519,000 discovery calls found the best calls:", o:["Covered 10+ problems quickly","Asked 11 to 14 questions and went deep on 3 to 4 problems","Had no questions","Pitched in the first minute"], a:1, why:"Depth on a few problems beat breadth."},
  {q:"The first step of LAER when you hear 'it's too expensive' is:", o:["Offer a discount","Listen fully","Argue the value","End the call"], a:1, why:"Listen, Acknowledge, Explore, Respond."},
  {q:"Why let the owner state the value (need-payoff) instead of telling them?", o:["It's faster","People believe what they say themselves more than what they're told","It avoids pricing","It's required"], a:1, why:"Self-stated value is far more persuasive."}
 ],
 practice:[
  {"t":"order","q":"Put the SPIN question types in order.","items":["Situation: a few facts about how things work now","Problem: find what's difficult","Implication: make the cost real","Need-payoff: let them say what fixing it would mean"],"why":"Facts, then problems, then costs, then value, in their words."},
  {"t":"num","q":"An owner misses 6 calls a week. Half are real jobs worth $400 each, and all of them go to a competitor. What's that worth over a 4-week month?","a":4800,"unit":"$","why":"6 × 0.5 = 3 jobs a week × $400 = $1,200 a week × 4 = $4,800 a month."},
  {"t":"spot","q":"A prospect says \"It's too expensive.\" Which step of this LAER response goes wrong?","steps":["Listen: let them finish without interrupting","Acknowledge: \"That makes sense, it's a real cost.\"","Explore: \"I can do 20% off if you sign today.\"","Respond: tie the price to the cost of missed jobs they named"],"a":2,"why":"Explore means asking a question, like \"Compared to what?\" Discounting skips finding out what's really behind the objection."},
  {"t":"write","kind":"scenario","q":"Write one implication question and one need-payoff question for a dentist who says \"we get a lot of last-minute cancellations.\"","look":["Implication question makes the cost real (empty chairs × value per visit)","Need-payoff question lets the dentist state the value of fixing it","Neither question pitches your service"]},
  {"t": "write", "kind": "scenario", "q": "A customer walks into a bike shop and says \"I'm just looking.\" Write the next 6 to 8 lines of the conversation using ask, recommend, close.", "look": ["Asks 2 or 3 questions about how they'll ride or what they need before suggesting anything", "Recommends one option and gives a reason tied to their answer", "Handles a price or fit objection by exploring it first", "Ends by asking for the sale or a clear next step"], "starter": "You:\\nCustomer:\\nYou:"}
 ],
 sources:[["Neil Rackham, SPIN Selling (1988), based on 35,000 sales calls","https://en.wikipedia.org/wiki/SPIN_selling"],["Gong Labs: the discovery call (519,000 calls analyzed)","https://www.gong.io/resources/labs/deal-closing-discovery-call/"],["Gong Labs: talk-to-listen ratio (326,000 calls)","https://www.gong.io/resources/labs/talk-to-listen-conversion-ratio/"]]},

"1.7": {title:"Measuring what works", mins:35, split:[5,11,20], exMins:20,
 skill:"Tag every link with UTMs, track leads by source in a campaign tracker, and calculate CPL, CAC, and whether a test result is real.",
 core:`<p>If you can't tell which ad, post, or email produced a client, you can't improve it, and you can't prove your value to a client. Measurement is what lets you charge for marketing.</p>
<p><b>UTM tags.</b> Add these to any link you share so Google Analytics 4 (GA4) knows where a visit came from: <code>utm_source</code> (google, facebook, newsletter), <code>utm_medium</code> (cpc, social, email), <code>utm_campaign</code> (spring-hvac), and optionally <code>utm_content</code> to tell two ads apart. Keep them lowercase and consistent. Use the UTM builder tool.</p>
<p><b>Key events.</b> In GA4, mark the actions that matter (form submit, call click, booking) as key events. Visits are not results.</p>
<p><b>Numbers to track</b> per campaign, every week: spend, clicks, leads, calls, clients, revenue. From those: <b>CPL</b> = spend ÷ leads, <b>cost per call</b>, <b>CAC</b> = spend ÷ clients, and <b>return on ad spend</b> = revenue ÷ spend. Set a <b>target CPL</b> before you start, from your funnel math (1.1): if a client is worth $1,500 to you and 1 in 8 leads becomes a client, you can pay up to about $187 a lead and break even.</p>
<p><b>Is the difference real?</b> If headline A gets 6 leads from 100 visits and B gets 9, B isn't proven better. With small numbers, chance swings results. The A/B test checker uses a standard two-proportion test: aim for 95% confidence before declaring a winner, and decide the sample size before starting.</p>
${VIZ.intervals({title:"Why 6 vs 9 leads out of 100 proves nothing", sub:"Dots are the measured rates; bars are where the true rate could plausibly be (95% range). The ranges overlap almost completely: confidence is only 58%, and you'd need about 1,205 visitors per version.", domain:[0,20],
 rows:[{l:"Headline A: 6 of 100", p:6, lo:2.8, hi:12.5},{l:"Headline B: 9 of 100", p:9, lo:4.8, hi:16.2}]})}
<p>${boc("3.5", "Marketing and sales systems")} turns this tracking into a funnel dashboard. Here you set up the tracking that feeds it.</p>
<div class="card lime"><h3 style="margin-top:0">How to: install Google Analytics 4 and mark key events</h3>
<ol><li>Go to analytics.google.com and create an account, then a property (your business name, your time zone, US dollars).</li>
<li>Add a <b>web data stream</b> with your page's address. Leave <b>enhanced measurement</b> on: it records page views, scrolls, outbound clicks, and form use without code.</li>
<li>Copy the <b>Measurement ID</b> (it starts with G-). Most builders (Wix, Squarespace, Carrd) have a Google Analytics field: paste it there. Otherwise paste the Google tag code into the page's head section.</li>
<li>Check it works: open the <b>Realtime</b> report, visit your page on your phone, and watch for your visit. Standard reports can take a day or two to fill in.</li>
<li>Submit your own form once, then find that event (often form_submit or generate_lead) under Admin, then Data display, then Events, and <b>mark it as a key event</b>. If your form sends people to a thank-you page, you can create an event for that page view instead.</li>
<li>Don't mark page views as a key event. A visit is not a result. Mark only actions worth money: a form, a call click, a booking.</li></ol>
<p>Then use UTM links (above) so each key event shows the source that produced it.</p></div>`,
 example:`<p><b>Tracking two small tests for your own service.</b></p>
<table class="t"><tr><th>Campaign</th><th>Spend</th><th>Clicks</th><th>Leads</th><th>Clients</th><th>CPL</th><th>CAC</th></tr>
<tr><td>Google search "hvac marketing maine"</td><td>$300</td><td>58</td><td>4</td><td>1</td><td>$75</td><td>$300</td></tr>
<tr><td>Facebook ad to trades owners</td><td>$300</td><td>210</td><td>7</td><td>0</td><td>$43</td><td>none yet</td></tr></table>
<p>Facebook has the cheaper lead, but Google has the only client. Lead quality differs by awareness level (1.1): searchers are solution-aware. Don't kill Facebook yet: 7 leads is too few to judge close rate. Decide in advance: "Each channel gets 15 leads; then compare cost per client."</p>
<p>The links you'd use: <code>yoursite.com/hvac?utm_source=google&amp;utm_medium=cpc&amp;utm_campaign=hvac-test-1</code> and <code>...utm_source=facebook&amp;utm_medium=paid-social&amp;utm_campaign=hvac-test-1</code>.</p>`,
 drill:`<ol><li>Build UTM links for 3 places you'll share your landing page (email signature, a Facebook post, a Google Business Profile post).</li>
<li>In the A/B test checker, enter 100 visits and 6 leads vs 100 visits and 9 leads. Note the confidence. Then try 1,000 vs 1,000 with the same rates.</li>
<li>Add your two test campaigns to the Campaign tracker with a target CPL.</li></ol>`,
 exercise:{prompt:"Write your tracking plan: the key events you'll mark in GA4, the UTM naming rules you'll use, your target CPL with the math behind it, and the sample size at which you'll judge a test.", tool:"tracker"},
 quiz:[
  {q:"$450 of spend produced 9 leads and 2 clients. What is CPL?", o:["$225","$50","$45","$90"], a:1, why:"$450 ÷ 9 = $50."},
  {q:"Which UTM parameter would hold 'email'?", o:["utm_source","utm_medium","utm_campaign","utm_term"], a:1, why:"Medium is the type of channel: cpc, email, social."},
  {q:"Headline A: 5 leads per 100 visits. Headline B: 8 per 100. What can you conclude?", o:["B is better","A is better","Not enough data to be confident","Stop testing"], a:2, why:"At these sample sizes, the gap is well within chance."},
  {q:"Why set a target CPL before spending?", o:["Ad platforms require it","So you judge results against a rule, not your mood","To spend more","It lowers CPC"], a:1, why:"A pre-set threshold prevents moving the goalposts."}
 ],
 practice:[
  {"t":"num","q":"$600 of spend produced 15 leads and 3 clients. What's the CPL?","a":40,"unit":"$","why":"$600 ÷ 15 = $40 per lead."},
  {"t":"num","q":"A client is worth $1,200 to you and 1 in 6 leads becomes a client. What's the most you can pay per lead and break even?","a":200,"unit":"$","why":"$1,200 ÷ 6 = $200 per lead."},
  {"t":"spot","q":"Which UTM link breaks the naming rules?","steps":["utm_source=google&utm_medium=cpc&utm_campaign=hvac-test-1","utm_source=facebook&utm_medium=paid-social&utm_campaign=hvac-test-1","utm_source=Newsletter&utm_medium=Email&utm_campaign=HVAC Test","utm_source=gbp&utm_medium=organic&utm_campaign=hvac-test-1"],"a":2,"why":"Keep UTMs lowercase, with no spaces. \"Email\" and \"email\" show up as different rows in GA4."},
  {"t":"write","kind":"explain","q":"Headline A got 6 leads from 100 visits and B got 9. Your client wants to switch everything to B. What do you say?","look":["The difference could be chance with this few visits","Check it in the A/B test checker for 95% confidence","Agree a sample size in advance and keep testing"]},
  {"t": "spot", "q": "Which GA4 setup step is wrong?", "steps": ["Create an account and a property in your time zone", "Add a web data stream with enhanced measurement on", "Paste the G- Measurement ID into your site builder", "Check the Realtime report while visiting the page on your phone", "Mark page_view as your main key event"], "a": 4, "why": "A page view is a visit, not a result. Mark actions worth money, like a form submit, call click, or booking."}
 ],
 sources:[["Google Analytics Help: set up Analytics for a website", "https://support.google.com/analytics/answer/9304153"],["Google Analytics Help: URL builders and UTM parameters","https://support.google.com/analytics/answer/10917952"],["Google Analytics Help: about key events","https://support.google.com/analytics/answer/9267568"],["WordStream/LocalIQ: Google Ads benchmarks 2025","https://www.wordstream.com/blog/2025-google-ads-benchmarks"]]},

"AI1": {title:"AI agents for research, copy, and call prep", mins:35, split:[3,10,20], exMins:20, ai:true,
 skill:"Set up AI workflows for review mining, copy variants, and call prep, with a human check at every step that touches a customer or a claim.",
 core:`<p>You learned the agent ladder in ${boc("AI1", "Where and how to use agentic AI")}. Here you apply it to marketing and sales work, where AI is strongest and where the legal risks are real.</p>
<table class="t"><tr><th>Task</th><th>What the agent does</th><th>Your check</th></tr>
<tr><td>Review mining</td><td>Reads 100 reviews you paste in, extracts exact phrases, tags push, pull, anxiety, habit</td><td>Spot-check 10 tags against the source</td></tr>
<tr><td>Copy variants</td><td>Writes 20 headlines from your VOC sheet and positioning statement</td><td>You pick, and verify every claim</td></tr>
<tr><td>Call prep</td><td>Before a call, summarizes the prospect's website, Google reviews, and ads, and suggests 5 SPIN questions</td><td>Read before the call; never quote anything unverified</td></tr>
<tr><td>Call review</td><td>Scores your call transcript against the scorecard and lists missed implication questions</td><td>Compare to your own score</td></tr>
<tr><td>Role-play</td><td>Plays a skeptical owner so you can rehearse objections</td><td>None needed</td></tr></table>
<p><b>Hard lines.</b> AI must never write reviews or testimonials (banned by the FTC rule), invent statistics or results, or send messages to prospects without your approval at this level. Recording calls has its own law: Maine is a one-party consent state for recording, but if anyone on the call is in an all-party state you need everyone's consent, so the safe habit is to ask "Mind if I record so I can focus on listening?" every time.</p>
<p><b>Prompt pattern that works:</b> give the agent a role, the raw material, the exact output format, and the rules. "You are a research assistant. Here are 80 reviews. Return a table: exact phrase, force (push, pull, anxiety, habit), review star rating. Quote only text that appears in the reviews."</p>`,
 example:`<p><b>A call-prep prompt you can reuse:</b></p>
<pre class="out">You are my sales research assistant. Before my discovery call with [business] in [town], Maine:
1. Summarize what they sell and who they serve, from their website.
2. Read their Google reviews. List the 3 most common praises and complaints, with exact quotes and star ratings.
3. Note whether they run Google or Facebook ads (check the Meta Ad Library and Google Ads Transparency Center).
4. Suggest 5 SPIN questions tied to what you found, with one implication question per problem.
Rules: quote only real text, link every source, say "not found" instead of guessing.</pre>
<p>This takes an agent with web access about 2 minutes and makes you sound like you've studied their business, because you have.</p>`,
 drill:`<ol><li>Paste 30 real reviews into the tutor with the review-mining prompt above. Check 10 of its tags by hand. How many did it get right?</li>
<li>Run the call-prep prompt on one real Maine business you might call. Verify every fact it returns.</li></ol>`,
 exercise:{prompt:"Pick 2 workflows from the table to start this week. For each, write the prompt you'll use, where its output goes, and your exact check step. Log how much time each saves over 2 weeks.", tool:"swipe"},
 quiz:[
  {q:"Which use of AI is banned by the FTC's 2024 rule?", o:["Drafting headlines","Summarizing reviews","Writing customer reviews or testimonials","Call role-play"], a:2, why:"AI-generated fake reviews and testimonials are explicitly prohibited."},
  {q:"An agent's call prep says the prospect 'won Best of Portland 2024.' Before using it you should:", o:["Use it, AI is accurate","Verify it from a source","Exaggerate it","Ignore all prep"], a:1, why:"Agents can invent facts. Verify anything you'll repeat."},
  {q:"Before recording a sales call, the safe habit is to:", o:["Record silently","Ask for consent every time","Only record clients","Never take notes"], a:1, why:"Some states require all parties to consent, so asking is always safe."},
  {q:"A good agent prompt includes:", o:["Just the task","Role, raw material, output format, and rules","As few words as possible","Your passwords"], a:1, why:"Clear inputs and rules get usable, checkable output."}
 ],
 practice:[
  {"t":"order","q":"Put the parts of a strong agent prompt in order.","items":["Role: who the agent is","Raw material: what it works from","Output format: exactly what to return","Rules: what it must and mustn't do"],"why":"Role, material, format, rules."},
  {"t":"spot","q":"Which use of an AI agent crosses a hard line?","steps":["Extract and tag phrases from 100 real reviews","Draft 20 headlines from your VOC sheet for you to choose from","Write 10 five-star reviews for a new client's Google profile","Summarize a prospect's website before a call"],"a":2,"why":"Fake reviews, including AI-written ones, are banned under the FTC's 2024 rule."},
  {"t":"num","q":"You check 10 of an agent's review tags and 7 are right. What percent did it get right?","a":70,"unit":"%","why":"7 ÷ 10 = 70%. Not good enough to trust unchecked."},
  {"t":"write","kind":"scenario","q":"Your call-prep agent says the prospect \"won Best of Portland 2024.\" What do you do before the call, and why?","look":["Verify it from a source before using it","Agents can invent or mix up facts","Never quote anything unverified to a prospect"]}
 ],
 sources:[["FTC: final rule banning fake reviews, including AI-generated ones","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"],["Maine Revised Statutes Title 15 §710: interception of communications (one-party consent)","https://legislature.maine.gov/statutes/15/title15sec710.html"],["Meta Ad Library","https://www.facebook.com/ads/library/"],["Google Ads Transparency Center","https://adstransparency.google.com/"]]}
},

outlines: {
"2.1":["Local SEO and Google Business Profile","Optimize a Google Business Profile, citations, and reviews so a local business shows in the map pack.","Before and after audit of one real profile with ranking checks in 3 towns"],
"2.2":["Keyword research and on-page SEO","Find what buyers search with Google Keyword Planner and Search Console, and write pages that rank.","Keyword map of 20 terms + 2 optimized pages"],
"2.3":["Content and social media","Plan and produce content that matches awareness levels; organic posting that earns leads.","30-day content calendar + results log"],
"2.4":["Email marketing","Build a list, write a welcome sequence, segment, and follow CAN-SPAM.","5-email welcome sequence with open and click rates"],
"2.5":["Google Ads search campaigns","Structure campaigns, match types, negative keywords, bidding, and ad copy.","Live campaign with target CPL written in advance"],
"2.6":["Meta ads","Audiences, creative testing, lead forms, and the Ad Library for research.","3-creative test with a winner chosen by the A/B checker"],
"2.7":["Landing pages and conversion rate","Build and test pages that turn visits into leads.","One page A/B tested to a confident result"],
"AI2":["AI agents for content and campaigns","Agents that draft content calendars, ad variants, and weekly performance summaries, with approval steps.","Two agent workflows running with a review log"],
"3.1":["Prospecting and cold outreach","Build lead lists and write cold email and call openers that follow CAN-SPAM and TCPA rules.","100 outreach attempts logged with reply rates"],
"3.2":["Qualification","Decide fast who is worth a proposal: budget, authority, need, timing.","Qualification checklist applied to 20 prospects"],
"3.3":["Proposals and presenting price","Write a proposal with three options and present it live.","2 proposals delivered"],
"3.4":["Objection handling and negotiation","Advanced objection work, tactical empathy, BATNA, and when to walk away.","Objection bank of 20 with recorded reps"],
"3.5":["CRM and pipeline","Run a pipeline with stages, follow-up cadences, and a forecast.","Pipeline of 30+ with stage conversion rates"],
"3.6":["Onboarding and client reporting","Kick off clients well and report results they understand.","Onboarding checklist + first monthly report"],
"3.7":["Retention, upsells, and referrals","Keep clients, grow accounts, and ask for referrals.","Referral system with 3 asks made"],
"AI3":["AI agents for prospecting and follow-up","Agents that research prospects, draft personalized outreach, and handle follow-up, within the law.","Prospecting agent with approval gate and compliance check"],
"4.1":["Analytics and attribution","GA4, Search Console, call tracking, and why attribution models disagree.","Attribution setup for a client with one insight memo"],
"4.2":["Experimentation","Design tests with sample sizes, run them, and read them honestly.","Test plan + 2 completed tests"],
"4.3":["Scaling paid media","Raise budgets without wrecking efficiency; diminishing returns.","Budget scaling plan with marginal CPL"],
"4.4":["Marketing strategy and planning","Brand vs activation, budget setting, and annual planning from evidence (Binet and Field, Ehrenberg-Bass).","Annual marketing plan for one client"],
"4.5":["Running a marketing service","Scoping, statements of work, retainer pricing, and delivery capacity.","SOW template + capacity model"],
"4.6":["Reporting and renewals","Reports that tie spend to revenue and win renewals.","Quarterly business review deck"],
"4.7":["Case studies and the referral engine","Turn results into proof that sells the next client, with consent and FTC compliance.","Published, client-approved case study"],
"AI4":["Multi-agent marketing operations","Agents that hand work to each other for research, production, and reporting; audits and ROI.","AI operations policy + ROI review"]
},

diagnostic: [
 {area:"Funnel math", q:"You want 4 clients a month. You close 25% of calls held, and 80% of booked calls show up. How many calls must be booked?", o:["16","20","5","25"], a:1, why:"4 ÷ 0.25 = 16 held; 16 ÷ 0.8 = 20 booked.", l:"1.1"},
 {area:"Funnel math", q:"Which buyer is 'solution-aware'?", o:["A roofer who doesn't think marketing is a problem","An owner searching 'marketing agency for contractors Maine'","A past client","Someone who's never heard of the business"], a:1, why:"They know a solution exists and are comparing options.", l:"1.1"},
 {area:"Research", q:"The best source for the exact words to use in an ad is:", o:["A thesaurus","Your own opinion of the product","Customer interviews and reviews","Competitors' slogans"], a:2, why:"Voice-of-customer language converts because it's how buyers think.", l:"1.2"},
 {area:"Research", q:"'We've always gotten work through word of mouth' is which force against switching?", o:["Push","Pull","Anxiety","Habit"], a:3, why:"It's the habit of the present.", l:"1.2"},
 {area:"Positioning", q:"The most common competitor for a small marketing service is usually:", o:["A national agency","The owner doing nothing or doing it themselves","Google","A bank"], a:1, why:"Inertia is the main alternative.", l:"1.3"},
 {area:"Offer", q:"Which change makes an offer more valuable without changing the price?", o:["A longer contract","Adding a guarantee you can keep","More jargon","Hiding the results"], a:1, why:"Lower risk raises perceived likelihood of the outcome.", l:"1.4"},
 {area:"Copy", q:"Which headline is better direct response copy?", o:["Innovative marketing solutions","Grow your business","Every missed call texted back in 2 minutes","We care about you"], a:2, why:"Specific and tied to a felt pain.", l:"1.5"},
 {area:"Copy", q:"A client wants you to post reviews written by their staff, unlabeled. That is:", o:["Normal practice","Fine if they're positive","Banned under the FTC's 2024 rule on reviews","Only a problem on Yelp"], a:2, why:"Undisclosed insider reviews are prohibited.", l:"1.5"},
 {area:"Sales", q:"On a discovery call, the best sellers mostly:", o:["Pitch features early","Ask questions and quantify the problem","Discount quickly","Talk 80% of the time"], a:1, why:"Discovery is about finding and sizing the problem.", l:"1.6"},
 {area:"Sales", q:"A prospect says 'It's too expensive.' Your first move is:", o:["Offer 20% off","Explain the value again","Ask what they're comparing it to","End the call"], a:2, why:"Explore before you respond.", l:"1.6"},
 {area:"Measurement", q:"$600 in ads produced 12 leads and 3 clients. What is the cost per client?", o:["$50","$200","$600","$1,800"], a:1, why:"$600 ÷ 3 = $200.", l:"1.7"},
 {area:"Measurement", q:"What does utm_medium usually hold?", o:["The ad's headline","The type of channel, like cpc or email","Your name","The price"], a:1, why:"Source is the site, medium is the channel type.", l:"1.7"},
 {area:"Channels", q:"Google Business Profile matters most for:", o:["National e-commerce","Showing up in local map results","Email lists","Hiring"], a:1, why:"It drives the local map pack.", l:"2.1"},
 {area:"Channels", q:"A negative keyword in Google Ads:", o:["Lowers your rating","Stops your ad showing for searches with that word","Is a bad review","Raises your bid"], a:1, why:"Negatives filter out irrelevant searches.", l:"2.5"},
 {area:"Channels", q:"CAN-SPAM requires commercial emails to include:", o:["A coupon","A working way to opt out and a physical address","The sender's phone number","Nothing for small businesses"], a:1, why:"Opt-out and a valid postal address are required.", l:"2.4"}
],

capRubric: [
 ["Evidence","Built from raw customer material","Claims rest on guesses","Some research, loosely used","Most parts trace to quotes or data","Every part traces to cited quotes or numbers"],
 ["Strategy","Positioning and offer fit the buyer","Generic, no clear buyer","Buyer named, weak differentiation","Clear buyer, alternatives, and value","Sharp niche, risk reversal from real anxieties"],
 ["Craft","Copy, script, or campaign quality","Vague, feature-led","Structured but generic","Specific, customer language, one clear action","Would hold up next to a pro's work"],
 ["Measurement","Targets and tracking","No targets","Targets without math","Targets from funnel math, tracking set","Targets, tracking, sample sizes, decision rules"],
 ["Compliance","FTC, CAN-SPAM, consent","Breaks a rule","Unchecked claims","Claims substantiated","Checked, documented, and safe to scale"]
]
};
// Spread correct answers across positions so the answer key has no pattern.
let n = 0;
const spread = q => { const t = (n++ * 7 + 2) % q.o.length; if (t !== q.a) { [q.o[t], q.o[q.a]] = [q.o[q.a], q.o[t]]; q.a = t; } };
window.COURSE.diagnostic.forEach(spread);
Object.values(window.COURSE.lessons).forEach(L => L.quiz.forEach(spread));
})();
