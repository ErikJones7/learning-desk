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
 {id:"L2", n:2, title:"Get found", sub:"Get found and start conversations without paying for ads.",
  lessons:["2.1","2.2","2.3","2.4","2.5","2.6","AI2"],
  capstone:"Get Found Report for your business: a prospect list with triggers and a 4-touch outreach sequence sent to 25 or more; a Google profile audit with fixes made (or, if you sell only online, an audit of your main product page using lesson 2.3's page checks); a keyword map with one rewritten page; an email signup and welcome sequence; one partner pitch sent; and a results table of every lead by source.",
  checks:["Every outreach email meets CAN-SPAM","Review asks go to every customer, with no rewards or gating","Every lead is logged with its source"],
  proof:"20 leads or first orders from unpaid channels within 60 days, logged by source. If you sell to consumers: 50 email signups plus 10 first purchases you can trace to a source."},
 {id:"L3", n:3, title:"Close and keep", sub:"Turn leads into customers, and customers into repeat buyers and referrals.",
  lessons:["3.1","3.2","3.3","3.4","3.5","3.6","AI3"],
  capstone:"A recorded or written mock sales conversation, from discovery (lesson 1.6) through presenting the proposal and handling a negotiation (lessons 3.2 and 3.3), scored by Claude with the Call scorecard, plus a live pipeline of 30 or more prospects with conversion between stages and a weighted forecast, one sent proposal with three options, a negotiation plan, and a 90-day customer plan (onboarding for clients, or a first-visit plan if you sell to consumers).",
  checks:["Pipeline shows conversion between every stage","Proposal, quote, or wholesale terms has clear options and terms, priced with Business course lesson 2.3","Every customer gets a review and referral ask"],
  proof:"A signed client paying at least $500 a month (or a $1,000 project) who is not a friend or family member. If you sell products: 3 shops ordering wholesale or 25 repeat customers."},
 {id:"L4", n:4, title:"Paid growth and pro delivery", sub:"Buy growth profitably and deliver marketing as a paid service.",
  lessons:["4.1","4.2","4.3","4.4","4.5","4.6","4.7","AI4"],
  capstone:"Client 90-Day Growth Plan and Results Report (your own business can be the client, so Balsam Box or Harbor Coffee Cart can plan their own growth): Ad Library and keyword research, a budget from the affordable cost per customer, paid campaign setup, test calendar, tracking, and a monthly report that ties spend to revenue and says what you'll do next.",
  checks:["Report ties spend to revenue, not just clicks","At least one test reported with its plan: sample size and confidence, or a before-and-after or holdout with the season risk named","Budget built from the affordable cost per customer, with rules for raising or cutting spend"],
  proof:"A paid campaign holds its target cost per lead for 3 months, or a client renews after 90 days (or, for your own business, 90 days of sales at or under your target cost per customer), plus a case study the client approves."}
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
 sources:[["FTC: final rule banning fake reviews, including AI-generated ones","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"],["Maine Revised Statutes Title 15 §710: interception of communications (one-party consent)","https://legislature.maine.gov/statutes/15/title15sec710.html"],["Meta Ad Library","https://www.facebook.com/ads/library/"],["Google Ads Transparency Center","https://adstransparency.google.com/"]]},
"2.1": {title:"Prospect lists and outreach that gets replies", mins:45, split:[5,11,30], exMins:30, rw:true,
 skill:"Build a prospect list with a real reason to contact each one, write a 4-touch outreach sequence, and send it within CAN-SPAM and Do Not Call rules.",
 core:`<p>${boc("2.6", "Your first 10 customers")} helped you pick a channel and start a sales log. This lesson is the craft: <b>who</b> to contact, <b>what</b> to say, and <b>how often</b>, so strangers reply.</p>
<h3>1. The list: people with a reason</h3>
<p>A good prospect list is short and specific. Each row has a name, a business, a way to reach them, where you found them, and a <b>trigger</b>: a real reason to contact them now. Triggers turn a cold message into a relevant one.</p>
<table class="t"><tr><th>Business</th><th>Where to find prospects</th><th>Triggers to look for</th></tr>
<tr><td>Pine Coast Marketing (service to businesses)</td><td>Google Maps searches like "plumber Scarborough", chamber of commerce directories</td><td>Few or old reviews, no website, a review that says "never called back", hiring a new tech</td></tr>
<tr><td>Balsam Box (product)</td><td>Gift shops, inns, and museum stores that carry Maine-made goods</td><td>Opening for the season, a new gift section, a holiday buying window</td></tr>
<tr><td>Harbor Coffee Cart (storefront)</td><td>Event venues, breweries, offices with 30+ staff, wedding planners</td><td>A posted event calendar, a new office opening, a Facebook post about planning a staff event</td></tr></table>
<h3>2. The message: four parts, under 100 words</h3>
<ol><li><b>Reason:</b> one true, specific line about them. "Saw your new location on Route 1."</li>
<li><b>Problem:</b> in their words, from your research (lesson 1.2).</li>
<li><b>Proof or idea:</b> one small, real thing. A quick tip, a number, a sample.</li>
<li><b>Easy ask:</b> a yes-or-no question, not a demand. "Worth a 15-minute look next week?"</li></ol>
<p>Write like a person. No logo, no attachments, no "I hope this finds you well."</p>
<h3>3. The sequence: four touches, then stop</h3>
<p>Most replies come after the first message, so plan follow-ups before you send. A simple pattern over two weeks: <b>Day 1</b> email or visit, <b>Day 4</b> short call, <b>Day 8</b> follow-up with a new, useful idea, <b>Day 14</b> a polite last note ("Should I close your file?"). Stop the moment someone says no, and log every touch.</p>
<h3>4. The law</h3>
<div class="card lime"><p><b>Email (CAN-SPAM).</b> The FTC says the law "makes no exception for business-to-business email." Every commercial email needs: honest From and Reply-To, a subject line that isn't misleading, a clear sign it's an ad (the format is flexible), your valid physical postal address, and a plain way to opt out. Honor opt-outs within 10 business days, and keep the opt-out working for at least 30 days. Penalties are up to $53,088 per email.</p>
<p><b>Phone (Do Not Call).</b> Most sales calls to businesses are exempt from the National Do Not Call Registry. Calls to consumers are not: you must check the registry (the first 5 area codes are free) and re-check at least every 31 days. You may call someone who bought from you in the last 18 months, or asked you a question in the last 3 months. Never call consumers before 8 a.m. or after 9 p.m. their time.</p>
<p><b>Texts.</b> Never send cold texts. Texting needs written consent; the rules are in the Automation course, lesson 1.4.</p></div>
<p><b>Track it.</b> Count sent, replies, positive replies, and meetings or orders. A reply rate is replies ÷ messages sent. Change one thing at a time (the reason line, the ask) and watch the rate.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing emails a Scarborough plumber (a sample business).</b></p>
<pre class="out">Subject: missed calls at Kettle Cove Plumbing

Hi Mike,
I read your Google reviews. Two people last month said they "couldn't get through" before calling someone else.

I set up a system for trades shops that texts every missed caller back within 2 minutes with a link to book.

Worth a 15-minute look next week? If not, no worries.

Sam Lee, Pine Coast Marketing
12 Main St, Scarborough ME 04074
This is a marketing email. Reply "stop" and I won't email again.</pre>
<p>Reason (their reviews), problem (in a customer's words), proof (a specific system), easy ask, and the CAN-SPAM footer. 74 words.</p>
<p><b>Balsam Box</b> visits 8 gift shops on the coast with a sample pillow and a one-page price list, then emails each buyer the next day: "Thanks for smelling the pillow! Wholesale is $16 each, minimum 12. Want a case for the holiday window?" <b>Harbor Coffee Cart</b> emails a brewery's events manager: "Saw your trivia nights fill up. Want coffee on site for your Sunday brunch crowd? We bring the cart; you keep the space." Same four parts, different buyers.</p>`,
 drill:`<p><b>Half-finished problem.</b> Finish this Balsam Box email to an inn's owner. The reason and problem are written. Add a proof or idea, an easy ask, and a compliant footer.</p>
<pre class="out">Subject: gifts for your guests
Hi Laura, I saw your inn just added a small gift shelf by the front desk.
Guests often ask where to buy "something that smells like Maine" before they leave.
[proof or idea]
[easy ask]
[footer]</pre>
<p><b>Your turn.</b> Pick one real business you could sell to. Find its trigger, then write the four-part message from scratch.</p>`,
 exercise:{prompt:"Build your outreach for your practice business (Pine Coast Marketing, or your own idea). Estimates are fine. Use the Outreach sequence builder, then paste here: (1) 10 real prospects, each with a trigger; (2) your 4-touch sequence; (3) your plan for how many you'll send this week. Fill in: \"I'm contacting ___ because ___, and I'll know it's working when ___ of 25 reply.\" A strong answer has: a specific trigger for every prospect, messages under 100 words with one easy ask, the CAN-SPAM footer, and a reply-rate target.", tool:"outreach"},
 quiz:[
  {q:"Does CAN-SPAM apply to cold emails sent to other businesses?", o:["No, only to consumers","Yes, the FTC says there's no business-to-business exception","Only if you send over 5,000","Only for product sellers"], a:1, why:"The FTC guide says the law makes no exception for B2B email."},
  {q:"How quickly must you honor an email opt-out?", o:["Within 24 hours","Within 10 business days","Within 30 days","Only at the end of the campaign"], a:1, why:"CAN-SPAM requires honoring opt-outs within 10 business days."},
  {q:"What is a 'trigger' on a prospect list?", o:["The send button","A real, current reason to contact that prospect","An angry customer","A discount code"], a:1, why:"A trigger makes the message relevant instead of random."},
  {q:"You sent 40 emails and got 6 replies, 2 of them positive. What is the reply rate?", o:["5%","15%","33%","6%"], a:1, why:"6 ÷ 40 = 15%. The positive reply rate is 2 ÷ 40 = 5%."},
  {q:"Can Harbor Coffee Cart text a list of local office managers it found online?", o:["Yes, if the text is short","No, texting needs prior written consent","Yes, before 9 p.m.","Only on weekdays"], a:1, why:"Cold texting breaks consent rules. See Automation 1.4."}
 ],
 practice:[
  {"t":"order","q":"Put the four parts of a cold message in order.","items":["Reason: one true, specific line about them","Problem: in their words","Proof or idea: one small, real thing","Easy ask: a yes-or-no question"],"why":"Reason earns attention, problem earns interest, proof earns belief, and the ask makes replying easy."},
  {"t":"spot","q":"Which part of this cold email breaks CAN-SPAM?","steps":["From: Sam Lee, Pine Coast Marketing","Subject: Re: your invoice (it's actually a sales pitch)","Body: four parts, 80 words","Footer: postal address and a way to opt out"],"a":1,"why":"A fake \"Re:\" or invoice subject is misleading. Subject lines must reflect the content."},
  {"t":"num","q":"Balsam Box pitches 30 shops. 9 reply and 3 order. What percent of pitched shops ordered?","a":10,"tol":0.5,"unit":"%","why":"3 ÷ 30 = 0.10 = 10%."},
  {"t":"write","kind":"mistake","q":"A new owner emails 500 businesses the same message: \"Hi! We're a full-service agency. Check out our website and call us!\" with no address at the bottom. Name three mistakes and fix each.","look":["No personal reason or trigger, so it reads as spam","No specific problem or proof, and a vague ask (\"check out our website\") instead of one easy question","Missing postal address and opt-out, which CAN-SPAM requires","Suggests a smaller, targeted list instead of 500 identical sends"]}
 ],
 sources:[["FTC: CAN-SPAM Act, a compliance guide for business","https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business"],["FTC: Q&A for telemarketers and sellers about Do Not Call provisions","https://ftc.gov/business-guidance/resources/qa-telemarketers-sellers-about-dnc-provisions-tsr-0"],["Google: email sender guidelines","https://support.google.com/a/answer/81126"]]},

"2.2": {title:"Google Business Profile, reviews, and local search", mins:45, split:[5,11,30], exMins:30,
 skill:"Audit a Google Business Profile against Google's own ranking factors, set up a review-request habit that follows Google and FTC rules, and answer reviews well.",
 core:`<p>When someone nearby searches "plumber near me" or "coffee Portland," Google shows a map with three businesses first, often called the <b>map pack</b>. Getting there is the cheapest customer source most local businesses have. You set up the basic profile in lesson 1.5. Now you make it compete.</p>
<h3>What Google says decides local ranking</h3>
<table class="t"><tr><th>Factor</th><th>What it means</th><th>What you control</th></tr>
<tr><td><b>Relevance</b></td><td>How well the profile matches the search</td><td>The right primary category, services or products listed, a description in customers' words</td></tr>
<tr><td><b>Distance</b></td><td>How far the business is from the searcher</td><td>Almost nothing. Don't fake addresses.</td></tr>
<tr><td><b>Prominence</b></td><td>How well known the business is</td><td>Review count and rating, replies to reviews, photos, mentions on other sites, a strong website</td></tr></table>
<p>Google also says: "There's no way to request or pay for a better local ranking." Anyone who promises a guaranteed #1 spot is selling something Google says doesn't exist.</p>
<h3>Who can have a profile</h3>
<p>Google profiles are for businesses that meet customers in person: at a location (Harbor Coffee Cart, a shop) or at the customer's place (a plumber like Kettle Cove, or Pine Coast Marketing if it meets clients at their shops). A business that sells only online, like Balsam Box's web store, isn't eligible for its online sales. It gets found through its website, marketplace listings, and the shops that carry it.</p>
<h3>Reviews: ask every customer, the right way</h3>
<p>Google's review policy bans three things businesses often do:</p>
<ul><li><b>Paying or rewarding for reviews:</b> no discounts, gifts, or entries in exchange for posting.</li>
<li><b>Review gating:</b> you may not "selectively solicit positive reviews" or discourage negative ones. Ask everyone, not only happy customers.</li>
<li><b>Pressure:</b> don't require reviews on the spot, and no reviews from employees or family.</li></ul>
<p>The FTC's 2024 rule adds civil penalties for fake reviews and for suppressing negative ones (lesson 1.5). The legal way to get more reviews is simply to <b>ask every customer, at the moment they're happiest, with one tap</b>: a short link or QR code from your profile, on the receipt, in the thank-you text, or at the end of the job. Building that request as an automation is the Automation course, lesson 1.6.</p>
<h3>Replying to reviews</h3>
<p>Reply to every review within a few days. In BrightLocal's 2025 survey, only 7% of consumers didn't expect a reply at all. For a good review: thank them by name and mention something specific. For a bad one: stay calm, own what's fair, take it offline ("Please call me at..."), and never share private details. Future customers read your reply more than the complaint.</p>
<h3>Measure it</h3>
<p>Your profile's performance page shows calls, direction requests, website clicks, and searches. Track them monthly in the Campaign tracker. To check rank, search your main keyword on your phone from 3 different towns you serve and note your position.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing audits Kettle Cove Plumbing's profile (a sample business) against the top competitor.</b></p>
<table class="t"><tr><th>Item</th><th>Kettle Cove Plumbing</th><th>Competitor in the map pack</th></tr>
<tr><td>Primary category</td><td>"Contractor"</td><td>"Plumber"</td></tr>
<tr><td>Reviews / rating</td><td>23 / 4.6</td><td>187 / 4.8</td></tr>
<tr><td>Reviews in last 90 days</td><td>1</td><td>14</td></tr>
<tr><td>Replies to reviews</td><td>0 of 23</td><td>Most</td></tr>
<tr><td>Photos</td><td>3, all logos</td><td>60+, jobs and team</td></tr>
<tr><td>Services listed</td><td>None</td><td>12</td></tr></table>
<p><b>Fix list, in order:</b> (1) change the primary category to "Plumber", the biggest relevance fix and free; (2) list all services; (3) start asking every customer for a review with a QR card left on each job; (4) reply to all 23 old reviews this week; (5) add 2 job photos a week. Kettle Cove can't change distance, so the gap to close is prominence: about 13 more reviews per quarter just to keep pace.</p>
<p><b>Harbor Coffee Cart</b> moves around, so it sets a service area, updates hours whenever plans change, and posts "Where we are this week" every Monday. Its review card sits on the counter with the line "Tell us how we did," which asks everyone and doesn't gate.</p>`,
 drill:`<p><b>Half-finished problem.</b> Reply to this 2-star review of Harbor Coffee Cart. The first line is written: <i>"Hi Dana, thank you for telling us. You're right that the line was too long Saturday."</i> Add a second line that owns a fix, and a third that takes it offline.</p>
<p><b>Your turn.</b> Write a reply to a 5-star review that mentions one specific detail, in 2 sentences.</p>`,
 exercise:{prompt:"Audit a real Google profile: your own, or a local business you might pitch (Pine Coast Marketing's prospect works). Estimates are fine where you can't see a number. Use the Google profile and reviews audit tool, then paste here: the audit table vs the top competitor, your fix list in order, and your review-request plan. Fill in: \"The biggest gap is ___, and fixing it first matters because ___.\" A strong answer has: each fix tied to relevance or prominence, review asks that go to every customer (no gating, no rewards), and a monthly number to track.", tool:"gbp"},
 quiz:[
  {q:"Which three factors does Google say decide local ranking?", o:["Price, age, size","Relevance, distance, prominence","Ads, links, speed","Followers, likes, shares"], a:1, why:"Google's help page names relevance, distance, and prominence."},
  {q:"Is it OK to send review requests only to customers who rated you 5 stars in a survey?", o:["Yes, it's smart","No, Google bans selectively soliciting positive reviews","Only on Yelp","Yes, if you also thank them"], a:1, why:"That's review gating, which Google's policy prohibits."},
  {q:"Balsam Box sells only online. Can it have a Google Business Profile?", o:["Yes, any business can","No, profiles are for businesses that meet customers in person","Only with a PO box","Only if it pays"], a:1, why:"Online-only businesses aren't eligible."},
  {q:"A competitor has 187 reviews and you have 23. The fairest way to close the gap is:", o:["Offer $5 off for each review","Ask every customer with a one-tap link","Have staff post reviews","Buy a review package"], a:1, why:"Asking everyone is allowed. Rewards, staff reviews, and bought reviews are banned."},
  {q:"What's the best first step after a 1-star review?", o:["Ask the platform to delete it","Reply calmly, own what's fair, and take it offline","Ignore it","Argue the facts publicly"], a:1, why:"Future customers judge your reply more than the complaint."}
 ],
 practice:[
  {"t":"spot","q":"Which review-request practice breaks Google's policy?","steps":["A QR card at the register that says \"Tell us how we did\"","A thank-you text with the review link sent to every customer","\"Leave a 5-star review and get a free coffee\"","Replying to every review within a week"],"a":2,"why":"Rewards in exchange for reviews are banned by Google, and conditioning a reward on a positive review is also banned by the FTC."},
  {"t":"num","q":"Kettle Cove Plumbing gets 1 review per quarter now. To match a competitor's 14 a quarter, how many more review requests per quarter does it need if about 1 in 4 customers who are asked leaves one?","a":52,"tol":2,"unit":"requests","hint":"It needs 13 more reviews. Divide by the rate.","why":"13 ÷ 0.25 = 52 more requests per quarter, about 4 a week."},
  {"t":"order","q":"Put the profile fixes in the order that usually pays off fastest.","items":["Fix the primary category","List all services or products","Start asking every customer for a review","Reply to all past reviews","Add new photos every week"],"why":"Category and services are free relevance fixes that work right away. Reviews and photos build prominence over months."},
  {"t":"write","kind":"teach","q":"A coffee shop owner asks: \"Why don't I show up on the map when people search 'coffee near me' a mile away?\" Explain it in plain words, using Google's three factors.","look":["Names relevance, distance, and prominence","Says distance can't be changed but relevance and prominence can","Gives at least two concrete fixes, like category and review asks","Doesn't promise a guaranteed ranking"]}
 ],
 sources:[["Google Business Profile Help: tips to improve your local ranking","https://support.google.com/business/answer/7091"],["Google Maps: prohibited and restricted content (reviews policy)","https://support.google.com/contributionpolicy/answer/7400114"],["Google: guidelines for representing your business on Google","https://support.google.com/business/answer/3038177"],["BrightLocal Local Consumer Review Survey 2025","https://www.brightlocal.com/learn/local-consumer-review-survey-2025/"]]},

"2.3": {title:"Pages that rank and convert", mins:45, split:[4,11,30], exMins:30,
 skill:"Find the searches your buyers use, give each one a page, write titles and headings that match, and fix the first screen so visitors act.",
 core:`<p>A website has two jobs: <b>get found</b> in search, and <b>turn visitors into leads or orders</b>. Most small business sites fail both because they have one vague page that says "Welcome!"</p>
<h3>How Google search works, in three steps</h3>
<p>Google's own guide says it <b>crawls</b> pages (finds them), <b>indexes</b> them (reads and stores them), and <b>serves</b> them (picks which ones to show for a search). You can't pay for organic rank. You can make pages easy to find, clear about what they're for, and genuinely helpful.</p>
<h3>Keyword research: find the words buyers type</h3>
<ul><li><b>Search Console</b> (free, once your site exists) shows the searches you already appear for.</li>
<li><b>Google Keyword Planner</b> (free inside a Google Ads account, no spending needed) estimates monthly searches.</li>
<li><b>Google's own search box:</b> type the start of a search and read the suggestions, then the "People also ask" questions.</li></ul>
<p>Sort keywords by <b>intent</b>, what the searcher wants: <i>local buying</i> ("plumber Scarborough"), <i>comparing</i> ("best balsam pillow gift"), or <i>learning</i> ("how to clean a coffee grinder"). Buying intent is worth the most to a small business.</p>
<h3>The keyword map: one main search per page</h3>
<p>Give every important search its own page: one page per service, product type, or town you serve. Two pages aiming at the same search compete with each other.</p>
<h3>On-page basics</h3>
<table class="t"><tr><th>Part</th><th>Do this</th></tr>
<tr><td>Title element (the blue link in results)</td><td>Main keyword first, then your name. Short enough to show in full on a phone (under about 60 characters is a common rule of thumb).</td></tr>
<tr><td>Main heading (H1)</td><td>One per page, saying plainly what the page is about.</td></tr>
<tr><td>Body</td><td>Answer what buyers ask, in their words: prices or ranges, areas served, how it works, proof.</td></tr>
<tr><td>Links</td><td>Link related pages to each other with plain words ("our drain cleaning service").</td></tr>
<tr><td>Phone and speed</td><td>Check every page on your phone. Big images make pages slow.</td></tr></table>
<h3>Convert: the first screen</h3>
<p>Before scrolling, a visitor should see <b>what you do, where, one piece of proof, and one action</b> (call, book, buy). Make the phone number tappable, keep forms to 3 or 4 fields, and repeat the action at the bottom. Measure with the GA4 key events from lesson 1.7, and watch Search Console's clicks, impressions, and average position each month.</p>`,
 example:`<p><b>Worked example: keyword maps for three businesses.</b></p>
<table class="t"><tr><th>Business</th><th>Main keyword</th><th>Intent</th><th>Page</th><th>Title</th></tr>
<tr><td>Pine Coast Marketing</td><td>marketing for plumbers maine</td><td>Buying</td><td>/plumbers</td><td>Marketing for Plumbers in Maine | Pine Coast</td></tr>
<tr><td>Balsam Box</td><td>balsam fir pillow</td><td>Buying</td><td>/balsam-pillow</td><td>Balsam Fir Pillow, Handmade in Maine | Balsam Box</td></tr>
<tr><td>Balsam Box</td><td>how long does a balsam pillow last</td><td>Learning</td><td>/blog/how-long-balsam-lasts</td><td>How Long Does a Balsam Pillow Last? | Balsam Box</td></tr>
<tr><td>Harbor Coffee Cart</td><td>coffee cart catering portland maine</td><td>Buying</td><td>/catering</td><td>Coffee Cart Catering in Portland, ME | Harbor</td></tr></table>
<p><b>First-screen fix for Harbor's catering page.</b> Before: a big photo of beans and "Welcome to Harbor Coffee!" After: "Coffee cart catering for Portland events, 25 to 300 guests. Espresso drinks made on site. From $6 a guest." Below that, one photo of the cart at a real event, a line with the review rating, and a "Check your date" button with a 4-field form.</p>
<p>The learning page for Balsam Box won't sell much directly, but people searching it are interested in the product. The page links to the product page and collects email signups (lesson 2.5).</p>`,
 drill:`<p><b>Half-finished problem.</b> Pine Coast Marketing wants a page for "google reviews for contractors". The keyword and intent are done (buying). Write the title, the H1, and the 4 things that go on the first screen.</p>
<p><b>Your turn.</b> Type a buying search for your practice business into Google. Note the top 3 organic results and one thing each does on its first screen that you could do better.</p>`,
 exercise:{prompt:"Make a keyword map for your practice business (Pine Coast Marketing works). Estimates are fine for search volume. Use the Keyword map tool to list 10 searches with intent and the page each belongs to, then rewrite one real page's title, H1, and first screen. Paste the map and the rewrite here. Fill in: \"My most valuable keyword is ___ because ___.\" A strong answer has: mostly buying-intent searches, one main search per page, titles that start with the keyword, and a first screen with what, where, proof, and one action.", tool:"keywords"},
 quiz:[
  {q:"What three steps does Google describe for search?", o:["Write, post, share","Crawl, index, serve","Pay, bid, rank","Click, call, buy"], a:1, why:"Google finds pages, stores them, then chooses which to show."},
  {q:"Which search shows the strongest buying intent?", o:["what is a balsam fir","balsam fir facts","balsam fir pillow buy","history of balsam pillows"], a:2, why:"It names the product and an action."},
  {q:"Where can you see the searches your site already shows up for?", o:["Google Search Console","Facebook Insights","Your email platform","The Ad Library"], a:0, why:"Search Console reports queries, clicks, and positions."},
  {q:"Two of your pages both target 'plumber scarborough'. What's the problem?", o:["None","They compete with each other; give each page its own main search","Google will ban you","It doubles your traffic"], a:1, why:"One main search per page keeps the signal clear."},
  {q:"Which belongs on the first screen of a service page?", o:["Your company history","What you do, where, proof, and one action","Five buttons for different things","A welcome message"], a:1, why:"Visitors decide in seconds whether to act."}
 ],
 practice:[
  {"t":"order","q":"Put the steps for building a keyword map in order.","items":["List searches from Search Console, Keyword Planner, and Google's suggestions","Label each search's intent","Keep mostly buying-intent searches","Assign one main search to each page","Write each page's title and H1 to match"],"why":"Find the words, judge them, then build pages around them."},
  {"t":"spot","q":"Which title element is weakest for the search \"coffee cart catering portland maine\"?","steps":["Coffee Cart Catering in Portland, ME | Harbor","Portland Coffee Cart Catering for Events | Harbor","Home | Welcome to Harbor Coffee Company, Family Owned Since 2024","Event Coffee Catering, Portland Maine | Harbor"],"a":2,"why":"It starts with \"Home\", doesn't contain the search, and is too long to show fully on a phone."},
  {"t":"num","q":"A page got 2,400 impressions and 72 clicks in Search Console last month. What's its click-through rate, in percent?","a":3,"tol":0.1,"unit":"%","why":"72 ÷ 2,400 = 0.03 = 3%."},
  {"t":"write","kind":"case","q":"A Balsam Box product page ranks #14 for \"balsam fir pillow\" and gets almost no clicks. Its title is \"Products\". Give a short plan to improve it.","look":["Rewrites the title to start with the keyword","Adds a clear H1 and buyer answers (size, scent life, price, shipping)","Mentions linking to it from related pages","Says how to measure progress (Search Console position and clicks)"]}
 ],
 sources:[["Google Search Central: SEO starter guide","https://developers.google.com/search/docs/fundamentals/seo-starter-guide"],["Google Search Central: how Google Search works","https://developers.google.com/search/docs/fundamentals/how-search-works"],["Google Search Console","https://search.google.com/search-console/about"],["Google Ads Help: use Keyword Planner","https://support.google.com/google-ads/answer/7337243"]]},

"2.4": {title:"Content and social media that brings buyers", mins:35, split:[3,9,25], exMins:25,
 skill:"Plan a month of content that matches your buyers' awareness levels, post it where they already are, and judge it by actions, not likes.",
 core:`<p>For a small local business, social media rarely goes viral, and it doesn't need to. Its jobs are <b>familiarity</b> (people see you often enough to trust you), <b>proof</b> (they see real work and real customers), and <b>a way to act</b> (message, book, buy).</p>
<h3>Pick one or two places where buyers already are</h3>
<table class="t"><tr><th>Business</th><th>Main place</th><th>Why</th></tr>
<tr><td>Pine Coast Marketing</td><td>Facebook (local business groups) and LinkedIn</td><td>Owners of trades shops are there, and groups let you answer questions</td></tr>
<tr><td>Balsam Box</td><td>Instagram and Pinterest</td><td>Gift buyers browse photos and save ideas months ahead of holidays</td></tr>
<tr><td>Harbor Coffee Cart</td><td>Instagram and Facebook</td><td>Regulars check where the cart is today</td></tr></table>
<h3>The content mix, by awareness level (lesson 1.1)</h3>
<ul><li><b>Show the work</b> (problem-aware): before and after, a job in progress, the cart setting up at 6 a.m.</li>
<li><b>Answer questions</b> (solution-aware): the questions from your research, one per post.</li>
<li><b>Proof</b> (product-aware): results with numbers, a customer's words (with permission), a review screenshot.</li>
<li><b>Behind the scenes</b> (all levels): who you are and how you work.</li>
<li><b>Offers</b> (most aware): sparingly, maybe 1 post in 5.</li></ul>
<p><b>Make one thing, cut it into many.</b> One customer story becomes a post, a short video, an email (lesson 2.5), and a page section (lesson 2.3).</p>
<p><b>Pick a pace you can keep.</b> Three posts a week for a year beats daily posting for two weeks.</p>
<h3>Measure actions, not likes</h3>
<p>Track profile visits, messages, link clicks (with UTM tags from lesson 1.7), and customers who say "I saw your post." Note them weekly in the Campaign tracker.</p>
<h3>Rules</h3>
<ul><li><b>Disclose paid partners.</b> If you give someone free product or pay them to post, the FTC's Endorsement Guides require a clear disclosure like "#ad" or "Paid partnership" that's easy to see.</li>
<li><b>Use your own photos</b> or ones you have rights to. Most images online are copyrighted.</li>
<li><b>Read group rules</b> before posting in Facebook groups. Many ban self-promotion. Answer questions instead.</li></ul>`,
 example:`<p><b>Worked example: Harbor Coffee Cart's week.</b></p>
<table class="t"><tr><th>Day</th><th>Post</th><th>Type</th><th>Action asked</th></tr>
<tr><td>Mon</td><td>"Where we are this week" map with times</td><td>Behind the scenes</td><td>Save this post</td></tr>
<tr><td>Wed</td><td>15-second video: pulling a shot at sunrise on Commercial St</td><td>Show the work</td><td>Come say hi</td></tr>
<tr><td>Fri</td><td>A regular's quote, posted with her OK: "Best oat latte in Portland, and they remember my name"</td><td>Proof</td><td>Book us for your event (link with UTM)</td></tr></table>
<p><b>Pine Coast Marketing</b> answers one owner question a week in a Maine trades group ("Should I reply to bad reviews?") with a useful answer and no pitch. Profile visits come from the answers. <b>Balsam Box</b> pins photos of pillows in real cabins in September, when holiday gift boards start filling up.</p>`,
 drill:`<p><b>Half-finished problem.</b> Balsam Box has one customer story: a buyer mailed pillows to her kids out of state, who said it "smelled like home." Turn it into an Instagram post caption (written below) plus 2 more pieces of content.</p>
<p><i>Caption: "She mailed one to each of her kids in Ohio. They texted back: 'It smells like home.' 🌲"</i> Now write: [an email subject line] and [a product page sentence].</p>
<p><b>Your turn.</b> List 5 questions your buyers ask and turn each into a post idea.</p>`,
 exercise:{prompt:"Plan 4 weeks of content for your practice business (Pine Coast Marketing works). Estimates are fine. Paste here a table of 12 posts with day, type (work, question, proof, behind the scenes, offer), the awareness level it targets, and the action asked. Then name the one number you'll track weekly. Fill in: \"I'm posting on ___ because my buyers ___.\" A strong answer has: a pace you can keep, offers in no more than 1 post in 5, real proof (nothing invented), and an action metric instead of likes.", tool:"copy"},
 quiz:[
  {q:"What are the main jobs of social media for a small local business?", o:["Going viral","Familiarity, proof, and a way to act","Getting followers","Selling in every post"], a:1, why:"Trust and action matter more than reach."},
  {q:"You give an influencer free pillows to post about. What does the FTC expect?", o:["Nothing, it was free","A clear, easy-to-see disclosure like #ad","A disclosure in the comments","A disclosure only if they're paid cash"], a:1, why:"Free product is a material connection, so it must be disclosed clearly."},
  {q:"Which metric best shows content is bringing buyers?", o:["Likes","Followers","Messages and tracked link clicks","Hashtags used"], a:2, why:"Actions are closer to revenue than attention."},
  {q:"About how often should a post be an offer?", o:["Every post","About 1 in 5","Never","Only on holidays"], a:1, why:"Mostly give value and proof; ask sometimes."}
 ],
 practice:[
  {"t":"order","q":"Match the content type to the awareness level, from least aware to most aware.","items":["Show the work (problem-aware)","Answer questions (solution-aware)","Proof with numbers (product-aware)","An offer (most aware)"],"why":"Each step meets people where they are."},
  {"t":"spot","q":"Which post plan breaks a rule?","steps":["A before-and-after photo of your own job","A reposted photo from a magazine website with no permission","A customer quote posted with her OK","An answer to a question in a group that allows it"],"a":1,"why":"Most images online are copyrighted. Use your own or licensed photos."},
  {"t":"write","kind":"explain","q":"A friend says, \"I posted every day for two weeks and got nothing, so social media doesn't work.\" Explain what to change, in 3 or 4 sentences.","look":["Points out that pace must be kept for months, not weeks","Suggests one or two platforms where buyers actually are","Suggests measuring actions, not likes","Suggests a mix of work, questions, and proof instead of only offers"]}
 ],
 sources:[["FTC: Disclosures 101 for social media influencers","https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers"],["FTC: Endorsement Guides, what people are asking","https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking"],["US Copyright Office: copyright basics","https://www.copyright.gov/circs/circ01.pdf"]]},

"2.5": {title:"Email list and newsletters", mins:45, split:[4,10,30], exMins:30,
 skill:"Grow an email list with consent, write a welcome sequence that leads to a first purchase, and send within CAN-SPAM and Gmail's sender rules.",
 core:`<p>Social platforms can change their rules or reach overnight. Your email list is the audience you <b>own</b>. For product sellers and storefronts it's often the best-paying channel; for services, it keeps you in mind until the day the owner is ready.</p>
<h3>Grow the list with a reason to join</h3>
<p>People sign up for something useful: a checklist, early access, a first-order discount, "where the cart is this week." Ask for an email address and a first name only. Make the consent clear: "Get our weekly schedule. Unsubscribe any time."</p>
<h3>The welcome sequence: 3 to 5 emails</h3>
<ol><li><b>Right away:</b> deliver what you promised, say what to expect.</li>
<li><b>Day 2:</b> your story or how you work, with one proof.</li>
<li><b>Day 4:</b> answer the biggest worry from your research (lesson 1.2).</li>
<li><b>Day 7:</b> the offer, with one clear action.</li>
<li><b>Day 10:</b> a reminder for anyone who didn't act, then move them to the regular newsletter.</li></ol>
<h3>Measure clicks and sales, not opens</h3>
<p>Since Apple's Mail Privacy Protection launched in 2021, many opens are counted automatically, so open rates look higher than they are. Judge emails by <b>clicks, replies, and sales</b>, and by unsubscribes and spam complaints.</p>
<h3>The rules</h3>
<div class="card lime"><p><b>CAN-SPAM</b> (lesson 2.1) applies to every marketing email: honest sender and subject, your postal address, and an opt-out you honor within 10 business days. Purely transactional emails (a receipt, a shipping notice) don't need the opt-out, but adding a sales pitch to them can change that.</p>
<p><b>Gmail's sender guidelines.</b> Everyone sending to Gmail must set up SPF or DKIM (email authentication your email platform walks you through) and keep the spam complaint rate below 0.3%; Google recommends below 0.1%. If you ever send 5,000 or more messages a day, you also need SPF, DKIM, and DMARC, plus one-click unsubscribe.</p>
<p><b>Use an email platform</b> (Mailchimp, MailerLite, Kit, and others) for list email. Don't BCC a list from your personal inbox: it hurts delivery and makes opt-outs hard to track. <b>Text lists</b> are different and need written consent (Automation course, lesson 1.4).</p></div>`,
 example:`<p><b>Worked example: Balsam Box's welcome sequence.</b> Signup offer on the site: "Get 10% off your first pillow, and a heads-up before holiday shipping deadlines."</p>
<table class="t"><tr><th>Send</th><th>Subject</th><th>Job</th></tr>
<tr><td>Right away</td><td>Your 10% code is inside 🌲</td><td>Deliver the code; say "about 2 emails a month"</td></tr>
<tr><td>Day 2</td><td>Why our balsam comes from one farm in Washington County</td><td>Story and proof</td></tr>
<tr><td>Day 4</td><td>"Will the scent fade?" (honest answer)</td><td>Answer the top worry: how to refresh the scent</td></tr>
<tr><td>Day 7</td><td>The 3 pillows people gift most</td><td>Offer, one button</td></tr>
<tr><td>Day 10</td><td>Your code ends Sunday</td><td>Reminder, then into the newsletter</td></tr></table>
<p>If 200 people join in a month, 4% buy from the sequence, and each order makes $15.70 in contribution, that's 8 orders and about $126. Small, but it repeats every month, and the list keeps working on next year's holiday gifts.</p>
<p><b>Pine Coast Marketing</b> offers a one-page "Missed-call checklist for trades shops" and sends a monthly tip. <b>Harbor Coffee Cart</b> collects emails with a QR card on the counter for "this week's spots and specials."</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor Coffee Cart's sequence has email 1 ("Here's where we'll be this week") and email 3 ("Can we cater your office? Here's how it works"). Write the subject and one-line job for email 2.</p>
<p><b>Your turn.</b> Write the signup offer line for your practice business in under 15 words.</p>`,
 exercise:{prompt:"Write a welcome sequence for your practice business (Pine Coast Marketing works). Estimates are fine. Use the Email welcome sequence planner, then paste here: your signup offer, 4 or 5 emails with subject, send day, and job, and the full text of email 1 with a compliant footer. Fill in: \"Someone should buy or book by email ___ because ___.\" A strong answer has: a useful reason to join, one job per email, the biggest worry answered, one clear action, and a footer with postal address and unsubscribe.", tool:"emailseq"},
 quiz:[
  {q:"Why are open rates unreliable now?", o:["Email is dying","Apple's Mail Privacy Protection counts many opens automatically","Gmail hides all opens","They were never measured"], a:1, why:"Automatic opens inflate the number, so use clicks and sales."},
  {q:"What spam complaint rate does Gmail require all senders to stay below?", o:["3%","0.3%","10%","No limit"], a:1, why:"Below 0.3%, with 0.1% recommended."},
  {q:"Does a shipping notice need an unsubscribe link under CAN-SPAM?", o:["Yes, always","No, purely transactional emails don't, but adding a pitch can change that","Only for businesses","Only on weekends"], a:1, why:"Transactional messages are treated differently from commercial ones."},
  {q:"200 people join, 4% buy, each order makes $15.70 contribution. About how much contribution?", o:["$63","$126","$314","$800"], a:1, why:"200 × 0.04 = 8 orders; 8 × $15.70 = $125.60."}
 ],
 practice:[
  {"t":"order","q":"Put a welcome sequence in order.","items":["Deliver what you promised","Your story, with one proof","Answer the biggest worry","Make the offer","Remind, then move to the newsletter"],"why":"Trust first, then the ask."},
  {"t":"num","q":"A welcome sequence goes to 350 new subscribers. 21 click the offer and 7 buy. What percent of subscribers bought?","a":2,"tol":0.1,"unit":"%","why":"7 ÷ 350 = 0.02 = 2%."},
  {"t":"spot","q":"Which email list practice is a problem?","steps":["A signup form that says what they'll get and how often","Sending the newsletter from an email platform","BCCing 400 customers from your personal Gmail","A footer with your postal address and an unsubscribe link"],"a":2,"why":"BCC blasts hurt delivery and make opt-outs hard to honor and track."},
  {"t":"write","kind":"scenario","q":"A customer replies \"please stop emailing me\" to your newsletter. What do you do, and by when?","look":["Removes them from marketing email","Within 10 business days (sooner is better)","Doesn't ask for anything beyond the request","Mentions keeping them on a suppression list so they aren't re-added"]}
 ],
 sources:[["FTC: CAN-SPAM Act, a compliance guide for business","https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business"],["Google: email sender guidelines","https://support.google.com/a/answer/81126"],["Google: email sender guidelines FAQ","https://support.google.com/a/answer/14229414"],["Apple: Mail Privacy Protection and privacy","https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/"]]},

"2.6": {title:"Partners, referrals, events, and local press", mins:40, split:[3,9,30], exMins:30, rw:true,
 skill:"Borrow other people's audiences: pitch a referral partner, plan an event you can measure, ask customers for referrals, and pitch a local news story.",
 core:`<p>The fastest way to reach 500 good prospects is often through someone who already has them. In Maine, where many towns are small and people know each other, this works especially well.</p>
<h3>Referral partners</h3>
<p>Find businesses that serve <b>the same customers but don't compete</b> with you. Pitch what's in it for them, not you.</p>
<table class="t"><tr><th>Business</th><th>Good partners</th><th>What they get</th></tr>
<tr><td>Pine Coast Marketing</td><td>Web designers, bookkeepers, plumbing supply houses</td><td>Happier clients, a referral fee, or referrals back</td></tr>
<tr><td>Balsam Box</td><td>Inns, gift shops, wedding planners</td><td>A Maine-made gift for guests or a product with margin</td></tr>
<tr><td>Harbor Coffee Cart</td><td>Breweries, realtors (open houses), event venues</td><td>A better event for their customers at no cost to them</td></tr></table>
<h3>Customer referrals</h3>
<p>Ask right after a win ("Glad the phone's ringing again. Who else do you know who's missing calls?"). Make it easy: a short message they can forward. A thank-you reward for <b>referrals</b> is fine. That's different from rewarding <b>reviews</b>, which is banned (lesson 2.2).</p>
<h3>Events and markets</h3>
<p>Craft fairs, farmers' markets, chamber events, and trade shows put you in front of buyers. Do the math first, like any channel: fee + supplies + your time vs expected sales. <b>Break-even sales = event cost ÷ contribution per sale.</b> Then collect emails at the table so the event keeps paying after it ends.</p>
<h3>Local press</h3>
<p>Local outlets (Portland Press Herald, Bangor Daily News, Mainebiz, town papers, local TV) need stories. A good pitch is a short email to one reporter who covers your topic, with a real <b>news hook</b>: something new, local, surprising, or tied to the season. "Local woman starts business" isn't news. "Cape Elizabeth woman ships 4,000 balsam pillows from her garage" might be.</p>
<h3>Track every source</h3>
<p>Give each partner, event, or story its own code, link (with UTM tags), or a "How did you hear about us?" question. Log it in the Campaign tracker.</p>`,
 example:`<p><b>Worked example: Balsam Box at a holiday craft fair.</b> Booth fee $150, display and samples $40, 8 hours of your time not counted in cash. Contribution is $15.70 a pillow.</p>
<ul><li>Cash cost = $150 + $40 = $190. Break-even = $190 ÷ $15.70 = 12.1, so <b>13 pillows</b>.</li>
<li>Last year a similar fair had about 1,500 visitors. If 2% buy one pillow, that's 30 sales and 30 × $15.70 − $190 = <b>$281</b> in contribution.</li>
<li>Collecting 60 emails at the table adds future buyers. If 5% buy later, that's 3 more orders.</li></ul>
<p><b>Pine Coast Marketing's partner pitch</b> to a web designer: "Your clients get new websites, then ask you why the phone isn't ringing. I handle missed calls and reviews for trades shops, and I send website work back to you. Want to swap 2 intros a month?"</p>
<p><b>Harbor Coffee Cart's press pitch</b> to a Portland reporter in January: "Portland's first all-winter coffee cart: we've served through 14 snowstorms. Happy to have you out on Thursday morning."</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor Coffee Cart is offered a $250 spot at a summer festival. Contribution is $3.55 a drink. Finish the math: break-even drinks = $250 ÷ ___ = ___. Then decide: if 4,000 people attend and 3% buy one drink, is it worth it?</p>
<p><b>Your turn.</b> List 5 businesses that serve your customers but don't compete with you, and what each gets from partnering.</p>`,
 exercise:{prompt:"Borrow an audience for your practice business (Pine Coast Marketing works). Estimates are fine. Paste here: (1) 5 real partner prospects with what each gets; (2) one partner pitch email; (3) one event or market with break-even math; (4) one press pitch with a news hook. Fill in: \"My best borrowed audience is ___ because ___.\" A strong answer has: partners who share customers without competing, a pitch about their benefit, break-even math done right, and a hook that's really news.", tool:"tracker"},
 quiz:[
  {q:"A good referral partner:", o:["Competes with you","Serves the same customers without competing","Has the most followers","Is a family member"], a:1, why:"Shared customers, no competition, so both win."},
  {q:"An event costs $300 and each sale makes $25 contribution. Break-even sales?", o:["10","12","15","325"], a:1, why:"$300 ÷ $25 = 12."},
  {q:"Rewarding customers for referrals vs rewarding them for reviews:", o:["Both are banned","Both are fine","Referral rewards are fine; review rewards are banned","Review rewards are fine; referral rewards are banned"], a:2, why:"The review rules (Google and FTC) don't cover referral thank-yous."},
  {q:"Which is the best news hook?", o:["Local business opens","Company has great service","Portland's first all-winter coffee cart has served through 14 storms","We're on Instagram"], a:2, why:"It's new, local, specific, and a little surprising."}
 ],
 practice:[
  {"t":"num","q":"A farmers' market stall costs $35 a week. Harbor Coffee Cart makes $3.55 per drink. How many drinks to break even each week?","a":10,"tol":0.2,"unit":"drinks","hint":"Cost ÷ contribution, then round up.","why":"$35 ÷ $3.55 = 9.9, so 10 drinks."},
  {"t":"spot","q":"Which partner idea for Pine Coast Marketing is weakest?","steps":["A web designer whose clients need leads","A bookkeeper for trades shops","Another marketing agency in Portland","A plumbing supply house"],"a":2,"why":"Another marketing agency competes for the same clients."},
  {"t":"write","kind":"case","q":"Write a 3-sentence pitch from Balsam Box to an inn owner, asking to stock pillows in the inn's gift shelf.","look":["Opens with something specific about the inn","Says what the inn gets (a Maine-made gift guests ask for, margin)","Gives the wholesale terms or one easy next step","Under 80 words, no pressure"]}
 ],
 sources:[["Maine Federation of Farmers' Markets: how to join a market","https://mainefarmersmarkets.org/join-maine-farmers-market/"],["SBA: marketing your business","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"],["FTC: Endorsement Guides, what people are asking","https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking"]]},

"AI2": {title:"AI for content and outreach, at quality", mins:45, split:[4,9,30], exMins:30, ai:true,
 skill:"Give AI a source pack so its drafts are accurate and on-message, check every draft against a quality list before it goes out, and stay within Google's and the FTC's rules.",
 core:`<p>${boc("AI2", "AI for marketing and sales")} set up AI drafts with your approval. This lesson is about <b>quality</b>: making AI output that sounds like you, is true, and doesn't get your pages or emails punished.</p>
<h3>What Google says about AI content</h3>
<p>Google's guidance: AI can be "particularly useful when researching a topic, and to add structure to original content." But using it to make many pages "without adding value for users may violate Google's spam policy on scaled content abuse." Google also says to <b>fact-check and review all AI-generated content</b> before publishing, because models predict likely words rather than look up facts.</p>
<h3>The source pack</h3>
<p>AI writes generic copy when it knows nothing about you. Give it a <b>source pack</b> every time:</p>
<ol><li>Your positioning statement (lesson 1.3) and offer (1.4)</li>
<li>20 to 30 voice-of-customer phrases (1.2)</li>
<li>Real proof you may use: numbers, reviews with permission</li>
<li>Rules: words you never use, claims you can't make, the FTC limits</li>
<li>2 or 3 examples of your own writing you like</li></ol>
<h3>The quality check, before anything goes out</h3>
<table class="t"><tr><th>Check</th><th>Pass means</th></tr>
<tr><td>True</td><td>Every fact, number, and claim is in the source pack or verified</td></tr>
<tr><td>Specific</td><td>Uses customer words and real details, not "solutions" and "elevate"</td></tr>
<tr><td>One job</td><td>One reader, one action</td></tr>
<tr><td>Legal</td><td>No invented reviews or results; disclosures where needed; CAN-SPAM footer on email</td></tr>
<tr><td>Yours</td><td>Sounds like you; you'd say it out loud</td></tr></table>
<p>Keep a simple log: draft, checks passed, what you changed. If AI drafts often fail the same check, fix the source pack, not each draft.</p>
<h3>Personalized outreach without spam</h3>
<p>AI can research each prospect (website, reviews) and draft the reason line for a cold email (lesson 2.1). You still read each one, verify the fact it uses, and send it yourself in small batches. Don't let a tool send thousands of AI-written cold emails: it breaks the spirit of lesson 2.1, risks Gmail's spam limits, and one invented "fact" in a prospect's inbox ends that relationship.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's content prompt.</b></p>
<pre class="out">You write social posts for Pine Coast Marketing.
Source pack: [positioning statement] [offer tiers] [25 VOC phrases] [2 real results: Kettle Cove Plumbing went from 23 to 61 Google reviews in 4 months]
Rules: Use only facts from the source pack. No made-up numbers, quotes, or reviews. No words: solutions, elevate, unlock, game-changer. One action per post.
Task: write 4 posts for next week: 1 show-the-work, 1 question answered, 1 proof, 1 behind the scenes. For each, list which source-pack facts you used.</pre>
<p>The last line matters: asking the AI to list its sources makes checking fast. If a post cites a fact that isn't in the pack, it fails "True."</p>
<p><b>Balsam Box</b> uses the same pattern for product descriptions and labels AI-written descriptions where a marketplace asks for it. <b>Harbor Coffee Cart</b> uses it only for the weekly schedule post, since its customers like the owner's own voice.</p>`,
 drill:`<p><b>Half-finished problem.</b> An AI draft for Harbor Coffee Cart says: "Voted Portland's best coffee! Our organic beans are sourced from 12 countries. Come elevate your morning." The source pack says beans come from one roaster in Portland and nothing about awards or organic. Mark which checks fail and rewrite it.</p>
<p><b>Your turn.</b> Write the rules section of a source pack for your business: 5 rules.</p>`,
 exercise:{prompt:"Build a source pack and run it for your practice business (Pine Coast Marketing works). Estimates are fine. Paste here: (1) your source pack; (2) your prompt; (3) 4 AI drafts with your quality-check log (pass or fail on each check, and what you changed). Fill in: \"The check AI failed most was ___, so I changed my source pack by ___.\" A strong answer has: a complete source pack, drafts that only use pack facts, an honest check log, and one source-pack fix based on the failures.", tool:"swipe"},
 quiz:[
  {q:"What does Google say about AI-generated content?", o:["It's always banned","It's fine if it meets Google's standards, but mass pages without value can be spam","It always ranks higher","Google can't tell"], a:1, why:"Value matters; scaled content abuse is a spam policy."},
  {q:"Why give AI a source pack?", o:["It makes AI faster","So drafts use your real facts, words, and rules instead of generic filler","It's required by law","To train the model"], a:1, why:"Better inputs make accurate, specific output."},
  {q:"An AI draft says your client was 'voted best in Maine,' which isn't in your source pack. You should:", o:["Post it","Remove it unless you can verify it","Change it to 'best in Portland'","Add a disclaimer"], a:1, why:"Unverified claims break FTC truth-in-advertising rules."},
  {q:"Is it a good idea to have a tool send 2,000 AI-written cold emails a day?", o:["Yes, more is better","No, it risks spam limits and errors; send checked emails in small batches","Yes, if they're personalized","Only on Mondays"], a:1, why:"Quality and compliance beat volume in cold outreach."}
 ],
 practice:[
  {"t":"order","q":"Put the AI content workflow in order.","items":["Build the source pack","Write the prompt with rules and a sources list","Generate drafts","Run the quality check on each draft","Log failures and fix the source pack"],"why":"Fix inputs, then check outputs, then improve inputs."},
  {"t":"spot","q":"Which quality check does this AI draft fail? \"Kettle Cove Plumbing tripled its revenue with our system!\" (Source pack says: reviews went from 23 to 61.)","steps":["True","Specific","One job","Yours"],"a":0,"why":"Tripled revenue isn't in the source pack. The real fact is about reviews."},
  {"t":"write","kind":"mistake","q":"A shop owner has AI write 300 town pages (\"Best gifts in Augusta\", \"Best gifts in Bangor\"...) with the same text and town names swapped. What's wrong, and what should they do instead?","look":["Identifies it as scaled content abuse under Google's spam policy","Says the pages add no value for users","Suggests a few genuinely useful pages instead","Mentions fact-checking AI content before publishing"]}
 ],
 sources:[["Google Search Central: guidance on using generative AI content","https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"],["Google Search Central: March 2024 core update and new spam policies","https://developers.google.com/search/blog/2024/03/core-update-spam-policies"],["FTC: Advertising and marketing basics","https://www.ftc.gov/business-guidance/advertising-marketing/advertising-marketing-basics"]]},
"3.1": {title:"Qualifying leads and running a pipeline", mins:45, split:[4,11,30], exMins:30,
 skill:"Decide quickly which leads deserve your time, move every deal through clear stages with a dated next step, and forecast next month's sales from your own conversion rates.",
 core:`<p>Level 2 filled your inbox with leads. Now the problem flips: <b>time</b>. A proposal takes hours. Sending one to someone who can't buy wastes them. Qualifying is deciding, early and politely, who's worth that time.</p>
<h3>Four questions to qualify</h3>
<table class="t"><tr><th>Question</th><th>What you're checking</th><th>Sounds like</th></tr>
<tr><td><b>Fit</b></td><td>Are they the customer your positioning (lesson 1.3) is built for?</td><td>"How many trucks do you run?"</td></tr>
<tr><td><b>Pain</b></td><td>Is there a costly problem, in their words (lesson 1.6)?</td><td>"What's that costing you a month?"</td></tr>
<tr><td><b>Power</b></td><td>Can this person say yes, or who else decides?</td><td>"Who else weighs in on something like this?"</td></tr>
<tr><td><b>Timing and budget</b></td><td>Is now the time, and is the money there?</td><td>"If this made sense, when would you want it running?"</td></tr></table>
<p>Big companies use similar checklists. IBM's BANT checks budget, authority, need, and timeframe. If a lead fails two of the four, say so kindly and offer a smaller next step, like your email list or a check-in next season.</p>
<h3>Stages: the same idea for every business</h3>
<table class="t"><tr><th>Pine Coast Marketing</th><th>Balsam Box (wholesale)</th><th>Harbor Coffee Cart (catering)</th></tr>
<tr><td>Lead → Qualified → Discovery held → Proposal sent → Won or lost</td><td>Shop found → Sample left → Line sheet sent → First order → Reorder</td><td>Inquiry → Quote sent → Date held with deposit → Event done</td></tr></table>
<h3>Three habits that make a pipeline work</h3>
<ol><li><b>Every open deal has a next step with a date.</b> "Follow up sometime" isn't a step. "Call Tuesday at 4 to hear the partner's answer" is.</li>
<li><b>Track conversion between stages.</b> If 10 discovery calls become 5 proposals and 2 wins, your proposal-to-win rate is 40%. Lesson 1.1's funnel math now runs on your real numbers.</li>
<li><b>Close out dead deals.</b> Mark them lost with a reason. Reasons show you what to fix.</li></ol>
<h3>Forecast</h3>
<p>A <b>weighted forecast</b> multiplies each deal's value by the chance it closes at its stage, then adds them up. Use your own stage-to-win rates once you have 10 or more deals; until then, use guesses and say so. If your target is $1,600 of new monthly revenue and you win 40% of proposals, you need about $1,600 ÷ 0.40 = $4,000 of proposals out.</p>
<p><b>Tools.</b> A spreadsheet or the Pipeline tracker works until you have about 50 open deals. Free CRMs exist when you outgrow it. Connecting a CRM to forms and booking is the Automation course, lessons 2.4 and 2.5.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's first quarter of real numbers.</b></p>
<table class="t"><tr><th>Stage</th><th>Count</th><th>Converts to next</th></tr>
<tr><td>Leads</td><td>40</td><td>18 ÷ 40 = 45%</td></tr>
<tr><td>Qualified</td><td>18</td><td>10 ÷ 18 = 56%</td></tr>
<tr><td>Discovery held</td><td>10</td><td>5 ÷ 10 = 50%</td></tr>
<tr><td>Proposal sent</td><td>5</td><td>2 ÷ 5 = 40%</td></tr>
<tr><td>Won</td><td>2</td><td></td></tr></table>
<p>Leads to won: 2 ÷ 40 = 5%. The weakest step is lead to qualified (45%), which says the outreach list (lesson 2.1) needs a tighter fit filter.</p>
<p><b>Weighted forecast for next month.</b> Open deals: 3 proposals at $800 a month each, chance 40% each: 3 × $800 × 0.40 = $960. 4 discovery calls held, chance of winning from this stage = 50% × 40% = 20%: 4 × $800 × 0.20 = $640. Forecast: <b>$1,600 of new monthly revenue</b>, about 2 clients.</p>
<p><b>Harbor Coffee Cart</b> tracks catering inquiries: 12 inquiries, 8 quotes, 5 deposits. Its quote-to-deposit rate is 5 ÷ 8 = 62.5%. <b>Balsam Box</b> learns that shops that got a sample order 3 times as often as shops that only got an email, so sampling becomes the default.</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor Coffee Cart has open quotes: $720 (quote sent), $1,200 (quote sent), and $480 (date held with deposit). Its rates: 62.5% of quotes get a deposit, and 95% of dates held with a deposit go ahead, so a quote sent wins about 0.625 × 0.95 = 59% of the time. The first line is done: $720 × 0.59 = $425. Finish the forecast.</p>
<p><b>Your turn.</b> Write the four qualifying questions in your own words for your practice business.</p>`,
 exercise:{prompt:"Set up your pipeline for your practice business (Pine Coast Marketing works). Estimates are fine. In the Pipeline tracker, enter at least 10 real or realistic deals with stages, values, and dated next steps. Paste here: your stage list, your qualifying questions, the conversion rate between each stage (guesses marked), and your weighted forecast. Fill in: \"My weakest stage is ___, and I'll fix it by ___.\" A strong answer has: stages that fit your business, a dated next step on every open deal, conversion rates calculated correctly, and one fix aimed at the weakest stage.", tool:"pipeline"},
 quiz:[
  {q:"10 discovery calls led to 4 proposals. What's the discovery-to-proposal rate?", o:["4%","25%","40%","10%"], a:2, why:"4 ÷ 10 = 40%."},
  {q:"Which is a real next step?", o:["Follow up sometime","Check in later","Call Tuesday at 4 for the partner's answer","Wait for them"], a:2, why:"A next step has an action and a date."},
  {q:"3 proposals at $800 each, each with a 40% chance. Weighted forecast?", o:["$2,400","$960","$320","$800"], a:1, why:"3 × $800 × 0.40 = $960."},
  {q:"A lead has no budget, no say in the decision, but a real problem. Best move?", o:["Send a full proposal","Kindly say it's not a fit now and offer a smaller next step","Ignore them","Offer a big discount"], a:1, why:"They fail two of the four checks. Don't spend hours on a proposal."},
  {q:"You win 25% of proposals and want $2,000 of new monthly revenue. How much in proposals do you need out?", o:["$500","$2,000","$8,000","$2,500"], a:2, why:"$2,000 ÷ 0.25 = $8,000."}
 ],
 practice:[
  {"t":"num","q":"Pine Coast has 5 proposals out at $800 a month each, with a 40% win rate, and 6 discovery calls held where the chance of winning is 20%. What's the weighted forecast of new monthly revenue?","a":2560,"tol":5,"unit":"$","hint":"Do each stage, then add.","why":"5 × $800 × 0.40 = $1,600; 6 × $800 × 0.20 = $960; total $2,560."},
  {"t":"order","q":"Put Harbor Coffee Cart's catering stages in order.","items":["Inquiry","Quote sent","Date held with deposit","Event done"],"why":"Each stage is a real commitment from the customer."},
  {"t":"spot","q":"Which pipeline row has a problem?","steps":["Kettle Cove Plumbing · Proposal sent · $800 · Call Tue 12/9 4 pm","Seaside Dental · Discovery held · $800 · Send proposal Thu 12/11","Rock Harbor HVAC · Qualified · $800 · follow up","Bay Electric · Lost · $800 · Reason: chose nephew"],"a":2,"why":"\"follow up\" has no action detail or date."},
  {"t":"write","kind":"case","q":"Pine Coast's numbers: 60 leads, 15 qualified, 9 discovery, 6 proposals, 3 won. Which stage needs work, and what would you change?","look":["Calculates the stage rates (25%, 60%, 67%, 50%)","Names lead to qualified as the weakest stage","Suggests a better-fit list or triggers (lesson 2.1) or earlier qualifying questions","Says how to measure whether the change worked"]}
 ],
 sources:[["IBM: Budget, Authority, Need, Timeframe (BANT) criteria template","https://public.dhe.ibm.com/software/pwuploads/BANTTemplate.doc"],["SBA: marketing and sales","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"]]},

"3.2": {title:"Proposals and presenting price", mins:50, split:[4,10,35], exMins:35,
 skill:"Write a one- to two-page proposal with three options built from the client's own words and numbers, and present the price live without flinching or discounting.",
 core:`<p>You set your prices with ${boc("2.3", "Pricing and break-even")}. This lesson is how to <b>show</b> a price so people say yes. Most proposals fail because they're about you ("our services") instead of about the buyer's problem and its cost.</p>
<h3>The one- to two-page proposal</h3>
<ol><li><b>Their situation,</b> in their words from the discovery call.</li>
<li><b>The goal and the cost of the problem.</b> "About 5 missed calls a week, roughly $4,000 a month in jobs going elsewhere."</li>
<li><b>Three options</b> (good, better, best), each tied to an outcome, not just more items (lesson 1.4).</li>
<li><b>What's included and not included.</b> Fewer arguments later.</li>
<li><b>Timeline and first win.</b> "Text-back live within 48 hours of signing."</li>
<li><b>Proof:</b> real only.</li>
<li><b>Terms and next step:</b> how to start, payment terms, and when the proposal expires. Contract clauses come from ${boc("2.8", "Client contracts and legal protection")}.</li></ol>
<h3>Present it live</h3>
<p>Email alone lets the proposal sit. Book 20 minutes to walk through it, screen-share or in person. Recap the problem in their words, show the options, then ask: <b>"Which of these fits best?"</b> That question assumes they're choosing an option, not choosing whether to buy.</p>
<h3>Saying the price</h3>
<ul><li><b>Say it plainly, then stop talking.</b> "Growth is $800 a month." Silence feels long. Let it.</li>
<li><b>Compare to the cost of the problem,</b> not to other vendors. $800 vs $4,000 a month lost.</li>
<li><b>Never discount without getting something back:</b> less scope, a longer commitment, or payment up front (lesson 3.3). "I can do $600 if we drop the weekly Google posts." A discount for nothing teaches the buyer your first price wasn't real.</li></ul>
<h3>For product sellers and storefronts</h3>
<p>The same structure becomes a <b>quote</b> (Harbor's catering) or <b>wholesale terms</b> (Balsam Box): price per unit, minimum order, how and when they pay, and delivery date. Keep it on one page.</p>`,
 example:`<p><b>Worked example: Pine Coast's proposal to Kettle Cove Plumbing (a sample business), page 1.</b></p>
<pre class="out">Your situation
"Calls go to voicemail when I'm on a job. Most hang up." About 5 a week.
At about $400 a job, if half were real jobs, that's around $4,000 a month going to other shops.

Goal
Every missed call gets a text in 2 minutes. 20 more Google reviews by April.

Options
1. Starter · $400/mo · Never lose a missed call: text-back, booking link, monthly call report
2. Growth · $800/mo · More calls and reviews: Starter + review requests + weekly Google posts
3. Dominate · $1,500/mo · Own local search: Growth + Google Ads management (ad spend separate)

First win: text-back live within 48 hours of signing.
Terms: month to month, billed in advance, 30 days' notice to cancel.
Next step: pick an option and sign by Dec 20 to start before the January slow season.</pre>
<p><b>Harbor Coffee Cart's quote</b> for a 120-person office party: Option 1 drip coffee and tea, $4 a guest ($480); Option 2 espresso drinks made to order, $6 a guest ($720); Option 3 espresso plus pastries, $9 a guest ($1,080). A 25% deposit holds the date. Most offices pick option 2.</p>`,
 drill:`<p><b>Half-finished problem.</b> A dentist says Pine Coast's $800 is "more than we planned." The first line of your reply is written: <i>"That's fair to say out loud. Earlier you mentioned about 8 new patients a month come from Google."</i> Finish it in 2 lines without discounting, either by comparing to the value or by offering the $400 option with less included.</p>
<p><b>Your turn.</b> Write the "cost of the problem" line for a real prospect, using numbers they told you.</p>`,
 exercise:{prompt:"Write a real proposal for your practice business (Pine Coast Marketing works) using the Proposal builder. Estimates are fine, but mark them. Paste here: the full proposal and the 3 lines you'll say when you present the price. Fill in: \"The cost of their problem is about ___ a month, so my middle option at ___ is worth it because ___.\" A strong answer has: their words and numbers in the situation, three options that differ by outcome, a first win with a date, terms and an expiration, and no unexplained discount.", tool:"proposal"},
 quiz:[
  {q:"What should a proposal open with?", o:["Your company history","The buyer's situation in their own words","Your price","Your logo"], a:1, why:"Buyers read proposals about themselves."},
  {q:"After saying the price, you should:", o:["Explain it for 2 minutes","Offer a discount","Stop talking and let them respond","Apologize"], a:2, why:"Silence shows confidence and lets them think."},
  {q:"A buyer pushes back on $800. Which response keeps your price honest?", o:["Fine, $600","I can do $600 if we drop the weekly posts","Everyone pays $800","Let me ask my boss"], a:1, why:"Trade scope for price; never cut price with nothing removed."},
  {q:"Why ask 'Which of these fits best?'", o:["It's polite","It moves the choice from whether to buy to which option","It's required","It ends the meeting"], a:1, why:"Options change the question the buyer is answering."}
 ],
 practice:[
  {"t":"num","q":"Harbor quotes a 150-guest event at $6 a guest and asks a 25% deposit. How much is the deposit?","a":225,"tol":1,"unit":"$","why":"150 × $6 = $900; $900 × 0.25 = $225."},
  {"t":"order","q":"Put the proposal sections in order.","items":["Their situation, in their words","Goal and cost of the problem","Three options","What's included and not","Timeline and first win","Proof","Terms, expiration, and next step"],"why":"Problem first, then the choice, then how to start."},
  {"t":"spot","q":"Which proposal line is the mistake?","steps":["Situation: \"Most callers hang up\"","Cost: about $4,000 a month in lost jobs","Options: $400, $800, $1,500, each with a different outcome","Discount: 25% off all options, just because"],"a":3,"why":"A discount with nothing removed signals the price wasn't real."},
  {"t":"write","kind":"scenario","q":"Balsam Box's wholesale buyer at a Bar Harbor shop asks for terms. Write the one-page terms in 5 lines: price, minimum, payment, delivery, and next step.","look":["States a wholesale price per pillow and a suggested retail price","Gives a minimum order (for example, 12)","Gives payment terms (for example, paid on first order, then net 30, meaning paid within 30 days)","Gives a delivery date or lead time","Ends with one clear next step"]}
 ],
 sources:[["SBA: marketing and sales","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"],["SCORE: free mentoring, including proposal and pricing review","https://www.score.org/"]]},

"3.3": {title:"Objections and negotiation", mins:45, split:[4,10,30], exMins:30,
 skill:"Plan a negotiation with a target, a walk-away point, and your alternative; trade concessions instead of giving them; and handle hard objections with tactical empathy.",
 core:`<p>Lesson 1.6 gave you LAER for everyday objections. Negotiation starts when the buyer wants to change the deal: price, terms, scope, or timing. The goal isn't to win. It's a deal you're glad you made, or a clean no.</p>
<h3>Plan before you talk: three numbers and one alternative</h3>
<table class="t"><tr><th>Term</th><th>Meaning</th><th>Pine Coast example</th></tr>
<tr><td><b>Target</b></td><td>What you'll ask for and reasonably hope to get</td><td>$800 a month, month to month</td></tr>
<tr><td><b>Walk-away point</b></td><td>The worst deal you'll still accept</td><td>$600 a month with weekly posts removed</td></tr>
<tr><td><b>BATNA</b></td><td>Your best alternative if there's no deal</td><td>Two other plumbers in the pipeline</td></tr>
<tr><td><b>Their BATNA</b></td><td>What they'll do if they don't buy from you</td><td>Keep losing calls, or the nephew</td></tr></table>
<p>BATNA comes from Roger Fisher and William Ury's <i>Getting to Yes</i> (1981), from the Harvard Negotiation Project. The stronger your alternative, the less you need this deal, and the calmer you'll be. That's why a full pipeline (lesson 3.1) is your best negotiating tool.</p>
<h3>Trade, never give</h3>
<p>Make a list of <b>tradeables</b> before the meeting: things that cost you little but matter to them (start date, payment timing, a 3-month commitment, a case study, a referral). Then every concession is an if-then: <b>"If you can commit to 3 months, I can do the first month at $600."</b></p>
<h3>Tactical empathy for hard moments</h3>
<p>Chris Voss, a former federal hostage negotiator, teaches two simple tools in <i>Never Split the Difference</i> (2016):</p>
<ul><li><b>Labels:</b> name the feeling. "It sounds like you've been burned by an agency before." Then stay quiet.</li>
<li><b>Calibrated questions:</b> "how" or "what" questions that make them solve your problem. "How am I supposed to do all that for $400?" "What would need to be true for this to work?"</li></ul>
<h3>When to walk away</h3>
<p>Walk away when the deal is below your walk-away point, when the buyer wants guarantees you can't control, or when the relationship already feels like a fight. A bad client costs more than no client.</p>
<h3>For product sellers and storefronts</h3>
<p>Shops negotiate minimum order, price, and payment terms. Event clients negotiate per-guest price and extras. Consumers at a counter mostly don't negotiate, so offer a bundle or a smaller option instead of a discount.</p>`,
 example:`<p><b>Worked example: Balsam Box negotiates with a gift shop chain.</b></p>
<p>Plan: target $16 a pillow, minimum 24. Walk-away $14.50, minimum 48. BATNA: 6 independent shops already reordering. Tradeables: free display basket, delivery by a set date, a larger order for a better price, payment on delivery vs net 30.</p>
<p><i>Buyer:</i> "We pay $12 for pillows from other makers."<br>
<i>Owner:</i> "It sounds like price is the main thing your team will look at." (label, then silence)<br>
<i>Buyer:</i> "Well, and they have to sell."<br>
<i>Owner:</i> "What sold best from those $12 pillows last season?" (calibrated question)<br>
<i>Buyer:</i> "Honestly, not much. People want real Maine-made."<br>
<i>Owner:</i> "If you order 48, I can do $15 and add a display basket at no charge."</p>
<p>The deal lands at $15 for 48 pillows: above the walk-away point, and the basket costs Balsam about $6. Every concession was traded for something.</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor Coffee Cart's plan for a wedding planner who wants $4 a guest instead of $6. Target is written: $6 a guest. Fill in the walk-away point, Harbor's BATNA, and 3 tradeables.</p>
<p><b>Your turn.</b> Write one label and one calibrated question for a prospect who says, "Other people do this for half."</p>`,
 exercise:{prompt:"Plan a real or realistic negotiation for your practice business (Pine Coast Marketing works) with the Negotiation planner. Estimates are fine. Paste here: target, walk-away point, your BATNA, their BATNA, 4 tradeables, 3 if-then concessions, and 2 labels and 2 calibrated questions you'll use. Then practice it with the tutor playing the buyer, and paste the 3 best lines you said. Fill in: \"I'd walk away if ___ because ___.\" A strong answer has: a walk-away point you'd actually keep, real alternatives, every concession traded for something, and empathy lines that aren't sarcastic.", tool:"negotiation"},
 quiz:[
  {q:"What is a BATNA?", o:["Your lowest price","Your best alternative if there's no deal","A discount code","The buyer's budget"], a:1, why:"Best Alternative To a Negotiated Agreement, from Getting to Yes."},
  {q:"Which is a traded concession?", o:["OK, $600","If you commit to 3 months, I can do the first at $600","Fine, I'll throw in posts","I'll lower it if you're unhappy"], a:1, why:"If-then ties every concession to something you get."},
  {q:"Which is a calibrated question?", o:["Is that your final offer?","How am I supposed to do all that for $400?","Don't you want more calls?","Yes or no?"], a:1, why:"How and what questions make the other side think through the problem."},
  {q:"What strengthens your negotiating position most?", o:["Talking faster","A full pipeline of other good deals","A bigger logo","Lowering your price first"], a:1, why:"A strong BATNA means you don't need this deal."}
 ],
 practice:[
  {"t":"order","q":"Put negotiation prep in order.","items":["Set your target","Set your walk-away point","Know your BATNA","Guess their BATNA","List tradeables","Write if-then concessions"],"why":"Know your limits and alternatives before you plan moves."},
  {"t":"spot","q":"Which line breaks the 'trade, never give' rule?","steps":["If you can pay up front for 3 months, I'll take 10% off","If you order 48, I'll add a display basket","Sure, I'll knock off $200, no problem","If we start in January instead of December, I can do $700"],"a":2,"why":"It gives a concession and gets nothing back."},
  {"t":"num","q":"Balsam Box agrees to $15 a pillow for 48 pillows and adds a display basket that costs $6. Variable cost is $9.50 a pillow. What's the total contribution from the deal?","a":258,"tol":1,"unit":"$","hint":"(Price − variable cost) × pillows, then subtract the basket.","why":"($15 − $9.50) × 48 = $264; $264 − $6 = $258."},
  {"t":"write","kind":"teach","q":"Explain to a new business owner, in 3 or 4 sentences, why they should decide their walk-away point before a negotiation starts.","look":["Says it prevents agreeing to a bad deal under pressure","Links the walk-away point to costs or value","Mentions that having alternatives (BATNA) makes it easier to hold","Plain language, no jargon without explanation"]}
 ],
 sources:[["Harvard Program on Negotiation: what is a BATNA?","https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/"],["Roger Fisher and William Ury, Getting to Yes (1981)","https://www.pon.harvard.edu/tag/getting-to-yes/"],["Chris Voss, Never Split the Difference (2016)","https://www.blackswanltd.com/never-split-the-difference"]]},

"3.4": {title:"Selling products: shops, markets, and online listings", mins:50, split:[5,11,35], exMins:35,
 skill:"Pitch wholesale buyers with a line sheet, price so both you and the shop make money, and write a marketplace listing that answers buyers' questions, with fees counted.",
 core:`<p>Product businesses sell three ways: <b>through shops</b> (wholesale), <b>at markets and fairs</b> (you're the shop for a day), and <b>online</b> (your site or a marketplace). Each has its own pitch, price, and costs. Service businesses read this too: many of your future clients sell products.</p>
<h3>Wholesale: selling to shops</h3>
<p>A shop buys at a <b>wholesale</b> price and resells at retail. Many shops expect to roughly double what they pay (called keystone). So if a pillow should sell for $32 in a shop, the shop wants to pay about $16. Check the math against your cost: ${boc("2.3", "Pricing and break-even")} suggests wholesale near 2 × your cost as a starting point. The two rules can clash. Balsam's cost is $9.50, so 2 × cost says $19 wholesale, and keystone would put it at $38 in a shop. If shoppers won't pay $38, Balsam has two choices: sell at $16 and accept $6.50 per pillow in exchange for volume, or lower its cost. Pick on purpose, and write the reason down. One more rule: <b>don't undercut your shops.</b> If you suggest $32 in shops, don't sell the same pillow for $28 on your own site. Balsam either raises its own price or sells a shop-only size.</p>
<p>Your pitch (lesson 2.1) needs a <b>line sheet</b>: a one-page list a buyer can order from.</p>
<ul><li>Photo, name, and item number for each product</li>
<li>Wholesale price and suggested retail price</li>
<li>Minimum order and case pack (sold in 6s, 12s)</li>
<li>Lead time, shipping, and payment terms</li>
<li>Your contact info and how to reorder</li></ul>
<p><b>Payment terms matter for cash.</b> "Net 30" means the shop pays 30 days after delivery. You pay for materials now and get paid a month later. Plan for it with ${boc("2.5", "The 13-week cash forecast")}. Consignment (the shop pays only when it sells) is even slower and riskier for you.</p>
<h3>Markets and fairs</h3>
<p>Do the break-even math first (lesson 2.6). At the table: prices clearly visible, products people can touch, and the ask-recommend-close pattern (lesson 1.6). Take cards, collect emails, and count how many people stopped vs bought.</p>
<h3>Online marketplaces: Etsy as the example</h3>
<p>Marketplaces bring buyers but charge fees. Etsy's fees for US sellers: $0.20 to list each item; a 6.5% transaction fee on the item price plus shipping; a payment processing fee (about 3% plus $0.25 per order in the US; check Etsy's Payments Policy); and, if a sale comes from Etsy's offsite ads, 15% (12% once you pass $10,000 in yearly sales), capped at $100 an order.</p>
<p><b>A listing that sells</b> answers what a buyer would ask in person: a title with the words buyers search (lesson 2.3), a first photo that shows the product clearly, more photos in use and to scale, size and materials, how long the scent lasts, honest shipping times, and real reviews.</p>`,
 example:`<p><b>Worked example: Balsam Box's three channels for one pillow.</b> Variable cost $9.50.</p>
<table class="t"><tr><th>Channel</th><th>Price you get</th><th>Fees</th><th>Contribution</th></tr>
<tr><td>Wholesale to a shop</td><td>$16</td><td>None (you deliver)</td><td>$16 − $9.50 = <b>$6.50</b></td></tr>
<tr><td>Etsy, $28 + $6 shipping charged (shipping costs you $6)</td><td>$34</td><td>Listing $0.20 + transaction 6.5% × $34 = $2.21 + processing about 3% × $34 + $0.25 = $1.27. Total about $3.68</td><td>$34 − $6 shipping − $9.50 − $3.68 = <b>$14.82</b></td></tr>
<tr><td>Craft fair at $28</td><td>$28</td><td>Card fee about 3% = $0.84</td><td>$28 − $9.50 − $0.84 = <b>$17.66</b> before the booth fee</td></tr></table>
<p>Wholesale makes the least per pillow but moves 24 or 48 at a time with no selling effort after the order. Etsy makes more per pillow but needs a buyer for each one. The fair makes the most per pillow but costs a day and a booth fee. Most product businesses use all three.</p>
<p class="note"><b>Have an advisor check this.</b> Sales tax works differently for wholesale (shops usually give you a resale certificate), fairs, and online sales. Registration is ${boc("2.1", "Legal setup: structure, registration, and licenses")}; ask a CPA or the SBDC how it applies to each channel.</p>
<p>Earlier lessons used $15.70 per pillow, which assumes about 10% in fees on a $28 sale. Real fees depend on the channel, as this table shows, so use the channel's own number when you can.</p>
<p><b>Harbor Coffee Cart</b> sells retail bags of its roaster's beans at the cart. <b>Pine Coast Marketing</b> uses this lesson to help product clients write line sheets and listings.</p>`,
 drill:`<p><b>Half-finished problem.</b> A Balsam Box line sheet row is started: "Balsam Fir Pillow, 6 × 8 in., item 01, wholesale $16, suggested retail $32." Add the case pack, minimum order, lead time, and payment terms.</p>
<p><b>Your turn.</b> Write an Etsy title (under 140 characters) for a Balsam Box pillow using two words buyers would search.</p>`,
 exercise:{prompt:"Build product sales for Balsam Box (or a product you'd sell). Estimates are fine. Paste here: (1) a line sheet with 3 products; (2) the contribution per unit for wholesale, a marketplace, and a fair, with fees shown; (3) a 3-line pitch to a real shop with a trigger; (4) a marketplace listing title and description. Fill in: \"My best channel for the first 90 days is ___ because ___.\" A strong answer has: wholesale prices that leave room for a shop's markup and for you, fees counted correctly, a complete line sheet, and a listing that answers buyer questions honestly.", tool:"outreach"},
 quiz:[
  {q:"A shop plans to sell a pillow for $32 and uses keystone pricing. About what will it want to pay?", o:["$32","$24","$16","$8"], a:2, why:"Keystone roughly doubles the wholesale price."},
  {q:"What does 'net 30' mean?", o:["30% discount","The shop pays 30 days after delivery","30 units minimum","Shipping in 30 days"], a:1, why:"Payment terms: you wait 30 days for the money."},
  {q:"Etsy's transaction fee is charged on:", o:["The item price only","The item price plus shipping (and gift wrap)","Profit","Nothing"], a:1, why:"6.5% of the displayed price plus shipping and gift wrap."},
  {q:"Why would a maker sell wholesale even though it makes less per unit?", o:["It's required","It moves many units per order with little selling effort after","Shops pay more","No fees and no cash risk"], a:1, why:"Volume and less selling time per unit; but watch payment terms."}
 ],
 practice:[
  {"t":"num","q":"A pillow sells on Etsy for $28 plus $6 shipping ($34 total). What's Etsy's 6.5% transaction fee?","a":2.21,"tol":0.02,"unit":"$","why":"$34 × 0.065 = $2.21."},
  {"t":"num","q":"Balsam Box sells 24 pillows wholesale at $16 each. Variable cost is $9.50 each. What's the total contribution?","a":156,"tol":1,"unit":"$","why":"($16 − $9.50) × 24 = $156."},
  {"t":"order","q":"Put a wholesale sale in order.","items":["Find shops with a trigger","Visit with a sample or send a pitch","Send the line sheet","Take the first order and deliver","Follow up before the season to reorder"],"why":"Samples and line sheets come before the order; reorders are where wholesale pays."},
  {"t":"write","kind":"mistake","q":"A maker's Etsy listing title is \"Pillow\" with one dark photo and the description \"Nice pillow. Ships whenever.\" Name 3 problems and fix each.","look":["Title lacks search words (for example, balsam fir pillow, Maine)","Needs a clear first photo plus in-use and to-scale photos","Description should answer size, materials, scent life","Needs honest shipping times instead of \"whenever\""]}
 ],
 sources:[["Etsy: fees and payments policy","https://www.etsy.com/legal/fees/"],["SBA: marketing and sales","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"],["Maine Federation of Farmers' Markets: how to join a market","https://mainefarmersmarkets.org/join-maine-farmers-market/"]]},

"3.5": {title:"The first 90 days: onboarding and the customer experience", mins:40, split:[3,9,30], exMins:30,
 skill:"Plan a client's first 90 days so they get an early win and know what to expect, and design a consumer's first purchase so they come back.",
 core:`<p>Most lost customers are lost early. A client who doesn't see a result in the first month starts wondering what they're paying for. A shopper whose first visit was just OK has no reason to return. The first 90 days are part of the sale.</p>
<h3>For services: the onboarding plan</h3>
<ol><li><b>Kickoff within 3 business days</b> of signing: collect logins and access, confirm goals, and write down <b>baseline numbers</b> (reviews, calls, leads today) so you can show change later.</li>
<li><b>A first win within 14 days:</b> something they can see, like the text-back working on their own phone.</li>
<li><b>Set the rhythm:</b> how and when you'll report, how fast you reply, who approves what.</li>
<li><b>First report at 30 days:</b> baseline vs now, what you did, what's next. Short and in plain words.</li>
<li><b>90-day review:</b> the first renewal conversation (lesson 3.6).</li></ol>
<p>Write the steps down as a checklist, so every client gets the same start. That's an SOP; how to write and test them is ${boc("3.6", "SOPs: writing down how the work is done")}.</p>
<h3>For consumers: design the first purchase</h3>
<p>Psychologist Daniel Kahneman and colleagues found that people judge an experience largely by its <b>peak</b> (best or worst moment) and its <b>end</b>. In a 1993 study, people even preferred a longer unpleasant experience if it ended better. So plan one great moment and a good ending.</p>
<ul><li><b>Balsam Box:</b> the unboxing (peak) and a handwritten thank-you card with a refill tip (end).</li>
<li><b>Harbor Coffee Cart:</b> remembering a regular's name and order (peak), and a punch card handed over with "see you Thursday" (end).</li></ul>
<h3>Give them a reason to come back</h3>
<p>A first purchase should carry a reason for the second: a punch card (lesson 1.4), a refill reminder, a "how's it going?" email at day 7, or a reorder reminder for shops before the season.</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's first 90 days with Kettle Cove Plumbing (a sample business).</b></p>
<table class="t"><tr><th>When</th><th>What</th><th>Proof the client sees</th></tr>
<tr><td>Day 1 to 3</td><td>Kickoff call. Baseline: 23 reviews, about 5 missed calls a week, 0 replies to reviews</td><td>Written baseline sent by email</td></tr>
<tr><td>Day 2</td><td>Text-back live</td><td>Owner calls his own line, misses it, gets the text</td></tr>
<tr><td>Day 7</td><td>Review requests start after every job; replies to all 23 old reviews posted</td><td>Screenshot of replies</td></tr>
<tr><td>Day 30</td><td>First report: 14 missed calls texted back, 6 booked; 9 new reviews</td><td>One-page report</td></tr>
<tr><td>Day 90</td><td>Review meeting and renewal (lesson 3.6)</td><td>Baseline vs day 90</td></tr></table>
<p>The baseline is the most skipped step and the most important. Without it, at day 90 the owner remembers how it feels, not what changed.</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor Coffee Cart's first-visit plan has the peak written ("barista asks your name and writes it on the cup"). Write the ending and the reason to come back.</p>
<p><b>Your turn.</b> List 4 baseline numbers you'd record on day 1 for a client of your practice business.</p>`,
 exercise:{prompt:"Write the first 90 days for your practice business (Pine Coast Marketing works). Estimates are fine. Paste here: the onboarding checklist with days, the baseline numbers you'll record, the first win and when, and a 30-day report outline. If your business sells to consumers, write the first-visit plan: the peak, the ending, and the reason to return. Fill in: \"The client will see a first win by day ___ when ___.\" A strong answer has: baseline numbers, a visible first win within 14 days, a reporting rhythm, and a clear reason to come back or renew.", tool:"emailseq"},
 quiz:[
  {q:"Why record baseline numbers at kickoff?", o:["It's required by law","So you can show real change later instead of relying on feelings","To charge more","To fill the report"], a:1, why:"Without a baseline, results are hard to prove."},
  {q:"What did Kahneman's peak-end research find?", o:["People remember the average","People judge an experience largely by its best or worst moment and its end","Only price matters","Longer is always worse"], a:1, why:"Peaks and endings shape memory most."},
  {q:"When should a new service client see a first win?", o:["Within about 14 days","After 6 months","Only at renewal","Never, results take time"], a:0, why:"An early visible win keeps them confident."},
  {q:"Which gives a consumer a reason to come back?", o:["A plain receipt","A punch card or a refill reminder","A higher price","Nothing"], a:1, why:"Build the second visit into the first."}
 ],
 practice:[
  {"t":"order","q":"Put the service onboarding steps in order.","items":["Kickoff and baseline numbers","First visible win","Set the reporting rhythm","First report at 30 days","90-day review and renewal"],"why":"Start with the baseline so every later step can show change."},
  {"t":"spot","q":"Which onboarding plan step is weakest?","steps":["Kickoff in 3 days with logins collected","Baseline: 23 reviews, 5 missed calls a week","First report: \"Things are going well!\"","90-day review comparing baseline to now"],"a":2,"why":"A report needs numbers vs the baseline, not a feeling."},
  {"t":"write","kind":"scenario","q":"A Balsam Box customer's pillow arrived with a torn corner. Plan the ending of this experience so they'd buy again.","look":["Apologizes and replaces quickly without making them return it","Adds something small and personal (a note, a refill sachet)","Follows up to confirm the replacement arrived","Explains that the ending can turn a bad peak into a good memory"]}
 ],
 sources:[["Kahneman, Fredrickson, Schreiber and Redelmeier, 'When More Pain Is Preferred to Less: Adding a Better End', Psychological Science (1993)","https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.1993.tb00589.x/"],["SCORE: customer service and retention resources","https://www.score.org/"]]},

"3.6": {title:"Renewals, upsells, referrals, and reviews", mins:45, split:[3,10,30], exMins:30, rw:true,
 skill:"Run a results review that leads to renewal, offer an upsell only when it solves the next problem, and ask for referrals and reviews at the right moment.",
 core:`<p>Keeping a customer is usually cheaper than finding a new one. How to measure churn and what it costs is ${boc("3.7", "Keeping customers")}. This lesson is the <b>conversations</b> that keep and grow customers.</p>
<h3>The results review (services)</h3>
<p>Every 90 days, book 20 minutes. Show baseline vs now (lesson 3.5), what worked, what didn't, and what's next. Then ask: "Does it make sense to keep going for the next quarter?" Renewals rarely fail at this meeting. They fail when there was no meeting.</p>
<h3>Upsell only to the next problem</h3>
<p>An upsell is right when the client's next problem is one you solve. "Calls are up and you're booked 2 weeks out. Want to add Google Ads in the spring, or would that overload your crew?" Asking about capacity shows you're on their side.</p>
<h3>Referrals: ask after a win</h3>
<p>Right after the client sees a result, ask a specific question: "Who else do you know who's missing calls?" Specific beats "know anyone?" Give them a 2-line message to forward. A thank-you for referrals is fine (lesson 2.6).</p>
<h3>Reviews: ask everyone, every time</h3>
<p>Lesson 2.2's rules apply: ask every customer, no rewards, no gating.</p>
<h3>Win-backs</h3>
<p>Customers who stopped buying are warm leads. A short, honest note works: "It's been a while. We changed X since you were here. Want to come back for Y?" Under CAN-SPAM, past customers who opted out stay opted out.</p>
<h3>For product sellers and storefronts</h3>
<p>Shops reorder when you remind them before their season. Regulars come back for punch cards and new seasonal items. Track repeat rate (lesson 1.1) monthly.</p>`,
 example:`<p><b>Worked example: Pine Coast's 90-day review with Kettle Cove Plumbing (a sample business).</b></p>
<p>Baseline vs day 90: reviews 23 → 51; missed calls texted back 41, of which 17 booked; jobs from those bookings about $6,800. Fee paid so far: 3 × $800 = $2,400.</p>
<p><i>Pine Coast:</i> "Those 17 booked jobs came in from calls that used to go to voicemail. Does it make sense to keep going next quarter?"<br>
<i>Owner:</i> "Yeah, obviously."<br>
<i>Pine Coast:</i> "Great. One more question: who else do you know who's losing calls when they're on a job?"<br>
<i>Owner:</i> "My brother-in-law runs an HVAC shop in Saco."</p>
<p><b>The value of keeping him.</b> Each extra month is $576 of contribution. Keeping a client 4 more months is 4 × $576 = <b>$2,304</b>, about twice the $1,165 it cost to win one new client in lesson 1.1's example.</p>
<p><b>Balsam Box</b> emails every shop on October 1: "Last year you sold out of pillows by December 10. Want to lock in 48 for November delivery?" <b>Harbor Coffee Cart</b> gives regulars a free drink on the 10th punch and asks, once, for a review.</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor Coffee Cart's win-back email to office managers who booked last year but not this year. Subject written: "Coffee for your holiday party again?" Write the 3-line body with one honest change and one easy ask.</p>
<p><b>Your turn.</b> Write the exact referral question you'll ask your next happy customer.</p>`,
 exercise:{prompt:"Write your keep-and-grow scripts for your practice business (Pine Coast Marketing works). Estimates are fine. Paste here: a 90-day review agenda with the numbers you'll show, a renewal ask, one upsell tied to a next problem, a referral ask, a review ask, and a win-back message. Then make at least 3 real asks (referral, review, or renewal) and log what happened in the Pipeline tracker. Fill in: \"Keeping one customer 4 more months is worth ___ because ___.\" A strong answer has: numbers vs baseline, an upsell tied to the client's next problem, specific referral wording, review asks that follow lesson 2.2, and real asks logged.", tool:"pipeline"},
 quiz:[
  {q:"When do renewals usually fail?", o:["At the review meeting","When there's no results review at all","When the price is fair","When the client is happy"], a:1, why:"Without a review, the client never sees the value laid out."},
  {q:"Which upsell is best?", o:["Whatever pays you most","The service that solves the client's next problem","A discount on the current plan","Anything new"], a:1, why:"Upsells should serve the client's next problem."},
  {q:"Contribution is $576 a month. What's keeping a client 4 more months worth?", o:["$576","$2,304","$800","$3,200"], a:1, why:"4 × $576 = $2,304."},
  {q:"Which referral ask works better?", o:["Know anyone?","Who else do you know who's missing calls when they're on a job?","Tell your friends","Please share"], a:1, why:"Specific prompts bring specific names to mind."}
 ],
 practice:[
  {"t":"num","q":"Harbor Coffee Cart's regulars buy 2 drinks a week at $3.55 contribution each. What's one regular worth over a year (52 weeks)?","a":369.2,"tol":1,"unit":"$","why":"2 × $3.55 × 52 = $369.20."},
  {"t":"order","q":"Put the 90-day review in order.","items":["Show baseline vs now","Say what worked and what didn't","Propose what's next","Ask about continuing","Ask for a referral"],"why":"Results first, then the plan, then the asks."},
  {"t":"spot","q":"Which win-back move breaks a rule?","steps":["Email past customers who didn't opt out with an honest update","Send the win-back to people who unsubscribed last year","Offer a seasonal item as the reason to return","Keep the email short with one ask"],"a":1,"why":"People who opted out stay opted out under CAN-SPAM."},
  {"t":"write","kind":"scenario","q":"At a 90-day review, the client's results are flat: reviews went from 23 to 27 and few calls were booked. Write how you'd open the meeting.","look":["States the numbers honestly vs the baseline","Explains a likely cause without blaming the client","Proposes a specific change for the next 30 days","Asks whether they want to continue with that change, without pressure"]}
 ],
 sources:[["FTC: CAN-SPAM Act, a compliance guide for business","https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business"],["Google Maps: prohibited and restricted content (reviews policy)","https://support.google.com/contributionpolicy/answer/7400114"]]},

"AI3": {title:"AI as a sales assistant", mins:45, split:[4,9,30], exMins:30, ai:true,
 skill:"Use AI to prepare for calls, summarize them, review deals, and draft proposals and follow-ups, with consent for recordings, privacy limits, and a check on every claim.",
 core:`<p>Lesson AI1 used AI for research and call prep. Here AI helps run the whole pipeline. Building the automations behind it (a CRM that updates itself, inbox triage) is the Automation course, lessons 2.4, 2.5, and 2.8. Here you use AI as an assistant you check.</p>
<table class="t"><tr><th>Job</th><th>What AI does</th><th>Your check</th></tr>
<tr><td>Call notes</td><td>Turns a recording or your rough notes into a summary: problems, numbers, objections, next step</td><td>Compare to what you heard; fix numbers</td></tr>
<tr><td>Deal review</td><td>Reads a deal's notes and flags what's missing: fit, pain, power, timing (lesson 3.1)</td><td>Decide the next step yourself</td></tr>
<tr><td>Proposal draft</td><td>Fills your proposal template from the discovery summary (lesson 3.2)</td><td>Every number must trace to the call</td></tr>
<tr><td>Follow-ups</td><td>Drafts the next email in your sequence</td><td>Read before sending; nothing auto-sent</td></tr>
<tr><td>Practice</td><td>Plays a tough buyer for negotiation reps (lesson 3.3)</td><td>None needed</td></tr></table>
<h3>Recording calls: consent</h3>
<p>Maine law allows recording when one person on the call (you) consents. But some states require everyone's consent, including New Hampshire next door, and you can't always tell where the other person is. The safe habit from lesson AI1 still applies: <b>ask every time</b>, and if they say no, take notes instead. AI note-taker tools that join calls should announce themselves too.</p>
<h3>Privacy</h3>
<p>Client numbers, customer lists, and contracts are confidential. Before pasting them into any AI tool, check its data settings (whether it trains on your inputs, how long it keeps them), and use business plans that don't train on your data where possible. Never paste passwords, card numbers, or health information.</p>
<p class="note"><b>Have an advisor check this.</b> Before you record calls with people in other states, or use an AI note-taker on client calls, have an attorney confirm your consent wording.</p>
<h3>The rule that protects deals</h3>
<p>AI must never promise a price, date, or result the client didn't hear from you. One invented commitment in a proposal can cost you the deal and your reputation. Ask AI to <b>list where each number came from</b>, as in lesson AI2.</p>`,
 example:`<p><b>Worked example: a call-summary prompt Pine Coast uses after every discovery call.</b></p>
<pre class="out">You are my sales assistant. From the notes below, write:
1. Their problems, in their exact words (quote only what's in the notes)
2. Every number they said, with who said it
3. Objections raised and how I answered
4. Fit, pain, power, timing: what we know and what's missing
5. The next step we agreed, with date
Rules: if something isn't in the notes, write "not discussed". Don't guess prices or dates.
Notes: [paste]</pre>
<p>Then a second prompt fills the proposal template from that summary, with a line under each number saying where it came from.</p>
<p><b>Balsam Box</b> uses the deal-review prompt on its wholesale pipeline every Monday: it lists shops with no next step or no reorder date. <b>Harbor Coffee Cart</b> drafts catering quotes from inquiry emails, then checks the date, guest count, and price before sending.</p>`,
 drill:`<p><b>Half-finished problem.</b> An AI call summary says: "Owner wants to start January 1 at $600 a month with a 6-month guarantee." Your notes say the owner asked about January and you said "$800, month to month." Mark each error and write the corrected summary line.</p>
<p><b>Your turn.</b> Write the one sentence you'll say to ask permission to record.</p>`,
 exercise:{prompt:"Set up an AI sales-assistant workflow for your practice business (Pine Coast Marketing works). Estimates are fine. Paste here: your call-summary prompt, your deal-review prompt, one AI draft (proposal or follow-up) from a real or role-played call, and your check log showing every error you caught. Also write your consent line and your privacy rules. Fill in: \"The most common AI mistake I caught was ___, so I changed the prompt by ___.\" A strong answer has: prompts that forbid guessing, a check log with real catches, a consent line asked every time, and privacy rules that name what never goes into AI.", tool:"swipe"},
 quiz:[
  {q:"Maine allows recording a call with one party's consent. Why still ask everyone?", o:["It's polite only","Some states, including New Hampshire, require everyone's consent, and you may not know where they are","AI requires it","Maine changed its law"], a:1, why:"All-party states exist, and asking is always safe."},
  {q:"An AI proposal draft includes a 6-month guarantee you never offered. You should:", o:["Send it; it sounds good","Remove it and fix the prompt so it can't invent terms","Add a disclaimer","Ask the client to ignore it"], a:1, why:"Invented commitments can cost deals and trust."},
  {q:"Which should never be pasted into an AI tool?", o:["Your proposal template","A client's card number","Your own call notes","Your positioning statement"], a:1, why:"Payment data and passwords never go into AI tools."},
  {q:"Who builds AI automations like inbox triage and CRM updates?", o:["This lesson","The Automation course","Business 2.6","Nobody"], a:1, why:"This course uses AI as a checked assistant; the Automation course builds systems."}
 ],
 practice:[
  {"t":"spot","q":"Which AI sales use breaks a rule?","steps":["Summarize your own notes into problems, numbers, and next step","Have an AI note-taker silently record a call without telling the prospect","Draft a follow-up email you read before sending","Role-play a tough buyer for practice"],"a":1,"why":"Recording without consent can break all-party consent laws. Announce and ask."},
  {"t":"order","q":"Put the AI proposal workflow in order.","items":["Ask permission and take notes or record","AI summarizes the call","You check the summary against what you heard","AI drafts the proposal with sources for each number","You check every number and send it yourself"],"why":"Every AI step is followed by a human check."},
  {"t":"write","kind":"explain","q":"A friend wants to paste all their client contracts into a free AI chatbot to \"find upsell ideas\". What should they check or do first?","look":["Check the tool's data settings (training on inputs, retention)","Consider a business plan that doesn't train on data, or remove names and confidential terms","Never include passwords, payment, or health data","Check that the client contracts allow sharing with third parties"]}
 ],
 sources:[["Maine Revised Statutes Title 15 §709: definitions (a party to the call may consent)","https://legislature.maine.gov/statutes/15/title15sec709.html"],["Maine Revised Statutes Title 15 §710: interception of communications","https://legislature.maine.gov/statutes/15/title15sec710.html"],["New Hampshire RSA 570-A:2: interception requires consent of all parties","https://gc.nh.gov/rsa/html/LVIII/570-A/570-A-2.htm"],["FTC: Protecting personal information, a guide for business","https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"]]},
"4.1": {title:"Google Ads search campaigns", mins:55, split:[4,10,40], exMins:40,
 skill:"Set a target cost per lead before spending, build a small search campaign with tight keywords and negatives, and cut waste every week from the search terms report.",
 core:`<p>Search ads reach people at the moment they type a need: "emergency plumber Saco." That's why search usually comes first for local services. It's also the easiest place to burn money. The rule: <b>decide what a lead is worth before you spend a dollar.</b></p>
<h3>Step 1: the target cost per lead</h3>
<p>Value of a sale × the share of leads who buy = your <b>break-even cost per lead</b>. For one-time jobs, the value is the gross profit (or contribution) per job. For monthly clients, use lifetime contribution ÷ 3, lesson 1.1's 3 : 1 rule. Then set your target <b>below</b> break-even to leave room for error. Above break-even, every lead loses money.</p>
<h3>Step 2: structure</h3>
<ul><li><b>One campaign per goal and area</b> to start. A small budget split across many campaigns learns nothing.</li>
<li><b>Ad groups by service:</b> drain cleaning, water heaters, emergency. Each ad group's ad and landing page match its searches.</li>
<li><b>Location:</b> only where you work. Check the location setting targets people <i>in</i> your area.</li></ul>
<h3>Step 3: keywords and match types</h3>
<table class="t"><tr><th>Match type</th><th>Written as</th><th>Shows on</th></tr>
<tr><td>Broad</td><td>water heater repair</td><td>Related searches, even without those words. Most reach, least control</td></tr>
<tr><td>Phrase</td><td>"water heater repair"</td><td>Searches that include the meaning of the phrase</td></tr>
<tr><td>Exact</td><td>[water heater repair]</td><td>Searches with the same meaning. Least reach, most control</td></tr></table>
<p>With a small budget, start with phrase and exact. <b>Negative keywords</b> block searches you don't want: jobs, salary, DIY, "how to," free, parts. Add more every week from the <b>search terms report</b>, which shows what people actually typed.</p>
<h3>Step 4: budget and bidding</h3>
<p>Google can spend up to 2 times your average daily budget on a busy day, but no more than 30.4 times it in a month. If your daily budget buys fewer than about 5 clicks, cut keywords until it doesn't. Smart bidding (like Maximize conversions) needs conversion tracking that counts real leads (lesson 1.7) and enough conversions to learn from. Many pros start with a cap on cost per click and switch once leads are steady.</p>
<h3>For product sellers and storefronts</h3>
<p>Product sellers usually use Shopping ads, which need a Google Merchant Center product feed. A storefront often runs search ads for one high-value job, like Harbor's catering, not for $5 drinks. Ad spend is a business expense; where it goes on taxes is ${boc("2.4", "Getting paid and keeping books")}.</p>`,
 example:`<p><b>Worked example: Pine Coast plans search ads for Kettle Cove Plumbing (a sample business).</b></p>
<p><b>Target.</b> Average job $400, about 50% gross profit = $200 per job. 40% of leads become jobs. Break-even cost per lead = $200 × 0.40 = $80. Target: <b>$50 a lead</b>, leaving room for error.</p>
<p><b>Budget.</b> $900 a month ÷ 30.4 = about $29.60 a day. At a $5.26 cost per click (WordStream's 2025 median), that's about 5.6 clicks a day and 171 clicks a month. At a 7.52% conversion rate (WordStream median) that's about 12.9 leads, or <b>$70 a lead</b>: over target.</p>
<p><b>Fix before launch.</b> Improve the landing page (lesson 1.5) toward 10%: 171 × 0.10 = 17.1 leads, $53 each. Close to target, and exact-match emergency keywords should beat the median.</p>
<p><b>Structure.</b> One campaign, 10-mile area. Ad groups: "emergency plumber" (exact and phrase), "water heater repair," "drain cleaning." Negatives: jobs, salary, apprentice, DIY, "how to," parts, Home Depot.</p>
<p><b>Harbor Coffee Cart</b> runs one ad group, "coffee catering portland," at $10 a day only from March to October. <b>Balsam Box</b> tests Shopping ads at $10 a day from November 1 to December 15.</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor's catering: average event $720, contribution about 60% = $432. Half of leads book. The break-even cost per lead is started: $432 × 0.50 = ___. Finish it, then set a target cost per lead and say why.</p>
<p><b>Your turn.</b> Write 8 negative keywords for a Maine HVAC company's heating-repair ad group.</p>`,
 exercise:{prompt:"Plan a Google search campaign for your practice business or a sample client (Pine Coast Marketing for Kettle Cove Plumbing works). Estimates are fine. In the Google Ads budget planner, enter your numbers. Paste here: your target cost per lead with the math, your daily budget and expected clicks and leads, 2 or 3 ad groups with 5 keywords each (match types shown), 15 negative keywords, one ad (3 headlines, 2 descriptions), and your weekly check routine. Fill in: \"I'll pause or change the campaign if cost per lead is over ___ after ___ leads.\" A strong answer has: a target set from real value before spending, a budget that buys enough clicks to learn, tight match types, real negatives, and a stop rule.", tool:"adsbudget"},
 quiz:[
  {q:"How is the keyword \"water heater repair\" (with quotes) matched?", o:["Broad","Phrase","Exact","Negative"], a:1, why:"Quotes mean phrase match; square brackets mean exact."},
  {q:"Your average daily budget is $30. What's the most Google can charge in a month?", o:["$30","$60","$912","$900"], a:2, why:"30.4 × $30 = $912."},
  {q:"What does the search terms report show?", o:["Your keywords","What people actually typed before seeing your ad","Your competitors' bids","Your website's ranking"], a:1, why:"It's where you find new negatives and new keywords."},
  {q:"A job is worth $200 in gross profit, and 25% of leads become jobs. What's the break-even cost per lead?", o:["$200","$50","$800","$25"], a:1, why:"$200 × 0.25 = $50."}
 ],
 practice:[
  {"t":"num","q":"A $1,200 monthly budget at a $6 cost per click and an 8% conversion rate gives how many leads a month?","a":16,"tol":0.5,"why":"$1,200 ÷ $6 = 200 clicks; 200 × 0.08 = 16 leads."},
  {"t":"spot","q":"Which campaign setting is the mistake for a plumber in Saco?","steps":["Location: 10 miles around Saco, people in the area","Keywords: [emergency plumber saco], \"water heater repair\"","Negatives: jobs, salary, DIY","Bidding: Maximize conversions with no conversion tracking set up"],"a":3,"why":"Smart bidding needs real conversion tracking to learn from."},
  {"t":"order","q":"Put the campaign setup in order.","items":["Set the target cost per lead","Choose budget and location","Build ad groups by service","Add keywords and negatives","Write ads that match each ad group","Check the search terms report weekly"],"why":"Value first, then structure, then weekly cleanup."},
  {"t":"write","kind":"case","q":"After 3 weeks, a campaign has spent $600 on 110 clicks and 4 leads. The search terms show \"plumber salary maine\" and \"how to fix a running toilet.\" What do you do?","look":["Calculates cost per lead ($150) and compares it to target","Adds negatives like salary and \"how to\"","Checks the landing page conversion rate (about 3.6%) and fixes it","Sets a stop rule or a date to judge again"]}
 ],
 sources:[["Google Ads Help: about keyword matching options","https://support.google.com/google-ads/answer/7478529?hl=en"],["Google Ads Help: about negative keywords","https://support.google.com/google-ads/answer/2453972?hl=en"],["Google Ads Help: about average daily budgets","https://support.google.com/google-ads/answer/6385083?hl=en"],["WordStream: Google Ads benchmarks 2025","https://www.wordstream.com/blog/2025-google-ads-benchmarks"]]},

"4.2": {title:"Meta ads", mins:45, split:[3,9,35], exMins:35,
 skill:"Research competitors in the Ad Library, run a small three-creative test on Facebook and Instagram, and judge it by leads or sales, not likes.",
 core:`<p>Search ads catch people already looking. Meta ads (Facebook and Instagram) <b>interrupt</b> people who weren't. That makes them good for products people didn't know they wanted, local events, and offers with a strong picture. It makes them weaker for "I need a plumber right now."</p>
<h3>Research first: the Ad Library</h3>
<p>Meta's Ad Library shows every active ad on its platforms, free, no account needed. Search your competitors. Ads that have run for months are probably working. Note their offers and hooks in your Swipe file. Don't copy them.</p>
<h3>Choose the objective that matches the money</h3>
<p>Meta optimizes for whatever you choose. Pick <b>Leads</b> or <b>Sales</b>, not Engagement, unless you really want likes. Install the Meta Pixel (and, if possible, the Conversions API) so Meta sees real leads or purchases.</p>
<h3>Creative is the targeting</h3>
<p>Meta's automated audiences now find buyers mostly from what your ad shows and who responds. So spend your effort on <b>creative</b>: the image or video and the first line. Test 3 different ideas (not 3 colors of one idea): a problem hook, a proof hook, and an offer hook.</p>
<h3>Lead forms vs your landing page</h3>
<p>Instant forms inside Facebook get more leads, but often lower quality, because they're so easy to send. Add one qualifying question ("What town are you in?") and call fast. A landing page gets fewer but more serious leads.</p>
<h3>Rules that apply</h3>
<ul><li><b>Special ad categories:</b> ads about housing, jobs, credit, or financial products have limited targeting (no age or ZIP targeting). If a client is a realtor or a lender, you must declare it.</li>
<li><b>FTC:</b> the same truth rules apply as everywhere (lesson 1.5). Before-and-after claims need proof.</li></ul>`,
 example:`<p><b>Worked example: Balsam Box tests 3 creatives in November.</b> $10 a day each for 7 days = $210.</p>
<table class="t"><tr><th>Creative</th><th>Spend</th><th>Clicks</th><th>Purchases</th><th>Cost per purchase</th></tr>
<tr><td>A: "Smells like a Maine Christmas" (problem: homesick for Maine)</td><td>$70</td><td>140</td><td>5</td><td>$14.00</td></tr>
<tr><td>B: Customer review photo (proof)</td><td>$70</td><td>95</td><td>2</td><td>$35.00</td></tr>
<tr><td>C: "Ships free over $50" (offer)</td><td>$70</td><td>110</td><td>3</td><td>$23.33</td></tr></table>
<p>Contribution per pillow is $15.70, so A ($14.00 a purchase) is the only one that roughly pays on the first sale. But 5 vs 2 purchases is a tiny sample: run the A/B test checker before declaring a winner (lesson 4.3), and keep A running while you test a new idea against it.</p>
<p><b>Harbor Coffee Cart</b> runs a $5-a-day ad for 2 weeks around its new spot, 3 miles around the location, judged by punch cards handed out. <b>Pine Coast Marketing</b> tests a lead ad for trades owners with the question "How many calls a week do you miss?"</p>`,
 drill:`<p><b>Half-finished problem.</b> Harbor's creative A got 4 catering leads for $90, and B got 6 leads for $90. Cost per lead for A is done: $90 ÷ 4 = $22.50. Finish B, and say what you'd check before calling B the winner.</p>
<p><b>Your turn.</b> Write 3 hooks (problem, proof, offer) for an ad for your practice business.</p>`,
 exercise:{prompt:"Plan a Meta ad test for your practice business or a sample client (Balsam Box works well). Estimates are fine. Paste here: 3 competitor ads you found in the Ad Library with what you noticed, your objective and why, 3 creatives (hook, image or video idea, first line, call to action), budget and length, the result you'll judge by, and any special ad category or FTC issue. If you run it, add results from the A/B test checker. Fill in: \"I'll call a winner when ___.\" A strong answer has: real research, an objective tied to money, 3 genuinely different ideas, a budget and stop rule, and honest claims.", tool:"abtest"},
 quiz:[
  {q:"Which objective fits a shop that wants online sales?", o:["Engagement","Sales","Video views","Reach"], a:1, why:"Meta optimizes for the objective you pick."},
  {q:"A realtor client wants Facebook ads aimed at ages 30 to 45 in one ZIP code. What's the problem?", o:["None","Housing ads are a special ad category with limited targeting","Realtors can't advertise","ZIP codes are too small"], a:1, why:"Housing, jobs, credit, and financial products ads can't target by age or ZIP."},
  {q:"Why do instant lead forms often produce lower-quality leads?", o:["They're broken","They're so easy that people send them casually","Meta filters them","They cost more"], a:1, why:"Ease raises volume and lowers intent; add a question and call fast."},
  {q:"What's the best use of the Ad Library?", o:["Copy competitors' ads","See what competitors run and for how long, for ideas","Boost posts","Check your own spending"], a:1, why:"Long-running ads hint at what works; use them for research, not copying."}
 ],
 practice:[
  {"t":"num","q":"A creative spent $80 and made 4 sales with $15.70 contribution each. What's the profit or loss on the first sales (contribution minus spend)?","a":-17.2,"tol":0.1,"unit":"$","why":"4 × $15.70 = $62.80; $62.80 − $80 = −$17.20."},
  {"t":"spot","q":"Which test design is weakest?","steps":["Problem hook vs proof hook vs offer hook","Objective: Sales, with the Pixel installed","3 creatives that are the same image in blue, green, and red","$10 a day each for 7 days with a stop rule"],"a":2,"why":"Colors of one idea teach little; test different ideas."},
  {"t":"write","kind":"explain","q":"A coffee shop owner asks whether to put $500 into Facebook ads or Google search ads. Explain how you'd decide.","look":["Search catches existing demand; Meta creates demand by interrupting","A daily coffee habit is rarely searched with urgency, so Meta or local awareness may fit better","Catering may fit search","Suggests a small test with a clear measure and stop rule"]}
 ],
 sources:[["Meta Ad Library","https://www.facebook.com/ads/library/"],["Meta for Developers: special ad categories","https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category"],["Meta Advertising Standards","https://transparency.meta.com/policies/ad-standards/"],["FTC: advertising and marketing basics","https://www.ftc.gov/business-guidance/advertising-marketing/advertising-marketing-basics"]]},

"4.3": {title:"Testing that tells the truth", mins:45, split:[3,10,30], exMins:30,
 skill:"Write a test plan with one change, a sample size set in advance, and a decision rule, and know when your traffic is too small to test at all.",
 core:`<p>Lesson 1.7 introduced the A/B test checker. This lesson is about <b>planning</b> tests so the answer is real. Most small-business "tests" are noise: 2 sales vs 3 sales, called a winner on day 2.</p>
<h3>The test plan (write it before you start)</h3>
<ol><li><b>One change.</b> Headline A vs headline B. Change two things and you won't know which one worked.</li>
<li><b>One measure</b> that's close to money: leads, bookings, sales.</li>
<li><b>Sample size</b> decided in advance (the checker calculates it).</li>
<li><b>Decision rule:</b> "B wins if it's ahead with 95% confidence at the planned sample size." 95% confidence means that if there were really no difference, a gap this big would show up by chance less than 5% of the time.</li>
<li><b>Don't peek and stop early.</b> Checking every day and stopping the moment one is ahead makes false winners common.</li></ol>
<h3>Small traffic means big changes</h3>
<p>The smaller the difference you want to detect, the more visitors you need. Finding a lift from 4% to 5% takes about 6,700 visitors per version. Finding a lift from 5% to 10% takes about 430. A local business with 400 visitors a month can't detect small tweaks. So test <b>big ideas</b>: a different offer, a different page, a different channel.</p>
<h3>When you can't A/B test</h3>
<ul><li><b>Before and after:</b> change one thing, compare 4 weeks to the 4 weeks before, and watch for seasons (Maine summers change everything).</li>
<li><b>Holdout:</b> keep one area, store, or group unchanged as a comparison.</li>
<li><b>Ask:</b> five customer conversations can tell you why a page fails faster than a test.</li></ul>`,
 example:`<p><b>Worked example: Pine Coast's landing page test.</b> The page converts 5% today. The new version has a different offer: a free missed-call audit instead of "book a call."</p>
<p>Plan: one change (offer). Measure: leads. Decision rule: 95% confidence. Sample size from the checker for 5% vs 10%: about <b>432 visitors per version</b>. Traffic: about 300 visitors a month from ads, so the test takes about 3 months. Too long, so Pine Coast sends half its outreach emails (lesson 2.1) to each version too, to finish in 6 weeks.</p>
<p>Result: A 22 leads from 440 (5.0%), B 41 from 440 (9.3%). The checker says over 99% confidence. B wins.</p>
<p><b>Harbor Coffee Cart</b> can't A/B test a menu board, so it uses a before-and-after: oat milk at no extra charge for 4 weeks, compared with the same 4 weeks last year. <b>Balsam Box</b> tests two Etsy first photos, alternating every 2 weeks, but knows December traffic will skew it.</p>`,
 drill:`<p><b>Half-finished problem.</b> Balsam Box's product page converts 2% and gets 1,000 visitors a month. A test plan is started: "Change: new first photo. Measure: purchases." Use the A/B test checker to find the visitors needed for 2% vs 4%, then say how long the test would take and whether it's worth it.</p>
<p><b>Your turn.</b> Write a decision rule for a test in your practice business.</p>`,
 exercise:{prompt:"Write 2 test plans for your practice business (Pine Coast Marketing works). Estimates are fine. For each: the one change, the measure, the sample size from the A/B test checker and how long it will take at your traffic, the decision rule, and what you'll do if it's a tie. If your traffic is too small, write a before-and-after or holdout plan instead and name the season risk. If you've run a test, paste the checker's result. Fill in: \"I can detect a change from ___ to ___ in about ___ weeks.\" A strong answer has: one change per test, sample sizes set in advance, realistic timelines, and no early stopping.", tool:"abtest"},
 quiz:[
  {q:"Why decide the sample size before starting?", o:["It's required by Google","Stopping when one version pulls ahead makes false winners likely","It saves money","It's faster"], a:1, why:"Peeking and stopping early inflates false positives."},
  {q:"You have 300 visitors a month. Which test makes sense?", o:["Button color","A different offer","Comma placement","Font size"], a:1, why:"Small traffic can only detect big differences."},
  {q:"What's a holdout?", o:["A customer who won't buy","A group kept unchanged as a comparison","A paused ad","A discount"], a:1, why:"It shows what would have happened without the change."},
  {q:"A test changed the headline and the price. B won. What do you know?", o:["The headline worked","The price worked","B won, but you can't tell which change caused it","Nothing"], a:2, why:"One change per test."}
 ],
 practice:[
  {"t":"num","q":"A test needs 432 visitors per version, so 864 total. You get 300 visitors a month. How many months will it take?","a":2.9,"tol":0.1,"why":"864 ÷ 300 = 2.88 months."},
  {"t":"order","q":"Put the test plan in order.","items":["Pick one change","Pick one measure close to money","Calculate the sample size","Write the decision rule","Run without peeking","Decide and record what you learned"],"why":"Plan everything before the first visitor."},
  {"t":"spot","q":"Which testing habit is the problem?","steps":["Writing the decision rule first","Checking daily and stopping when B pulls ahead","Testing a new offer instead of a new color","Recording results in the campaign tracker"],"a":1,"why":"Early stopping on a lucky streak creates false winners."},
  {"t":"write","kind":"mistake","q":"An owner says: \"I tried a new headline on Monday, and Tuesday had 3 leads instead of 1. It works!\" What's wrong, and what should they do?","look":["Too small a sample; daily swings are normal","No sample size or decision rule set in advance","Day of week or other changes could explain it","Suggests a planned test or a longer before-and-after"]}
 ],
 sources:[["Evan Miller: how not to run an A/B test (peeking)","https://www.evanmiller.org/how-not-to-run-an-ab-test.html"],["Kohavi, Tang and Xu, Trustworthy Online Controlled Experiments (Cambridge University Press, 2020)","https://experimentguide.com/"]]},

"4.4": {title:"Analytics, attribution, and client reports", mins:50, split:[4,10,35], exMins:35,
 skill:"Explain why GA4, Google Ads, and Meta report different numbers, set one source of truth for leads and sales, and write a one-page monthly report that drives a decision.",
 core:`<p>Your owner dashboard (${boc("3.5", "Marketing and sales systems")}) tracks the business. This lesson is the marketing view: which channels made the money, and how to report it to a client.</p>
<h3>Why the numbers never match</h3>
<p>Google Ads and Meta each count conversions they <b>helped</b> with, using their own rules and time windows. A customer who saw a Facebook ad, then searched and clicked a Google ad, is counted by both. Add the platform numbers and you'll get more conversions than you really had.</p>
<p><b>Attribution</b> is how credit is split. In GA4 you can choose data-driven attribution (credit spread by Google's model), paid and organic last click, or Google paid channels last click. GA4 retired first click, linear, time decay, and position-based models in November 2023.</p>
<h3>One source of truth</h3>
<ul><li><b>Count real outcomes in one place:</b> your CRM or pipeline (lesson 3.1) for leads and jobs, your shop or point-of-sale system for sales.</li>
<li><b>Tag every lead's source:</b> UTM links (lesson 1.7), a call-tracking number per channel, and the question "How did you hear about us?"</li>
<li><b>Use platforms to steer, not to score.</b> Platform numbers help you compare ads within that platform.</li></ul>
<h3>The one-page client report</h3>
<ol><li><b>Results vs goal:</b> leads, booked jobs, cost per lead, compared with the baseline (lesson 3.5).</li>
<li><b>What we did.</b></li>
<li><b>What we learned:</b> one or two honest findings, including what didn't work.</li>
<li><b>Next month:</b> the plan, and one decision you need from the client.</li></ol>
<p>Show numbers that drive decisions. Impressions and likes go at the bottom, if anywhere. Automating the report is the Automation course, lesson 2.6.</p>`,
 example:`<p><b>Worked example: Kettle Cove Plumbing's numbers in its first month on the Dominate plan, which adds ads (a sample business).</b></p>
<table class="t"><tr><th>Source</th><th>Says</th><th>Why</th></tr>
<tr><td>Google Ads</td><td>14 conversions</td><td>Counts calls and forms after an ad click, including repeat calls from the same person</td></tr>
<tr><td>Meta</td><td>6 conversions</td><td>Includes people who saw an ad and later converted another way</td></tr>
<tr><td>GA4 (data-driven)</td><td>15 leads</td><td>Website forms and tracked calls only</td></tr>
<tr><td><b>Pipeline (source of truth)</b></td><td><b>17 new leads, 7 booked jobs</b></td><td>Every real lead, deduplicated, with source asked</td></tr></table>
<p>Platform total: 14 + 6 = 20, more than the 17 real leads. Pipeline sources: Google Ads 9, Google profile 4, referral 2, Facebook 1, unknown 1. Ad spend $900 + $300 = $1,200, so <b>cost per lead from ads = $1,200 ÷ 10 = $120</b>. Google alone: $900 ÷ 9 = $100. Facebook: $300 ÷ 1 = $300. Lesson 4.1's break-even was $80 a lead, so both are losing money. The report's decision: pause Facebook, keep Google at $900 while the landing page is fixed, and add no money until cost per lead is under $80.</p>
<p><b>Balsam Box</b> uses its shop's order report as the truth and a discount code per channel. <b>Harbor Coffee Cart</b> asks "How did you find us?" on its catering form and counts punch cards.</p>`,
 drill:`<p><b>Half-finished problem.</b> A one-page report for Kettle Cove is started: "Results: 17 leads (baseline 9), 7 booked jobs, cost per lead from ads $120." Write the "What we learned" and "Next month" sections in 4 lines, including one decision for the owner.</p>
<p><b>Your turn.</b> List how each lead in your practice business will be tagged with its source.</p>`,
 exercise:{prompt:"Set up measurement and a report for your practice business or a sample client (Pine Coast Marketing for Kettle Cove works). Estimates are fine, but mark them. Paste here: your source of truth and how every lead or sale gets a source tag, the GA4 attribution setting you chose and why, one month of numbers from the Campaign tracker (real or sample), and a one-page report with results vs baseline, what you did, what you learned, and next month with one decision. Fill in: \"The platforms claimed ___ conversions, but the real number was ___ because ___.\" A strong answer has: one source of truth, source tags on every lead, an honest finding, and a report that ends in a decision.", tool:"tracker"},
 quiz:[
  {q:"Why do Google Ads plus Meta conversions often add up to more than your real leads?", o:["A bug","Each platform counts conversions it helped with, so shared customers are counted twice","Fraud","GA4 deletes leads"], a:1, why:"Platforms each claim credit using their own rules."},
  {q:"Which GA4 attribution models are available now?", o:["First click and linear","Data-driven, paid and organic last click, Google paid channels last click","Time decay only","None"], a:1, why:"Google retired first click, linear, time decay, and position-based in November 2023."},
  {q:"What should be your source of truth for leads?", o:["Meta's number","Google Ads' number","Your CRM or pipeline with every real lead","Impressions"], a:2, why:"Count real outcomes once, in one place."},
  {q:"A monthly report should end with:", o:["A list of posts","Next month's plan and a decision for the client","Likes and impressions","Nothing"], a:1, why:"Reports exist to drive decisions."}
 ],
 practice:[
  {"t":"num","q":"$1,500 of ad spend brought 12 leads by your pipeline count, and 4 became jobs. What's the cost per job?","a":375,"tol":1,"unit":"$","why":"$1,500 ÷ 4 = $375."},
  {"t":"spot","q":"Which report line is the weakest?","steps":["Leads: 17 (baseline 9)","Cost per lead from ads: $120","Impressions: 48,000! Great reach!","Decision: move $300 from Facebook to Google?"],"a":2,"why":"Impressions don't drive a decision; leads and jobs do."},
  {"t":"order","q":"Put the one-page report in order.","items":["Results vs goal and baseline","What we did","What we learned","Next month and one decision"],"why":"Results first, then actions and lessons, then the ask."},
  {"t":"write","kind":"teach","q":"Explain to a client in 3 or 4 sentences why their Facebook dashboard says 12 conversions but they only got 7 calls.","look":["Facebook counts people who saw an ad and converted later or elsewhere","The same person may be counted by Google too","Your call log or CRM is the real count","Plain language, no blame"]}
 ],
 sources:[["Google Analytics Help: select attribution settings","https://support.google.com/analytics/answer/10596866?hl=en"],["Google Analytics Help: cross-channel data-driven attribution","https://support.google.com/analytics/answer/11538060"],["Google Analytics Help: about key events","https://support.google.com/analytics/answer/9267568"]]},

"4.5": {title:"Marketing plan and budget", mins:55, split:[4,11,40], exMins:40, rw:true,
 skill:"Build a 12-month marketing plan and budget from your goal, your affordable cost per customer, and Maine's seasons, with spend that comes from profit, not hope.",
 core:`<p>A marketing plan answers four questions: <b>who</b> you're selling to (lesson 1.3), <b>what</b> you're saying (1.4), <b>where</b> (Levels 2 and 4), and <b>how much, when</b>. This lesson is the how much and when.</p>
<h3>Set the budget from the goal, then check it</h3>
<ol><li><b>Goal:</b> new customers needed this year (from your plan in ${boc("2.9", "Your plan and a mentor's review")}).</li>
<li><b>Affordable cost per customer:</b> lifetime contribution ÷ 3 (lesson 1.1).</li>
<li><b>Budget = customers × cost per customer,</b> plus tools and your time.</li>
<li><b>Check it against cash:</b> can the business pay this before the customers pay back? The 13-week cash forecast is ${boc("2.5", "The 13-week cash forecast")}. Your own pay comes first: see the Money course, lesson 2.1.</li></ol>
<p>Percent-of-revenue rules of thumb exist, but they vary widely and ignore your goal. Use them only as a sanity check.</p>
<h3>Brand and activation</h3>
<p>Les Binet and Peter Field's research for the IPA (a UK advertising trade body) found that big brands do best with roughly 60% of spend on long-term brand building and 40% on short-term activation (ads that ask for the sale now). Their later report, <i>Effectiveness in Context</i>, found the best split varies by category, with brand shares from about 44% to 80%. Their data comes mostly from large advertisers. For a first-year local business with a small budget, most paid dollars usually go to activation, while brand building is mostly cheap and steady: reviews, a Google profile, being seen in town, an email list. Treat any split as a starting guess and watch what it does.</p>
<h3>Plan for Maine's seasons</h3>
<table class="t"><tr><th>Business</th><th>Peak</th><th>Spend</th></tr>
<tr><td>Harbor Coffee Cart</td><td>June to September (tourists)</td><td>Start in May; near zero in winter</td></tr>
<tr><td>Balsam Box</td><td>November to December (gifts)</td><td>Wholesale pitches in August and September; ads in November</td></tr>
<tr><td>Trades (plumbing, HVAC)</td><td>Fall and winter (heating, frozen pipes)</td><td>Ramp up in September</td></tr></table>
<p>Spend a month <b>ahead</b> of the peak. People research before they buy.</p>
<h3>A 12-month plan on one page</h3>
<p>Goal, target customer, message, then a month-by-month table: channels, budget, and the one number you'll watch. Review it monthly against your pipeline.</p>
<p class="note"><b>Have an advisor check this.</b> Before you commit a large budget, a free SBDC or SCORE advisor can review your plan and cash forecast. How ad spend is deducted is a CPA question (${boc("2.4", "Getting paid and keeping books")}).</p>`,
 example:`<p><b>Worked example: Pine Coast Marketing's own budget for next year.</b></p>
<p>Goal: 10 new clients. Lifetime contribution: $576 a month × 12 months = $6,912. Affordable cost per client: $6,912 ÷ 3 = <b>$2,304</b>. Planned cost per client from lesson 1.1's funnel: $1,165.</p>
<p>Budget: 10 × $1,165 = $11,650, plus $600 a year of tools = <b>$12,250 a year</b>, about $1,020 a month. Split: about 70% activation (Google search, outreach tools), 30% brand (reviews, local events, a monthly email, a chamber membership).</p>
<p><b>Cash check.</b> A new client pays $576 of contribution a month, so each $1,165 takes about 2 months to pay back. Pine Coast starts at $500 a month and raises the budget only when the cost per client stays under $1,500 for 2 months.</p>
<p><b>Harbor Coffee Cart</b>: $1,800 for the year, 70% from May to August. <b>Balsam Box</b>: $1,500, with $900 in November.</p>`,
 drill:`<p><b>Half-finished problem.</b> Balsam Box wants 200 new customers this year. Each buys about 1.5 times at $15.70 contribution. Lifetime contribution is done: 1.5 × $15.70 = $23.55. Finish: affordable cost per customer (÷ 3) and the yearly budget.</p>
<p><b>Your turn.</b> Name your practice business's peak months and the month spending should start.</p>`,
 exercise:{prompt:"Build a 12-month marketing plan and budget for your practice business (Pine Coast Marketing works) with the Marketing plan and budget tool. Estimates are fine. Paste here: the goal, affordable cost per customer with math, the yearly budget, the brand vs activation split, a month-by-month table (channels, budget, number to watch) that follows your seasons, and your cash check. Fill in: \"I'll raise the budget only when ___, and cut it if ___.\" A strong answer has: a budget built from the goal and the affordable cost per customer, seasons planned a month ahead, a cash check, and rules for raising or cutting spend. Then show it to an SBDC or SCORE advisor and paste one piece of their feedback.", tool:"mktplan"},
 quiz:[
  {q:"Lifetime contribution is $6,912. With a 3 : 1 rule, what's the affordable cost per customer?", o:["$6,912","$2,304","$576","$1,165"], a:1, why:"$6,912 ÷ 3 = $2,304."},
  {q:"When should Harbor Coffee Cart start summer spending?", o:["August","About a month before the peak, in May","January","Only during the peak"], a:1, why:"Spend ahead of the peak."},
  {q:"How should a first-year local business use Binet and Field's 60/40 finding?", o:["Copy 60/40 exactly","As a starting guess: their data is mostly from large advertisers and the best split varies by category","Ignore brand completely","Spend only on brand"], a:1, why:"The best split varies; small budgets usually put most paid dollars into activation and keep cheap brand work steady."},
  {q:"Why check the budget against cash?", o:["For taxes only","Spending happens before customers pay it back","Banks require it","It isn't needed"], a:1, why:"Profit later doesn't pay bills now."}
 ],
 practice:[
  {"t":"num","q":"Goal: 8 new clients at a $1,200 planned cost per client. What's the yearly budget?","a":9600,"tol":1,"unit":"$","why":"8 × $1,200 = $9,600."},
  {"t":"num","q":"Balsam Box: 200 customers × $7.85 affordable cost each. Yearly budget?","a":1570,"tol":1,"unit":"$","why":"$23.55 ÷ 3 = $7.85; 200 × $7.85 = $1,570."},
  {"t":"order","q":"Put budget-building in order.","items":["Set the customer goal","Find the affordable cost per customer","Multiply for the budget","Split by season and channel","Check against cash","Set rules to raise or cut"],"why":"Goal and value first, cash check before committing."},
  {"t":"write","kind":"scenario","q":"A Maine HVAC owner wants to spend evenly, $1,000 every month. Suggest a better plan in 4 lines.","look":["Shifts spend toward fall and winter heating season","Starts ramping in August or September, ahead of the peak","Keeps cheap brand activity steady year-round","Ties the budget to a cost per customer and cash"]}
 ],
 sources:[["IPA: the next chapter for The Long and the Short of It (60:40 and 62:38)","https://ipa.co.uk/knowledge/ipa-blog/the-next-chapter-for-the-long-and-the-short-of-it/"],["System1: Binet and Field on Effectiveness in Context (how the split varies)","https://system1group.com/blog/saved-the-baby-binet-and-field-on-effectiveness-in-context"],["SBA: marketing and sales","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"],["Maine SBDC: free business advising","https://www.mainesbdc.org/"]]},

"4.6": {title:"Running marketing as a service", mins:50, split:[3,9,40], exMins:40,
 skill:"Scope work in a statement of work, price a retainer from hours and value, set up client-owned accounts, and know how many clients you can serve well.",
 core:`<p>If you sell marketing to other businesses, delivery is the product. Contracts and legal clauses are ${boc("2.8", "Client contracts and legal protection")}. This lesson is what goes inside them and how to run the work.</p>
<h3>The statement of work (SOW)</h3>
<ul><li><b>Deliverables</b> with numbers: "4 Google posts a month," "monthly one-page report by the 5th."</li>
<li><b>Out of scope:</b> website rebuilds, ad spend, photo shoots.</li>
<li><b>Client duties:</b> approve posts within 3 business days, send job photos weekly.</li>
<li><b>Timeline and first win</b> (lesson 3.5).</li>
<li><b>Change requests:</b> extra work is quoted before it's done.</li></ul>
<h3>Price a retainer from hours, then check value</h3>
<p>Hours a month × your hourly target + tool costs = the floor. Then compare to the value (lesson 3.2). If the value is much higher, price toward value. If the floor is above the value, the offer doesn't work.</p>
<h3>Clients own their accounts</h3>
<p>Set up Google Ads, GA4, the Google Business Profile, and Meta in the <b>client's</b> name, then get manager access. Ad spend goes on the client's card. If you part ways, they keep everything. This builds trust and protects you from holding someone's ad bill. A Google Ads manager account lets you see all clients in one place.</p>
<h3>Capacity</h3>
<p>Count your delivery hours honestly. Admin, sales, and learning take time too. Plan to fill about 80% of your delivery hours, so one hard month doesn't break everything. When you're full, raise prices or hire help (${boc("3.9", "Hiring and leading contractors")}).</p>
<h3>For product sellers and storefronts</h3>
<p>If you <b>hire</b> a marketer, ask for this same SOW, keep account ownership, and judge them by your source of truth (lesson 4.4).</p>
<p class="note"><b>Have an advisor check this.</b> Have an attorney or SBDC advisor review your first SOW and contract template.</p>`,
 example:`<p><b>Worked example: Pine Coast's Growth plan, $800 a month.</b></p>
<table class="t"><tr><th>Task</th><th>Hours a month</th></tr>
<tr><td>Text-back and review system checks</td><td>1</td></tr>
<tr><td>Review replies and requests</td><td>1.5</td></tr>
<tr><td>4 Google posts (contractor drafts; you edit, get approval, publish)</td><td>2</td></tr>
<tr><td>Monthly report and call</td><td>1.5</td></tr>
<tr><td>Email and small fixes</td><td>2</td></tr>
<tr><td><b>Total</b></td><td><b>8</b></td></tr></table>
<p>Cost to serve: $224 a month (tools and a part-time contractor for posts). Contribution: $800 − $224 = $576. Per hour of the owner's time: $576 ÷ 8 = <b>$72</b>.</p>
<p><b>Capacity.</b> 25 delivery hours a week × 4.33 weeks = about 108 hours a month. At 80%: 86 hours ÷ 8 = <b>10 clients</b>. Ten clients = $8,000 a month in revenue and $5,760 in contribution, before the $1,900 of fixed costs.</p>
<p><b>Balsam Box</b> hires a freelancer for holiday ads with an SOW, its own ad account, and a weekly report from its order data.</p>`,
 drill:`<p><b>Half-finished problem.</b> A Starter plan ($400 a month) needs 4 hours a month and $80 of tools. Contribution is done: $400 − $80 = $320. Finish: contribution per hour, and how many Starter clients fit in 86 hours.</p>
<p><b>Your turn.</b> List 5 things your practice business's SOW should say are out of scope.</p>`,
 exercise:{prompt:"Build your service delivery setup for your practice business (Pine Coast Marketing works). Estimates are fine. Use the Proposal builder for the options. Paste here: an SOW for your middle plan (deliverables with numbers, out of scope, client duties, timeline, change requests), the hours per month for each task, the retainer price with the floor math and a value check, your account-ownership setup, and your capacity: clients at 80%. Fill in: \"When I'm full at ___ clients, I'll ___.\" A strong answer has: countable deliverables, clear exclusions, a price above the hours floor, client-owned accounts, and an honest capacity limit. Mark it for attorney or SBDC review.", tool:"proposal"},
 quiz:[
  {q:"Who should own a client's Google Ads account?", o:["You","The client, with manager access for you","Google","Nobody"], a:1, why:"Client-owned accounts build trust and keep you off their ad bill."},
  {q:"8 hours a month and $576 of contribution. Contribution per hour?", o:["$72","$100","$576","$800"], a:0, why:"$576 ÷ 8 = $72."},
  {q:"Why plan to fill only about 80% of delivery hours?", o:["To be lazy","So a hard month or extra request doesn't break delivery","It's a law","To charge more"], a:1, why:"Slack protects quality."},
  {q:"Which line belongs in 'out of scope'?", o:["4 Google posts a month","Website rebuild","Monthly report","Review requests"], a:1, why:"Name what's not included so there are no surprises."}
 ],
 practice:[
  {"t":"num","q":"You have 20 delivery hours a week (about 87 a month). At 80% and 6 hours per client, how many clients can you serve? (Round down.)","a":11,"tol":0,"why":"87 × 0.8 = 69.6; 69.6 ÷ 6 = 11.6, so 11 clients."},
  {"t":"spot","q":"Which SOW line is the problem?","steps":["4 Google posts a month, approved by the client","Monthly report by the 5th","Unlimited changes and anything else you need","Ad spend billed to the client's card"],"a":2,"why":"Unlimited work has no price; add a change-request process."},
  {"t":"write","kind":"case","q":"A client asks you to \"just quickly\" redo their website as part of the $800 plan. Write your reply.","look":["Stays friendly and helpful","Points to the SOW: website rebuild is out of scope","Offers a quote as a change request or a referral","Protects the time for the work they're paying for"]}
 ],
 sources:[["Google Ads Help: about manager accounts","https://support.google.com/google-ads/answer/6139186"],["SBA: marketing and sales","https://www.sba.gov/business-guide/manage-your-business/marketing-sales"],["Maine SBDC: free business advising","https://www.mainesbdc.org/"]]},

"4.7": {title:"Case studies and proof", mins:45, split:[3,9,35], exMins:35, rw:true,
 skill:"Turn a real result into a client-approved case study with a baseline, a time frame, and honest typical results, following the FTC's endorsement and review rules.",
 core:`<p>One true story with numbers sells better than a page of claims. A case study is how a result from one customer earns the next one. It must be <b>real</b>, <b>approved</b>, and <b>fair</b>.</p>
<h3>The structure</h3>
<ol><li><b>Who:</b> the customer, with permission to use their name.</li>
<li><b>The problem,</b> in their words, with a number.</li>
<li><b>What you did,</b> in plain steps.</li>
<li><b>Results:</b> baseline vs after, and the time frame. "Reviews went from 23 to 51 in 90 days."</li>
<li><b>A quote</b> from the customer, their real words.</li></ol>
<h3>The rules</h3>
<ul><li><b>Get written permission</b> to use the name, numbers, and quote. Let them approve the final text.</li>
<li><b>Typical results:</b> under the FTC's Endorsement Guides, if a result is better than most customers get, you must make clear what people can generally expect.</li>
<li><b>Material connections:</b> if the customer got a discount or anything for the case study, say so.</li>
<li><b>No fake reviews or testimonials.</b> The FTC's 2024 rule bans fake reviews, buying reviews, and testimonials from people who don't exist, with civil penalties.</li>
<li><b>Before you have results:</b> use a pilot with a real business, or show your system working on your own phone. Never invent a client.</li></ul>
<p class="note"><b>Have an advisor check this.</b> Before publishing your first case study or testimonial page, have an attorney or SBDC advisor review it against the FTC rules.</p>
<h3>For product sellers and storefronts</h3>
<p>A product's case study is a customer story with photos ("A Bangor family's camp-in-a-box"). A storefront uses a regular's story or a wholesale partner's sales numbers, with permission.</p>`,
 example:`<p><b>Worked example: Pine Coast's case study draft (Kettle Cove Plumbing is a sample business in this course; your case study must be real).</b></p>
<pre class="out">Kettle Cove Plumbing · Scarborough, Maine · 3 trucks
Problem: "Calls go to voicemail when I'm on a job. Most hang up."
About 5 missed calls a week.

What we did: missed-call text-back in 48 hours, review requests after every job,
replies to every review, weekly Google posts.

Results in 90 days (Jan 5 to Apr 4):
• Reviews: 23 → 51
• Missed callers texted back: 41; 17 booked jobs
• Owner's estimate: about $6,800 in jobs from those bookings

"I didn't know how many people I was losing until I saw the texts." · Mike, owner

Typical results: across our clients so far, review counts grew by 15 to 30
in the first 90 days. Kettle Cove's growth was above our average.
Kettle Cove received no discount for this case study.</pre>
<p><b>Balsam Box</b> asks a Bar Harbor shop to share its sell-through ("48 pillows sold out by December 10") with permission. <b>Harbor Coffee Cart</b> posts a photo of a wedding it served, with the couple's written OK.</p>`,
 drill:`<p><b>Half-finished problem.</b> A case study line says: "We tripled their business!" Rewrite it with a baseline, a number, a time frame, and a source. The first part is done: "Booked jobs from missed calls went from 0 to ___."</p>
<p><b>Your turn.</b> Write the permission request you'll send a customer before publishing.</p>`,
 exercise:{prompt:"Write a real case study for your practice business. Use a real result from a client, a pilot, or your own business. If you don't have one yet, write the plan to get one and a permission request, and fill in the template with placeholders, clearly marked. Use the Copy drafter for headlines. Paste here: the case study (who, problem, what you did, results with baseline and time frame, quote), your typical-results line, any material connection, and the customer's written approval or your request for it. Fill in: \"This result is (typical / above typical) because ___.\" A strong answer has: real numbers with a baseline and time frame, written permission, an honest typical-results line, and nothing invented.", tool:"copy"},
 quiz:[
  {q:"A case study shows your best client's results. What does the FTC expect?", o:["Nothing","Make clear what people can generally expect if results aren't typical","Hide the name","A disclaimer saying 'results may vary' is always enough"], a:1, why:"The Endorsement Guides require clarity about generally expected results."},
  {q:"A client got a free month for doing a case study. You should:", o:["Hide it","Disclose it","Delete the case study","Pay them more"], a:1, why:"Material connections must be disclosed."},
  {q:"You have no clients yet. What's the honest proof?", o:["Invent a sample client","A pilot with a real business or a demo of your system working","Buy reviews","Copy another agency's case study"], a:1, why:"Never invent results; build real ones."},
  {q:"What makes a result believable?", o:["Big adjectives","A baseline, a number, a time frame, and a named source","Exclamation points","Stock photos"], a:1, why:"Specific, checkable facts."}
 ],
 practice:[
  {"t":"order","q":"Put the case study steps in order.","items":["Record the baseline at kickoff","Deliver and track results","Ask for permission and a quote","Draft with the typical-results line","Customer approves the final text","Publish"],"why":"The baseline comes first; approval comes before publishing."},
  {"t":"spot","q":"Which case study line breaks a rule?","steps":["Reviews: 23 → 51 in 90 days","\"I didn't know how many people I was losing.\" · Mike, owner","5 stars from 40 happy customers (written by our team)","Typical results: 15 to 30 new reviews in 90 days"],"a":2,"why":"Reviews written by your team are fake reviews under the FTC's 2024 rule."},
  {"t":"write","kind":"mistake","q":"A new agency's website says: \"Our clients see 300% more leads!\" They have 2 clients, and one doubled leads while the other had no change. What's wrong and how should it read?","look":["The claim isn't supported by the data","Needs a baseline, time frame, and real numbers","Must show typical results (average or range)","Suggests an honest version with permission"]}
 ],
 sources:[["FTC: Endorsement Guides, what people are asking","https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking"],["FTC: final rule banning fake reviews and testimonials (2024)","https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials"]]},

"AI4": {title:"Ad platform automation", mins:45, split:[3,9,35], exMins:35, ai:true,
 skill:"Decide when to trust Google's Performance Max, smart bidding, and Meta's Advantage+, feed them the right conversion, and check their work every week.",
 core:`<p>Ad platforms now automate most decisions: who sees the ad, which ad, where, and how much to bid. They're often good at it. But they optimize for <b>what you tell them to count</b>, and they report on themselves. Your job is to set the goal, feed good inputs, and check.</p>
<table class="t"><tr><th>Automation</th><th>What it does</th><th>Your controls</th></tr>
<tr><td>Smart bidding (Google)</td><td>Sets bids for each auction to get conversions</td><td>The conversion you count; target cost per action</td></tr>
<tr><td>Performance Max (Google)</td><td>One campaign across Search, YouTube, Display, Discover, Gmail, and Maps</td><td>Conversion goals, assets, brand exclusions, negative keywords, channel reports</td></tr>
<tr><td>Advantage+ (Meta)</td><td>Automates audience, placements, and creative mixes</td><td>Objective, creative, budget, location, special ad category</td></tr></table>
<h3>When to trust it</h3>
<ul><li><b>Conversion tracking counts real value:</b> booked jobs or purchases, not page views.</li>
<li><b>Enough data:</b> automation learns from conversions. A campaign with 3 a month is guessing.</li>
<li><b>You check against your source of truth</b> (lesson 4.4), not the platform's report.</li></ul>
<h3>The weekly check</h3>
<ol><li>Cost per real lead or sale vs target, from your pipeline.</li>
<li>Search terms and placements: anything off-brand, unrelated, or unsafe? Add negatives and exclusions.</li>
<li>Is it taking credit for customers who would have come anyway? Watch brand searches; use brand exclusions where it fits.</li>
<li>What did the auto-generated text or images say? Check them for false claims (lesson 1.5).</li></ol>
<p>Building your own AI agents to do these checks is the Automation course, Level 3.</p>`,
 example:`<p><b>Worked example: Kettle Cove's Performance Max test (a sample business).</b></p>
<p>Month 1: Performance Max reports 22 conversions at $41 each. Pipeline: 9 new leads came from it, 6 of them searched "Kettle Cove Plumbing" by name. They would likely have called anyway.</p>
<p>The fix: (1) count only calls over 60 seconds and booked-job forms as conversions, not page visits; (2) add a brand exclusion for "Kettle Cove"; (3) add negatives (jobs, DIY). Month 2: 11 conversions reported, 8 real new leads, only 1 by brand name. Cost per real lead: $900 ÷ 8 = $112.50, vs $100 for the search campaign. Both are over the $80 break-even. Decision: pause Performance Max, keep search as the main campaign, and fix the landing page before spending more.</p>
<p><b>Balsam Box</b> tries Advantage+ for holiday sales with only purchases counted, and compares to its order data. <b>Harbor Coffee Cart</b> skips automation: too few conversions to learn from.</p>`,
 drill:`<p><b>Half-finished problem.</b> Advantage+ reports 30 purchases for Balsam Box. Shop orders tagged to Meta show 18. The gap is started: 30 − 18 = 12 purchases claimed but not confirmed. Finish: list two reasons for the gap and one change.</p>
<p><b>Your turn.</b> Write the conversion you'd let the platform optimize for in your practice business, and why.</p>`,
 exercise:{prompt:"Review one automated campaign, real or sample, for your practice business or a client (Kettle Cove works). Estimates are fine, but mark them. Paste here: what the platform optimizes for and whether it's real value, platform-reported vs source-of-truth results from the Campaign tracker, your weekly check results (search terms or placements, brand credit, auto-generated text), and the changes you'd make. Fill in: \"I'd trust this automation more if ___.\" A strong answer has: a real-value conversion, a comparison to the source of truth, specific negatives or exclusions, and a check of AI-written ad text.", tool:"tracker"},
 quiz:[
  {q:"Performance Max optimizes for page views. What's the risk?", o:["None","It finds cheap page views, not customers","It costs more per click","It stops running"], a:1, why:"Automation optimizes for what you count."},
  {q:"Why use a brand exclusion?", o:["To hide your brand","So the campaign doesn't take credit for people already searching your name","It's required","To save on taxes"], a:1, why:"Brand searchers often would have come anyway."},
  {q:"A campaign gets 3 conversions a month. Should it rely on smart bidding?", o:["Yes, always","It has little data to learn from; use simpler bidding or a broader conversion","Only on weekends","Double the budget first"], a:1, why:"Automation needs enough conversions."},
  {q:"Where do you judge automated campaigns?", o:["The platform dashboard","Your source of truth: pipeline or order system","Impressions","Ad Library"], a:1, why:"Platforms grade their own homework."}
 ],
 practice:[
  {"t":"num","q":"A campaign spent $900. The platform reports 22 conversions; your pipeline shows 9 real new leads. What's the real cost per lead?","a":100,"tol":1,"unit":"$","why":"$900 ÷ 9 = $100."},
  {"t":"spot","q":"Which weekly check is missing from this list?","steps":["Cost per real lead vs target from the pipeline","Search terms and placements reviewed","Brand searches checked","(Not checked) Auto-generated ad text for false claims"],"a":3,"why":"AI-written ad text can make claims you can't support."},
  {"t":"write","kind":"explain","q":"A client says, \"Google says Performance Max got me 40 leads, so let's double the budget.\" What would you check first?","look":["Compare to real leads in the pipeline or call log","Check how many were brand searches who would have called anyway","Check what counts as a conversion","Raise the budget only if the real cost per lead is on target"]}
 ],
 sources:[["Google Ads Help: about Performance Max campaigns","https://support.google.com/google-ads/answer/10724817?hl=en"],["Google Ads Help: more visibility and control in Performance Max","https://support.google.com/google-ads/answer/16451273?hl=en"],["Meta Advertising Standards","https://transparency.meta.com/policies/ad-standards/"]]}
},

outlines: {
"2.1":["Prospect lists and outreach that gets replies","Build a prospect list with triggers and send a 4-touch sequence within CAN-SPAM and Do Not Call rules.","Prospect list + sequence sent to 25"],
"2.2":["Google Business Profile, reviews, and local search","Audit a profile against Google's ranking factors and build a legal review habit.","Profile audit + fix list"],
"2.3":["Pages that rank and convert","Map buyer searches to pages and fix the first screen.","Keyword map + one rewritten page"],
"2.4":["Content and social media that brings buyers","Plan content by awareness level and judge it by actions.","4-week content plan"],
"2.5":["Email list and newsletters","Grow a list with consent and write a welcome sequence.","Signup offer + welcome sequence"],
"2.6":["Partners, referrals, events, and local press","Borrow other people's audiences and measure each one.","Partner pitch, event math, press pitch"],
"AI2":["AI for content and outreach, at quality","Source packs and quality checks for AI drafts.","Source pack + checked drafts"],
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
 {area:"Channels", q:"Google Business Profile matters most for:", o:["National e-commerce","Showing up in local map results","Email lists","Hiring"], a:1, why:"It drives the local map pack.", l:"2.2"},
 {area:"Channels", q:"A negative keyword in Google Ads:", o:["Lowers your rating","Stops your ad showing for searches with that word","Is a bad review","Raises your bid"], a:1, why:"Negatives filter out irrelevant searches.", l:"4.1"},
 {area:"Channels", q:"CAN-SPAM requires commercial emails to include:", o:["A coupon","A working way to opt out and a physical address","The sender's phone number","Nothing for small businesses"], a:1, why:"Opt-out and a valid postal address are required.", l:"2.5"}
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
