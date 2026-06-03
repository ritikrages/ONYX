/*
  NOTE: This file is a direct adaptation of the uploaded `onyx-dashboard.jsx`.
  Visual requirement: DO NOT redesign — only apply technical fixes (exports, scroll).
*/
"use client";

import React, { useState, useRef, useEffect } from "react";
import { readSession } from "@/lib/onyxAuthSession";
import {
  Home, LayoutDashboard, Bot, BookOpen, BarChart2, Trophy,
  FlaskConical, Users, User, Settings, Zap, ChevronRight,
  Mic, Sparkles, TrendingUp, ArrowRight, Lock, Mail, Eye, EyeOff,
  Star, Award, Shield, MessageSquare, Send, Activity, BookMarked,
  Brain, Target, Code2, Terminal, Clock, CheckCircle, Play,
  Flame, GraduationCap, Layers, RefreshCw, Bell, Search,
  Hash, Globe, Lightbulb, ChevronDown, X, Plus
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from "recharts";

/* ─── CONSTANTS ─── */
const CHART = [28,42,35,58,46,68,74,65,82,88,76,94].map((v,i)=>({v,i}));
const WEEK_DATA = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>({d, xp:[40,65,30,90,55,80,45][i]}));
const C = {
  bg:'#060613', side:'#090919', card:'rgba(255,255,255,0.028)', border:'rgba(255,255,255,0.075)',
  purple:'#8b5cf6', blue:'#4f9cf9', cyan:'#22d3ee', text:'#e2e8f0', muted:'#64748b', dim:'#94a3b8',
};

/* ─── INJECT STYLES ─── */
const CSS = `
  @keyframes ring1{to{transform:rotate(360deg)}}
  @keyframes ring2{to{transform:rotate(-360deg)}}
  @keyframes glow{0%,100%{opacity:.45}50%{opacity:.95}}
  @keyframes glowFast{0%,100%{opacity:.6}50%{opacity:1}}
  @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  @keyframes fadeSlide{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  @keyframes particle{0%,100%{opacity:.3;transform:translate(0,0)}50%{opacity:.9;transform:translate(2px,-4px)}}
  @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes slideIn{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:translateX(0)}}
  *{box-sizing:border-box}
  body{margin:0;background:#060613;font-family:'Inter',system-ui,sans-serif}
  ::-webkit-scrollbar{width:3px;background:transparent}
  ::-webkit-scrollbar-thumb{background:rgba(139,92,246,.3);border-radius:2px}
  .nav-btn:hover{background:rgba(255,255,255,.04)!important;color:#94a3b8!important}
  .card-hover:hover{border-color:rgba(139,92,246,.3)!important;background:rgba(255,255,255,.045)!important}
  .btn-hover:hover{opacity:.8!important}
  .module-hover:hover{background:rgba(255,255,255,.04)!important}
  .badge-hover:hover{transform:scale(1.12)!important}
`;

/* ─── ONYX LOGO ─── */
function OnyxLogo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{flexShrink:0}}>
      <defs>
        <radialGradient id="olg" cx="38%" cy="32%" r="74%">
          <stop offset="0%" stopColor="#93c5fd"/>
          <stop offset="38%" stopColor="#4f46e5"/>
          <stop offset="100%" stopColor="#0d0a2a"/>
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="url(#olg)"/>
      <circle cx="20" cy="20" r="19" fill="none" stroke="rgba(99,102,241,.55)" strokeWidth=".6"/>
      <path d="M13 27 C15 21 25 19 27 13" fill="none" stroke="rgba(255,255,255,.95)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M13 27 C13 31 18 32 22.5 30 C27 28 29 24 29 20.5 C29 17 27 14 24 13.5 C21 13 17 14 14.5 16 C12 18 12.5 21 14 22" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1.1" strokeLinecap="round"/>
      <circle cx="13" cy="27" r="1.6" fill="rgba(255,255,255,.85)"/>
      <circle cx="27" cy="13" r="1.6" fill="rgba(255,255,255,.85)"/>
    </svg>
  );
}

/* ─── NEURAL ORB ─── */
function NeuralOrb({ size = 150, noglob = false }) {
  const h = size / 2, r = h * 0.62;
  return (
    <div style={{position:'relative', width:size, height:size, flexShrink:0}}>
      {!noglob && <div style={{position:'absolute',inset:-size*.28,background:`radial-gradient(circle,rgba(139,92,246,.32) 0%,transparent 65%)`,borderRadius:'50%',animation:'glow 4s ease-in-out infinite',pointerEvents:'none',zIndex:0}}/>}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{position:'relative',zIndex:1,overflow:'visible'}}>
        <defs>
          <radialGradient id={`sg${size}`} cx="34%" cy="27%" r="80%">
            <stop offset="0%" stopColor="#c4b5fd"/>
            <stop offset="18%" stopColor="#8b5cf6"/>
            <stop offset="55%" stopColor="#5b21b6"/>
            <stop offset="100%" stopColor="#0e0a2c"/>
          </radialGradient>
          <radialGradient id={`sg2${size}`} cx="50%" cy="50%">
            <stop offset="0%" stopColor="rgba(139,92,246,.38)"/>
            <stop offset="100%" stopColor="transparent"/>
          </radialGradient>
        </defs>
        <circle cx={h} cy={h} r={h*.94} fill={`url(#sg2${size})`}/>
        <g style={{transformOrigin:`${h}px ${h}px`,animation:'ring1 14s linear infinite'}}>
          <ellipse cx={h} cy={h} rx={h*.97} ry={h*.2} fill="none" stroke="rgba(139,92,246,.55)" strokeWidth=".8"/>
          <circle cx={h+h*.97} cy={h} r={size*.028} fill="#a78bfa"/>
        </g>
        <g style={{transformOrigin:`${h}px ${h}px`,animation:'ring2 21s linear infinite',transform:`rotateX(68deg) rotateZ(28deg)`}}>
          <ellipse cx={h} cy={h} rx={h*.9} ry={h*.22} fill="none" stroke="rgba(99,102,241,.38)" strokeWidth=".6"/>
          <circle cx={h-h*.9} cy={h} r={size*.022} fill="#818cf8"/>
        </g>
        <circle cx={h} cy={h} r={r} fill={`url(#sg${size})`}/>
        <ellipse cx={h-r*.22} cy={h-r*.28} rx={r*.27} ry={r*.15} fill="rgba(255,255,255,.13)"/>
        <path d={`M${h-r*.24} ${h+r*.18} C${h-r*.1} ${h-r*.25},${h+r*.14} ${h+r*.08},${h+r*.24} ${h-r*.26}`}
          fill="none" stroke="rgba(255,255,255,.9)" strokeWidth={r*.07} strokeLinecap="round"/>
        <path d={`M${h-r*.24} ${h+r*.18} C${h-r*.2} ${h+r*.38},${h+r*.08} ${h+r*.28},${h+r*.2} ${h+r*.14} C${h+r*.3} ${h+r*.02},${h+r*.24} ${h-r*.08},${h+r*.1} ${h-r*.09} C${h} ${h-r*.1},${h-r*.12} ${h-r*.09},${h-r*.18} ${h-r*.2} C${h-r*.24} ${h-r*.32},${h-r*.18} ${h-r*.38},${h+r*.24} ${h-r*.26}`}
          fill="none" stroke="rgba(255,255,255,.28)" strokeWidth={r*.034} strokeLinecap="round"/>
      </svg>
    </div>
  );
}

/* ─── SIDEBAR ─── */
const NAV = [
  {id:'home',icon:Home,label:'Home'},
  {id:'dashboard',icon:LayoutDashboard,label:'Dashboard'},
  {id:'tutor',icon:Bot,label:'AI Tutor'},
  {id:'courses',icon:BookOpen,label:'Courses'},
  {id:'analytics',icon:BarChart2,label:'Analytics'},
  {id:'achievements',icon:Trophy,label:'Achievements'},
  {id:'labs',icon:FlaskConical,label:'Labs'},
  {id:'community',icon:Users,label:'Community'},
  {id:'profile',icon:User,label:'Profile'},
  {id:'settings',icon:Settings,label:'Settings'},
];

function Sidebar({ active, setActive }: { active: string; setActive: (id: string) => void }) {
  return (
    <div style={{width:175,minHeight:'100vh',background:'#090919',borderRight:'1px solid rgba(255,255,255,.055)',display:'flex',flexDirection:'column',flexShrink:0,overflow:'hidden'}}>
      <div style={{padding:'22px 20px 16px',display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
        <OnyxLogo size={44}/>
        <div style={{fontSize:15,fontWeight:800,color:'#e2e8f0',letterSpacing:'.07em',marginTop:8}}>ONYX</div>
      </div>
      <nav style={{flex:1,padding:'2px 10px',display:'flex',flexDirection:'column',gap:1,overflowY:'auto'}}>
        {NAV.map(({id,icon:Icon,label})=>{
          const on = active===id;
          return (
            <button key={id} onClick={()=>setActive(id)} className={on?'':'nav-btn'} style={{
              display:'flex',alignItems:'center',gap:10,padding:'9px 12px',borderRadius:10,border:'none',cursor:'pointer',
              width:'100%',textAlign:'left',background:on?'rgba(79,156,249,.12)':'transparent',
              color:on?'#4f9cf9':'#5a6a7d',borderLeft:on?'2px solid #4f9cf9':'2px solid transparent',
              transition:'all .15s',fontSize:13.5,fontWeight:on?600:400,
            }}>
              <Icon size={15} style={{flexShrink:0}}/>{label}
            </button>
          );
        })}
      </nav>
      <div style={{margin:'8px 11px',padding:'13px 14px',borderRadius:13,background:'linear-gradient(135deg,rgba(139,92,246,.14) 0%,rgba(79,70,229,.09) 100%)',border:'1px solid rgba(139,92,246,.22)'}}>
        <div style={{display:'flex',alignItems:'center',gap:7,marginBottom:5}}>
          <Zap size={13} color="#a78bfa" fill="#a78bfa"/>
          <span style={{fontSize:11.5,fontWeight:700,color:'#a78bfa',letterSpacing:'.08em'}}>ONYX PRO</span>
        </div>
        <div style={{fontSize:11,color:'#4e5f72',lineHeight:1.55,marginBottom:10}}>Unlock everything.<br/>Go Infinite.</div>
        <button className="btn-hover" style={{width:'100%',padding:'8px',borderRadius:8,border:'none',background:'linear-gradient(135deg,#8b5cf6,#4f46e5)',color:'white',fontSize:12,fontWeight:600,cursor:'pointer',transition:'opacity .15s'}}>
          Upgrade
        </button>
      </div>
      <div style={{padding:'10px 14px 14px',display:'flex',alignItems:'center',gap:10,borderTop:'1px solid rgba(255,255,255,.045)'}}>
        <div style={{width:31,height:31,borderRadius:'50%',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:700,color:'white',flexShrink:0,cursor:'pointer'}}>N</div>
        <div style={{fontSize:11.5,color:'#475569',overflow:'hidden',whiteSpace:'nowrap',textOverflow:'ellipsis'}}>neural_learner</div>
      </div>
    </div>
  );
}

/* ─── TOP NAV ─── */
function TopNav({ setActive }: { setActive: (id: string) => void }) {
  return (
    <div style={{height:62,background:'rgba(6,6,19,.92)',backdropFilter:'blur(20px)',borderBottom:'1px solid rgba(255,255,255,.052)',display:'flex',alignItems:'center',padding:'0 26px',gap:22,flexShrink:0}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginRight:4}}>
        <OnyxLogo size={29}/>
        <div>
          <div style={{fontSize:14,fontWeight:700,color:'#e2e8f0',letterSpacing:'.04em',lineHeight:1.15}}>ONYX</div>
          <div style={{fontSize:9.5,color:'#3d4f64',letterSpacing:'.06em'}}>Future Operating System</div>
        </div>
      </div>
      <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:30}}>
        {['Platform','Academy','Labs','Pricing'].map(l=>(
          <button key={l} className="btn-hover" style={{background:'none',border:'none',cursor:'pointer',color:'#8292a5',fontSize:13.5,fontWeight:500,padding:'4px 0',transition:'color .15s'}}
            onMouseEnter={e=>e.currentTarget.style.color='#e2e8f0'} onMouseLeave={e=>e.currentTarget.style.color='#8292a5'}>{l}</button>
        ))}
      </div>
      <div style={{display:'flex',alignItems:'center',gap:14}}>
        <button onClick={()=>setActive('tutor')} style={{padding:'8px 20px',borderRadius:24,border:'none',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',color:'white',fontSize:13,fontWeight:600,cursor:'pointer',transition:'opacity .15s'}}
          onMouseEnter={e=>e.currentTarget.style.opacity='.82'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
          Enter Academy
        </button>
        <div style={{width:34,height:34,borderRadius:'50%',background:'linear-gradient(135deg,#344155,#243044)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,color:'#8292a5',fontWeight:600,border:'2px solid rgba(139,92,246,.35)',cursor:'pointer'}}>N</div>
      </div>
    </div>
  );
}

/* ─── HOME PAGE ─── */
function HomePage({ setActive }: { setActive: (id: string) => void }) {
  return (
    <div style={{padding:'18px 22px 0',display:'flex',flexDirection:'column',gap:15,animation:'fadeSlide .4s ease-out',fontFamily:'inherit'}}>
      <div style={{display:'flex',gap:15,alignItems:'flex-start'}}>
        {/* ── Hero Card ── */}
        <div style={{flex:'1 1 0',minWidth:0,background:'linear-gradient(145deg,rgba(13,10,38,.97) 0%,rgba(18,12,52,.93) 100%)',border:'1px solid rgba(255,255,255,.075)',borderRadius:18,padding:'26px 28px',position:'relative',overflow:'hidden',minHeight:440}}>
          {/* Planet orb */}
          <div style={{position:'absolute',right:-90,bottom:-90,width:410,height:410,borderRadius:'50%',background:'radial-gradient(circle at 40% 36%,rgba(196,167,253,.6) 0%,rgba(139,92,246,.48) 26%,rgba(99,38,191,.42) 50%,rgba(236,72,153,.28) 72%,transparent 90%)',animation:'glow 7s ease-in-out infinite',pointerEvents:'none'}}/>
          {/* Stars */}
          {[{x:'16%',y:'7%',s:3,c:'#4f9cf9'},{x:'70%',y:'13%',s:2,c:'#a78bfa'},{x:'84%',y:'54%',s:3,c:'rgba(139,92,246,.5)'},{x:'9%',y:'62%',s:2,c:'rgba(79,156,249,.5)'},{x:'52%',y:'4%',s:2,c:'#818cf8'}].map((p,i)=>(
            <div key={i} style={{position:'absolute',left:p.x,top:p.y,width:p.s,height:p.s,borderRadius:'50%',background:p.c,animation:`particle ${2.5+i*.7}s ease-in-out infinite`,animationDelay:`${i*.35}s`}}/>
          ))}
          {/* Tag */}
          <div style={{display:'inline-flex',alignItems:'center',gap:7,background:'rgba(79,156,249,.1)',border:'1px solid rgba(79,156,249,.22)',borderRadius:20,padding:'5px 14px',marginBottom:20}}>
            <div style={{width:6,height:6,borderRadius:'50%',background:'#4f9cf9',animation:'glowFast 2s ease-in-out infinite'}}/>
            <span style={{fontSize:12,color:'#93c5fd',fontWeight:500}}>The future operating system for learning</span>
          </div>
          {/* Headline */}
          <div style={{marginBottom:14,position:'relative',zIndex:1}}>
            <div style={{fontSize:44,fontWeight:800,lineHeight:1.08,color:'#f1f5f9'}}>Enter the Future</div>
            <div style={{fontSize:44,fontWeight:800,lineHeight:1.08,background:'linear-gradient(90deg,#4f9cf9,#818cf8)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>of Learning</div>
          </div>
          <p style={{fontSize:14,color:'#7a8fa6',lineHeight:1.65,marginBottom:24,maxWidth:330,position:'relative',zIndex:1}}>
            An AI-native learning ecosystem that adapts,<br/>teaches, and evolves with every student.
          </p>
          {/* CTAs */}
          <div style={{display:'flex',gap:11,marginBottom:26,position:'relative',zIndex:1}}>
            <button onClick={()=>setActive('tutor')} style={{display:'flex',alignItems:'center',gap:8,padding:'10px 20px',borderRadius:11,background:'rgba(79,156,249,.13)',border:'1px solid rgba(79,156,249,.32)',color:'#93c5fd',fontSize:14,fontWeight:600,cursor:'pointer',transition:'all .15s'}}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(79,156,249,.22)'} onMouseLeave={e=>e.currentTarget.style.background='rgba(79,156,249,.13)'}>
              <Sparkles size={14}/> Get Started
            </button>
            <button style={{display:'flex',alignItems:'center',gap:8,padding:'10px 20px',borderRadius:11,background:'rgba(255,255,255,.055)',border:'1px solid rgba(255,255,255,.1)',color:'#8292a5',fontSize:14,fontWeight:600,cursor:'pointer',transition:'all .15s'}}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,.1)'} onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,.055)'}>
              <Mic size={14}/> Experience Demo
            </button>
          </div>
          {/* Signals */}
          <div style={{display:'flex',gap:9,position:'relative',zIndex:1}}>
            {[{l:'SIGNAL 1',t:'Neural Adaptation'},{l:'SIGNAL 2',t:'Cinematic Insights'},{l:'SIGNAL 3',t:'Personalized Roadmaps'}].map(s=>(
              <div key={s.l} style={{flex:1,background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.09)',borderRadius:10,padding:'10px 12px'}}>
                <div style={{fontSize:9,color:'#3d4f64',letterSpacing:'.1em',textTransform:'uppercase',marginBottom:4}}>{s.l}</div>
                <div style={{fontSize:12.5,color:'#e2e8f0',fontWeight:500}}>{s.t}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right Column ── */}
        <div style={{width:408,flexShrink:0,display:'flex',flexDirection:'column',gap:13}}>

          {/* AI Control Card */}
          <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:16,padding:'18px 18px 18px 20px',display:'flex',gap:14,alignItems:'center'}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:'flex',alignItems:'center',gap:7,marginBottom:9}}>
                <Activity size={13} color="#a78bfa"/>
                <span style={{fontSize:13,fontWeight:600,color:'#e2e8f0'}}>Cinematic AI Control</span>
              </div>
              <p style={{fontSize:12,color:'#4e5f72',lineHeight:1.6,marginBottom:15}}>
                Premium Framer Motion primitives: stagger reveal, scroll reveal, orb pulse, depth hover.
              </p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:7}}>
                {['Stagger Reveal','Scroll Reveal','Hover Depth','Orb Pulse'].map(b=>(
                  <button key={b} style={{padding:'8px 10px',borderRadius:8,background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.09)',color:'#8292a5',fontSize:11.5,cursor:'pointer',transition:'all .15s',fontWeight:500}}
                    onMouseEnter={e=>{e.currentTarget.style.background='rgba(139,92,246,.14)';e.currentTarget.style.color='#c4b5fd';e.currentTarget.style.borderColor='rgba(139,92,246,.28)';}}
                    onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.04)';e.currentTarget.style.color='#8292a5';e.currentTarget.style.borderColor='rgba(255,255,255,.09)';}}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <NeuralOrb size={128}/>
          </div>

          {/* Progress + Tutor row */}
          <div style={{display:'flex',gap:13}}>
            {/* Progress */}
            <div style={{flex:1,background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:16,padding:'16px'}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:8}}>
                <span style={{fontSize:12.5,fontWeight:600,color:'#e2e8f0'}}>Your Progress</span>
                <button style={{background:'none',border:'none',color:'#3d4f64',fontSize:11,cursor:'pointer',display:'flex',alignItems:'center',gap:2}}>This Week<ChevronDown size={10}/></button>
              </div>
              <div style={{fontSize:10,color:'#3d4f64',marginBottom:2}}>XP</div>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                <span style={{fontSize:27,fontWeight:800,color:'#e2e8f0',lineHeight:1}}>12,540</span>
                <div style={{display:'flex',alignItems:'center',gap:3}}>
                  <TrendingUp size={11} color="#22c55e"/>
                  <span style={{fontSize:11,color:'#22c55e',fontWeight:600}}>+12.5%</span>
                </div>
              </div>
              <div style={{height:46,marginBottom:10}}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART} margin={{top:2,right:0,left:0,bottom:0}}>
                    <defs>
                      <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f9cf9" stopOpacity={.32}/>
                        <stop offset="95%" stopColor="#4f9cf9" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke="#4f9cf9" strokeWidth={1.5} fill="url(#cg)" dot={false}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:9,paddingTop:9,borderTop:'1px solid rgba(255,255,255,.055)'}}>
                <div style={{width:30,height:30,borderRadius:'50%',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  <span style={{fontSize:10,fontWeight:800,color:'white'}}>24</span>
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:12,fontWeight:600,color:'#e2e8f0'}}>Level 24</div>
                  <div style={{fontSize:10,color:'#3d4f64'}}>A step closer to infinity.</div>
                </div>
                <Star size={17} color="#f59e0b" fill="#f59e0b"/>
              </div>
            </div>

            {/* AI Tutor */}
            <div style={{flex:1,background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:16,padding:'16px',display:'flex',flexDirection:'column'}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:11}}>
                <div style={{display:'flex',alignItems:'center',gap:6}}>
                  <Sparkles size={12} color="#a78bfa"/>
                  <span style={{fontSize:12.5,fontWeight:600,color:'#e2e8f0'}}>AI Tutor</span>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:4}}>
                  <div style={{width:7,height:7,borderRadius:'50%',background:'#22c55e',animation:'glowFast 2s ease-in-out infinite'}}/>
                  <span style={{fontSize:10.5,color:'#22c55e',fontWeight:500}}>Online</span>
                </div>
              </div>
              <div style={{display:'flex',justifyContent:'center',marginBottom:8}}>
                <NeuralOrb size={74}/>
              </div>
              <div style={{display:'flex',justifyContent:'flex-end',marginBottom:9}}>
                <div style={{background:'rgba(255,255,255,.055)',border:'1px solid rgba(255,255,255,.08)',borderRadius:8,padding:'5px 9px',display:'flex',gap:4}}>
                  {[0,1,2].map(i=><div key={i} style={{width:4,height:4,borderRadius:'50%',background:'#4e5f72',animation:`glow ${.9+i*.28}s ease-in-out infinite`,animationDelay:`${i*.18}s`}}/>)}
                </div>
              </div>
              <p style={{fontSize:11.5,color:'#4e5f72',textAlign:'center',marginBottom:12,lineHeight:1.55,flex:1}}>
                Ready to help you learn<br/>anything, any time.
              </p>
              <button onClick={()=>setActive('tutor')} style={{width:'100%',padding:'10px',borderRadius:10,border:'none',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',color:'white',fontSize:12.5,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:5,transition:'opacity .15s'}}
                onMouseEnter={e=>e.currentTarget.style.opacity='.82'} onMouseLeave={e=>e.currentTarget.style.opacity='1'}>
                Start a Conversation <ArrowRight size={12}/>
              </button>
            </div>
          </div>

          {/* Achievements */}
          <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:16,padding:'16px 18px'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
              <span style={{fontSize:13,fontWeight:600,color:'#e2e8f0'}}>Achievements</span>
              <button onClick={()=>setActive('achievements')} style={{background:'none',border:'none',color:'#4f9cf9',fontSize:12,cursor:'pointer',fontWeight:500}}>View All</button>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:13}}>
              <div style={{width:50,height:50,borderRadius:'50%',background:'linear-gradient(135deg,#f59e0b,#d97706)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,boxShadow:'0 0 18px rgba(245,158,11,.38)'}}>
                <Flame size={22} color="white"/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:600,color:'#e2e8f0',marginBottom:2}}>Streak Master</div>
                <div style={{fontSize:11,color:'#4e5f72',marginBottom:3}}>Learned for 15 days straight</div>
                <div style={{fontSize:11,color:'#f59e0b',fontWeight:600}}>+500 XP</div>
              </div>
              <div style={{display:'flex',gap:6}}>
                {[{bg:'linear-gradient(135deg,#f59e0b,#d97706)',I:Flame},{bg:'linear-gradient(135deg,#4f9cf9,#2563eb)',I:Star},{bg:'linear-gradient(135deg,#8b5cf6,#6d28d9)',I:Trophy},{bg:'linear-gradient(135deg,#a855f7,#7e22ce)',I:Shield}].map(({bg,I},i)=>(
                  <div key={i} className="badge-hover" style={{width:28,height:28,borderRadius:'50%',background:bg,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',transition:'transform .15s'}}>
                    <I size={12} color="white"/>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
                <span style={{fontSize:11,color:'#4e5f72'}}>Next Reward</span>
                <span style={{fontSize:11,color:'#8292a5',fontWeight:500}}>75%</span>
              </div>
              <div style={{height:5,background:'rgba(255,255,255,.07)',borderRadius:3}}>
                <div style={{width:'75%',height:'100%',background:'linear-gradient(90deg,#4f9cf9,#8b5cf6)',borderRadius:3}}/>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Modules ── */}
      <div style={{display:'flex',gap:15,paddingBottom:16}}>
        <div style={{flex:'1 1 0',minWidth:0,background:'rgba(11,9,30,.75)',border:'1px solid rgba(255,255,255,.06)',borderRadius:16,padding:'18px 18px',display:'flex',gap:6}}>
          {[
            {label:'Infinite Potential',desc:'Unleash limitless possibilities.',sym:'∞',color:'#4f9cf9'},
            {label:'AI + Neural Intelligence',desc:'Powered by next-gen AI systems.',sym:'◈',color:'#4f9cf9'},
            {label:'Learning Evolution',desc:'Personalized learning that evolves.',sym:'⊗',color:'#4f9cf9'},
            {label:'Growth Progression',desc:'Track. Improve. Level up.',sym:'↑',color:'#4f9cf9'},
            {label:'Wisdom Insight',desc:'Deep insights for smarter decisions.',sym:'⊕',color:'#4f9cf9'},
          ].map(({label,desc,sym,color})=>(
            <div key={label} className="module-hover" style={{flex:1,textAlign:'center',padding:'4px 6px',borderRadius:11,cursor:'pointer',transition:'all .15s'}}>
              <div style={{fontSize:30,color,marginBottom:10,fontWeight:300,lineHeight:1}}>{sym}</div>
              <div style={{fontSize:12,fontWeight:600,color:'#e2e8f0',marginBottom:5,lineHeight:1.3}}>{label}</div>
              <div style={{fontSize:10.5,color:'#3d4f64',lineHeight:1.5}}>{desc}</div>
            </div>
          ))}
        </div>
        <div style={{width:408,flexShrink:0}}/>
      </div>

      {/* ── Ticker ── */}
      <div style={{margin:'0 -22px',background:'rgba(255,255,255,.018)',borderTop:'1px solid rgba(255,255,255,.05)',padding:'9px 0',overflow:'hidden',flexShrink:0}}>
        <div style={{display:'flex',gap:48,animation:'ticker 28s linear infinite',whiteSpace:'nowrap'}}>
          {[...Array(2)].flatMap(()=>[
            {s:'●',t:'ONYX News',c:'#4f9cf9'},{s:'⊕',t:'New Course: AI Agents Mastery',c:'#8b5cf6'},
            {s:'⊞',t:'Platform Update v2.1.0',c:'#4f9cf9'},{s:'⊙',t:'10K+ learners joined this week',c:'#22c55e'},
          ]).map((it,i)=>(
            <div key={i} style={{display:'inline-flex',alignItems:'center',gap:8,paddingLeft:i===0?'22px':0}}>
              <span style={{color:it.c,fontSize:9}}>{it.s}</span>
              <span style={{fontSize:12,color:'#8292a5'}}>{it.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── AI TUTOR PAGE ─── */
function TutorPage() {
  const [msgs, setMsgs] = useState([{role:'assistant',content:"Hello! I'm ONYX AI Tutor. I can explain concepts, guide practice, generate quizzes, debug code, or summarize lessons. What would you like to explore today?"}]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('Explain Concept');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:'smooth'}); },[msgs]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const newMsgs = [...msgs, {role:'user',content:text}];
    setMsgs(newMsgs); setInput(''); setLoading(true);
    try {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          model:'claude-sonnet-4-20250514', max_tokens:1000,
          system:`You are ONYX AI Tutor, an advanced educational AI. Current mode: ${mode}. Be concise, adaptive, and educational. Use markdown sparingly.`,
          messages: newMsgs.map(m=>({role:m.role,content:m.content}))
        })
      });
      const d = await r.json();
      setMsgs(m=>[...m,{role:'assistant',content:d.content[0].text}]);
    } catch { setMsgs(m=>[...m,{role:'assistant',content:"I'm having trouble connecting right now. Please try again."}]); }
    setLoading(false);
  };

  return (
    <div style={{display:'flex',height:'100%',animation:'fadeSlide .35s ease-out'}}>
      {/* Sidebar */}
      <div style={{width:230,borderRight:'1px solid rgba(255,255,255,.055)',padding:'20px 14px',display:'flex',flexDirection:'column',gap:6,background:'rgba(9,9,25,.6)',flexShrink:0}}>
        <div style={{fontSize:11,color:'#3d4f64',letterSpacing:'.08em',textTransform:'uppercase',marginBottom:6,paddingLeft:8}}>Tutor Mode</div>
        {['Explain Concept','Guide Practice','Generate Quiz','Debug Code','Summarize Lesson'].map(m=>(
          <button key={m} onClick={()=>{setMode(m);setMsgs([{role:'assistant',content:`Switched to **${m}** mode. How can I help?`}]);}} style={{
            padding:'10px 12px',borderRadius:10,border:'none',cursor:'pointer',textAlign:'left',
            background: mode===m?'rgba(139,92,246,.15)':'transparent',
            color: mode===m?'#c4b5fd':'#64748b',
            borderLeft: mode===m?'2px solid #8b5cf6':'2px solid transparent',
            fontSize:13,fontWeight:mode===m?600:400,transition:'all .15s',
          }}
          onMouseEnter={e=>{if(mode!==m){e.currentTarget.style.background='rgba(255,255,255,.03)';e.currentTarget.style.color='#94a3b8';}}}
          onMouseLeave={e=>{if(mode!==m){e.currentTarget.style.background='transparent';e.currentTarget.style.color='#64748b';}}}>
            {m}
          </button>
        ))}
        <div style={{marginTop:'auto',padding:'16px 8px 0',borderTop:'1px solid rgba(255,255,255,.045)'}}>
          <div style={{display:'flex',justifyContent:'center',marginBottom:12}}><NeuralOrb size={90}/></div>
          <div style={{fontSize:12,color:'#4e5f72',textAlign:'center',lineHeight:1.5}}>ONYX adapts to your learning style continuously.</div>
        </div>
      </div>
      {/* Chat */}
      <div style={{flex:1,display:'flex',flexDirection:'column',padding:'20px 24px',gap:0}}>
        <div style={{flex:1,overflowY:'auto',display:'flex',flexDirection:'column',gap:12,paddingBottom:16}}>
          {msgs.map((m,i)=>(
            <div key={i} style={{display:'flex',gap:10,alignItems:'flex-start',animation:'slideIn .25s ease-out',flexDirection:m.role==='user'?'row-reverse':'row'}}>
              {m.role==='assistant' && <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,#4f46e5,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:2}}><OnyxLogo size={22}/></div>}
              {m.role==='user' && <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontSize:13,fontWeight:700,color:'white',marginTop:2}}>N</div>}
              <div style={{maxWidth:'75%',background:m.role==='user'?'rgba(79,156,249,.14)':'rgba(255,255,255,.04)',border:`1px solid ${m.role==='user'?'rgba(79,156,249,.25)':'rgba(255,255,255,.07)'}`,borderRadius:14,padding:'11px 15px',fontSize:13.5,color:'#d1d9e6',lineHeight:1.65,whiteSpace:'pre-wrap'}}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && <div style={{display:'flex',gap:10,alignItems:'center'}}>
            <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,#4f46e5,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center'}}><OnyxLogo size={22}/></div>
            <div style={{background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.07)',borderRadius:14,padding:'12px 16px',display:'flex',gap:5}}>
              {[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:'50%',background:'#4e5f72',animation:`glow ${.8+i*.25}s ease-in-out infinite`,animationDelay:`${i*.18}s`}}/>)}
            </div>
          </div>}
          <div ref={endRef}/>
        </div>
        <div style={{display:'flex',gap:10,padding:'14px 0 0',borderTop:'1px solid rgba(255,255,255,.055)'}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&!e.shiftKey&&send()}
            placeholder={`${mode}...`}
            style={{flex:1,background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)',borderRadius:12,padding:'12px 16px',color:'#e2e8f0',fontSize:14,outline:'none',transition:'border .15s'}}
            onFocus={e=>e.target.style.borderColor='rgba(139,92,246,.4)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'}/>
          <button onClick={send} disabled={loading||!input.trim()} style={{padding:'12px 18px',borderRadius:12,border:'none',background:loading||!input.trim()?'rgba(255,255,255,.06)':'linear-gradient(135deg,#4f9cf9,#8b5cf6)',color:loading||!input.trim()?'#3d4f64':'white',cursor:loading||!input.trim()?'not-allowed':'pointer',transition:'all .15s',display:'flex',alignItems:'center',gap:6,fontSize:13,fontWeight:600}}>
            <Send size={14}/> Send
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── DASHBOARD PAGE ─── */
function DashboardPage() {
  const dayData = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>({d,xp:[40,65,30,90,55,80,45][i]}));
  return (
    <div style={{padding:'22px',animation:'fadeSlide .35s ease-out'}}>
      <h2 style={{fontSize:20,fontWeight:700,color:'#e2e8f0',marginBottom:18}}>Learning Dashboard</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginBottom:18}}>
        {[{l:'Total XP',v:'48,230',d:'+8.4%',c:'#4f9cf9'},{l:'Streak',v:'15 Days',d:'Personal Best',c:'#f59e0b'},{l:'Courses',v:'7 Active',d:'3 Completed',c:'#8b5cf6'},{l:'Mastery',v:'72%',d:'+5.2%',c:'#22c55e'}].map(s=>(
          <div key={s.l} style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,padding:'16px 18px'}}>
            <div style={{fontSize:11,color:'#3d4f64',marginBottom:6}}>{s.l}</div>
            <div style={{fontSize:22,fontWeight:700,color:s.c,marginBottom:3}}>{s.v}</div>
            <div style={{fontSize:11,color:'#4e5f72'}}>{s.d}</div>
          </div>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:14}}>
        <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,padding:'18px'}}>
          <div style={{fontSize:13,fontWeight:600,color:'#e2e8f0',marginBottom:14}}>Weekly XP</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={dayData} margin={{top:0,right:0,left:-30,bottom:0}}>
              <XAxis dataKey="d" tick={{fill:'#3d4f64',fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:'#3d4f64',fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:'#0d0a26',border:'1px solid rgba(255,255,255,.1)',borderRadius:8,color:'#e2e8f0',fontSize:12}} cursor={{fill:'rgba(255,255,255,.04)'}}/>
              <Bar dataKey="xp" fill="url(#bg)" radius={[4,4,0,0]}/>
              <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b5cf6"/><stop offset="100%" stopColor="#4f9cf9"/></linearGradient></defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,padding:'18px',display:'flex',flexDirection:'column',gap:14}}>
          <div style={{fontSize:13,fontWeight:600,color:'#e2e8f0'}}>Active Courses</div>
          {[{n:'Machine Learning Basics',p:68,c:'#4f9cf9'},{n:'React Advanced Patterns',p:45,c:'#8b5cf6'},{n:'Data Structures',p:82,c:'#22c55e'}].map(c=>(
            <div key={c.n}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
                <span style={{fontSize:12,color:'#94a3b8'}}>{c.n}</span>
                <span style={{fontSize:12,color:c.c,fontWeight:600}}>{c.p}%</span>
              </div>
              <div style={{height:4,background:'rgba(255,255,255,.07)',borderRadius:2}}>
                <div style={{width:`${c.p}%`,height:'100%',background:c.c,borderRadius:2}}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── COURSES PAGE ─── */
function CoursesPage() {
  const courses = [
    {t:'Machine Learning Fundamentals',cat:'AI/ML',p:68,diff:'Intermediate',time:'24h remaining',color:'#4f9cf9'},
    {t:'React Advanced Patterns',cat:'Frontend',p:45,diff:'Advanced',time:'36h remaining',color:'#8b5cf6'},
    {t:'Data Structures & Algorithms',cat:'CS Basics',p:82,diff:'Intermediate',time:'8h remaining',color:'#22c55e'},
    {t:'Neural Networks Deep Dive',cat:'AI/ML',p:20,diff:'Advanced',time:'48h remaining',color:'#a78bfa'},
    {t:'System Design Mastery',cat:'Architecture',p:55,diff:'Expert',time:'18h remaining',color:'#f59e0b'},
    {t:'TypeScript Complete Guide',cat:'Frontend',p:90,diff:'Beginner',time:'2h remaining',color:'#22d3ee'},
  ];
  return (
    <div style={{padding:'22px',animation:'fadeSlide .35s ease-out'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
        <h2 style={{fontSize:20,fontWeight:700,color:'#e2e8f0'}}>Courses</h2>
        <div style={{display:'flex',gap:8}}>
          {['All','In Progress','Completed','Recommended'].map(f=>(
            <button key={f} style={{padding:'6px 14px',borderRadius:8,border:'1px solid rgba(255,255,255,.1)',background:'rgba(255,255,255,.04)',color:'#8292a5',fontSize:12,cursor:'pointer',fontWeight:500}}
              onMouseEnter={e=>{e.currentTarget.style.color='#e2e8f0';e.currentTarget.style.borderColor='rgba(139,92,246,.3)';}}
              onMouseLeave={e=>{e.currentTarget.style.color='#8292a5';e.currentTarget.style.borderColor='rgba(255,255,255,.1)';}}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
        {courses.map(c=>(
          <div key={c.t} className="card-hover" style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,padding:'18px',cursor:'pointer',transition:'all .2s'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
              <span style={{fontSize:11,background:`${c.color}22`,color:c.color,padding:'3px 9px',borderRadius:6,fontWeight:600,border:`1px solid ${c.color}44`}}>{c.cat}</span>
              <span style={{fontSize:11,color:'#3d4f64'}}>{c.diff}</span>
            </div>
            <div style={{fontSize:14,fontWeight:600,color:'#e2e8f0',marginBottom:6,lineHeight:1.3}}>{c.t}</div>
            <div style={{fontSize:11.5,color:'#3d4f64',marginBottom:14,display:'flex',alignItems:'center',gap:4}}>
              <Clock size={11}/>{c.time}
            </div>
            <div style={{marginBottom:10}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
                <span style={{fontSize:11,color:'#4e5f72'}}>Progress</span>
                <span style={{fontSize:11,color:c.color,fontWeight:600}}>{c.p}%</span>
              </div>
              <div style={{height:4,background:'rgba(255,255,255,.07)',borderRadius:2}}>
                <div style={{width:`${c.p}%`,height:'100%',background:c.color,borderRadius:2}}/>
              </div>
            </div>
            <button style={{width:'100%',padding:'8px',borderRadius:9,background:`${c.color}18`,color:c.color,fontSize:12,fontWeight:600,cursor:'pointer',border:`1px solid ${c.color}35`,transition:'all .15s'}}
              onMouseEnter={e=>e.currentTarget.style.background=`${c.color}30`} onMouseLeave={e=>e.currentTarget.style.background=`${c.color}18`}>
              {c.p===0?'Start Course':c.p===100?'Review':'Continue'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── ANALYTICS PAGE ─── */
function AnalyticsPage() {
  // Move impure randomness to lazy initialization to satisfy purity rules.
  const [data] = useState(()=> Array.from({length:30},(_,i)=>({d:`D${i+1}`,v:Math.floor(30+Math.sin(i/3)*25+Math.random()*20)})));
  return (
    <div style={{padding:'22px',animation:'fadeSlide .35s ease-out'}}>
      <h2 style={{fontSize:20,fontWeight:700,color:'#e2e8f0',marginBottom:18}}>Learning Analytics</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14,marginBottom:14}}>
        <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,padding:'18px'}}>
          <div style={{fontSize:13,fontWeight:600,color:'#e2e8f0',marginBottom:14}}>30-Day Learning Activity</div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={data} margin={{top:4,right:0,left:-30,bottom:0}}>
              <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8b5cf6" stopOpacity={.4}/><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="d" tick={false} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:'#3d4f64',fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:'#0d0a26',border:'1px solid rgba(255,255,255,.1)',borderRadius:8,color:'#e2e8f0',fontSize:12}}/>
              <Area type="monotone" dataKey="v" stroke="#8b5cf6" strokeWidth={2} fill="url(#ag)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,padding:'18px',display:'flex',flexDirection:'column',gap:12}}>
          <div style={{fontSize:13,fontWeight:600,color:'#e2e8f0'}}>Mastery Breakdown</div>
          {[{s:'Machine Learning',v:72,c:'#4f9cf9'},{s:'Web Development',v:88,c:'#22c55e'},{s:'Data Structures',v:55,c:'#f59e0b'},{s:'System Design',v:41,c:'#8b5cf6'}].map(s=>(
            <div key={s.s}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
                <span style={{fontSize:12,color:'#94a3b8'}}>{s.s}</span>
                <span style={{fontSize:12,color:s.c,fontWeight:600}}>{s.v}%</span>
              </div>
              <div style={{height:6,background:'rgba(255,255,255,.07)',borderRadius:3}}>
                <div style={{width:`${s.v}%`,height:'100%',background:`linear-gradient(90deg,${s.c},${s.c}88)`,borderRadius:3}}/>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14}}>
        {[{l:'Focus Score',v:'94/100',c:'#22c55e'},{l:'Avg Session',v:'42 min',c:'#4f9cf9'},{l:'Completion Rate',v:'78%',c:'#8b5cf6'},{l:'Knowledge Retained',v:'86%',c:'#f59e0b'}].map(s=>(
          <div key={s.l} style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:12,padding:'16px'}}>
            <div style={{fontSize:11,color:'#3d4f64',marginBottom:6}}>{s.l}</div>
            <div style={{fontSize:22,fontWeight:700,color:s.c}}>{s.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── ACHIEVEMENTS PAGE ─── */
function AchievementsPage() {
  const badges = [
    {n:'Streak Master',d:'15-day learning streak',xp:500,c:'#f59e0b',I:Flame,unlocked:true},
    {n:'Deep Diver',d:'Completed 3 advanced courses',xp:750,c:'#4f9cf9',I:Star,unlocked:true},
    {n:'Night Owl',d:'Studied past midnight 5 times',xp:250,c:'#8b5cf6',I:Eye,unlocked:true},
    {n:'Speed Runner',d:'Finished a course in 2 days',xp:400,c:'#22c55e',I:TrendingUp,unlocked:true},
    {n:'AI Whisperer',d:'Complete Neural Networks course',xp:1000,c:'#a78bfa',I:Brain,unlocked:false},
    {n:'Code Sage',d:'Debug 50 exercises correctly',xp:600,c:'#22d3ee',I:Code2,unlocked:false},
  ];
  return (
    <div style={{padding:'22px',animation:'fadeSlide .35s ease-out'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
        <h2 style={{fontSize:20,fontWeight:700,color:'#e2e8f0'}}>Achievements</h2>
        <div style={{fontSize:13,color:'#4e5f72'}}>4 of 6 unlocked</div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
        {badges.map(b=>(
          <div key={b.n} className="card-hover" style={{background:'rgba(13,10,38,.85)',border:`1px solid ${b.unlocked?'rgba(255,255,255,.075)':'rgba(255,255,255,.04)'}`,borderRadius:14,padding:'20px',cursor:'pointer',transition:'all .2s',opacity:b.unlocked?1:.5,display:'flex',alignItems:'center',gap:14}}>
            <div style={{width:52,height:52,borderRadius:'50%',background:b.unlocked?`linear-gradient(135deg,${b.c},${b.c}88)`:'rgba(255,255,255,.06)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,boxShadow:b.unlocked?`0 0 18px ${b.c}40`:'none'}}>
              <b.I size={22} color={b.unlocked?'white':'#3d4f64'}/>
            </div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:13.5,fontWeight:600,color:b.unlocked?'#e2e8f0':'#3d4f64',marginBottom:3}}>{b.n}</div>
              <div style={{fontSize:11.5,color:'#4e5f72',marginBottom:5}}>{b.d}</div>
              <div style={{fontSize:12,color:b.unlocked?b.c:'#3d4f64',fontWeight:600}}>{b.unlocked?`+${b.xp} XP`:'Locked'}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── LABS PAGE ─── */
function LabsPage() {
  const [code, setCode] = useState(`// ONYX Labs — AI-Assisted Coding\n// Challenge: Implement binary search\n\nfunction binarySearch(arr, target) {\n  // Your solution here\n  \n}\n\nconsole.log(binarySearch([1,3,5,7,9,11,13], 7)); // → 3`);
  const [output, setOutput] = useState('');
  const run = () => {
    try {
      const logs: string[] = [];
      const mockConsole = {log:(...a: any[])=>logs.push(a.join(' '))};
      new Function('console', code)(mockConsole);
      setOutput(logs.join('\n') || '(no output)');
    } catch(e: any) { setOutput(`Error: ${e?.message ?? String(e)}`); }
  };
  return (
    <div style={{padding:'22px',animation:'fadeSlide .35s ease-out',display:'flex',flexDirection:'column',gap:16}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <h2 style={{fontSize:20,fontWeight:700,color:'#e2e8f0'}}>ONYX Labs</h2>
        <div style={{display:'flex',gap:8}}>
          <button onClick={run} style={{padding:'8px 18px',borderRadius:9,border:'none',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',color:'white',fontSize:13,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6}}>
            <Play size={13}/> Run Code
          </button>
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
        <div style={{background:'rgba(13,10,38,.9)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,overflow:'hidden'}}>
          <div style={{padding:'12px 16px',borderBottom:'1px solid rgba(255,255,255,.055)',display:'flex',alignItems:'center',gap:8}}>
            <Terminal size={13} color="#4f9cf9"/><span style={{fontSize:12.5,color:'#94a3b8',fontWeight:600}}>Editor</span>
          </div>
          <textarea value={code} onChange={e=>setCode(e.target.value)} style={{width:'100%',height:320,background:'transparent',border:'none',color:'#c4b5fd',fontSize:13,fontFamily:'JetBrains Mono,Fira Code,monospace',padding:'14px 16px',outline:'none',resize:'none',lineHeight:1.7}}/>
        </div>
        <div style={{background:'rgba(13,10,38,.9)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,overflow:'hidden'}}>
          <div style={{padding:'12px 16px',borderBottom:'1px solid rgba(255,255,255,.055)',display:'flex',alignItems:'center',gap:8}}>
            <Hash size={13} color="#22c55e"/><span style={{fontSize:12.5,color:'#94a3b8',fontWeight:600}}>Output</span>
          </div>
          <div style={{padding:'14px 16px',height:320,overflowY:'auto',fontFamily:'JetBrains Mono,monospace',fontSize:13,color:output.startsWith('Error')?'#f87171':'#86efac',lineHeight:1.7}}>
            {output||<span style={{color:'#3d4f64'}}>Run code to see output...</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SIMPLE PAGES ─── */
function SimplePage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{padding:'22px',animation:'fadeSlide .35s ease-out'}}>
      <h2 style={{fontSize:20,fontWeight:700,color:'#e2e8f0',marginBottom:18}}>{title}</h2>
      {children}
    </div>
  );
}

function CommunityPage() {
  const posts = [
    {u:'Alex K.',t:'Just finished the Neural Networks course — mind blown! 🤯',time:'2m ago',likes:24,tags:['AI/ML']},
    {u:'Sarah M.',t:'Anyone else finding the binary trees module challenging? Tips welcome!',time:'15m ago',likes:8,tags:['CS Basics']},
    {u:'Dev Patel',t:'Created a study group for System Design. DM if interested!',time:'1h ago',likes:31,tags:['Architecture']},
    {u:'Priya S.',t:'Hit Level 30 today! The streak system is incredibly motivating.',time:'2h ago',likes:52,tags:['Achievement']},
  ];
  return (
    <SimplePage title="Community">
      <div style={{display:'grid',gridTemplateColumns:'1fr 300px',gap:14}}>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {posts.map((p,i)=>(
            <div key={i} className="card-hover" style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:13,padding:'16px',cursor:'pointer',transition:'all .2s'}}>
              <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
                <div style={{width:34,height:34,borderRadius:'50%',background:`linear-gradient(135deg,${['#4f9cf9','#8b5cf6','#22c55e','#f59e0b'][i]},${['#8b5cf6','#4f46e5','#16a34a','#d97706'][i]})`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,fontWeight:700,color:'white'}}>{p.u[0]}</div>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:'#e2e8f0'}}>{p.u}</div>
                  <div style={{fontSize:11,color:'#3d4f64'}}>{p.time}</div>
                </div>
                {p.tags.map(t=><span key={t} style={{marginLeft:'auto',fontSize:10.5,background:'rgba(139,92,246,.15)',color:'#a78bfa',padding:'2px 8px',borderRadius:6,fontWeight:600}}>{t}</span>)}
              </div>
              <div style={{fontSize:13.5,color:'#d1d9e6',lineHeight:1.55,marginBottom:10}}>{p.t}</div>
              <div style={{display:'flex',gap:14}}>
                <button style={{background:'none',border:'none',color:'#4e5f72',fontSize:12,cursor:'pointer',display:'flex',alignItems:'center',gap:4}}
                  onMouseEnter={e=>e.currentTarget.style.color='#e2e8f0'} onMouseLeave={e=>e.currentTarget.style.color='#4e5f72'}>
                  ♥ {p.likes}
                </button>
                <button style={{background:'none',border:'none',color:'#4e5f72',fontSize:12,cursor:'pointer'}}
                  onMouseEnter={e=>e.currentTarget.style.color='#e2e8f0'} onMouseLeave={e=>e.currentTarget.style.color='#4e5f72'}>
                  💬 Reply
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:12}}>
          <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:13,padding:'16px'}}>
            <div style={{fontSize:13,fontWeight:600,color:'#e2e8f0',marginBottom:12}}>Active Groups</div>
            {['ML Study Circle','Frontend Guild','Algorithm Masters','System Architects'].map(g=>(
              <div key={g} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'8px 0',borderBottom:'1px solid rgba(255,255,255,.04)'}}>
                <span style={{fontSize:12.5,color:'#94a3b8'}}>{g}</span>
                <button style={{fontSize:11,color:'#4f9cf9',background:'none',border:'none',cursor:'pointer',fontWeight:600}}>Join</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SimplePage>
  );
}

function ProfilePage() {
  return (
    <SimplePage title="Profile">
      <div style={{display:'grid',gridTemplateColumns:'300px 1fr',gap:14}}>
        <div style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,padding:'22px',textAlign:'center'}}>
          <div style={{width:80,height:80,borderRadius:'50%',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,fontWeight:700,color:'white',margin:'0 auto 14px'}}>N</div>
          <div style={{fontSize:18,fontWeight:700,color:'#e2e8f0',marginBottom:3}}>Neural Learner</div>
          <div style={{fontSize:12.5,color:'#4e5f72',marginBottom:14}}>neural_learner@onyx.ai</div>
          <div style={{display:'flex',justifyContent:'center',gap:4,marginBottom:16}}>
            <div style={{background:'rgba(139,92,246,.15)',border:'1px solid rgba(139,92,246,.3)',borderRadius:8,padding:'5px 12px',fontSize:12,color:'#a78bfa',fontWeight:600}}>Level 24</div>
            <div style={{background:'rgba(245,158,11,.15)',border:'1px solid rgba(245,158,11,.3)',borderRadius:8,padding:'5px 12px',fontSize:12,color:'#f59e0b',fontWeight:600}}>ONYX PRO</div>
          </div>
          <div style={{fontSize:12,color:'#3d4f64',lineHeight:1.55}}>AI & Machine Learning enthusiast exploring the frontiers of adaptive education.</div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:13}}>
          {[{l:'Display Name',v:'Neural Learner'},{l:'Email',v:'neural_learner@onyx.ai'},{l:'Bio',v:'AI & ML enthusiast exploring adaptive education.'},{l:'Learning Goal',v:'Master Machine Learning in 6 months'}].map(f=>(
            <div key={f.l}>
              <div style={{fontSize:11.5,color:'#4e5f72',marginBottom:6,fontWeight:500}}>{f.l}</div>
              <input defaultValue={f.v} style={{width:'100%',background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.09)',borderRadius:9,padding:'10px 14px',color:'#e2e8f0',fontSize:13.5,outline:'none'}}
                onFocus={e=>e.target.style.borderColor='rgba(139,92,246,.4)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.09)'}/>
            </div>
          ))}
          <button style={{alignSelf:'flex-start',padding:'10px 22px',borderRadius:10,border:'none',background:'linear-gradient(135deg,#4f9cf9,#8b5cf6)',color:'white',fontSize:13,fontWeight:600,cursor:'pointer',marginTop:4}}>Save Changes</button>
        </div>
      </div>
    </SimplePage>
  );
}

function SettingsPage() {
  const [vals, setVals] = useState({theme:'dark',anim:true,notif:true,ai:'balanced'});
  const toggle = (k: string) => setVals(v=>({...v,[k]:!(v as any)[k]}));
  const Toggle = ({k}: {k: string}) => (
    <div onClick={()=>toggle(k)} style={{width:42,height:24,borderRadius:12,background:(vals as any)[k]?'linear-gradient(135deg,#4f9cf9,#8b5cf6)':'rgba(255,255,255,.1)',cursor:'pointer',position:'relative',transition:'all .2s',flexShrink:0}}>
      <div style={{position:'absolute',top:3,left:(vals as any)[k]?'calc(100% - 21px)':3,width:18,height:18,borderRadius:'50%',background:'white',transition:'left .2s'}}/>
    </div>
  );
  return (
    <SimplePage title="Settings">
      <div style={{maxWidth:560,display:'flex',flexDirection:'column',gap:10}}>
        {[
          {s:'Appearance',items:[{l:'Dark Mode',sub:'Neural dark theme',k:'theme'}]},
          {s:'Motion',items:[{l:'Animations',sub:'Enable cinematic transitions',k:'anim'}]},
          {s:'Notifications',items:[{l:'Push Notifications',sub:'Learning reminders and updates',k:'notif'}]},
        ].map(sec=>(
          <div key={sec.s} style={{background:'rgba(13,10,38,.85)',border:'1px solid rgba(255,255,255,.075)',borderRadius:14,overflow:'hidden'}}>
            <div style={{padding:'12px 18px 10px',borderBottom:'1px solid rgba(255,255,255,.055)',fontSize:12,color:'#4e5f72',letterSpacing:'.06em',textTransform:'uppercase',fontWeight:600}}>{sec.s}</div>
            {sec.items.map(it=>(
              <div key={it.l} style={{padding:'14px 18px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div>
                  <div style={{fontSize:14,color:'#e2e8f0',fontWeight:500,marginBottom:2}}>{it.l}</div>
                  <div style={{fontSize:12,color:'#4e5f72'}}>{it.sub}</div>
                </div>
                <Toggle k={it.k}/>
              </div>
            ))}
          </div>
        ))}
      </div>
    </SimplePage>
  );
}

/* ─── LOGIN PAGE ─── */
function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('demo@onyx.ai');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!email) { setErr('Please enter your email.'); return; }
    setLoading(true); setErr('');
    await new Promise(r=>setTimeout(r,900));
    setLoading(false);
    onLogin();
  };

  return (
    <div style={{minHeight:'100vh',background:'#060613',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden',fontFamily:'Inter,system-ui,sans-serif'}}>
      {/* Background orb */}
      <div style={{position:'absolute',inset:0,background:'radial-gradient(circle at 50% 30%,rgba(139,92,246,.15) 0%,transparent 60%)',pointerEvents:'none'}}/>
      <div style={{position:'absolute',right:'15%',top:'20%',width:300,height:300,borderRadius:'50%',background:'radial-gradient(circle,rgba(79,156,249,.08),transparent 70%)',animation:'glow 6s ease-in-out infinite',pointerEvents:'none'}}/>
      
      <div style={{width:400,background:'rgba(13,10,38,.9)',border:'1px solid rgba(255,255,255,.1)',borderRadius:20,padding:'36px 36px 32px',backdropFilter:'blur(20px)',animation:'fadeSlide .5s ease-out'}}>
        {/* Logo */}
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',marginBottom:28}}>
          <OnyxLogo size={52}/>
          <div style={{fontSize:22,fontWeight:800,color:'#e2e8f0',letterSpacing:'.06em',marginTop:10}}>ONYX</div>
          <div style={{fontSize:12,color:'#3d4f64',letterSpacing:'.08em',marginTop:2}}>Future Operating System</div>
        </div>

        <div style={{marginBottom:24}}>
          <div style={{fontSize:18,fontWeight:700,color:'#e2e8f0',marginBottom:4}}>Welcome back</div>
          <div style={{fontSize:13,color:'#4e5f72'}}>Sign in to your adaptive learning environment</div>
        </div>

        <div style={{display:'flex',flexDirection:'column',gap:13}}>
          <div>
            <div style={{fontSize:12,color:'#64748b',marginBottom:6,fontWeight:500}}>Email</div>
            <div style={{position:'relative'}}>
              <Mail size={15} color="#3d4f64" style={{position:'absolute',left:13,top:'50%',transform:'translateY(-50%)'}}/>
              <input value={email} onChange={e=>{setEmail(e.target.value);setErr('');}} type="email" placeholder="you@onyx.ai"
                style={{width:'100%',background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)',borderRadius:10,padding:'11px 14px 11px 38px',color:'#e2e8f0',fontSize:14,outline:'none',transition:'border .15s'}}
                onFocus={e=>e.target.style.borderColor='rgba(139,92,246,.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'}/>
            </div>
          </div>
          <div>
            <div style={{fontSize:12,color:'#64748b',marginBottom:6,fontWeight:500}}>Password</div>
            <div style={{position:'relative'}}>
              <Lock size={15} color="#3d4f64" style={{position:'absolute',left:13,top:'50%',transform:'translateY(-50%)'}}/>
              <input value={pass} onChange={e=>{setPass(e.target.value);setErr('');}} type={show?'text':'password'} placeholder="••••••••"
                style={{width:'100%',background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)',borderRadius:10,padding:'11px 38px 11px 38px',color:'#e2e8f0',fontSize:14,outline:'none',transition:'border .15s'}}
                onFocus={e=>e.target.style.borderColor='rgba(139,92,246,.5)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'}
                onKeyDown={e=>e.key==='Enter'&&handleLogin()}/>
              <button onClick={()=>setShow(s=>!s)} style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'#3d4f64'}}>
                {show?<EyeOff size={15}/>:<Eye size={15}/>}
              </button>
            </div>
          </div>
          {err && <div style={{fontSize:12,color:'#f87171'}}>{err}</div>}
          <button onClick={handleLogin} disabled={loading} style={{width:'100%',padding:'13px',borderRadius:12,border:'none',background:loading?'rgba(255,255,255,.06)':'linear-gradient(135deg,#4f9cf9,#8b5cf6)',color:loading?'#4e5f72':'white',fontSize:14,fontWeight:700,cursor:loading?'not-allowed':'pointer',transition:'all .2s',display:'flex',alignItems:'center',justifyContent:'center',gap:8,marginTop:2}}>
            {loading?<><div style={{width:16,height:16,border:'2px solid rgba(255,255,255,.3)',borderTopColor:'white',borderRadius:'50%',animation:'spin .8s linear infinite'}}/> Signing in...</>:'Sign In'}
          </button>
          <div style={{textAlign:'center',fontSize:11.5,color:'#3d4f64',paddingTop:4}}>
            Demo: use any email • password optional
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── APP ─── */
export default function ONYXDashboardApp() {
  const [auth, setAuth] = useState(() => readSession().isAuthed);
  type Page = 'home'|'dashboard'|'tutor'|'courses'|'analytics'|'achievements'|'labs'|'community'|'profile'|'settings';
  const [page, setPage] = useState<Page>('home');

  const pages: Record<Page, React.ReactNode> = {
    home: <HomePage setActive={(id)=>setPage(id as Page)}/> ,
    dashboard: <DashboardPage/>,
    tutor: <TutorPage/>,
    courses: <CoursesPage/>,
    analytics: <AnalyticsPage/>,
    achievements: <AchievementsPage/>,
    labs: <LabsPage/>,
    community: <CommunityPage/>,
    profile: <ProfilePage/>,
    settings: <SettingsPage/>,
  };

  if (!auth) return (
    <>
      <style>{CSS}</style>
      <LoginPage onLogin={()=>setAuth(true)}/>
    </>
  );

  return (
    <>
      <style>{CSS}</style>
      <div style={{display:'flex',minHeight:'100vh',background:C.bg,color:C.text,fontFamily:'Inter,system-ui,sans-serif',overflowY:'auto'}}>
        <Sidebar active={page} setActive={(id)=>setPage(id as Page)}/>
        <div style={{flex:1,display:'flex',flexDirection:'column',minWidth:0}}>
          <TopNav setActive={(id)=>setPage(id as Page)}/>
          <main style={{flex:1,overflowY:'auto',overflowX:'hidden'}}>
            {pages[page]}
          </main>
        </div>
      </div>
    </>
  );
}
