import { useState, useEffect, useRef, useCallback } from "react";

const SEED = [
  {id:1,project:"Portfolio SQL Project",started:"2025-04-07 09:00:00",ended:"2025-04-07 10:45:00",planned:90,eb:4,ea:4,flow:4,notes:"Schema design, felt solid",dist:[]},
  {id:2,project:"Side App Backend",started:"2025-04-08 09:30:00",ended:"2025-04-08 11:15:00",planned:90,eb:4,ea:5,flow:5,notes:"Great flow, nailed auth module",dist:[]},
  {id:3,project:"Side App Backend",started:"2025-04-11 09:00:00",ended:"2025-04-11 10:30:00",planned:90,eb:3,ea:4,flow:3,notes:"API endpoints, some interruptions",dist:["notification","person"]},
  {id:4,project:"Portfolio SQL Project",started:"2025-04-14 08:45:00",ended:"2025-04-14 10:30:00",planned:90,eb:5,ea:5,flow:5,notes:"Best session so far — pure flow",dist:[]},
  {id:5,project:"System Design Course",started:"2025-04-16 09:30:00",ended:"2025-04-16 11:00:00",planned:90,eb:4,ea:4,flow:5,notes:"Consistency patterns clicked",dist:[]},
  {id:6,project:"Side App Backend",started:"2025-04-21 09:15:00",ended:"2025-04-21 11:00:00",planned:90,eb:5,ea:5,flow:5,notes:"Refactored the whole DB layer",dist:[]},
  {id:7,project:"Tech Blog",started:"2025-04-23 09:00:00",ended:"2025-04-23 10:30:00",planned:90,eb:4,ea:4,flow:4,notes:"First full draft of SQL article",dist:[]},
  {id:8,project:"Side App Backend",started:"2025-04-28 08:30:00",ended:"2025-04-28 10:30:00",planned:120,eb:5,ea:5,flow:5,notes:"Caching layer — in the zone",dist:[]},
  {id:9,project:"System Design Course",started:"2025-05-08 09:00:00",ended:"2025-05-08 10:15:00",planned:75,eb:5,ea:5,flow:5,notes:"Load balancing clicked",dist:[]},
  {id:10,project:"Side App Backend",started:"2025-05-12 08:45:00",ended:"2025-05-12 10:45:00",planned:120,eb:5,ea:5,flow:5,notes:"Best coding session ever",dist:[]},
  {id:11,project:"Tech Blog",started:"2025-05-14 10:00:00",ended:"2025-05-14 11:00:00",planned:60,eb:4,ea:4,flow:4,notes:"Article published today",dist:[]},
  {id:12,project:"Portfolio SQL Project",started:"2025-05-21 09:15:00",ended:"2025-05-21 10:45:00",planned:90,eb:5,ea:5,flow:5,notes:"README and project wrap-up",dist:[]},
  {id:13,project:"Side App Backend",started:"2025-05-30 09:00:00",ended:"2025-05-30 11:00:00",planned:120,eb:5,ea:5,flow:5,notes:"Shipped to prod!",dist:[]},
  {id:14,project:"Tech Blog",started:"2025-06-02 09:30:00",ended:"2025-06-02 11:00:00",planned:90,eb:4,ea:5,flow:4,notes:"Window functions article draft",dist:[]},
  {id:15,project:"Side App Backend",started:"2025-06-12 09:00:00",ended:"2025-06-12 11:00:00",planned:120,eb:5,ea:5,flow:5,notes:"Architecture redesign — incredible flow",dist:[]},
];

const DIST_TYPES = ["phone","notification","person","thought","other"];
const FC = ["","#BA6A4C","#BA6A4C","#d4876c","#8a9e7a","#607456"];

const C = {
  sage:"#607456", sageDim:"#4a5a42",
  cream:"#EEE0CC", creamDk:"#d9c9b0", creamDm:"#c4b49a",
  terra:"#BA6A4C", terraDm:"#9a5038",
  wine:"#7B2525", wineDm:"#5c1a1a",
  ink:"#2a1f1f", paper:"#f9f3ea",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${C.cream}; }
  .dw-root { font-family: 'DM Sans', system-ui, sans-serif; background: ${C.cream}; min-height: 100vh; color: ${C.ink}; }
  .dw-input {
    background: transparent; border: none; border-bottom: 1.5px solid ${C.creamDk};
    border-radius: 0; color: ${C.ink}; font-family: inherit; font-size: 15px;
    padding: 10px 0; width: 100%; outline: none; transition: border-color 0.2s;
  }
  .dw-input:focus { border-bottom-color: ${C.wine}; }
  .dw-input-box {
    background: ${C.paper}; border: 1px solid ${C.creamDk}; border-radius: 8px;
    color: ${C.ink}; font-family: inherit; font-size: 14px;
    padding: 10px 14px; width: 100%; outline: none; transition: border-color 0.2s;
  }
  .dw-input-box:focus { border-color: ${C.wine}; }
  textarea.dw-input-box { resize: vertical; min-height: 52px; }
  .btn-sage {
    background: ${C.sage}; color: ${C.cream}; border: none; border-radius: 8px;
    font-size: 15px; font-weight: 500; padding: 12px 32px; cursor: pointer;
    font-family: inherit; transition: background 0.2s, transform 0.1s; letter-spacing: 0.02em;
  }
  .btn-sage:hover { background: ${C.sageDim}; }
  .btn-sage:active { transform: scale(0.97); }
  .btn-wine {
    background: ${C.wine}; color: ${C.cream}; border: none; border-radius: 8px;
    font-size: 14px; font-weight: 500; padding: 11px 28px; cursor: pointer;
    font-family: inherit; transition: background 0.2s, transform 0.1s;
  }
  .btn-wine:hover { background: ${C.wineDm}; }
  .tab-btn {
    background: none; border: none; border-bottom: 2px solid transparent;
    padding: 14px 20px; cursor: pointer; font-size: 14px; color: ${C.terraDm};
    font-family: inherit; transition: color 0.2s, border-color 0.2s; letter-spacing: 0.01em;
  }
  .tab-btn.active { color: ${C.wine}; border-bottom-color: ${C.wine}; font-weight: 500; }
  .tab-btn:hover:not(.active) { color: ${C.terra}; }
  .lbl {
    font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em;
    color: ${C.terraDm}; margin-bottom: 8px; font-weight: 500;
  }
  input[type=range] {
    -webkit-appearance: none; width: 100%; height: 3px;
    background: ${C.creamDk}; border-radius: 2px; outline: none;
  }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%;
    background: ${C.wine}; cursor: pointer; border: 2px solid ${C.cream};
    box-shadow: 0 0 0 1px ${C.wine};
  }
  input[type=datetime-local] { font-family: inherit; }
  .pill-btn {
    background: transparent; border: 1px solid ${C.creamDk}; border-radius: 20px;
    font-size: 12px; padding: 5px 14px; cursor: pointer; color: ${C.terraDm};
    font-family: inherit; transition: all 0.15s; letter-spacing: 0.02em;
  }
  .pill-btn:hover { background: ${C.wine}; color: ${C.cream}; border-color: ${C.wine}; }
  .hist-row {
    padding: 0.9rem 0; border-bottom: 1px solid ${C.creamDk};
    transition: background 0.15s; cursor: default;
    animation: fadeUp 0.22s ease both;
  }
  .hist-row:hover { background: rgba(186,106,76,0.04); }
  .stat-card {
    background: ${C.paper}; border-radius: 10px; padding: 1.1rem 1.25rem;
    border: 1px solid ${C.creamDk}; animation: fadeUp 0.35s ease both;
  }
  .tog-btn {
    font-size: 11px; padding: 5px 14px; border-radius: 20px; cursor: pointer;
    font-family: inherit; letter-spacing: 0.03em; transition: all 0.15s;
  }
  .edit-btn {
    background: none; border: none; cursor: pointer; padding: 4px 6px;
    color: ${C.creamDk}; font-size: 14px; border-radius: 4px; line-height: 1;
    transition: color 0.15s;
  }
  .edit-btn:hover { color: ${C.wine}; }
  .star-btn {
    background: none; border: none; cursor: pointer; padding: 1px;
    line-height: 1; transition: transform 0.15s;
  }
  .star-btn:hover { transform: scale(1.25); }
  .grp-header {
    display: flex; justify-content: space-between; align-items: center;
    cursor: pointer; padding: 0.55rem 0 0.55rem 0.75rem;
    border-left: 3px solid ${C.terra}; user-select: none;
    transition: border-left-color 0.2s;
  }
  .grp-header:hover { border-left-color: ${C.wine}; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(7px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(42,31,31,0.5);
    display: flex; align-items: center; justify-content: center; z-index: 200;
    animation: fadeIn 0.18s ease both;
  }
  .modal-box {
    background: ${C.paper}; border-radius: 14px; border: 1px solid ${C.creamDk};
    padding: 1.25rem; width: 90%; max-width: 440px;
    animation: fadeUp 0.22s ease both;
  }
`;

function getDur(s) { return Math.round((new Date(s.ended.replace(" ","T")) - new Date(s.started.replace(" ","T"))) / 60000); }
function fmtMins(m) { if (!m) return "0m"; return m < 60 ? m+"m" : Math.floor(m/60)+"h"+(m%60>0?" "+m%60+"m":""); }
function fmtTimer(s) { const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sc=s%60; return h>0?`${h}:${String(m).padStart(2,"0")}:${String(sc).padStart(2,"0")}`:String(m).padStart(2,"0")+":"+String(sc).padStart(2,"0"); }
function fmtDate(str) { const d=new Date(str.replace(" ","T")); return d.toLocaleDateString("en-CA",{weekday:"short",month:"short",day:"numeric"})+" · "+d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}); }
function fmtShort(str) { const d=new Date(str.replace(" ","T")); return d.toLocaleDateString("en-CA",{month:"short",day:"numeric"}); }
function toInputDT(str) { return str.replace(" ","T").slice(0,16); }
function fromInputDT(str) { return str.replace("T"," ")+":00"; }

function Stars({ value, onChange, size=20 }) {
  return (
    <div style={{display:"flex",gap:2}}>
      {[1,2,3,4,5].map(n => (
        <button key={n} className="star-btn" onClick={()=>onChange(n)}
          style={{fontSize:size, color:n<=value?FC[value]:C.creamDk}}>★</button>
      ))}
    </div>
  );
}

function Label({ children }) { return <div className="lbl">{children}</div>; }

// ── THE CHART ────────────────────────────────────────────────────────────────
function LineChart({ sessions, mode }) {
  const [tooltip, setTooltip] = useState(null);
  const svgRef = useRef(null);

  if (sessions.length < 2) return null;

  const W=600, H=200, pl=56, pr=20, pt=16, pb=44;
  const cW=W-pl-pr, cH=H-pt-pb;
  const vals = sessions.map(s => mode==="duration" ? getDur(s) : s.flow);
  const maxV = mode==="flow" ? 5 : Math.max(...vals) * 1.2;
  const minV = mode==="flow" ? 0 : Math.min(...vals) * 0.8;
  const xs = sessions.map((_,i) => pl + i*(cW/(sessions.length-1)));
  const ys = vals.map(v => pt + cH - ((v - minV) / (maxV - minV)) * cH);

  const pathD = `M${xs[0]},${ys[0]} ` + xs.slice(1).map((x,i)=>`L${x},${ys[i+1]}`).join(" ");
  const areaD = `M${xs[0]},${pt+cH} ` + xs.map((x,i)=>`L${x},${ys[i]}`).join(" ") + ` L${xs[xs.length-1]},${pt+cH} Z`;

  const gc = 5;
  const gridLines = Array.from({length:gc+1},(_,i)=>i);
  const step = Math.ceil(sessions.length/7);

  const handleDotEnter = useCallback((e, i) => {
    const svg = svgRef.current;
    if (!svg) return;
    const svgRect = svg.getBoundingClientRect();
    const contRect = svg.parentElement.getBoundingClientRect();
    const scaleX = svgRect.width / W;
    const scaleY = svgRect.height / H;
    const dotX = (svgRect.left - contRect.left) + xs[i] * scaleX;
    const dotY = (svgRect.top  - contRect.top)  + ys[i] * scaleY;
    setTooltip({ dotX, dotY, i });
  }, [xs, ys]);

  return (
    <div style={{position:"relative",width:"100%"}}>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} width="100%"
        style={{display:"block",overflow:"visible"}}>

        {gridLines.map(i => {
          const yy = pt+cH-(i/gc)*cH;
          const vv = mode==="flow" ? i : Math.round(minV + (i/gc)*(maxV-minV));
          return (
            <g key={i}>
              <line x1={pl} x2={W-pr} y1={yy} y2={yy} stroke={C.creamDk} strokeWidth={0.5}/>
              <text x={pl-8} y={yy+4} textAnchor="end" fontSize={10} fill={C.terraDm} fontFamily="DM Sans,system-ui">
                {mode==="flow" ? vv : fmtMins(vv)}
              </text>
            </g>
          );
        })}

        {sessions.map((sess,i) => {
          if (i%step!==0 && i!==sessions.length-1) return null;
          return (
            <g key={i}>
              <line x1={xs[i]} x2={xs[i]} y1={pt+cH} y2={pt+cH+4} stroke={C.creamDk} strokeWidth={0.5}/>
              <text x={xs[i]} y={H-6} textAnchor="middle" fontSize={10} fill={C.terraDm} fontFamily="DM Sans,system-ui">
                {fmtShort(sess.started)}
              </text>
            </g>
          );
        })}

        <path d={areaD} fill="rgba(186,106,76,0.08)"/>

        <path
          d={pathD}
          fill="none"
          stroke={C.ink}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {sessions.map((sess,i) => (
          <circle
            key={sess.id}
            cx={xs[i]} cy={ys[i]} r={tooltip?.i===i ? 7 : 5}
            fill={C.ink} stroke={C.paper} strokeWidth={2.5}
            style={{cursor:"pointer"}}
            onMouseEnter={e => handleDotEnter(e, i)}
            onMouseLeave={() => setTooltip(null)}
          />
        ))}
      </svg>

      {tooltip && (() => {
        const cont = svgRef.current?.parentElement;
        const maxLeft = (cont?.offsetWidth || 600) - 170;
        const left = Math.min(tooltip.dotX + 14, maxLeft);
        const top  = tooltip.dotY - 48;
        const sess = sessions[tooltip.i];
        return (
          <div style={{
            position:"absolute", left, top, pointerEvents:"none", zIndex:10,
            background:C.wine, color:C.cream, borderRadius:8, padding:"8px 12px",
            fontSize:12, whiteSpace:"nowrap", lineHeight:1.5,
            boxShadow:"0 4px 16px rgba(0,0,0,0.18)",
          }}>
            <div style={{fontWeight:500}}>{sess.project.split(" ").slice(0,3).join(" ")}</div>
            <div style={{opacity:0.75, fontSize:11}}>
              {fmtShort(sess.started)} · {mode==="duration" ? fmtMins(getDur(sess)) : "Flow ★"+sess.flow}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// ── Edit Modal ───────────────────────────────────────────────────────────────
function EditModal({ session, onSave, onDelete, onClose }) {
  const [project, setProject] = useState(session.project);
  const [notes,   setNotes]   = useState(session.notes);
  const [started, setStarted] = useState(toInputDT(session.started));
  const [ended,   setEnded]   = useState(toInputDT(session.ended));
  const [eb,      setEb]      = useState(session.eb);
  const [ea,      setEa]      = useState(session.ea);
  const [flow,    setFlow]    = useState(session.flow);
  const [err,     setErr]     = useState("");

  function save() {
    if (new Date(ended) <= new Date(started)) { setErr("End time must be after start time."); return; }
    onSave({ project, notes, started:fromInputDT(started), ended:fromInputDT(ended), eb, ea, flow });
  }

  return (
    <div className="modal-overlay" onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1rem"}}>
          <span style={{fontFamily:"'DM Serif Display',serif",fontSize:16,color:C.wine}}>Edit session</span>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:C.terraDm,lineHeight:1}}>×</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.8rem"}}>
          <div>
            <Label>Project</Label>
            <input className="dw-input-box" value={project} onChange={e=>setProject(e.target.value)}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.8rem"}}>
            <div>
              <Label>Start time</Label>
              <input type="datetime-local" className="dw-input-box" value={started}
                onChange={e=>{setStarted(e.target.value);setErr("");}}/>
            </div>
            <div>
              <Label>End time</Label>
              <input type="datetime-local" className="dw-input-box" value={ended}
                onChange={e=>{setEnded(e.target.value);setErr("");}}/>
            </div>
          </div>
          {err && <div style={{fontSize:12,color:C.wine}}>{err}</div>}
          <div>
            <Label>Notes</Label>
            <textarea className="dw-input-box" value={notes} onChange={e=>setNotes(e.target.value)} rows={2}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.8rem"}}>
            <div><Label>Energy in</Label><Stars value={eb} onChange={setEb} size={15}/></div>
            <div><Label>Energy out</Label><Stars value={ea} onChange={setEa} size={15}/></div>
          </div>
          <div><Label>Flow rating</Label><Stars value={flow} onChange={setFlow} size={15}/></div>
          <div style={{display:"flex",gap:12,alignItems:"center"}}>
            <button className="btn-sage" onClick={save}>Save changes</button>
            <button onClick={onDelete} style={{background:"none",border:"none",color:C.wine,cursor:"pointer",fontSize:14,fontFamily:"inherit"}}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Timer View ───────────────────────────────────────────────────────────────
// All persistent timer state lives in App so the timer survives tab switches.
function TimerView({
  onAdd,
  active, setActive,
  elapsed, setElapsed,
  planned, setPlanned,
  project, setProject,
  goal, setGoal,
  eb, setEb,
  logPhase, setLogPhase,
  dist, setDist,
}) {
  const [ea,    setEa]    = useState(3);
  const [flow,  setFlow]  = useState(3);
  const [notes, setNotes] = useState("");
  const [err,   setErr]   = useState(false);

  const r=88, circ=2*Math.PI*r;
  const remaining = Math.max(0, planned*60 - elapsed);
  const progress  = active ? Math.min(elapsed / (planned*60), 1) : 0;

  function start() {
    if (!project.trim()) { setErr(true); return; }
    setErr(false); setElapsed(0); setDist([]); setActive(true);
  }
  function stop() { setActive(false); setLogPhase(true); }
  function save() {
    const now=new Date(), st=new Date(now.getTime()-elapsed*1000);
    const fmt=d=>d.toISOString().replace("T"," ").slice(0,19);
    onAdd({project,started:fmt(st),ended:fmt(now),planned,eb,ea,flow,notes,dist:[...dist]});
    setLogPhase(false); setElapsed(0); setNotes(""); setDist([]); setProject(""); setGoal("");
  }

  if (logPhase) return (
    <div style={{maxWidth:440,margin:"0 auto",paddingTop:"1rem"}}>
      <div style={{textAlign:"center",marginBottom:"2rem"}}>
        <div style={{fontFamily:"'DM Serif Display',serif",fontSize:42,color:C.wine,letterSpacing:"-0.02em"}}>{fmtTimer(elapsed)}</div>
        <div style={{fontSize:11,color:C.terraDm,marginTop:6,textTransform:"uppercase",letterSpacing:"0.1em"}}>session complete</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:"1.5rem"}}>
        <div><Label>Energy coming out</Label><Stars value={ea} onChange={setEa}/></div>
        <div><Label>Flow rating</Label><Stars value={flow} onChange={setFlow} size={24}/></div>
        <div>
          <Label>Notes</Label>
          <textarea className="dw-input" value={notes} onChange={e=>setNotes(e.target.value)} rows={3}
            placeholder="What did you accomplish?" style={{borderBottom:`1.5px solid ${C.creamDk}`,resize:"none"}}/>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"center",paddingTop:8}}>
          <button className="btn-sage" onClick={save}>Save session</button>
          <button onClick={()=>{setLogPhase(false);setElapsed(0);setDist([]);}}
            style={{background:"none",border:"none",color:C.terraDm,cursor:"pointer",fontSize:14,fontFamily:"inherit"}}>Discard</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{maxWidth:440,margin:"0 auto",paddingTop:"1rem"}}>
      {!active && (<>
        <div style={{marginBottom:"1.5rem"}}>
          <Label>Project</Label>
          <input className="dw-input" value={project}
            onChange={e=>{setProject(e.target.value);setErr(false);}}
            placeholder="e.g. Portfolio SQL Project"
            style={{borderBottomColor:err?C.wine:C.creamDk}}/>
          {err && <div style={{fontSize:12,color:C.wine,marginTop:4}}>Please enter a project name.</div>}
        </div>
        <div style={{marginBottom:"1.5rem"}}>
          <Label>Goal for this session</Label>
          <input className="dw-input" value={goal} onChange={e=>setGoal(e.target.value)}
            placeholder="e.g. Write the window functions queries"/>
        </div>
        <div style={{marginBottom:"1.75rem"}}>
          <Label>Planned duration — {planned} min</Label>
          <input type="range" min={15} max={180} step={15} value={planned}
            onChange={e=>setPlanned(+e.target.value)}/>
        </div>
        <div style={{marginBottom:"2rem"}}><Label>Energy going in</Label><Stars value={eb} onChange={setEb}/></div>
      </>)}

      {active && (
        <div style={{textAlign:"center",marginBottom:"1.5rem"}}>
          <div style={{fontSize:12,color:C.terraDm,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:2}}>{project}</div>
          {goal && <div style={{fontSize:13,color:C.terra,fontStyle:"italic"}}>{goal}</div>}
        </div>
      )}

      <div style={{display:"flex",justifyContent:"center",marginBottom:"2rem"}}>
        <div style={{position:"relative",width:200,height:200}}>
          <svg width={200} height={200} style={{transform:"rotate(-90deg)"}}>
            <circle cx={100} cy={100} r={r} fill="none" stroke={C.creamDk} strokeWidth={5}/>
            <circle cx={100} cy={100} r={r} fill="none" stroke={C.wine} strokeWidth={5}
              strokeDasharray={circ} strokeDashoffset={circ*(1-progress)}
              strokeLinecap="round" style={{transition:"stroke-dashoffset 1s linear"}}/>
          </svg>
          <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
            <div style={{fontFamily:"'DM Serif Display',serif",fontSize:36,color:active?C.wine:C.terraDm,letterSpacing:"-0.02em",transition:"color 0.3s"}}>
              {fmtTimer(remaining)}
            </div>
            <div style={{fontSize:10,color:C.terraDm,marginTop:6,textTransform:"uppercase",letterSpacing:"0.1em"}}>
              {active ? "remaining" : "ready"}
            </div>
          </div>
        </div>
      </div>

      {active && (
        <div style={{marginBottom:"1.5rem"}}>
          <Label>Log a distraction</Label>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:4}}>
            {DIST_TYPES.map(t=>(
              <button key={t} className="pill-btn" onClick={()=>setDist(d=>[...d,t])}>{t}</button>
            ))}
          </div>
          {dist.length>0 && <div style={{fontSize:12,color:C.terraDm,marginTop:8}}>{dist.length} logged: {dist.join(", ")}</div>}
        </div>
      )}

      <div style={{display:"flex",justifyContent:"center"}}>
        {!active
          ? <button className="btn-sage" onClick={start}>▶ Start session</button>
          : <button className="btn-wine" onClick={stop}>⏸ End session</button>
        }
      </div>
    </div>
  );
}

// ── History View — grouped by project ────────────────────────────────────────
function HistoryView({ sessions, onEdit }) {
  // undefined = open (default), false = explicitly closed
  const [open, setOpen] = useState({});
  const isOpen = name => open[name] !== false;
  const toggle = name => setOpen(p => ({...p, [name]: p[name] === false ? true : false}));

  if (sessions.length === 0) return (
    <div style={{textAlign:"center",color:C.terraDm,padding:"3rem 0",fontSize:14}}>
      No sessions yet. Start one from the Timer tab.
    </div>
  );

  // Build groups
  const groupMap = {};
  sessions.forEach(s => {
    if (!groupMap[s.project]) groupMap[s.project] = [];
    groupMap[s.project].push(s);
  });

  const groups = Object.entries(groupMap).map(([name, ss]) => {
    const sorted = [...ss].sort((a,b) => b.started.localeCompare(a.started));
    return {
      name,
      sessions: sorted,
      totalMins: ss.reduce((t,s) => t + getDur(s), 0),
      latest: sorted[0].started,
    };
  }).sort((a,b) => b.latest.localeCompare(a.latest));

  return (
    <div>
      {groups.map((g, gi) => (
        <div key={g.name} style={{marginBottom: gi < groups.length-1 ? "1.25rem" : 0}}>
          <div className="grp-header" onClick={() => toggle(g.name)}>
            <div style={{display:"flex",alignItems:"baseline",gap:8,minWidth:0}}>
              <span style={{fontSize:15,fontWeight:500,color:C.wine,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{g.name}</span>
              <span style={{fontSize:11,color:C.terraDm,flexShrink:0}}>
                {g.sessions.length} session{g.sessions.length!==1?"s":""} · {fmtMins(g.totalMins)}
              </span>
            </div>
            <span style={{
              fontSize:13, color:C.terraDm, flexShrink:0, marginLeft:8,
              display:"inline-block", transition:"transform 0.2s",
              transform: isOpen(g.name) ? "rotate(0deg)" : "rotate(-90deg)",
            }}>▾</span>
          </div>

          {isOpen(g.name) && g.sessions.map(s => (
            <div key={s.id} className="hist-row" style={{paddingLeft:"0.9rem"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12}}>
                <div style={{minWidth:0,flex:1}}>
                  <div style={{fontSize:12,color:C.terraDm,marginBottom:s.notes?"4px":0}}>{fmtDate(s.started)}</div>
                  {s.notes && <div style={{fontSize:13,color:C.ink,opacity:0.7,lineHeight:1.5}}>{s.notes}</div>}
                  {s.dist?.length>0 && <div style={{fontSize:11,color:C.terraDm,marginTop:3}}>
                    {s.dist.length} distraction{s.dist.length>1?"s":""}: {s.dist.join(", ")}
                  </div>}
                </div>
                <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontFamily:"monospace",fontSize:14,fontWeight:500,color:C.wine}}>{fmtMins(getDur(s))}</div>
                    <div style={{marginTop:3}}>
                      {[1,2,3,4,5].map(n=><span key={n} style={{fontSize:13,color:n<=s.flow?FC[s.flow]:C.creamDk}}>★</span>)}
                    </div>
                  </div>
                  <button className="edit-btn" onClick={()=>onEdit(s)} aria-label="Edit session">✏</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ── Insights View ─────────────────────────────────────────────────────────────
function InsightsView({ sessions }) {
  const [mode, setMode] = useState("duration");
  if (!sessions.length) return <div style={{textAlign:"center",color:C.terraDm,padding:"3rem 0"}}>No data yet.</div>;

  const totalMins = sessions.reduce((a,s)=>a+getDur(s),0);
  const avgFlow   = (sessions.reduce((a,s)=>a+s.flow,0)/sessions.length).toFixed(1);
  const flowFive  = sessions.filter(s=>s.flow===5).length;
  const totalDist = sessions.reduce((a,s)=>a+(s.dist?.length||0),0);

  const byProj = {};
  sessions.forEach(s=>{
    if(!byProj[s.project]) byProj[s.project]={mins:0,count:0,fs:0};
    byProj[s.project].mins+=getDur(s);byProj[s.project].count++;byProj[s.project].fs+=s.flow;
  });
  const projArr=Object.entries(byProj).map(([n,d])=>({n,mins:d.mins,af:(d.fs/d.count).toFixed(1)})).sort((a,b)=>b.mins-a.mins);
  const maxMins=projArr[0]?.mins||1;
  const emMap=[1,2,3,4,5].map(e=>{const es=sessions.filter(s=>s.eb===e);return{e,c:es.length,af:es.length?(es.reduce((a,s)=>a+s.flow,0)/es.length).toFixed(1):null};}).filter(e=>e.c>0);
  const sorted=[...sessions].sort((a,b)=>a.started.localeCompare(b.started));

  const togStyle = (m) => ({
    background: mode===m?C.wine:C.cream,
    color:      mode===m?C.cream:C.terraDm,
    border:     mode===m?"none":`1px solid ${C.creamDk}`,
  });

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10,marginBottom:"2rem"}}>
        {[["Total focus",fmtMins(totalMins),sessions.length+" sessions"],["Avg flow",avgFlow+" / 5","all sessions"],["Flow states",flowFive,"rated 5 ★"],["Distractions",totalDist,"logged"]].map(([l,v,s],i)=>(
          <div key={l} className="stat-card" style={{animationDelay:`${i*0.06}s`}}>
            <div style={{fontSize:10,textTransform:"uppercase",letterSpacing:"0.1em",color:C.terraDm,marginBottom:8,fontWeight:500}}>{l}</div>
            <div style={{fontFamily:"'DM Serif Display',serif",fontSize:26,color:C.wine,lineHeight:1}}>{v}</div>
            <div style={{fontSize:11,color:C.terraDm,marginTop:5}}>{s}</div>
          </div>
        ))}
      </div>

      <div style={{marginBottom:"2rem"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
          <Label>Focus over time</Label>
          <div style={{display:"flex",gap:6}}>
            <button className="tog-btn" style={togStyle("duration")} onClick={()=>setMode("duration")}>Duration</button>
            <button className="tog-btn" style={togStyle("flow")} onClick={()=>setMode("flow")}>Flow</button>
          </div>
        </div>
        <LineChart sessions={sorted} mode={mode}/>
      </div>

      <div style={{marginBottom:"2rem"}}>
        <Label>Focus time by project</Label>
        <div style={{marginTop:4}}>
          {projArr.map(p=>(
            <div key={p.n} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
              <div style={{fontSize:13,color:C.ink,width:165,flexShrink:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.n}</div>
              <div style={{flex:1,background:C.creamDk,borderRadius:3,height:6,overflow:"hidden"}}>
                <div style={{width:`${Math.round((p.mins/maxMins)*100)}%`,height:"100%",background:C.terra,borderRadius:3,transition:"width 0.9s ease"}}/>
              </div>
              <div style={{fontFamily:"monospace",fontSize:12,color:C.wine,width:52,textAlign:"right",flexShrink:0}}>{fmtMins(p.mins)}</div>
              <div style={{fontSize:11,color:C.terraDm,width:32,textAlign:"right",flexShrink:0}}>★{p.af}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label>Energy going in → avg flow</Label>
        <div style={{display:"flex",gap:8,marginTop:4}}>
          {emMap.map(({e,c,af})=>(
            <div key={e} className="stat-card" style={{flex:1,textAlign:"center"}}>
              <div style={{fontSize:10,color:C.terraDm,marginBottom:6,textTransform:"uppercase",letterSpacing:"0.08em"}}>Energy {e}</div>
              <div style={{fontFamily:"'DM Serif Display',serif",fontSize:24,color:+af>=4?C.sage:C.terra}}>{af}</div>
              <div style={{fontSize:10,color:C.terraDm,marginTop:4}}>{c} sess.</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab]           = useState("timer");
  const [sessions, setSessions] = useState(SEED);
  const [editing, setEditing]   = useState(null);
  const nextId = useRef(SEED.length+1);

  // FIX 1: timer state lifted here so it survives tab switches
  const [timerActive,   setTimerActive]   = useState(false);
  const [timerElapsed,  setTimerElapsed]  = useState(0);
  const [timerPlanned,  setTimerPlanned]  = useState(90);
  const [timerProject,  setTimerProject]  = useState("");
  const [timerGoal,     setTimerGoal]     = useState("");
  const [timerEb,       setTimerEb]       = useState(3);
  const [timerLogPhase, setTimerLogPhase] = useState(false);
  const [timerDist,     setTimerDist]     = useState([]);
  const timerInterval = useRef(null);

  useEffect(() => {
    if (timerActive) {
      timerInterval.current = setInterval(() => setTimerElapsed(e => e + 1), 1000);
    } else {
      clearInterval(timerInterval.current);
    }
    return () => clearInterval(timerInterval.current);
  }, [timerActive]);

  // FIX 2: auto-stop when countdown reaches zero
  useEffect(() => {
    if (timerActive && timerElapsed >= timerPlanned * 60) {
      setTimerActive(false);
      setTimerLogPhase(true);
    }
  }, [timerElapsed, timerActive, timerPlanned]);

  function addSession(s)    { setSessions(p=>[{...s,id:nextId.current++},...p]); setTab("history"); }
  function saveEdit(id,ch)  { setSessions(p=>p.map(s=>s.id===id?{...s,...ch}:s)); setEditing(null); }
  function delSession(id)   { setSessions(p=>p.filter(s=>s.id!==id)); setEditing(null); }

  return (
    <>
      <style>{css}</style>
      <div className="dw-root">
        <div style={{background:C.wine,padding:"14px 24px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"baseline",gap:12}}>
            <span style={{fontFamily:"'DM Serif Display',serif",fontSize:18,color:C.cream,letterSpacing:"0.01em"}}>deep/work</span>
            <span style={{fontSize:10,color:C.creamDm,letterSpacing:"0.12em",textTransform:"uppercase"}}>session tracker</span>
          </div>
          <div style={{fontSize:11,color:C.creamDm,letterSpacing:"0.05em"}}>{sessions.length} sessions logged</div>
        </div>

        <div style={{maxWidth:680,margin:"0 auto"}}>
          <div style={{display:"flex",padding:"0 16px",borderBottom:`1px solid ${C.creamDk}`}}>
            {["timer","history","insights"].map(t=>(
              <button key={t} className={`tab-btn${tab===t?" active":""}`} onClick={()=>setTab(t)}>
                {t.charAt(0).toUpperCase()+t.slice(1)}
              </button>
            ))}
          </div>

          <div style={{padding:"1.75rem 1.5rem"}}>
            {tab==="timer" && (
              <TimerView
                onAdd={addSession}
                active={timerActive}   setActive={setTimerActive}
                elapsed={timerElapsed} setElapsed={setTimerElapsed}
                planned={timerPlanned} setPlanned={setTimerPlanned}
                project={timerProject} setProject={setTimerProject}
                goal={timerGoal}       setGoal={setTimerGoal}
                eb={timerEb}           setEb={setTimerEb}
                logPhase={timerLogPhase} setLogPhase={setTimerLogPhase}
                dist={timerDist}       setDist={setTimerDist}
              />
            )}
            {tab==="history"  && <HistoryView sessions={sessions} onEdit={setEditing}/>}
            {tab==="insights" && <InsightsView sessions={sessions}/>}
          </div>
        </div>

        {editing && (
          <EditModal session={editing}
            onSave={ch=>saveEdit(editing.id,ch)}
            onDelete={()=>delSession(editing.id)}
            onClose={()=>setEditing(null)}/>
        )}
      </div>
    </>
  );
}
