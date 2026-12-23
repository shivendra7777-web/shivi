const PYODIDE_URL = "pyodide/pyodide.js";                       // bundled locally: works offline
const PYODIDE_INDEX = new URL("pyodide/", document.baseURI).href;
const MERMAID_URL = "vendor/mermaid.min.js";                    // bundled locally
const $ = (s, r = document) => r.querySelector(s);
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } },
};
const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

const chapters = window.CHAPTERS.slice().sort((a, b) => a.id - b.id);
let current = store.get("current", chapters[0]?.id ?? 1);
let completed = store.get("completed", []);
const posStore = store.get("pos", {});

/* ---------- Reader preferences (size, page colour, font) ---------- */
const prefs = {
  fs: store.get("fs", 18),
  theme: store.get("theme", store.get("dark", false) ? "night" : "paper"),
  font: store.get("font", "serif"),
};
const THEME_COLOR = { paper: "#f7f3ea", sepia: "#efe2c4", night: "#121417" };
function applyPrefs() {
  document.documentElement.style.setProperty("--fs", prefs.fs + "px");
  Object.keys(THEME_COLOR).forEach(t => document.body.classList.toggle("theme-" + t, prefs.theme === t));
  ["serif","sans","inter","atkinson","lexend"].forEach(f => document.body.classList.toggle("font-" + f, prefs.font === f));
  document.querySelectorAll("[data-theme]").forEach(b => b.classList.toggle("on", b.dataset.theme === prefs.theme));
  document.querySelectorAll("[data-font]").forEach(b => b.classList.toggle("on", b.dataset.font === prefs.font));
  $('meta[name="theme-color"]').content = THEME_COLOR[prefs.theme];
  ["fs", "theme", "font"].forEach(k => store.set(k, prefs[k]));
}

/* ---------- Python runtime (Pyodide, loaded lazily, from local files) ---------- */
/* Each run behaves like a fresh `python file.py`: its own __main__ module (so pickle and
   `if __name__ == "__main__"` work), and modules/paths the code created are cleaned up afterwards. */
const PY_HELPERS = String.raw`
import sys, os, types, importlib
_pzh = {"main": sys.modules["__main__"]}
def _pzh_begin():
    _pzh["mods"] = set(sys.modules)
    _pzh["path"] = list(sys.path)
    _pzh["cwd"] = os.getcwd()
    m = types.ModuleType("__main__")
    sys.modules["__main__"] = m
    return m.__dict__
def _pzh_user_module(mod):
    f = getattr(mod, "__file__", None)
    if f:
        return not f.startswith("/lib/")
    paths = list(getattr(mod, "__path__", []) or [])
    return bool(paths) and any(not str(p).startswith("/lib/") for p in paths)
def _pzh_end():
    sys.modules["__main__"] = _pzh["main"]
    for n in set(sys.modules) - _pzh["mods"]:
        try:
            if _pzh_user_module(sys.modules[n]):
                del sys.modules[n]
        except Exception:
            pass
    sys.path[:] = _pzh["path"]
    try:
        os.chdir(_pzh["cwd"])
    except OSError:
        pass
    importlib.invalidate_caches()
`;

let pyodidePromise = null;
function setStatus(t) { $("#runtimeStatus").textContent = "Py: " + t; }

function loadPython() {
  if (pyodidePromise) return pyodidePromise;
  setStatus("loading…");
  pyodidePromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = PYODIDE_URL;
    s.onload = async () => {
      try {
        const py = await loadPyodide({ indexURL: PYODIDE_INDEX });
        py.setStdin({ stdin: () => { const v = window.prompt("input() requested:"); return v === null ? "" : v; } });
        await py.runPythonAsync('import warnings\nwarnings.filterwarnings("ignore", message=r"(?s)\\s*Pyarrow will become")');
        await py.runPythonAsync(PY_HELPERS);
        setStatus("ready");
        resolve(py);
      } catch (e) { setStatus("failed"); pyodidePromise = null; reject(e); }
    };
    s.onerror = () => { setStatus("failed"); pyodidePromise = null; reject(new Error("Could not load the Python runtime files (pyodide/). Reload the app once while online.")); };
    document.head.appendChild(s);
  });
  return pyodidePromise;
}

/* Bundled packages (numpy, pandas, pendulum, pytz, dateutil, ...) load from the imports automatically.
   Other pure-Python PyPI packages are installed on demand with micropip (needs internet the first time). */
const PIP_NAMES = { yaml: "pyyaml", dateutil: "python-dateutil", bs4: "beautifulsoup4", PIL: "pillow", sklearn: "scikit-learn", cv2: "opencv-python" };
async function installMissing(py, moduleName, outEl) {
  const pipName = PIP_NAMES[moduleName] || moduleName;
  outEl.textContent = `Installing "${pipName}" (first time only, needs internet)…`;
  await py.loadPackage("micropip");
  const micropip = py.pyimport("micropip");
  await micropip.install(pipName);
}

async function runCode(code, outEl, btn) {
  outEl.classList.remove("error");
  outEl.textContent = "Running…";
  if (btn) btn.disabled = true;
  try {
    const py = await loadPython();
    let out = "";
    py.setStdout({ batched: t => { out += t + "\n"; } });
    py.setStderr({ batched: t => { out += t + "\n"; } });
    try { await py.loadPackagesFromImports(code); } catch { /* fall through; the run reports the import error */ }
    // Fresh __main__ per run so earlier runs don't leak state.
    const callHelper = n => { const f = py.globals.get(n); try { return f(); } finally { f.destroy(); } };
    const ns = callHelper("_pzh_begin");
    const installed = new Set();
    try {
      for (;;) {
        try {
          await py.runPythonAsync(code, { globals: ns });
          outEl.textContent = out || "(no output)";
          break;
        } catch (e) {
          const m = /ModuleNotFoundError: No module named '([\w]+)/.exec(String(e.message || e));
          if (!m || installed.has(m[1]) || installed.size >= 5) throw e;
          installed.add(m[1]);
          try { await installMissing(py, m[1], outEl); }
          catch {
            throw new Error(`ModuleNotFoundError: No module named '${m[1]}'\n\nThis package is not bundled and could not be installed (offline, or it contains native code). Bundled: numpy, pandas, pendulum, pytz, dateutil, PyYAML, requests, rich, beautifulsoup4, sympy, regex, attrs, sqlite3 and the whole standard library. Pure-Python PyPI packages can be installed while online. tkinter, subprocess and sockets do not work in the browser.`);
          }
          out = "";
        }
      }
    } catch (e) {
      const msg = String(e.message || e).split("\n").filter(l => !/pyodide|_pyodide|<exec>/.test(l) || /Error/.test(l));
      outEl.textContent = out + msg.join("\n");
      outEl.classList.add("error");
    } finally { ns.destroy(); try { callHelper("_pzh_end"); } catch { /* ignore */ } }
  } catch (e) {
    outEl.textContent = e.message;
    outEl.classList.add("error");
  } finally { if (btn) btn.disabled = false; }
}

/* ---------- Diagrams (Mermaid, bundled locally, loaded lazily) ---------- */
let mermaidPromise = null;
function loadMermaid() {
  if (mermaidPromise) return mermaidPromise;
  mermaidPromise = new Promise((resolve, reject) => {
    if (window.mermaid) return resolve(window.mermaid);
    const s = document.createElement("script");
    s.src = MERMAID_URL;
    s.onload = () => resolve(window.mermaid);
    s.onerror = () => { mermaidPromise = null; reject(new Error("mermaid missing")); };
    document.head.appendChild(s);
  });
  return mermaidPromise;
}

let diagramSeq = 0;
/* ---------- Mobile code editing: key bar, auto-indent, keyboard-aware layout ---------- */
const KEYS = [["⇥", "    "], ["(", "()", 1], [")", ")"], ["[", "[]", 1], ["]", "]"], ["{", "{}", 1], ["}", "}"], [":", ":"],
  ['"', '""', 1], ["'", "''", 1], ["=", "="], ["#", "#"], ["_", "_"], [".", "."], [",", ","], ["+", "+"], ["-", "-"],
  ["*", "*"], ["/", "/"], ["%", "%"], ["<", "<"], [">", ">"], ["!", "!"], ["\\", "\\"], ["|", "|"], ["&", "&"], ["▶ Run", "run"]];
$("#keybar").innerHTML = KEYS.map((k, i) => `<button type="button" data-k="${i}"${k[1] === "run" ? ' class="run"' : ""}>${esc(k[0])}</button>`).join("");

let lastEditor = null;
function insertText(ta, text, back) {
  ta.focus();
  let ok = false;
  try { ok = document.execCommand("insertText", false, text); } catch { /* fall back below */ }
  if (!ok) { const s = ta.selectionStart; ta.setRangeText(text, s, ta.selectionEnd, "end"); }
  if (back) ta.selectionStart = ta.selectionEnd = ta.selectionStart - back;
}
function runEditor(ta) {
  const out = $(`#${ta.id}-out`);
  ta.blur();
  runCode(ta.value, out, $(`[data-run="${ta.id}"]`));
  out.scrollIntoView({ block: "center" });
}
// Keep the editor focused (and the keyboard open) when a key-bar button is pressed.
$("#keybar").addEventListener("mousedown", e => e.preventDefault());
$("#keybar").addEventListener("click", e => {
  const b = e.target.closest("[data-k]");
  if (!b || !lastEditor) return;
  const [, text, back] = KEYS[+b.dataset.k];
  if (text === "run") runEditor(lastEditor); else insertText(lastEditor, text, back);
});
document.addEventListener("focusin", e => {
  if (!e.target.classList?.contains("editor")) return;
  lastEditor = e.target;
  document.body.classList.add("kb-open");
  setTimeout(() => e.target.scrollIntoView({ block: "center", behavior: "smooth" }), 350);
});
document.addEventListener("focusout", e => {
  if (!e.target.classList?.contains("editor")) return;
  setTimeout(() => { if (!document.activeElement?.classList?.contains("editor")) document.body.classList.remove("kb-open"); }, 150);
});
// Enter keeps the current indentation and adds 4 spaces after a line that ends with ":".
document.addEventListener("beforeinput", e => {
  const ta = e.target;
  if (!ta.classList?.contains("editor")) return;
  if (!(e.inputType === "insertLineBreak" || (e.inputType === "insertText" && e.data === "\n"))) return;
  e.preventDefault();
  const v = ta.value, s = ta.selectionStart, line = v.slice(v.lastIndexOf("\n", s - 1) + 1, s);
  let ind = line.match(/^[ \t]*/)[0];
  if (/:\s*$/.test(line)) ind += "    ";
  insertText(ta, "\n" + ind);
});
// Lift the key bar above the on-screen keyboard when the browser overlays it instead of resizing the page.
if (window.visualViewport) {
  const vv = window.visualViewport;
  const upd = () => document.documentElement.style.setProperty("--kb", Math.max(0, window.innerHeight - vv.height - vv.offsetTop) + "px");
  vv.addEventListener("resize", upd); vv.addEventListener("scroll", upd);
}


/* ---------- App UI ---------- */
let xp=store.get("xp",0), saved=store.get("saved",[]), streak=store.get("streak",{d:"",n:0}), seen=store.get("seen",{}), xpKeys=store.get("xpKeys",[]);
let lang=store.get("lang","en");
const hx=(ch,k,i)=>lang==="hi"&&window.HIX?.[ch.id]?.[k]?.[i];
const tr=(ch,ti)=>{ const box=document.createElement("div"); const html=ch.topics[ti].theory.replace(/<p>((?:(?!<\/p>)[\s\S])*?)((?:<pre>[\s\S]*?<\/pre>)+)([\s\S]*?)<\/p>/g,"<p>$1</p>$2<p>$3</p>"); box.innerHTML=html; const h=lang==="hi"&&window.HI[ch.id]; if(h)[...box.querySelectorAll("p,li")].filter(e=>!e.closest("table")).forEach((e,i)=>e.hi=h[ti]?.[i]); if(h)box.querySelectorAll("td").forEach(c=>{ const v=window.HIT[c.innerHTML.trim().replace(/&quot;/g,'"').replace(/\\/g,"&#92;")]; if(v)c.textContent=v; }); return box; };
const byId=id=>chapters.find(c=>c.id===+id);
function award(key,n){ if(xpKeys.includes(key))return; xpKeys.push(key); xp+=n; store.set("xpKeys",xpKeys); store.set("xp",xp); toast("+"+n+" XP"); }
function toast(t){ const e=$("#toast"); e.textContent=t; e.classList.add("show"); setTimeout(()=>e.classList.remove("show"),1200); }
function touchStreak(){ const day=o=>new Date(Date.now()-o*864e5).toDateString(); if(streak.d===day(0))return; streak={d:day(0),n:streak.d===day(1)?streak.n+1:1}; store.set("streak",streak); }

/* theory ko screen-size cards me todna */
function chunks(box){
  const split=s=>{ const out=[],open=x=>(x.match(/<(strong|em|code|b)>/g)||[]).length>(x.match(/<\/(strong|em|code|b)>/g)||[]).length; for(const t of s.split(/(?<=[.?!]) (?=[A-Z<])/)){ if(out.length&&open(out[out.length-1]))out[out.length-1]+=" "+t; else out.push(t); } return out; }; const out=[]; let buf="",len=0;
  const flush=()=>{ if(buf)out.push(buf); buf=""; len=0; };
  const add=(h,l)=>{ if(len&&len+l>430)flush(); buf+=h; len+=l; };
  [...box.children].forEach(el=>{
    if(el.tagName==="TABLE"){ flush(); const r=[...el.rows], head=r.shift().outerHTML;
      for(let i=0;i<r.length;i+=3) out.push(`<div class="scroll"><table>${head}${r.slice(i,i+3).map(x=>x.outerHTML).join("")}</table></div>`); }
    else if(el.tagName==="P") { const en=split(el.innerHTML), hi=el.hi&&split(el.hi); en.forEach((t,i)=>{ if(i===0&&len>250)flush(); const show=!hi?t:i<en.length-1?hi[i]||"":hi.slice(i).join(" "); add(`<p>${show}</p>`,t.replace(/<[^>]+>/g,"").length); }); }
    else { const l=el.textContent.length; if(el.hi)el.innerHTML=el.hi; else if(el.tagName==="OL"||el.tagName==="UL")[...el.children].forEach(li=>{ if(li.hi)li.innerHTML=li.hi; }); add(el.outerHTML,l); }
  });
  flush(); return out;
}
function cardsFor(ch){
  const c=[];
  ch.topics.forEach((t,ti)=>{
    chunks(tr(ch,ti)).forEach(h=>c.push({ti,tag:"Concept",h}));
    (t.diagrams||[]).forEach(d=>c.push({ti,tag:"Diagram",h:`<h3>${esc(d.title)}</h3><div class="mermaid-box" data-src="${encodeURIComponent(d.code)}">Loading…</div>`}));
    (t.examples||[]).forEach((x,ei)=>{ const id=`ex-${ti}-${ei}`; c.push({ti,tag:"Code",h:`<h3>${esc(x.title)}</h3><pre class="code" id="${id}-src">${esc(x.code)}</pre><button class="btn" data-run="${id}">▶ Run</button> <button class="btn alt" data-lab="${id}">Edit in Lab</button><pre class="output" id="${id}-out"></pre><div class="explain">${hx(ch,"x",ti+"-"+ei)||x.explanation||""}</div>`}); });
  });
  return c;
}
const editor=(id,code)=>`<textarea class="editor" id="${id}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off">${esc(code||"")}</textarea><button class="btn" data-run="${id}">▶ Run</button> <button class="btn alt" data-clear="${id}">Clear</button><pre class="output" id="${id}-out"></pre>`;
const pager=pages=>`<div class="pager" id="pager">${pages.map(p=>`<article class="page"><div class="card">${p}</div></article>`).join("")}</div><div class="deckbar"><button class="btn alt" data-step="-1">Back</button><span id="count"></span><button class="btn" data-step="1">Next</button></div>`;

const views={
  home(){ const next=byId(current)||chapters[0], pct=Math.round(completed.length/chapters.length*100);
    return `<div class="scroller"><div class="stats"><div><b>${[0,1].some(o=>streak.d===new Date(Date.now()-o*864e5).toDateString())?streak.n:0}</b>day streak</div><div><b>${xp}</b>XP</div><div><b>${pct}%</b>done</div></div>
    <button class="hero" data-go="learn/${next.id}"><small>Continue learning</small><strong>${esc(next.title)}</strong><span>Chapter ${next.id}, card ${(seen[next.id]||0)+1}</span></button>
    <input id="search" type="search" placeholder="Search chapters or topics">
    <ol class="path">${chapters.map(c=>`<li data-find="${esc((c.title+" "+c.topics.map(t=>t.title).join(" ")).toLowerCase())}"><button data-go="learn/${c.id}"><i class="${completed.includes(c.id)?"done":""}">${completed.includes(c.id)?"✓":c.id}</i><span>${esc(c.title)}<small>${c.topics.length} topics, ${(c.exercises||[]).length} exercises</small></span></button></li>`).join("")}</ol><small>Version 43</small></div>`; },
  learn(ch){ const cards=cardsFor(ch);
    return pager([...cards.map((c,i)=>`<div class="meta"><span>${c.tag}: ${esc(ch.topics[c.ti].title)}${lang==="hi"&&!window.HI[ch.id]?" (English only)":""}</span><button class="star" data-save="${ch.id}:${i}">${saved.includes(ch.id+":"+i)?"★":"☆"}</button></div>${c.h}`),
      `<div class="finish"><h2>You’ve finished the Chapter ${ch.id} cards 🎉</h2><p>Now lock it in with the exercises.</p><button class="btn" data-done="${ch.id}">${completed.includes(ch.id)?"Completed ✓":"Mark complete"}</button> <button class="btn alt" data-go="practice/${ch.id}">Start practice</button></div>`]); },
  practice(ch){ return pager((ch.exercises||[]).map((e,i)=>`<h3>${esc(e.title)}</h3>${hx(ch,"p",i)?e.problem.replace(/<p>[\s\S]*?<\/p>/,"<p>"+hx(ch,"p",i)+"</p>"):e.problem}${editor("exr-"+i,e.starter)} <button class="btn alt" data-show="hint-${i}">Hint</button> <button class="btn alt" data-show="sol-${i}">Solution</button><div class="hidden explain" id="hint-${i}">${hx(ch,"h",i)||e.hint||"Review the theory again."}</div><pre class="code hidden" id="sol-${i}">${esc(e.solution)}</pre><button class="btn alt" data-solved="${ch.id}-${i}">I solved it</button>`)); },
  lab(){ return `<div class="scroller">${editor("playground",store.get("draft",'print("Hello, Python!")'))}</div>`; },
  me(){ return `<div class="scroller">${saved.map(k=>{const [c,i]=k.split(":"),ch=byId(c),card=cardsFor(ch)[i];return `<button class="row" data-go="learn/${c}/${i}">★ ${esc(ch.topics[card.ti].title)}<small>Chapter ${c}, ${card.tag}</small></button>`;}).join("")||"<p>Tap ☆ on any card to save it here.</p>"}</div>`; }
};

let route=[];
async function drawDiagrams(){
  const boxes=[...document.querySelectorAll(".mermaid-box")]; if(!boxes.length)return;
  try{ const m=await loadMermaid(); m.initialize({startOnLoad:false,securityLevel:"strict",theme:prefs.theme==="night"?"dark":"default"});
    for(const b of boxes){ try{ b.innerHTML=(await m.render("m"+Math.random().toString(36).slice(2),decodeURIComponent(b.dataset.src))).svg; }catch{ b.innerHTML=`<pre class="code">${esc(decodeURIComponent(b.dataset.src))}</pre>`; } }
  }catch{ boxes.forEach(b=>b.textContent="The diagram couldn’t load."); }
}
function render(){
  route=(location.hash.slice(1)||"home").split("/"); const [v,id,at]=route;
  const name=views[v]?v:"home", ch=byId(id)||byId(current)||chapters[0];
  if(name==="learn"){ current=ch.id; store.set("current",current); touchStreak(); }
  $("#title").textContent={home:"Python Zero to Hero",learn:ch.title,practice:"Practice: "+ch.title,lab:"Code Lab",me:"Bookmarks"}[name];
  $("#aaBtn").hidden=name!=="home"; $("#readerPanel").hidden=true;
  $("#view").innerHTML=views[name](ch);
  document.querySelectorAll("nav [data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===name));
  const p=$("#pager");
  if(p){ const upd=()=>{ const i=Math.round(p.scrollLeft/p.clientWidth), n=p.children.length;
      $("#count").textContent=`${i+1} / ${n}`; $("#readProgress").style.width=(i+1)/n*100+"%";
      if(name==="learn"){ seen[ch.id]=i; store.set("seen",seen); if(i===n-1)award("read"+ch.id,20); } };
    p.scrollLeft=(at!==undefined?+at:name==="learn"?seen[ch.id]||0:0)*p.clientWidth; p.onscroll=upd; upd(); }
  else $("#readProgress").style.width="0";
  if(name==="learn")drawDiagrams();
}
function switchLang(){
  lang=lang==="hi"?"en":"hi"; store.set("lang",lang);
  const p=$("#pager"), x=p&&p.scrollLeft, typed=[...document.querySelectorAll("textarea.editor")].map(e=>[e.id,e.value]);
  history.replaceState(null,"","#"+route.slice(0,2).join("/")); render();
  typed.forEach(([id,v])=>$("#"+id).value=v); if(p)$("#pager").scrollLeft=x;
  $("#langSw").setAttribute("aria-checked",lang==="hi");
  if(lang==="hi")toast("Chapters 1 se 14 Hinglish me hain");
}
function go(h){ location.hash=h; }
document.addEventListener("click",e=>{
  const t=e.target.closest("button"); if(!t||t.dataset.k!==undefined)return; const d=t.dataset;
  if(t.id==="langSw"){ switchLang(); return; }
  if(t.id==="aaBtn"){ $("#readerPanel").hidden^=1; return; }
  if(d.font){ prefs.font=d.font; applyPrefs(); return; }
  if(d.tab) go(d.tab==="learn"||d.tab==="practice"?d.tab+"/"+current:d.tab);
  else if(d.go) go(d.go);
  else if(d.step) $("#pager").scrollBy({left:d.step*$("#pager").clientWidth,behavior:"smooth"});
  else if(d.clear){ const ed=$("#"+d.clear), o=$("#"+d.clear+"-out"); ed.value=""; o.textContent=""; o.classList.remove("error"); if(d.clear==="playground")store.set("draft",""); ed.focus(); }
  else if(d.run){ const s=$("#"+d.run)||$(`#${d.run}-src`); runCode(s.value??s.textContent,$(`#${d.run}-out`),t); touchStreak(); }
  else if(d.lab){ store.set("draft",$(`#${d.lab}-src`).textContent); go("lab"); }
  else if(d.show) $("#"+d.show).classList.toggle("hidden");
  else if(d.solved) award("ex"+d.solved,10);
  else if(d.save){ saved=saved.includes(d.save)?saved.filter(x=>x!==d.save):[...saved,d.save]; store.set("saved",saved); t.textContent=saved.includes(d.save)?"★":"☆"; }
  else if(d.done){ if(!completed.includes(+d.done)){ completed.push(+d.done); store.set("completed",completed); award("done"+d.done,50); } t.textContent="Completed ✓"; }
  else if(d.theme){ prefs.theme=d.theme; applyPrefs(); }
  else if(d.fs){ prefs.fs=Math.min(24,Math.max(14,prefs.fs+ +d.fs)); applyPrefs(); }
});
document.addEventListener("input",e=>{
  if(e.target.id==="search") document.querySelectorAll("[data-find]").forEach(li=>li.hidden=!li.dataset.find.includes(e.target.value.toLowerCase()));
  if(e.target.id==="playground") store.set("draft",e.target.value);
});
document.addEventListener("keydown",e=>{ if(e.target.classList?.contains("editor")&&e.key==="Tab"){ e.preventDefault(); insertText(e.target,"    "); } });
window.addEventListener("hashchange",render);
applyPrefs(); $("#langSw").setAttribute("aria-checked",lang==="hi"); render();
setTimeout(()=>loadPython().catch(()=>{}),1500);
