// Firebase Web App configuration — CETSC Evaluation (existing project)
const firebaseConfig = {
  apiKey: "AIzaSyCKtyfaT4FLtW-SubxbE9YhaRGesaiLKuk",
  authDomain: "cetsc-evaluation.firebaseapp.com",
  projectId: "cetsc-evaluation",
  storageBucket: "cetsc-evaluation.firebasestorage.app",
  messagingSenderId: "33391138922",
  appId: "1:33391138922:web:174b23013df73e579dd213"
};
firebase.initializeApp(firebaseConfig);
const auth=firebase.auth(),db=firebase.firestore(),TS=()=>firebase.firestore.FieldValue.serverTimestamp();
const POSITIONS=["President","Vice President for Internal Affairs","Vice President for External Affairs","Executive Secretary","Secretary of Finance","Secretary of Operations and Logistics","Deputy Secretary","Deputy Secretary","Finance Officer","Finance Officer","Auditor","Auditor","Business Manager","Business Manager","Public Information Officer","Head of Creatives","Creatives Officer","Creatives Officer","Creatives Officer","Sergeant At Arms","Sergeant At Arms","Head Governor","Automotive Governor","Civil Governor","Computer Governor","Drafting Governor","Electrical Governor","Electronics Governor","Food Governor","Mechanical Governor","Mechatronics Governor","Junior Consultant","Senior Consultant","CDRRM Directress","CDRRM Member","CDRRM Member"];
const CRITERIA=[["Responsibility and Accountability","Takes responsibility for assigned tasks and fulfills commitments."],["Participation and Attendance","Actively participates and attends required activities."],["Initiative and Proactiveness","Takes action without always waiting for instructions."],["Cooperation and Teamwork","Works harmoniously and supports fellow officers."],["Communication and Coordination","Communicates clearly and coordinates effectively."],["Quality of Work and Task Performance","Delivers assigned responsibilities accurately and effectively."],["Time Management and Punctuality","Completes tasks on time and observes schedules."],["Adaptability and Problem-Solving","Responds appropriately to unexpected challenges."],["Professionalism and Discipline","Demonstrates proper conduct, respect, and discipline."],["Contribution to the Success of the Event","Makes meaningful contributions to achieving event objectives."]];
const DESC=["","Very Poor","Poor","Needs Improvement","Below Satisfactory","Satisfactory","Above Satisfactory","Good","Very Good","Excellent","Outstanding"];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// calculations: full precision internally, round ONLY for display
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const fmt=n=>n==null?"—":n.toFixed(3);
const fmtOf=n=>n==null?"—":n.toFixed(3)+" / 10.000";
const indAvg=r=>{const v=CRITERIA.map((_,i)=>r["c"+(i+1)]);return v.every(x=>Number.isInteger(x)&&x>=1&&x<=10)?mean(v):null};
const dt=t=>t?.toDate?t.toDate():t?new Date(t):null;
const dstr=t=>{const d=dt(t);return d?d.toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}):"—"};
const isOpen=e=>{const n=new Date(),o=dt(e.opensAt),c=dt(e.deadline);return["published","ongoing"].includes(e.status)&&(!o||n>=o)&&(!c||n<=c)};
function toast(m,err){let t=$("#toasts");if(!t){t=document.createElement("div");t.id="toasts";document.body.append(t)}const d=document.createElement("div");d.className="toast"+(err?" err":"");d.textContent=m;t.append(d);setTimeout(()=>d.remove(),4200)}
addEventListener("offline",()=>toast("You are offline. Changes will not be saved.",1));addEventListener("online",()=>toast("Back online."));
function animateBars(){requestAnimationFrame(()=>$$(".bar i[data-w]").forEach(b=>b.style.width=b.dataset.w+"%"))}
function countUp(el,to,dec=0){const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/800);el.textContent=(to*p).toFixed(dec);if(p<1)requestAnimationFrame(f)})(t0)}
function modal(html){const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="card">${html}</div>`;m.onclick=e=>{if(e.target===m)m.remove()};document.body.append(m);return m}
async function audit(p,action,detail){try{await db.collection("auditLogs").add({actorUid:p.uid,actor:p.fullName,action,detail,at:TS()})}catch(e){}}
function guard(need){return new Promise(res=>auth.onAuthStateChanged(async u=>{
 if(!u)return location.href="login.html";
 const s=await db.collection("users").doc(u.uid).get();
 if(!s.exists||s.data().status!=="approved"){await auth.signOut();return location.href="login.html?s="+(s.exists?s.data().status:"none")}
 const p={uid:u.uid,...s.data()};if(need==="president"&&p.role!=="president")return location.href="dashboard.html";res(p)}))}
function shell(p,active,title){
 const pres=p.role==="president";
 const nav=[["dashboard.html","Dashboard","▦"],["events.html",pres?"Events":"Events","◈"],["evaluation.html",pres?"Evaluation Monitoring":"My Evaluations","✔"]];
 document.body.innerHTML=`<div class="shell" id="sh"><aside class="side"><div class="brand"><img src="assets/logo.png" alt="CETSC"><span class="lbl">CET Student Council</span></div>
 ${nav.map(n=>`<a href="${n[0]}" class="${n[0]===active?"on":""}"><span>${n[2]}</span><span class="lbl">${n[1]}</span></a>`).join("")}
 <span class="sp"></span><button class="nav" id="col"><span>⇔</span><span class="lbl">Collapse</span></button><button class="nav" id="out"><span>⏻</span><span class="lbl">Logout</span></button></aside>
 <main><div class="top"><div><button class="btn ghost sm burger" id="bg" aria-label="Menu">☰</button><h1>${title}</h1><p class="muted">${esc(p.fullName)} · ${esc(p.position)}${pres?" · Super Admin":""}</p></div></div><div id="view"><div class="sk"></div></div></main></div>`;
 $("#col").onclick=()=>$("#sh").classList.toggle("min");$("#bg").onclick=()=>$("#sh").classList.toggle("open");
 $("#out").onclick=async()=>{await auth.signOut();location.href="login.html"};return $("#view")}
