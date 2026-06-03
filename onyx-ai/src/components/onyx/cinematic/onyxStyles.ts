import { T } from "./T";

export const onyxCSS = `
@keyframes orbSpin   { to { transform:rotate(360deg); } }
@keyframes float     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
@keyframes ringOut   { 0%{transform:translate(-50%,-50%) scale(.85);opacity:.55} 100%{transform:translate(-50%,-50%) scale(2.4);opacity:0} }
@keyframes glowPulse { 0%,100%{opacity:.7;transform:scale(1)} 50%{opacity:1;transform:scale(1.06)} }
@keyframes fadeUp    { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn    { from{opacity:0} to{opacity:1} }
@keyframes blink     { 0%,100%{opacity:0} 50%{opacity:1} }
@keyframes dotPop    { 0%,80%,100%{transform:scale(.55);opacity:.4} 40%{transform:scale(1);opacity:1} }
@keyframes scanMove  { from{transform:translateY(-100%)} to{transform:translateY(300%)} }
@keyframes shimmer   { from{background-position:-200% center} to{background-position:200% center} }

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

.ni{
  align-items:center;border-radius:10px;color:rgba(180,180,230,.45);
  cursor:pointer;display:flex;font-family:${T.fb};font-size:13.5px;
  gap:10px;padding:10px 13px;transition:background .15s,color .15s;user-select:none;
}
.ni:hover{background:rgba(255,255,255,.05);color:rgba(210,210,255,.85)}
.ni.on{background:rgba(99,102,241,.14);color:#a5b4fc;font-weight:500}

.card{
  background:rgba(255,255,255,.028);border:1px solid rgba(120,140,255,.1);
  border-radius:20px;transition:border-color .2s,background .2s;
}
.card:hover{border-color:rgba(120,140,255,.2);background:rgba(255,255,255,.045)}

.inp{
  background:rgba(255,255,255,.04);border:1px solid rgba(120,140,255,.14);
  border-radius:12px;color:#eeeeff;font-family:${T.fb};font-size:15px;
  padding:14px 18px;width:100%;outline:none;
  transition:border-color .2s,background .2s,box-shadow .2s;
}
.inp::placeholder{color:rgba(160,160,220,.35)}
.inp:focus{border-color:rgba(99,102,241,.5);background:rgba(255,255,255,.07);box-shadow:0 0 0 3px rgba(99,102,241,.12)}

.pbtn{
  background:linear-gradient(135deg,#6366f1,#8b5cf6);border:none;border-radius:12px;
  color:#fff;cursor:pointer;font-family:${T.fd};font-size:15px;font-weight:600;
  letter-spacing:.025em;padding:14px 28px;width:100%;
  transition:opacity .2s,transform .15s,box-shadow .2s;
}
.pbtn:hover{opacity:.88;transform:translateY(-1px);box-shadow:0 8px 24px rgba(99,102,241,.35)}
.pbtn:active{transform:scale(.98)}

.gbtn{
  background:rgba(255,255,255,.04);border:1px solid rgba(120,140,255,.15);
  border-radius:12px;color:rgba(200,200,255,.7);cursor:pointer;
  font-family:${T.fb};font-size:14px;padding:13px 28px;width:100%;
  transition:background .2s,border-color .2s,color .2s;
}
.gbtn:hover{background:rgba(255,255,255,.08);border-color:rgba(120,140,255,.28);color:rgba(220,220,255,.9)}

.dot{animation:dotPop 1.4s infinite;background:rgba(139,92,246,.8);border-radius:50%;display:inline-block;height:7px;width:7px}
.dot:nth-child(2){animation-delay:.2s}
.dot:nth-child(3){animation-delay:.4s}

::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(99,102,241,.25);border-radius:2px}
`;

