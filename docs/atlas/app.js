(() => {
  const KEY = "atlas-os-prototype-v1";
  const seed = {
    cases: [
      {id:"AT-001",title:"Platform accountability review",status:"Active",description:"A public-interest review of platform governance, transparency and documented policy claims.",updated:"07 Dec 2026",items:4},
      {id:"AT-002",title:"Digital safety policy mapping",status:"In review",description:"A comparative review of published safety commitments, reporting processes and oversight.",updated:"06 Dec 2026",items:4}
    ],
    evidence: [
      {id:"EV-001",title:"Published transparency statement",caseId:"AT-001",status:"corroborated",confidence:"High",date:"07 Dec 2026",detail:"Public organisational statement recorded for comparison."},
      {id:"EV-002",title:"Policy revision history",caseId:"AT-001",status:"observed",confidence:"Medium",date:"07 Dec 2026",detail:"A documented revision record; context requires further review."},
      {id:"EV-003",title:"External oversight summary",caseId:"AT-001",status:"unverified",confidence:"Low",date:"06 Dec 2026",detail:"A secondary summary awaiting independent confirmation."},
      {id:"EV-004",title:"Reporting pathway assessment",caseId:"AT-002",status:"corroborated",confidence:"High",date:"06 Dec 2026",detail:"A high-level comparison of public reporting guidance."},
      {id:"EV-005",title:"Published safety principles",caseId:"AT-002",status:"observed",confidence:"Medium",date:"05 Dec 2026",detail:"Public policy wording captured as an observation."},
      {id:"EV-006",title:"Independent policy commentary",caseId:"AT-002",status:"interpretation",confidence:"Not rated",date:"05 Dec 2026",detail:"Analytical interpretation; not a primary source."}
    ],
    notes: [
      {id:"NT-001",title:"Attribution and corroboration standard",text:"Treat technical overlap as a lead, not proof of common ownership. Record the observation, competing explanations and what would falsify the interpretation.",tag:"METHODOLOGY",date:"07 Dec 2026"},
      {id:"NT-002",title:"Publication boundary",text:"Public outputs should prioritise aggregate findings, provenance and limitations. Exclude personal information and navigable routes to harmful material.",tag:"EDITORIAL",date:"06 Dec 2026"},
      {id:"NT-003",title:"Evidence confidence rubric",text:"Confidence describes support for a specific claim, not the credibility or character of a person or organisation.",tag:"VERIFICATION",date:"05 Dec 2026"}
    ],
    activity: [
      {title:"Workspace prototype initialised",detail:"Atlas OS local environment",time:"07 Dec 2026 · 21:00"},
      {title:"Evidence classification reviewed",detail:"Research methodology",time:"07 Dec 2026 · 18:40"},
      {title:"Case AT-002 updated",detail:"Digital safety policy mapping",time:"06 Dec 2026 · 16:15"},
      {title:"Research note added",detail:"Publication boundary",time:"06 Dec 2026 · 14:05"}
    ],
    audit: []
  };
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || structuredClone(seed); } catch { state = structuredClone(seed); }
  const $ = (s,root=document) => root.querySelector(s);
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  const log = (title, detail) => { state.audit.unshift({title,detail,time:new Date().toLocaleString()}); state.audit=state.audit.slice(0,100); state.activity.unshift({title,detail,time:new Date().toLocaleString()}); state.activity=state.activity.slice(0,12); persist(); };
  const statusClass = s => s==="Active"?"status-active":s==="In review"?"status-review":"status-planned";
  const caseName = id => state.cases.find(c=>c.id===id)?.title || "Unassigned";
  function renderOverview(){
    $("#metricCases").textContent=String(state.cases.length).padStart(2,"0");
    $("#metricEvidence").textContent=String(state.evidence.length).padStart(2,"0");
    $("#metricTasks").textContent=String(state.evidence.filter(e=>e.status==="unverified"||e.status==="observed").length).padStart(2,"0");
    $("#overviewCases").innerHTML=state.cases.slice(0,4).map(c=>`<div class="case-row"><div class="case-symbol">▤</div><div class="case-info"><b>${escapeHtml(c.title)}</b><small>${escapeHtml(c.id)} · Updated ${escapeHtml(c.updated)}</small></div><span class="case-status ${statusClass(c.status)}">${escapeHtml(c.status.toUpperCase())}</span></div>`).join("")||'<div class="empty-state">No cases created yet.</div>';
    $("#activityList").innerHTML=state.activity.slice(0,5).map(a=>`<div class="activity-item"><span class="activity-marker"></span><div><b>${escapeHtml(a.title)}</b><small>${escapeHtml(a.detail)} · ${escapeHtml(a.time)}</small></div></div>`).join("");
  }
  function renderCases(){
    const q=($("#caseSearch")?.value||"").toLowerCase();
    const rows=state.cases.filter(c=>(c.title+" "+c.id+" "+c.description).toLowerCase().includes(q));
    $("#caseGrid").innerHTML=rows.map(c=>`<article class="case-card"><div class="case-card-top"><span class="case-id">${escapeHtml(c.id)}</span><span class="case-status ${statusClass(c.status)}">${escapeHtml(c.status.toUpperCase())}</span></div><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.description)}</p><div class="case-card-bottom"><span>${state.evidence.filter(e=>e.caseId===c.id).length} evidence records</span><span>Updated ${escapeHtml(c.updated)}</span></div></article>`).join("")||'<div class="empty-state">No matching cases.</div>';
  }
  function renderEvidence(){
    const q=($("#evidenceSearch")?.value||"").toLowerCase(),f=$("#evidenceFilter")?.value||"all";
    const rows=state.evidence.filter(e=>(f==="all"||e.status===f)&&(e.title+" "+e.id+" "+caseName(e.caseId)).toLowerCase().includes(q));
    $("#evidenceRows").innerHTML=rows.map(e=>`<tr><td><b>${escapeHtml(e.title)}</b><small>${escapeHtml(e.id)}</small></td><td>${escapeHtml(caseName(e.caseId))}</td><td><span class="status-label ${escapeHtml(e.status)}">${escapeHtml(e.status.toUpperCase())}</span></td><td>${escapeHtml(e.confidence)}</td><td>${escapeHtml(e.date)}</td></tr>`).join("")||'<tr><td colspan="5" class="empty-state">No records match your search.</td></tr>';
  }
  function renderNotes(){ $("#notesList").innerHTML=state.notes.map(n=>`<div class="note-row"><span class="note-meta">${escapeHtml(n.id)} · ${escapeHtml(n.tag)} · ${escapeHtml(n.date)}</span><b>${escapeHtml(n.title)}</b><p>${escapeHtml(n.text)}</p></div>`).join("")||'<div class="empty-state">No notes yet.</div>'; }
  function renderTimeline(){
    const items=[...state.activity].map(a=>({title:a.title,detail:a.detail,time:a.time})).concat(state.cases.map(c=>({title:"Case created: "+c.title,detail:c.id,time:c.updated}))).slice(0,18);
    $("#timelineList").innerHTML=items.map(a=>`<div class="timeline-entry"><span class="timeline-dot"></span><div><b>${escapeHtml(a.title)}</b><p>${escapeHtml(a.detail)}</p><time>${escapeHtml(a.time)}</time></div></div>`).join("");
  }
  function renderAudit(){ $("#auditRows").innerHTML=state.audit.map(a=>`<tr><td>${escapeHtml(a.title)}</td><td>${escapeHtml(a.detail)}</td><td>${escapeHtml(a.time)}</td></tr>`).join("")||'<tr><td colspan="3" class="empty-state">No local changes recorded yet.</td></tr>'; }
  function render(){renderOverview();renderCases();renderEvidence();renderNotes();renderTimeline();renderAudit();}
  const names={overview:"Command centre",cases:"Case operations",evidence:"Evidence ledger",research:"Research desk",timeline:"Timeline",team:"People & roles",audit:"Audit trail",settings:"System settings"};
  function show(view){if(!names[view])return;document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#crumbCurrent").textContent=names[view];$("#sidebar").classList.remove("open");history.replaceState(null,"","#"+view);render();}
  document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));
  document.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>openForm(b.dataset.action)));
  $("#caseSearch").addEventListener("input",renderCases);$("#evidenceSearch").addEventListener("input",renderEvidence);$("#evidenceFilter").addEventListener("change",renderEvidence);
  $("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
  $("#dismissBanner").addEventListener("click",()=>$(".prototype-banner").remove());
  $("#helpButton").addEventListener("click",()=>$("#aboutDialog").showModal());
  $("#closeAbout").addEventListener("click",()=>$("#aboutDialog").close());$("#aboutOk").addEventListener("click",()=>$("#aboutDialog").close());
  function field(label,name,placeholder,type="text",required=true){return `<div class="field"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" type="${type}" placeholder="${placeholder}" ${required?"required":""} maxlength="180"></div>`;}
  function textarea(label,name,placeholder){return `<div class="field"><label for="f-${name}">${label}</label><textarea id="f-${name}" name="${name}" placeholder="${placeholder}" required maxlength="1000"></textarea></div>`;}
  function selectField(label,name,options){return `<div class="field"><label for="f-${name}">${label}</label><select id="f-${name}" name="${name}">${options.map(o=>`<option value="${o}">${o}</option>`).join("")}</select></div>`;}
  function openForm(kind){
    const fields=$("#modalFields");let title="",html="";
    if(kind==="new-case"){title="Create case";html=field("CASE TITLE","title","A concise project title")+textarea("PURPOSE & SCOPE","description","Describe the bounded research question…")+selectField("STATUS","status",["Active","In review","Planned"]);}
    if(kind==="new-evidence"){title="Add evidence record";html=field("RECORD TITLE","title","Name the public record")+selectField("CASE","caseId",state.cases.map(c=>c.id))+selectField("CLASSIFICATION","status",["observed","corroborated","unverified","interpretation"])+selectField("CONFIDENCE","confidence",["High","Medium","Low","Not rated"])+textarea("OBSERVATION / LIMITATION","detail","Describe what the record supports and what it does not…");}
    if(kind==="new-note"){title="Create research note";html=field("NOTE TITLE","title","A specific research question or finding")+selectField("NOTE TYPE","tag",["METHODOLOGY","VERIFICATION","EDITORIAL","ANALYSIS"])+textarea("NOTE CONTENT","text","Separate observation, interpretation and uncertainty…");}
    $("#modalTitle").textContent=title;$("#modalEyebrow").textContent="ATLAS / NEW ENTRY";fields.innerHTML=html;$("#recordForm").dataset.kind=kind;$("#recordDialog").showModal();
  }
  $("#recordForm").addEventListener("submit",e=>{e.preventDefault();const kind=e.currentTarget.dataset.kind;const data=Object.fromEntries(new FormData(e.currentTarget).entries());const date=new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"});
    if(kind==="new-case"){const id="AT-"+String(Math.max(0,...state.cases.map(c=>Number(c.id.split("-")[1])||0))+1).padStart(3,"0");state.cases.unshift({id,title:data.title,status:data.status,description:data.description,updated:date,items:0});log("Case created",id+" · "+data.title);}
    if(kind==="new-evidence"){const id="EV-"+String(Math.max(0,...state.evidence.map(c=>Number(c.id.split("-")[1])||0))+1).padStart(3,"0");state.evidence.unshift({id,title:data.title,caseId:data.caseId,status:data.status,confidence:data.confidence,date,detail:data.detail});log("Evidence record added",id+" · "+data.title);}
    if(kind==="new-note"){const id="NT-"+String(Math.max(0,...state.notes.map(c=>Number(c.id.split("-")[1])||0))+1).padStart(3,"0");state.notes.unshift({id,title:data.title,tag:data.tag,text:data.text,date});log("Research note created",id+" · "+data.title);}
    persist();$("#recordDialog").close();e.currentTarget.reset();render();
  });
  function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}
  $("#exportData").addEventListener("click",()=>download("atlas-workspace-demo.json",JSON.stringify(state,null,2),"application/json"));
  $("#exportAudit").addEventListener("click",()=>download("atlas-local-audit.csv",["event,detail,time",...state.audit.map(a=>[a.title,a.detail,a.time].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(","))].join("\n"),"text/csv"));
  $("#resetData").addEventListener("click",()=>{if(confirm("Restore the starter demo records? This replaces local prototype changes.")){state=structuredClone(seed);persist();render();}});
  render();const initial=location.hash.slice(1);if(names[initial])show(initial);
})();