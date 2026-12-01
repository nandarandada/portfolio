"""English reproduction of the proposal 'processo definido para o que entra no produto': text and diagram, translated.
A colleague named on the original is not named here."""
css = open('base.css').read() + """
.views{display:grid;grid-template-columns:repeat(3,1fr) 80px repeat(2,1fr);gap:24px;align-items:start}
.vh{font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;text-align:center;margin-bottom:10px}
.vd{font-size:14.5px;color:#333;margin-top:12px}
.vd b{display:block;margin-bottom:4px}
.arrow{align-self:center;text-align:center;font-size:28px;color:#e07b24;padding-top:40px}
.join{height:48px;border-left:2px solid #e07b24;border-right:2px solid #e07b24;border-bottom:2px solid #e07b24;margin:24px 16.5% 0 16.5%;width:auto}
.flow{display:grid;grid-template-columns:300px 280px 1fr;gap:32px;align-items:start;margin-top:0}
.flowl p{height:84px;display:flex;align-items:center;justify-content:flex-end;text-align:right;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.stack .box{height:84px;display:flex;flex-direction:column;justify-content:center;font-size:16px;margin-top:-2px}
.stack .box span{font-size:13px;font-weight:400;color:#555}
.lean h3{color:#e07b24;text-decoration:underline;margin-bottom:12px}
.lean li{font-size:20px;font-weight:700;margin:12px 0;list-style:none}
.roles{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.roles .box.or{border-color:#e07b24}
.roles p{font-size:14.5px;color:#333;margin-top:10px}
.roles b{display:block;margin-top:10px}
.skel{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.skel ol{padding-left:20px}
.skel li{margin:8px 0}
.chain{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}
.chain div{border-top:2px solid #e07b24;padding-top:10px;font-size:14.5px}
.chain b{display:block}
.ux li{list-style:none;margin:6px 0}
.ux li::before{content:"● ";color:#e07b24}
.steps{display:grid;grid-template-columns:repeat(5,1fr);gap:24px}
.steps .box{font-size:17px;height:96px;display:flex;align-items:center;justify-content:center}
.steps p{font-size:14.5px;color:#333;margin-top:12px}
"""

html = f"""<!doctype html><meta charset=utf-8><style>{css}</style><div class=doc>
<span class=note>English reproduction of my original proposal, translated from Portuguese. Comments and analysis only.</span>
<p class=phase>Phase 1</p><h1>Pre-backlog planning</h1>
<p class=lede><b>Software as a Service (SaaS).</b> A cloud-based model of software: the system is hosted remotely and accessed over the internet. The provider makes it available for a monthly, quarterly or half-yearly payment, as a service rather than a product. Usually nothing needs installing, because it works online.</p>
<div class=views>
 <div><p class=vh>The client’s view</p><div class=box>Product Manager</div><p class=vd><b>Product Manager = business, technology and UX</b>The professional must keep these three perspectives in mind and, from them, set the focus the development team should take. Aligns the strategy and makes sure it is followed, carries the audience’s expectations to the internal team, communicates the product vision to stakeholders, develops strategic plans and creates and maintains the product roadmap. Responsible for the product’s success.</p></div>
 <div><p class=vh>The company’s view</p><div class=box>Product Owner</div><p class=vd><b>Solution, technology and the team</b>Contributes to the vision and plans the backlog. Defines the interactions between stories and sets the criteria for accepting them.</p></div>
 <div><p class=vh>The user’s view</p><div class='box or'>UX Strategy</div><p class=vd><b>UX = Business Strategy + Value Innovation + Validated User Research + Killer UX</b><b>What it is</b>Business strategy: the overall view of a company, why it exists; the base of competencies and offers translated into products. It gives the digital product a direction in the market, identifying and using competitive differentials.<b>How it is seen</b>Value innovation: how and why people use our digital product, and what we consider success or failure in UX. It creates or breaks mental models.<b>If someone wants it</b>Validated user research: what keeps a product from failing. Defining a value and believing people will be attracted to it is not enough; it must be validated with clients and users. User research is how you know you are on the right path with your value proposition.</p></div>
 <div class=arrow>←</div>
 <div><p class=vh>Inputs from clients</p><div class=box>Customer Success</div><p class=vd>In direct contact with clients: a way in to understanding the product’s weaknesses and strengths from our current clients’ point of view.</p></div>
 <div><p class=vh>&nbsp;</p><div class=box>Commercial</div><p class=vd>In direct contact with the market: a way in to understanding the product’s weaknesses and strengths from the market’s point of view.</p></div>
</div>
<div class=join></div>
<div class=flow>
 <div class=flowl><p>What the market is or isn’t doing</p><p>What makes sense for us to do</p><p>What users think they want, and what they really use</p><p>What clients think they want, and what they really buy</p></div>
 <div class=stack><div class=box>Benchmark studies</div><div class=box>Value proposition</div><div class=box>B2C studies<span>What they want × what they buy</span></div><div class=box>B2B studies<span>What they want × what they buy</span></div></div>
 <div class=lean><h3>Lean Startup</h3><ul><li>1. Ethnographic field studies</li><li>2. Contextual inquiry</li><li>3. Focus group</li><li>4. Journals</li><li>5. Eye tracking</li></ul></div>
</div>
<div class=sep></div>
<p class=phase>Phase 2</p><h1>Execution</h1>
<div class=roles>
 <div><div class=box>Project Manager</div><b>Deadlines, status and small tasks</b><p>Attentive to the details of developing the product. Breaks stories into tasks, plans the product timelines, allocates the project’s resources, monitors task completion, communicates the processes to stakeholders and makes sure the project finishes on time.</p></div>
 <div><div class='box or'>UX Designer</div><b>UX, UI and research</b></div>
 <div><div class=box>Dev</div><b>Executing the tasks</b><p>Helps break down tasks, defines the time each one needs, looks deeper at the technical feasibility of each detail, and exchanges ideas with UX and the Project Manager about each detail.</p></div>
 <div><div class=box>Quality Assurance</div><b>Quality control</b><p>Compares product and UX decisions with the pieces developed and checks they match. Checks the quality of the whole product, identifying bugs, animation, visual and usability issues, and the product’s weaknesses and security.</p></div>
</div>
<div class=sep></div>
<p class=phase>Skeleton methodology</p><h1>1. Lean Startup</h1><p class=lede>A good methodology to have as a base.</p>
<div class=skel>
 <div><h3>Three principles</h3><ol><li>Even with market research, before a product or feature launches, everything is a hypothesis. Use the Canvas to build your business model.</li><li>Follow the practice of customer development: talk to potential users, buyers and partners, and get their opinion on every business model, product characteristic, price, channel and economic strategy.</li><li>Adopt agile development.</li></ol>
 <div class=chain><div><b>Market strategy</b>Metric values, objectives, keys to success, clients, consumers, consumer value, possible solutions, hypotheses.</div><div><b>Documentation and cross-checking as a first validation</b>Well-documented reports from the commercial team; documented B2C suggestions; documented B2B suggestions.</div><div><b>Following the process</b>Stories, sprints, tasks, releases and reviews, with the product documented and shared with every stakeholder, to validate the hypotheses as development advances.</div></div>
 <div class=chain><div><b>Interaction with the client</b></div><div><b>Tests to validate hypotheses</b></div><div><b>Improvements along the way</b></div></div></div>
 <div><h3>The MVP</h3><ul class=plain><li>Understand the market through macro and micro indicators of the target audience.</li><li>Create an MVP with clear hypotheses and values.</li><li>The MVP may go wrong: that is the moment to find what to improve, or to give up. Which metrics failed? Why did they fail?</li><li>Separate the MVP’s features, balancing time and resources.</li><li>Define indicators and set metrics to evaluate the MVP’s performance.</li></ul>
 <h3 style='margin-top:28px'>Where UX and UX Strategy come in</h3><ul class=ux><li>a. Plan what to prioritise in usability in the MVP.</li><li>b. Discuss micro-usability within the MVP’s macro decisions.</li><li>c. Create a base UI for the MVP.</li><li>d. Help with, or run, usability tests to validate the metrics.</li><li>e. Research with users and clients, investigating the difference between what is said and what is wanted.</li></ul></div>
</div>
<div class=sep></div>
<p class=phase>First steps</p><h1>At Pmweb</h1>
<div class=steps>
 <div><div class=box>Keep identifying our roles</div><p>Continue the work presented at “Hora H”, identifying each person’s work and directing it to their preferences. Identify the most neglected responsibilities and the roles overloaded with them. This will reveal our main needs.</p></div>
 <div><div class=box>Other groups’ methodologies</div><p>With the roles identified, present this project to the other professionals with the same challenge: how can we better choose what goes into the product? Each, from their experience and knowledge, will have their own methods of validation. Each gets space for that, in joint work across the client’s, the company’s and the user’s views. Check whether everyone believes Lean Startup is a good backbone for the process, and what we lack to apply it; create specific strategies to fill the gaps.</p></div>
 <div><div class=box>Take care of what we have</div><p>Today we have excellent commercial and Customer Success teams who bring ideas and feedback from outside the development team. Both matter a great deal, but many of their ideas get lost or become priorities without a defined method. Let’s find ways to document everything these teams bring in more detail, automatically, so it enters the strategy team’s validation pipeline.</p></div>
 <div><div class=box>Develop our canvas</div><p>Put the value of our products on paper and share it, so everyone involved thinks the same. Today the value, objectives and communication of most products don’t exist as material, only in the minds of the people most involved, and we don’t know whether everyone thinks alike.</p></div>
 <div><div class=box>Adopt more agile practices</div><p>Build on the work a colleague started and keep implementing agile development techniques, now organised and communicated. Discuss with everyone which techniques, since many “rules” involve UX, dev, PO and PM in different ways.</p></div>
</div>
</div>"""
open('process.html', 'w').write(html)
print('ok')
