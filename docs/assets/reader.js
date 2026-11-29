(() => {
  const KEY = "elarumi-reader-v1";
  const safePath = (value) => {
    try {
      const url = new URL(value, window.location.origin);
      return url.origin === window.location.origin ? url.pathname + url.search + url.hash : null;
    } catch (_) { return null; }
  };
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "{}");
      return { saved:Array.isArray(value.saved)?value.saved:[], read:Array.isArray(value.read)?value.read:[], progress:value.progress && typeof value.progress==="object"?value.progress:{} };
    } catch (_) { return {saved:[],read:[],progress:{}}; }
  };
  const write = (value) => { try { localStorage.setItem(KEY,JSON.stringify(value)); } catch (_) {} };
  const title = document.querySelector(".article-mast h1")?.textContent.trim() || document.title;
  const path = safePath(window.location.pathname);
  const isPrivate = /\/(admin|account|apply|feedback|newsletter)(\/|$)/.test(window.location.pathname);
  const isDashboard = Boolean(document.querySelector("[data-reader-dashboard]"));
  const pageRecord = () => ({title, url:path, updated:new Date().toISOString()});

  if (!isPrivate && !isDashboard && path && document.querySelector(".article-content")) {
    const mast = document.querySelector(".article-mast");
    if (mast) {
      const actions = document.createElement("div");
      actions.className = "reader-page-actions";
      const save = document.createElement("button");
      save.type = "button";
      const mark = document.createElement("button");
      mark.type = "button";
      const refresh = () => {
        const state = read();
        save.textContent = state.saved.some(item=>item.url===path) ? "Remove from reading list" : "Save to reading list";
        mark.textContent = state.read.some(item=>item.url===path) ? "Marked as read ✓" : "Mark as read";
      };
      save.addEventListener("click",() => {
        const state=read(), exists=state.saved.some(item=>item.url===path);
        state.saved=exists?state.saved.filter(item=>item.url!==path):[pageRecord(),...state.saved.filter(item=>item.url!==path)].slice(0,100);
        write(state); refresh();
      });
      mark.addEventListener("click",() => {
        const state=read();
        state.read=[pageRecord(),...state.read.filter(item=>item.url!==path)].slice(0,200);
        state.progress[path]={percent:100,title,updated:new Date().toISOString()}; write(state); refresh();
      });
      actions.append(save,mark);
      mast.append(actions);
      refresh();
      const progress=document.createElement("div");
      progress.className="reader-progress-track";
      progress.setAttribute("role","progressbar");
      progress.setAttribute("aria-label","Reading progress");
      progress.setAttribute("aria-valuemin","0");
      progress.setAttribute("aria-valuemax","100");
      const fill=document.createElement("span");
      progress.append(fill);
      mast.append(progress);
      let scheduled=false;
      const updateProgress=()=>{
        if(scheduled)return;
        scheduled=true;
        window.requestAnimationFrame(()=>{
          scheduled=false;
          const max=document.documentElement.scrollHeight-window.innerHeight;
          const percent=max>0?Math.min(100,Math.max(0,Math.round(window.scrollY/max*100))):100;
          fill.style.width=percent+"%";
          progress.setAttribute("aria-valuenow",String(percent));
          const state=read(); state.progress[path]={percent,title,updated:new Date().toISOString()}; write(state);
        });
      };
      window.addEventListener("scroll",updateProgress,{passive:true});
      updateProgress();
    }
  }

  if (isDashboard) {
    const root=document.querySelector("[data-reader-dashboard]");
    const summary=root.querySelector("[data-reader-summary]");
    const savedNode=root.querySelector("[data-reader-saved]");
    const readNode=root.querySelector("[data-reader-read]");\n    const progressNode=root.querySelector("[data-reader-progress]");
    const card=(item,kind)=>{
      const article=document.createElement("article"); article.className="reader-item";
      const link=document.createElement("a"); link.href=safePath(item.url)||"#"; link.textContent=item.title||item.url;
      const meta=document.createElement("p"); meta.textContent=kind==="read"?"Marked as read":"Saved for later";
      article.append(link,meta);
      const remove=document.createElement("button"); remove.type="button"; remove.textContent=kind==="saved"?"Remove":"Remove from history";
      remove.addEventListener("click",()=>{const state=read();state[kind]=state[kind].filter(x=>x.url!==item.url);write(state);render();});
      article.append(remove);
      return article;
    };
    const render=()=>{
      const state=read();
      savedNode.replaceChildren(); readNode.replaceChildren();
      summary.textContent=state.saved.length+" saved page(s) · "+state.read.length+" page(s) marked as read · stored only on this device.";
      if(!state.saved.length){const p=document.createElement("p");p.textContent="Nothing saved yet. Use “Save to reading list” on a public page.";savedNode.append(p);}
      else state.saved.forEach(item=>savedNode.append(card(item,"saved")));
      if(!state.read.length){const p=document.createElement("p");p.textContent="No pages marked as read yet.";readNode.append(p);}
      else state.read.forEach(item=>readNode.append(card(item,"read")));\n      if(progressNode){\n        const entries=Object.entries(state.progress).sort((a,b)=>(b[1]?.updated||"").localeCompare(a[1]?.updated||""));\n        if(!entries.length){const p=document.createElement("p");p.textContent="Reading progress will appear here as you browse public pages.";progressNode.append(p);}\n        entries.forEach(([url,item])=>{const box=document.createElement("article");box.className="reader-item";const link=document.createElement("a");link.href=safePath(url)||"#";link.textContent=typeof item==="object"&&item.title?item.title:url;const percent=typeof item==="number"?item:(item?.percent||0);const label=document.createElement("p");label.textContent=percent+"% viewed";const track=document.createElement("div");track.className="reader-progress-track";const fill=document.createElement("span");fill.style.width=Math.max(0,Math.min(100,percent))+"%";track.append(fill);box.append(link,label,track);progressNode.append(box);});\n      }
    };
    root.querySelector("[data-reader-clear]").addEventListener("click",()=>{
      if(!window.confirm("Clear the saved pages and reading history stored in this browser?"))return;
      try{localStorage.removeItem(KEY);}catch(_){} render();
    });
    root.querySelector("[data-reader-export]").addEventListener("click",()=>{
      const blob=new Blob([JSON.stringify(read(),null,2)],{type:"application/json"});
      const url=URL.createObjectURL(blob);
      const a=document.createElement("a");a.href=url;a.download="elarumi-reading-list.json";a.click();
      URL.revokeObjectURL(url);
    });
    render();
  }
})();