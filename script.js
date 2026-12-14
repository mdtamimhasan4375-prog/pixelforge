/* PixelForge Studio — client-side app. Accounts, briefs, messages live in this browser only. */
(function(){
"use strict";
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem("pf_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("pf_"+k,JSON.stringify(v))}};
const money=n=>"$"+n.toLocaleString("en-US");

/* ---------- data ---------- */
const CASES=[
{id:"lumen-bank",title:"A bank that feels like a game",client:"Lumen Financial",cat:"Web Design",year:2026,img:"images/analytics.jpg",color:"#ccff00",metrics:[["+214%","Signups"],["0.9s","Load time"],["4.8/5","App rating"]],summary:"We rebuilt Lumen's marketing site and onboarding flow around one idea: show the money moving. Animated balance previews, a 3-step signup and plain-English product pages tripled trial starts in the first quarter.",services:["Web design","UX writing","Motion"],deliverables:["42-page marketing site","Onboarding flow redesign","Design system (180 components)","Analytics instrumentation"]},
{id:"velora",title:"Velora's rebrand sold out the drop",client:"Velora Skincare",cat:"Branding",year:2025,img:"images/designer-desk.jpg",color:"#ff7ac6",metrics:[["3.2×","Revenue"],["Sold out","In 6 days"],["+68%","Repeat buyers"]],summary:"A full identity overhaul for Velora: new wordmark, packaging system and an e-commerce storefront built around ritual, not discounts. Their first limited drop under the new brand sold out in under a week.",services:["Brand identity","Packaging","E-commerce"],deliverables:["Logo & identity system","14 packaging SKUs","Shopify storefront","Launch campaign assets"]},
{id:"orbitfit",title:"OrbitFit: 40k downloads in 90 days",client:"OrbitFit",cat:"Mobile App",year:2026,img:"images/phone-app.jpg",color:"#4ad8ff",metrics:[["40k","Downloads"],["62%","Day-30 retention"],["4.9/5","Store rating"]],summary:"Product design for a habit-based fitness app: streak rings, social challenges and a paywall tested across 11 variants. Retention at day 30 beat the category average by 2.4×.",services:["Product design","Mobile UX","Growth"],deliverables:["iOS & Android UI kit","Paywall A/B program","Onboarding personalization","Push notification system"]},
{id:"northwind",title:"Northwind logistics, finally legible",client:"Northwind Freight",cat:"Web Design",year:2025,img:"images/meeting.jpg",color:"#8b7cff",metrics:[["-47%","Support tickets"],["+31%","Quote requests"],["12","Countries"]],summary:"A B2B platform redesign that turned a 14-field quote form into a 40-second flow with live lane pricing. Sales cycle shortened by nine days on average.",services:["Web design","Product UX","Development"],deliverables:["Customer portal","Live quote engine UI","Sales enablement site","Multilingual rollout"]},
{id:"atlas-coffee",title:"Atlas Coffee goes subscription-first",client:"Atlas Coffee Co.",cat:"E-commerce",year:2025,img:"images/sketch.jpg",color:"#ff6b4a",metrics:[["+189%","Subscriptions"],["$86","Avg. order"],["-22%","Churn"]],summary:"We moved Atlas from one-off bags to a flexible subscription with roast-level matching. A quiz-led funnel and pause-anytime billing cut churn by more than a fifth.",services:["E-commerce","Branding","CRO"],deliverables:["Subscription storefront","Taste-match quiz","Email lifecycle flows","Packaging refresh"]},
{id:"pulse-media",title:"Pulse Media's always-on content engine",client:"Pulse Media Group",cat:"Marketing",year:2026,img:"images/marketing.jpg",color:"#ccff00",metrics:[["5.4M","Impressions"],["+312%","Leads"],["-38%","Cost per lead"]],summary:"A 6-month growth program: landing page factory, paid social creative sprints and SEO hubs. Cost per qualified lead fell 38% while volume more than quadrupled.",services:["Growth marketing","SEO","Paid social"],deliverables:["38 landing pages","Creative testing sprints","SEO content hub","Attribution dashboard"]},
{id:"havenstay",title:"HavenStay books direct, keeps the margin",client:"HavenStay Hotels",cat:"E-commerce",year:2024,img:"images/workshop.jpg",color:"#4ad8ff",metrics:[["+74%","Direct bookings"],["-19%","OTA fees"],["2.1×","Mobile conversion"]],summary:"A direct-booking experience for a 9-property hotel group with room-level storytelling and one-tap rebooking. Direct share of revenue rose from 31% to 54%.",services:["Web design","Booking UX","Development"],deliverables:["Booking engine front-end","9 property microsites","Loyalty program UI","CRO roadmap"]},
{id:"koda-ai",title:"Koda AI launches from stealth to Series A",client:"Koda AI",cat:"Branding",year:2026,img:"images/app-design.jpg",color:"#8b7cff",metrics:[["$12M","Series A"],["18k","Waitlist"],["3","Design awards"]],summary:"Identity, product UI and launch site for an AI support platform. The waitlist passed 18,000 in five weeks and the launch deck became the backbone of their Series A raise.",services:["Brand identity","Product design","Launch site"],deliverables:["Naming & identity","Product UI design","Launch website","Investor deck design"]},
{id:"fieldnotes",title:"Fieldnotes grows a community, not just traffic",client:"Fieldnotes Outdoors",cat:"Marketing",year:2024,img:"images/strategy.jpg",color:"#ff7ac6",metrics:[["+260%","Organic traffic"],["48k","Members"],["+41%","Email revenue"]],summary:"Content strategy and community platform for an outdoor gear brand: trail guides, member trip reports and a gear-swap marketplace that now drives 41% of email revenue.",services:["Content strategy","Community","SEO"],deliverables:["Editorial platform","Member community","Gear-swap marketplace","Newsletter system"]}
];
const ARTICLES=[
{id:"a1",title:"The 3-second rule: what your hero section is really doing",cat:"Web Design",date:"Dec 2, 2026",read:"6 min",img:"images/web-design.jpg",body:["Visitors decide whether to stay in about three seconds, and almost all of that decision is visual. In our last 40 site audits, the single biggest predictor of bounce was not load speed — it was whether the hero answered three questions instantly: what is this, who is it for, and what happens next.","The fix is rarely more content. It is hierarchy: one dominant headline, one supporting sentence, one primary action. Everything else — feature grids, logos, testimonials — earns its place below the fold.","When we rebuilt Lumen Financial's hero around a single animated balance preview, trial starts rose 214% with no change to traffic. Clarity is a growth lever, not a design preference."]},
{id:"a2",title:"Brand systems beat logos: designing for the 200th touchpoint",cat:"Branding",date:"Nov 18, 2026",read:"8 min",img:"images/designer-desk.jpg",body:["A logo is seen once; a system is felt everywhere. The brands that scale are the ones with rules for motion, voice, photography and layout rhythm — not just a mark and two colors.","We build identity systems as kits of decisions: how headlines break, how images crop, how buttons behave, how errors sound. That is what lets a 4-person marketing team ship work that looks like one hand made it.","Velora's rebrand worked because the packaging, storefront and social templates all came from the same kit. Consistency compounded into recognition, and recognition into a sold-out drop."]},
{id:"a3",title:"Paywalls that respect the user convert better",cat:"Mobile App",date:"Nov 4, 2026",read:"5 min",img:"images/phone-app.jpg",body:["Across 11 paywall variants for OrbitFit, the winner was not the most aggressive one. It was the one that showed exactly what the free plan keeps, priced the upgrade per week, and made canceling one tap.","Trust is a conversion feature. Users who feel cornered churn in week one and tell their friends. Users who feel informed upgrade later and stay.","Our rule: every paywall must pass the screenshot test — if a user posted it publicly, would we be proud of how it reads?"]},
{id:"a4",title:"Landing page factories: shipping 38 pages without chaos",cat:"Marketing",date:"Oct 21, 2026",read:"7 min",img:"images/analytics.jpg",body:["Growth teams do not have a design problem; they have a throughput problem. Pulse Media needed a new landing page for every campaign, audience and offer — weekly.","We built a component factory: 24 tested blocks, locked typography, swappable proof sections. Marketers assemble pages in an afternoon; designers review instead of rebuild.","Result: 38 pages in six months, cost per lead down 38%. Systems thinking is the fastest creative department you can hire."]},
{id:"a5",title:"Subscriptions people don't cancel: the pause button effect",cat:"E-commerce",date:"Oct 7, 2026",read:"6 min",img:"images/sketch.jpg",body:["Atlas Coffee's churn problem was not the coffee. It was the guilt of bags piling up. Adding a prominent pause-anytime control — and advertising it on the product page — cut churn 22%.","Flexibility reads as confidence. Brands that make leaving easy paradoxically keep people longer, because the subscription stops feeling like a trap.","Audit your cancel flow this week. Every dark pattern in it is a refund request and a bad review waiting to happen."]},
{id:"a6",title:"What we learned redesigning a freight platform",cat:"Web Design",date:"Sep 23, 2026",read:"9 min",img:"images/meeting.jpg",body:["Freight is not glamorous, which is exactly why design wins there. Northwind's customers were drowning in PDFs, phone quotes and 14-field forms.","We shadowed dispatchers for two weeks before drawing a single screen. The insight: nobody wanted more data, they wanted the three numbers that decide a shipment, instantly.","Live lane pricing and a 40-second quote flow cut support tickets 47%. Research is not a phase; it is the shortcut."]}
];

/* ---------- toast ---------- */
function toast(title,msg,err){
  let box=$("#toasts"); if(!box){box=document.createElement("div");box.id="toasts";document.body.appendChild(box);}
  const t=document.createElement("div");t.className="toast"+(err?" err":"");
  t.innerHTML="<b>"+title+"</b><br>"+msg; box.appendChild(t);
  setTimeout(()=>{t.style.opacity="0";setTimeout(()=>t.remove(),300)},4600);
}
window.pfToast=toast;

/* ---------- theme ---------- */
const theme=store.get("theme","dark");
document.documentElement.dataset.theme=theme;
function bindTheme(){
  const b=$("#themeBtn"); if(!b)return;
  b.textContent=document.documentElement.dataset.theme==="dark"?"☀":"☾";
  b.onclick=()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";
    document.documentElement.dataset.theme=n;store.set("theme",n);b.textContent=n==="dark"?"☀":"☾";
    toast("Theme updated",n==="dark"?"Dark mode on.":"Light mode on.");};
}

/* ---------- auth (salted hash only, never leaves the browser) ---------- */
async function hashPw(pw,salt){
  const data=new TextEncoder().encode(salt+"::"+pw);
  const buf=await crypto.subtle.digest("SHA-256",data);
  return [...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
const users=()=>store.get("users",[]);
const session=()=>store.get("session",null);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s):null;};

function seedAccount(u){
  if(u.seeded)return u;
  u.seeded=true;
  u.projects=[
    {name:"Brand identity refresh",stage:"Design",progress:68,status:"In progress",due:"Jan 20, 2027"},
    {name:"Marketing website rebuild",stage:"Development",progress:34,status:"In progress",due:"Feb 14, 2027"},
    {name:"Launch campaign assets",stage:"Delivered",progress:100,status:"Live",due:"Nov 28, 2026"}
  ];
  u.invoices=[
    {id:"INV-2041",item:"Brand identity — milestone 2",amount:4200,status:"Due",date:"Dec 20, 2026"},
    {id:"INV-2017",item:"Website rebuild — deposit",amount:6500,status:"Paid",date:"Nov 15, 2026"},
    {id:"INV-1988",item:"Launch campaign assets",amount:2800,status:"Paid",date:"Oct 30, 2026"}
  ];
  u.messages=[
    {from:"Maya Chen · Creative Director",when:"Dec 12, 2026",text:"New logo routes are in your project folder — route B is our recommendation. Tell us what you think before Friday's call."},
    {from:"PixelForge Billing",when:"Dec 10, 2026",text:"Invoice INV-2041 for milestone 2 is ready. Net-14 terms as agreed."},
    {from:"Jonas Weber · Lead Developer",when:"Dec 8, 2026",text:"Staging link for the new homepage is live. Load time is down to 0.9s on mobile."}
  ];
  return u;
}
function saveUser(u){const all=users();const i=all.findIndex(x=>x.email===u.email);if(i>=0)all[i]=u;else all.push(u);store.set("users",all);}

function bindAuthNav(){
  const slot=$("#authSlot"); if(!slot)return;
  const u=currentUser();
  if(u){slot.innerHTML='<a class="btn small ghost" href="dashboard.html">Dashboard</a> <button class="btn small" id="logoutBtn" type="button">Log out</button>';
    $("#logoutBtn").onclick=()=>{store.set("session",null);toast("Logged out","See you soon, "+u.name.split(" ")[0]+".");setTimeout(()=>location.href="index.html",700);};}
  else slot.innerHTML='<a class="btn small ghost" href="login.html">Client login</a> <a class="btn small" href="pricing.html#quote">Start a project</a>';
}

/* ---------- validation helpers ---------- */
function fieldErr(input,msg){const f=input.closest(".field");if(!f)return;f.classList.add("invalid");const e=f.querySelector(".err");if(e)e.textContent=msg;}
function clearErr(input){const f=input.closest(".field");if(f)f.classList.remove("invalid");}
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/* ---------- forms ---------- */
function bindSignup(){
  const form=$("#signupForm"); if(!form)return;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const name=$("#suName"),email=$("#suEmail"),company=$("#suCompany"),pw=$("#suPw"),pw2=$("#suPw2");
    [name,email,pw,pw2].forEach(clearErr); let ok=true;
    if(name.value.trim().length<2){fieldErr(name,"Please enter your full name.");ok=false;}
    if(!emailOk(email.value.trim())){fieldErr(email,"Enter a valid email address.");ok=false;}
    if(pw.value.length<8){fieldErr(pw,"Use at least 8 characters.");ok=false;}
    if(pw.value!==pw2.value){fieldErr(pw2,"Passwords do not match.");ok=false;}
    if(!ok)return;
    const em=email.value.trim().toLowerCase();
    if(users().some(u=>u.email===em)){fieldErr(email,"An account with this email already exists — try logging in.");return;}
    const salt=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,"0")).join("");
    const u=seedAccount({name:name.value.trim(),email:em,company:company.value.trim(),salt,hash:await hashPw(pw.value,salt),created:new Date().toISOString(),briefs:[]});
    saveUser(u); store.set("session",em);
    toast("Account created","Welcome to PixelForge, "+u.name.split(" ")[0]+". Your client dashboard is ready.");
    setTimeout(()=>location.href="dashboard.html",900);
  });
}
function bindLogin(){
  const form=$("#loginForm"); if(!form)return;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const email=$("#liEmail"),pw=$("#liPw"); [email,pw].forEach(clearErr);
    const u=users().find(x=>x.email===email.value.trim().toLowerCase());
    if(!u){fieldErr(email,"No account found for this email. Create one first.");return;}
    if(await hashPw(pw.value,u.salt)!==u.hash){fieldErr(pw,"Incorrect password. Try again or reset it.");return;}
    store.set("session",u.email);
    toast("Welcome back","Logged in as "+u.name+".");
    setTimeout(()=>location.href="dashboard.html",800);
  });
}
function bindForgot(){
  const form=$("#forgotForm"); if(!form)return;
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const email=$("#fpEmail"),pw=$("#fpPw"),code=$("#fpCode"); [email,pw,code].forEach(clearErr);
    const u=users().find(x=>x.email===email.value.trim().toLowerCase());
    if(!u){fieldErr(email,"No account found for this email.");return;}
    if(!u.resetCode){ // step 1: issue code shown in-app (no mail server in this static build)
      u.resetCode=String(Math.floor(100000+Math.random()*900000)); saveUser(u);
      $("#codeStep").style.display="block";
      toast("Reset code issued","Your 6-digit reset code is "+u.resetCode+" — enter it below with a new password.");
      return;
    }
    if(code.value.trim()!==u.resetCode){fieldErr(code,"That code does not match. Check and try again.");return;}
    if(pw.value.length<8){fieldErr(pw,"Use at least 8 characters.");return;}
    u.salt=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,"0")).join("");
    u.hash=await hashPw(pw.value,u.salt); delete u.resetCode; saveUser(u);
    toast("Password updated","You can now log in with your new password.");
    setTimeout(()=>location.href="login.html",900);
  });
}
function bindContact(){
  const form=$("#contactForm"); if(!form)return;
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const name=$("#ctName"),email=$("#ctEmail"),msg=$("#ctMsg"); [name,email,msg].forEach(clearErr); let ok=true;
    if(name.value.trim().length<2){fieldErr(name,"Please enter your name.");ok=false;}
    if(!emailOk(email.value.trim())){fieldErr(email,"Enter a valid email address.");ok=false;}
    if(msg.value.trim().length<10){fieldErr(msg,"Tell us a little more (10+ characters).");ok=false;}
    if(!ok)return;
    const ref="MSG-"+Math.random().toString(36).slice(2,8).toUpperCase();
    const all=store.get("contactMessages",[]); all.push({ref,name:name.value.trim(),email:email.value.trim(),topic:$("#ctTopic").value,msg:msg.value.trim(),at:new Date().toISOString()});
    store.set("contactMessages",all);
    form.reset();
    toast("Message sent","Thanks "+name.value.trim().split(" ")[0]+" — reference "+ref+". We reply within one business day.");
  });
}
function bindNewsletter(){
  $$(".news-form").forEach(form=>form.addEventListener("submit",e=>{
    e.preventDefault(); const input=form.querySelector("input");
    if(!emailOk(input.value.trim())){toast("Check your email","That address does not look valid.",true);return;}
    const subs=store.get("newsletter",[]);
    if(subs.includes(input.value.trim().toLowerCase())){toast("Already subscribed","You are on the list — see you in the next issue.");return;}
    subs.push(input.value.trim().toLowerCase()); store.set("newsletter",subs); input.value="";
    toast("Subscribed","One practical growth email, every second Tuesday. No spam, ever.");
  }));
}

/* ---------- work grid / case detail ---------- */
function caseCard(c){
  return '<a class="case" href="case.html?id='+c.id+'"><div class="thumb"><img src="'+c.img+'" alt="'+c.client+' project"><span class="tag">'+c.cat+' · '+c.year+'</span></div>'+
  '<div class="body"><h3>'+c.title+'</h3><p class="client">'+c.client+'</p><div class="metrics">'+
  c.metrics.map(m=>'<div><b>'+m[0]+'</b><span>'+m[1]+'</span></div>').join("")+"</div></div></a>";
}
function bindWork(){
  const grid=$("#workGrid"); if(!grid)return;
  const search=$("#workSearch"),sort=$("#workSort"); let cat="All";
  function render(){
    let list=CASES.filter(c=>(cat==="All"||c.cat===cat)&&(c.title+" "+c.client+" "+c.cat).toLowerCase().includes(search.value.trim().toLowerCase()));
    if(sort.value==="new")list.sort((a,b)=>b.year-a.year);
    if(sort.value==="old")list.sort((a,b)=>a.year-b.year);
    if(sort.value==="az")list.sort((a,b)=>a.client.localeCompare(b.client));
    grid.innerHTML=list.length?list.map(caseCard).join(""):'<div class="empty" style="grid-column:1/-1"><h3>No projects match that search</h3><p>Try a different keyword or category.</p></div>';
    const count=$("#workCount"); if(count)count.textContent=list.length+" project"+(list.length===1?"":"s");
  }
  $$(".chip[data-cat]").forEach(ch=>ch.onclick=()=>{cat=ch.dataset.cat;$$(".chip[data-cat]").forEach(x=>x.classList.toggle("on",x===ch));render();});
  search.addEventListener("input",render); sort.addEventListener("change",render); render();
}
function bindFeatured(){
  const grid=$("#featuredGrid"); if(grid)grid.innerHTML=CASES.slice(0,3).map(caseCard).join("");
}
function bindCaseDetail(){
  const box=$("#caseDetail"); if(!box)return;
  const id=new URLSearchParams(location.search).get("id");
  const c=CASES.find(x=>x.id===id)||CASES[0];
  document.title=c.client+" — PixelForge Studio";
  box.innerHTML='<p class="mono acid">'+c.cat+" · "+c.year+'</p><h1 style="font-size:clamp(2.2rem,5vw,4rem);letter-spacing:-.03em;line-height:1.05;margin:14px 0">'+c.title+'</h1>'+
  '<p style="color:var(--muted);font-size:1.12rem;max-width:720px">'+c.summary+'</p>'+
  '<img src="'+c.img+'" alt="'+c.client+'" style="width:100%;height:460px;object-fit:cover;border-radius:24px;margin:36px 0;border:1px solid var(--line)">'+
  '<div class="stats" style="grid-template-columns:repeat(3,1fr)">'+c.metrics.map(m=>"<div><b>"+m[0]+"</b><span>"+m[1]+"</span></div>").join("")+"</div>"+
  '<div class="split" style="margin-top:56px;align-items:start"><div><h2 style="font-size:1.8rem;margin-bottom:14px">What we delivered</h2><ul class="checklist">'+
  c.deliverables.map(d=>"<li>"+d+"</li>").join("")+'</ul></div><div><h2 style="font-size:1.8rem;margin-bottom:14px">Services</h2><div class="chips">'+
  c.services.map(s=>'<span class="chip on">'+s+"</span>").join("")+'</div><p style="color:var(--muted);margin-top:22px">Client: <b style="color:var(--text)">'+c.client+'</b><br>Engagement: fixed-scope project, weekly previews, shared Slack channel.</p>'+
  '<div style="display:flex;gap:12px;margin-top:26px;flex-wrap:wrap"><a class="btn" href="pricing.html#quote">Start a similar project</a><a class="btn ghost" href="work.html">All case studies</a></div></div></div>';
  const rel=$("#relatedGrid");
  if(rel)rel.innerHTML=CASES.filter(x=>x.id!==c.id).slice(0,3).map(caseCard).join("");
}

/* ---------- insights ---------- */
function bindInsights(){
  const grid=$("#articleGrid"); if(!grid)return;
  grid.innerHTML=ARTICLES.map(a=>'<button class="article" type="button" data-id="'+a.id+'"><img src="'+a.img+'" alt=""><div class="b"><span class="mono acid">'+a.cat+" · "+a.read+'</span><h3>'+a.title+'</h3><p>'+a.body[0].slice(0,110)+'…</p><p class="mono" style="margin-top:14px">'+a.date+"</p></div></button>").join("");
  const modal=$("#articleModal");
  $$(".article",grid).forEach(card=>card.onclick=()=>{
    const a=ARTICLES.find(x=>x.id===card.dataset.id);
    $("#articleBody").innerHTML='<img class="hero" src="'+a.img+'" alt=""><p class="mono acid">'+a.cat+" · "+a.date+" · "+a.read+" read</p><h2 style='font-size:2rem;letter-spacing:-.02em;margin:12px 0 18px'>"+a.title+"</h2>"+
      a.body.map(p=>'<p style="color:var(--muted);margin-bottom:16px">'+p+"</p>").join("")+
      '<a class="btn" href="pricing.html#quote" style="margin-top:8px">Work with us</a>';
    modal.classList.add("open");
  });
  modal.addEventListener("click",e=>{if(e.target===modal||e.target.closest(".modal-x"))modal.classList.remove("open");});
}

/* ---------- quote builder ---------- */
const QUOTE_SERVICES=[
["brand","Brand identity","Logo, system, guidelines",4500],
["web","Marketing website","Design + build, up to 12 pages",8000],
["ecom","E-commerce store","Storefront, checkout, payments",12000],
["app","Mobile app design","iOS + Android UI kit",15000],
["seo","SEO & content","90-day growth program",3600],
["ads","Paid social creative","Monthly creative sprints",2800],
["motion","Motion & video","Product film + social cuts",5200],
["care","Care plan (12 mo)","Hosting, updates, support",2400]];
function bindQuote(){
  const box=$("#quoteServices"); if(!box)return;
  box.innerHTML=QUOTE_SERVICES.map(s=>'<label class="opt"><input type="checkbox" value="'+s[0]+'" data-price="'+s[3]+'"><span><b>'+s[1]+"</b><span>"+s[2]+'</span></span><span class="p">'+money(s[3])+"</span></label>").join("");
  const pkg=$("#quotePackage"),timeline=$("#quoteTimeline");
  function calc(){
    const chosen=$$("input:checked",box);
    let base=chosen.reduce((t,i)=>t+ +i.dataset.price,0);
    const pkgMult={"Launch":1,"Growth":1.35,"Scale":1.8}[pkg.value];
    const timeMult={"Standard (6–8 weeks)":1,"Fast-track (3–4 weeks)":1.25,"Relaxed (10–12 weeks)":0.92}[timeline.value];
    const total=Math.round(base*pkgMult*timeMult/50)*50;
    $("#estBase").textContent=money(base);
    $("#estPkg").textContent=pkg.value+" ×"+pkgMult;
    $("#estTime").textContent="×"+timeMult;
    $("#estTotal").textContent=money(total);
    $("#estMonthly").textContent=base?money(Math.round(total/6))+" / mo × 6":"—";
    return {chosen:chosen.map(i=>QUOTE_SERVICES.find(s=>s[0]===i.value)[1]),base,total};
  }
  box.addEventListener("change",calc); pkg.addEventListener("change",calc); timeline.addEventListener("change",calc); calc();
  $("#quoteSubmit").onclick=()=>{
    const {chosen,total}=calc();
    if(!chosen.length){toast("Pick at least one service","Select what you need and we will price it instantly.",true);return;}
    const name=$("#quoteName"),email=$("#quoteEmail"); [name,email].forEach(clearErr); let ok=true;
    if(name.value.trim().length<2){fieldErr(name,"Please enter your name.");ok=false;}
    if(!emailOk(email.value.trim())){fieldErr(email,"Enter a valid email so we can send the proposal.");ok=false;}
    if(!ok)return;
    const ref="PF-"+Math.random().toString(36).slice(2,8).toUpperCase();
    const brief={ref,services:chosen,package:pkg.value,timeline:timeline.value,estimate:total,notes:$("#quoteNotes").value.trim(),name:name.value.trim(),email:email.value.trim(),at:new Date().toISOString(),status:"Under review"};
    const all=store.get("briefs",[]); all.push(brief); store.set("briefs",all);
    const u=currentUser();
    if(u){u.briefs=u.briefs||[];u.briefs.push(brief);saveUser(u);}
    toast("Brief received — "+ref,"Estimated investment "+money(total)+". A strategist replies within one business day"+(u?" — track it in your dashboard.":"."));
  };
  $$("[data-plan]").forEach(b=>b.onclick=()=>{pkg.value=b.dataset.plan;calc();document.getElementById("quote").scrollIntoView({behavior:"smooth"});toast(b.dataset.plan+" package selected","Now pick your services to see a live estimate.");});
}

/* ---------- dashboard ---------- */
function bindDashboard(){
  const box=$("#dashRoot"); if(!box)return;
  const u=currentUser();
  if(!u){box.innerHTML='<div class="empty"><h2 style="margin-bottom:10px">Log in to your client dashboard</h2><p>Track projects, invoices and briefs in one place.</p><div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn" href="login.html">Log in</a><a class="btn ghost" href="signup.html">Create account</a></div></div>';return;}
  const briefs=u.briefs||[];
  const due=u.invoices.filter(i=>i.status==="Due").reduce((t,i)=>t+i.amount,0);
  $("#dashHello").textContent="Welcome back, "+u.name.split(" ")[0];
  $("#dashSub").textContent=(u.company?u.company+" · ":"")+"Client since "+new Date(u.created).toLocaleDateString("en-US",{month:"long",year:"numeric"});
  box.innerHTML=
  '<div class="dash-grid">'+
  '<div class="dash-card"><b>'+u.projects.filter(p=>p.progress<100).length+'</b><span>Active projects</span></div>'+
  '<div class="dash-card"><b>'+money(due)+'</b><span>Balance due</span></div>'+
  '<div class="dash-card"><b>'+briefs.length+'</b><span>Briefs submitted</span></div>'+
  '<div class="dash-card"><b>'+u.messages.length+'</b><span>Team messages</span></div></div>'+
  '<div class="two-col"><div class="panel"><h3 style="font-size:1.4rem;margin-bottom:8px">My projects</h3>'+
  u.projects.map(p=>'<div class="proj"><div class="top"><b>'+p.name+'</b><span class="status '+(p.progress===100?"live":"")+'">'+p.status+'</span></div><div class="progress"><i style="width:'+p.progress+'%"></i></div><p style="color:var(--muted);font-size:.9rem">'+p.stage+" · "+p.progress+"% · Target "+p.due+"</p></div>").join("")+
  '<h3 style="font-size:1.4rem;margin:30px 0 8px">Invoices</h3><table><tr><th>Invoice</th><th>Item</th><th>Amount</th><th>Status</th><th></th></tr>'+
  u.invoices.map(i=>"<tr><td>"+i.id+"</td><td>"+i.item+"<br><small style='color:var(--muted)'>"+i.date+"</small></td><td>"+money(i.amount)+'</td><td><span class="status '+(i.status==="Paid"?"live":"due")+'">'+i.status+"</span></td><td>"+(i.status==="Due"?'<button class="btn small" type="button" data-pay="'+i.id+'">Pay now</button>':"")+"</td></tr>").join("")+"</table>"+
  '<h3 style="font-size:1.4rem;margin:30px 0 8px">My briefs & quotes</h3>'+
  (briefs.length?briefs.map(b=>'<div class="proj"><div class="top"><b>'+b.ref+" · "+b.package+'</b><span class="status">'+b.status+'</span></div><p style="color:var(--muted);font-size:.92rem">'+b.services.join(", ")+" · "+b.timeline+' · Estimate <b style="color:var(--acid)">'+money(b.estimate)+'</b></p></div>').join("")
    :'<p style="color:var(--muted)">No briefs yet. <a class="acid" href="pricing.html#quote">Build a quote</a> and it will appear here.</p>')+
  '</div><div class="panel"><h3 style="font-size:1.4rem;margin-bottom:8px">Messages from your team</h3>'+
  u.messages.map(m=>'<div class="msg"><span class="when">'+m.when+'</span><b style="display:block;margin:4px 0">'+m.from+"</b><p>"+m.text+"</p></div>").join("")+
  '<form id="replyForm" style="margin-top:20px"><div class="field"><label for="replyText">Reply to your team</label><textarea id="replyText" rows="3" placeholder="Ask about timelines, files, anything…"></textarea><p class="err"></p></div><button class="btn" type="submit">Send message</button></form>'+
  '<div style="margin-top:26px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn ghost small" href="pricing.html#quote">New brief</a><a class="btn ghost small" href="contact.html">Contact studio</a></div></div></div>';
  $$("[data-pay]",box).forEach(b=>b.onclick=()=>{
    const inv=u.invoices.find(i=>i.id===b.dataset.pay); inv.status="Paid"; saveUser(u);
    toast("Payment confirmed",inv.id+" · "+money(inv.amount)+" — receipt sent to "+u.email+".");
    setTimeout(bindDashboard,900);
  });
  $("#replyForm").addEventListener("submit",e=>{
    e.preventDefault(); const t=$("#replyText");
    if(t.value.trim().length<3){fieldErr(t,"Write a short message first.");return;}
    u.messages.unshift({from:"You",when:"Just now",text:t.value.trim()}); saveUser(u);
    toast("Message sent","Your team typically replies within a few hours on business days.");
    setTimeout(bindDashboard,700);
  });
}

/* ---------- faq / misc ---------- */
function bindFaq(){
  $$(".faq-item").forEach(item=>{
    const q=item.querySelector(".faq-q"),a=item.querySelector(".faq-a");
    q.onclick=()=>{const open=item.classList.toggle("open");a.style.maxHeight=open?a.scrollHeight+"px":"0";};
  });
}
function bindNav(){
  const burger=$("#burger"),nav=$("#mainNav");
  if(burger&&nav)burger.onclick=()=>nav.classList.toggle("open");
  const page=location.pathname.split("/").pop()||"index.html";
  $$("#mainNav a").forEach(a=>{if(a.getAttribute("href")===page)a.classList.add("active");});
  const y=$("#year"); if(y)y.textContent=new Date().getFullYear();
  // animated counters
  $$("[data-count]").forEach(el=>{
    const target=+el.dataset.count; let n=0; const step=Math.max(1,Math.round(target/50));
    const iv=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(iv);}el.textContent=n+(el.dataset.suffix||"");},28);
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  bindTheme();bindAuthNav();bindNav();bindSignup();bindLogin();bindForgot();
  bindContact();bindNewsletter();bindWork();bindFeatured();bindCaseDetail();
  bindInsights();bindQuote();bindDashboard();bindFaq();
});
})();
