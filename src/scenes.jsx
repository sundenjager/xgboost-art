import React,{useState,useMemo,useEffect} from 'react';
import {motion,useScroll,useTransform,useMotionValue,animate} from 'framer-motion';
import katex from 'katex';
import {LineChart,Line,BarChart,Bar,Cell,XAxis,YAxis,ResponsiveContainer,ReferenceDot} from 'recharts';
import {Database,Wrench,Cpu,Target,BarChart3,Sparkles,RotateCcw,Check,X as XIcon,ShieldCheck,CircleSlash,Scissors,Zap,ListOrdered,Gauge} from 'lucide-react';
import {useT} from './App.jsx';
import results from './results.json';
import {predict,cats} from './predict.js';
import LC from './labcode.json';

const M=({f})=><div dangerouslySetInnerHTML={{__html:katex.renderToString(f,{displayMode:true,throwOnError:false})}}/>;
function Num({v,d=2}){const mv=useMotionValue(0);const [s,setS]=useState(0);
 useEffect(()=>{const c=animate(mv,v,{duration:.6,onUpdate:setS});return()=>c.stop()},[v]);return <>{s.toFixed(d)}</>}
const Title=({children})=><motion.h2 className="t" initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.8}}>{children}</motion.h2>;

function Hero({go}){const {t,acc,blue}=useT();const {scrollY}=useScroll();const y=useTransform(scrollY,[0,600],[0,-110]);
 return <>
 <motion.svg style={{y}} width="220" viewBox="0 0 160 260"><rect x="10" y="5" width="140" height="250" rx="22" fill="none" stroke={blue} strokeWidth="3"/>
  <rect x="20" y="25" width="120" height="210" rx="10" fill={blue} opacity=".08"/>
  <motion.g animate={{y:[0,-6,0]}} transition={{repeat:Infinity,duration:3}}><rect x="25" y="55" width="110" height="36" rx="12" fill={acc} opacity=".9"/><text x="80" y="78" textAnchor="middle" fontSize="12" style={{fill:'#080B10'}}>{t.bub}</text></motion.g>
  <rect x="35" y="150" width="90" height="34" rx="17" fill="none" stroke={acc} strokeWidth="2"/>
  <motion.circle cy="167" r="13" fill={acc} animate={{cx:[52,108,52]}} transition={{repeat:Infinity,duration:3.4,ease:'easeInOut'}} style={{filter:`drop-shadow(0 0 8px ${acc})`}}/>
  <text x="35" y="205" fontSize="11">{t.stay}</text><text x="125" y="205" fontSize="11" textAnchor="end">{t.leave}</text></motion.svg>
 <h1 className="t" style={{marginTop:24}}>{t.s1[0]}<br/>{t.s1[1]}<br/><b>{t.s1[2]}</b></h1><p className="sub">{t.s1q}</p>
 <div className="row">{[...Array(14)].map((_,i)=><motion.i key={i} style={{width:12,height:12,borderRadius:'50%',background:i%4===0?'var(--blue)':'var(--bd)'}} animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:2+i%3,delay:i*.1}}/>)}</div>
 <button className="p" onClick={()=>go(1)}>▼</button></>}

function Data(){const {t}=useT();const [c,setC]=useState(true);const ic=['📅','💵','🧾','📄','🌐','💳','🛠️'];
 return <><Title>{t.s2}</Title><div style={{position:'relative',width:'min(92vw,760px)',height:470}}>
 {t.attrs.map((a,i)=>{const an=i*2*Math.PI/7-Math.PI/2;return <motion.span key={i} className="chip" style={{left:50+44*Math.cos(an)+'%',top:50+44*Math.sin(an)+'%',fontSize:'1rem'}} animate={{y:[0,-9,0]}} transition={{repeat:Infinity,duration:3+i*.3,delay:i*.2}}>{ic[i]} {a}</motion.span>})}
 <div className="card" style={{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%)',width:210}}>
  <motion.div key={String(c)} initial={{scale:.3,rotate:-25}} animate={{scale:1,rotate:0}} transition={{type:'spring',stiffness:200}} style={{fontSize:80,lineHeight:1.1}}>{c?'😢':'😊'}</motion.div>
  <p className="sub" style={{margin:'8px 0'}}>Churn</p><button className="p" onClick={()=>setC(!c)} style={{background:c?'var(--red)':'var(--acc)',borderColor:'transparent'}}>{c?t.yes:t.no}</button></div></div></>}

const P={root:[300,40],n2:[160,150],lo:[440,150],hi:[80,270],md:[240,270]};
function TreeScene(){const {t,acc,blue}=useT();const [m,setM]=useState(true),[l,setL]=useState(true);
 const leaf=!m?'lo':l?'hi':'md',pts=m?['root','n2',leaf]:['root','lo'];
 const E=(a,b,on)=><line x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke={on?acc:'var(--bd)'} strokeWidth={on?4:2} style={on?{filter:`drop-shadow(0 0 6px ${acc})`}:{}}/>;
 const N=(k,txt,on,lf)=><g key={k}><rect x={P[k][0]-62} y={P[k][1]-20} width="124" height="40" rx={lf?20:8} fill="var(--surf)" stroke={on?acc:'var(--bd)'} strokeWidth="2"/><text x={P[k][0]} y={P[k][1]+5} textAnchor="middle" fontSize="12">{txt}</text></g>;
 return <><Title>{t.s3}</Title><svg viewBox="0 0 540 320" width="640">
 {E('root','n2',m)}{E('root','lo',!m)}{E('n2','hi',m&&l)}{E('n2','md',m&&!l)}
 {N('root',t.q1,1)}{N('n2',t.q2,m)}{N('lo','😊 '+t.lo,leaf==='lo',1)}{N('hi','😟 '+t.hi,leaf==='hi',1)}{N('md','😐 '+t.md,leaf==='md',1)}
 <motion.circle key={pts.join()} r="8" fill={acc} animate={{cx:pts.map(p=>P[p][0]),cy:pts.map(p=>P[p][1])}} transition={{duration:1.6}}/></svg>
 <div className="row"><button className={m?'on':''} onClick={()=>setM(!m)}>{t.q1} {m?t.yes:t.no}</button>{m&&<button className={l?'on':''} onClick={()=>setL(!l)}>{t.q2} {l?t.yes:t.no}</button>}</div></>}

const A='11010010110001011000',Pr='11000110100101010010';
function Wrong(){const {t,acc,red,blue}=useT();const [run,setRun]=useState(false);const w=[...A].filter((a,i)=>a!==Pr[i]).length;
 return <><Title>{t.s4}</Title><div style={{display:'grid',gridTemplateColumns:'repeat(10,1fr)',gap:10,width:'min(90vw,580px)',margin:'30px 0'}}>
 {[...A].map((a,i)=><motion.div key={i} style={{aspectRatio:1,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'clamp(.9rem,3.4vw,1.7rem)',border:`3px solid ${a==='1'?blue:'var(--bd)'}`}} animate={{background:run?(a===Pr[i]?acc:red):'transparent',scale:run&&a!==Pr[i]?[1,1.3,1]:1}} transition={{delay:run?i*.06:0}}/>)}</div>
 <div className="row"><button className="p" onClick={()=>setRun(!run)}>{t.run}</button>{run&&<><span className="k">{20-w} {t.right}</span><span style={{color:'var(--red)'}}>{w} {t.wrong}</span></>}</div><p className="sub">{t.toy}</p></>}

const NX=12,X=[...Array(NX)].map((_,i)=>i+1),Y=[1,1,0,1,1,0,1,0,0,0,1,0],SP=600/NX,sg=z=>1/(1+Math.exp(-z));
function sim(k,eta=.6,lam=1){let F=X.map(()=>0);for(let m=0;m<k;m++){const p=F.map(sg),g=p.map((q,i)=>q-Y[i]),h=p.map(q=>q*(1-q));let best=null;
 const G=g.reduce((a,b)=>a+b),H=h.reduce((a,b)=>a+b);
 for(let s=1;s<NX;s++){const GL=g.slice(0,s).reduce((a,b)=>a+b),HL=h.slice(0,s).reduce((a,b)=>a+b),GR=G-GL,HR=H-HL,gain=GL*GL/(HL+lam)+GR*GR/(HR+lam)-G*G/(H+lam);if(!best||gain>best.gain)best={gain,s,wl:-GL/(HL+lam),wr:-GR/(HR+lam)}}
 F=F.map((v,i)=>v+eta*(i<best.s?best.wl:best.wr))}
 const p=F.map(sg);return {p,ll:-p.reduce((a,q,i)=>a+Math.log(Y[i]?q:1-q),0)/NX,c:p.filter((q,i)=>(q>.5)===!!Y[i]).length}}
function Boost(){const {t,acc,red,blue}=useT();const [k,setK]=useState(0);const r=useMemo(()=>sim(k),[k]);
 return <><Title>{t.s5}</Title><svg viewBox="0 0 600 200" width="900">{X.map((x,i)=>{const h=r.p[i]*140,ok=(r.p[i]>.5)===!!Y[i];return <g key={i}>
  <motion.rect x={i*SP+3} width={SP-6} rx="5" animate={{y:160-h,height:h,fill:ok?acc:red}} transition={{duration:.7}}/><circle cx={i*SP+SP/2} cy="184" r="6" fill={Y[i]?blue:'none'} stroke={Y[i]?blue:'var(--mu)'} strokeWidth="2"/></g>})}
  <line x1="0" x2="600" y1="90" y2="90" stroke="var(--mu)" strokeDasharray="4 6"/></svg>
 <p className="sub" style={{fontSize:'.95rem'}}>{t.toy5}</p>
 <div className="row" style={{minHeight:40,maxWidth:780,gap:4}}>{[...Array(k)].map((_,i)=><motion.svg key={i} width="30" viewBox="0 0 24 24" initial={{scale:0,y:-24}} animate={{scale:1,y:0}}><path d="M12 2L5 11h4l-3 6h5v5h2v-5h5l-3-6h4z" fill={acc}/></motion.svg>)}</div>
 <div className="row"><span className="big k"><Num v={k} d={0}/></span><span>{t.trees}</span><span>{t.ll} <b className="k"><Num v={r.ll}/></b></span><span>{t.cor} <b className="k">{r.c}/{NX}</b></span></div>
 <div className="row"><button className="p" disabled={k>=40} onClick={()=>setK(k+1)}>{t.build}</button><button onClick={()=>setK(0)}><RotateCcw size={14}/>{t.reset}</button></div></>}

const FM=['\\text{Obj}=\\sum_{i} l(y_i,\\hat y_i)+\\sum_{k}\\Omega(f_k),\\quad \\Omega(f)=\\gamma\\,T+\\tfrac12\\lambda\\sum_{j}w_j^2',
'l=-\\big[y\\log p+(1-y)\\log(1-p)\\big],\\quad p=\\frac{1}{1+e^{-F}}',
'\\begin{gathered}g=p-y,\\quad h=p(1-p)\\\\[6pt]\\text{Obj}^{(t)}\\approx\\sum_i\\big[g_i f_t(x_i)+\\tfrac12 h_i f_t(x_i)^2\\big]+\\Omega(f_t)\\end{gathered}',
'\\text{Gain}=\\tfrac12\\Big[\\tfrac{G_L^2}{H_L+\\lambda}+\\tfrac{G_R^2}{H_R+\\lambda}-\\tfrac{G^2}{H+\\lambda}\\Big]-\\gamma',
'w^*=-\\frac{G}{H+\\lambda}','F\\leftarrow F+\\eta\\,w','\\hat y_i=\\sum_{t=1}^{T}\\eta\\,f_t(x_i)'];
const Meter=({l,v,mx,c})=><div style={{width:'min(92vw,520px)',textAlign:'left',fontSize:'1.1rem'}}><div style={{display:'flex',justifyContent:'space-between'}}><span>{l}</span><b className="k"><Num v={v}/></b></div><div style={{height:20,borderRadius:10,background:'var(--bd)'}}><motion.div style={{height:20,borderRadius:10,background:c}} animate={{width:Math.min(100,Math.max(0,v)/mx*100)+'%'}}/></div></div>;
function Maths(){const {t,acc,blue,red}=useT();const [k,setK]=useState(0),[p,setP]=useState(.3),[y1,setY1]=useState(1),[lam,setLam]=useState(1),[gam,setGam]=useState(0),[eta,setEta]=useState(.6),[pp,setPp]=useState(.5);
 const g=Y.map(y=>.5-y),gg=Y.map(y=>pp-y),sm=(a,s,e)=>a.slice(s,e).reduce((u,v)=>u+v,0),G=sm(g,0,NX),H=NX*.25,m=t.ml;
 const S=[...Array(NX-1)].map((_,j)=>{const s=j+1,GL=sm(g,0,s),HL=s*.25,GR=G-GL,HR=H-HL;return {s,GL,HL,GR,HR,gain:+(.5*(GL*GL/(HL+lam)+GR*GR/(HR+lam)-G*G/(H+lam))-gam).toFixed(3),wl:-GL/(HL+lam),wr:-GR/(HR+lam)}});
 const b=S.reduce((a,c)=>c.gain>a.gain?c:a),act=b.gain>0,P2=X.map((_,i)=>sg(act?eta*(i<b.s?b.wl:b.wr):0)),ok=P2.filter((q,i)=>(q>.5)===!!Y[i]).length,st=t.ms[k],pen=y1?-Math.log(p):-Math.log(1-p);
 const fit=-P2.reduce((a,q,i)=>a+Math.log(Y[i]?q:1-q),0),cx=act?gam*2+.5*lam*(b.wl**2+b.wr**2):gam;
 const Sl=({l,v,f,mn,mx,sp})=><label style={{fontSize:'1.1rem'}}>{l} = <b className="k">{v}</b><br/><input type="range" min={mn} max={mx} step={sp} value={v} onChange={e=>f(+e.target.value)}/></label>;
 const Leaf=({n,G,H,w,c})=><div className="card" style={{minWidth:260,border:'2px solid '+c}}><h3>{n}</h3><p className="sub" style={{margin:'6px 0',fontSize:'1rem'}}>G = {G.toFixed(2)} · H = {H.toFixed(2)}</p><p className="big" style={{fontSize:'2.8rem',color:c}}>w = <Num v={w}/></p></div>;
 return <><Title>{t.s6}</Title>
 <div className="row">{t.ms.map((x,j)=><button key={j} className={k===j?'on':''} onClick={()=>setK(j)}><b>{j+1}</b> {x.n}</button>)}</div>
 <motion.div key={k} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} className="card" style={{width:'min(96vw,1100px)',display:'flex',flexDirection:'column',gap:18,alignItems:'center',padding:30}}>
 <p style={{margin:0,maxWidth:760,fontSize:'clamp(1.1rem,2.2vw,1.45rem)',color:'var(--mu)'}}>{st.d}</p>
 <div style={{color:'var(--acc)',fontSize:'clamp(1rem,2.6vw,1.6em)',maxWidth:'100%',overflowX:'auto'}}><M f={FM[k]}/></div>
 <div className="row" style={{margin:0}}>{st.l.map(([a,d])=><span key={a} className="chip" style={{position:'static',transform:'none',whiteSpace:'normal',fontSize:'1rem'}}><b className="k">{a}</b> = {d}</span>)}</div>
 {k===0&&<><Meter l={m.fit} v={fit} mx={NX*.7} c={blue}/><Meter l={m.cx} v={cx} mx={NX*.7} c={red}/><Meter l={m.tot} v={fit+cx} mx={NX*.7} c={acc}/><div className="row" style={{margin:0}}><Sl l="λ" v={lam} f={setLam} mn={0} mx={10} sp={.5}/><Sl l="γ" v={gam} f={setGam} mn={0} mx={2} sp={.1}/></div></>}
 {k===1&&<><div className="row" style={{margin:0}}>{m.sl}: <button className={y1?'on':''} onClick={()=>setY1(1)}>{m.lf}</button><button className={!y1?'on':''} onClick={()=>setY1(0)}>{m.st}</button></div>
  <label style={{fontSize:'1.1rem'}}>{m.conf}: <b className="k">{Math.round(p*100)}%</b><br/><input type="range" min="2" max="98" value={p*100} onChange={e=>setP(e.target.value/100)}/></label>
  <Meter l={m.pen} v={pen} mx={4.5} c={red}/><p style={{margin:0,fontSize:'1.2rem'}}>g = p − y = <b className="k">{(p-y1).toFixed(2)}</b> · h = <b className="k">{(p*(1-p)).toFixed(2)}</b></p></>}
 {k===2&&<><Sl l={m.conf} v={pp} f={setPp} mn={.05} mx={.95} sp={.05}/>
  <svg viewBox="0 0 600 175" width="900"><line x1="0" x2="600" y1="85" y2="85" stroke="var(--mu)"/>{X.map((x,i)=><g key={i}><motion.rect x={i*SP+3} width={SP-6} rx="4" fill={Y[i]?blue:'var(--mu)'} animate={{height:Math.abs(gg[i])*75,y:gg[i]<0?85-Math.abs(gg[i])*75:85}}/><text x={i*SP+SP/2} y="172" fontSize="11" textAnchor="middle">{x}</text></g>)}</svg>
  <Meter l="h = p(1 − p)" v={pp*(1-pp)} mx={.25} c={acc}/>
  <p style={{margin:0,fontSize:'1.1rem'}}>▲ {m.lf} (g &lt; 0) · ▼ {m.st} (g &gt; 0) · G = <b className="k">{gg.reduce((u,v)=>u+v,0).toFixed(2)}</b> · H = <b className="k">{(NX*pp*(1-pp)).toFixed(2)}</b></p></>}
 {k===3&&<><div style={{width:'min(94vw,720px)',height:260,color:'var(--tx)'}}><ResponsiveContainer><BarChart data={S}><XAxis dataKey="s" tick={{fill:'currentColor'}}/><YAxis tick={{fill:'currentColor',fontSize:11}} width={34}/><Bar dataKey="gain" radius={4}>{S.map(c=><Cell key={c.s} fill={c.gain<=0?red:c.s===b.s?acc:blue} fillOpacity={c.s===b.s||c.gain<=0?1:.45}/>)}</Bar></BarChart></ResponsiveContainer></div>
  <div className="row" style={{margin:0}}><Sl l="λ" v={lam} f={setLam} mn={0} mx={10} sp={.5}/><Sl l="γ" v={gam} f={setGam} mn={0} mx={2} sp={.1}/></div>
  <p style={{margin:0,fontSize:'1.15rem'}}>{act?<>{m.cut} <b className="k">{b.s}</b> · {m.gn} = <b className="k">{b.gain.toFixed(3)}</b></>:m.prn}</p></>}
 {k===4&&<><div className="row" style={{margin:0}}><Leaf n={m.left+' (≤'+b.s+')'} G={b.GL} H={b.HL} w={b.wl} c={blue}/><Leaf n={m.right+' (>'+b.s+')'} G={b.GR} H={b.HR} w={b.wr} c={acc}/></div><Sl l="λ" v={lam} f={setLam} mn={0} mx={10} sp={.5}/></>}
 {k===5&&<><Sl l="η" v={eta} f={setEta} mn={.1} mx={1} sp={.05}/>
  <svg viewBox="0 0 600 200" width="900">{X.map((x,i)=>{const hh=P2[i]*140,good=(P2[i]>.5)===!!Y[i];return <g key={i}><motion.rect x={i*SP+3} width={SP-6} rx="5" animate={{y:160-hh,height:hh,fill:good?acc:red}}/><circle cx={i*SP+SP/2} cy="184" r="6" fill={Y[i]?blue:'none'} stroke={Y[i]?blue:'var(--mu)'} strokeWidth="2"/></g>})}<line x1="0" x2="600" y1="90" y2="90" stroke="var(--mu)" strokeDasharray="4 6"/></svg>
  <p style={{margin:0,fontSize:'1.15rem'}}>{m.after}: <b className="k">{ok}/{NX}</b></p></>}
 {k===6&&<div className="row" style={{margin:0,fontSize:'1.3rem'}}>{m.steps.map((x,i)=><React.Fragment key={i}><span className="chip" style={{position:'static',transform:'none',fontSize:'1.2rem'}}>{x}</span>{i<5&&<span>→</span>}</React.Fragment>)}</div>}
 </motion.div>
 <div className="row"><button disabled={!k} onClick={()=>setK(k-1)}>‹ {m.back}</button><button className="p" disabled={k>5} onClick={()=>setK(k+1)}>{m.nxt} ›</button></div></>}

function History(){const {t}=useT();return <><Title>{t.sh}</Title><div style={{display:'flex',gap:18,overflowX:'auto',width:'100%',padding:'30px 4px',scrollSnapType:'x mandatory'}}>{t.hist.map((h,i)=><motion.div key={i} className="card" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} style={{minWidth:260,maxWidth:280,textAlign:'left',scrollSnapAlign:'start',borderTop:'4px solid var(--acc)'}}><div style={{fontSize:52}}>{h[3]}</div><p className="k" style={{fontWeight:700,margin:'6px 0 0'}}>{h[0]}</p><h3>{h[1]}</h3><p className="sub" style={{fontSize:'.95rem',margin:'6px 0 0'}}>{h[2]}</p></motion.div>)}</div></>}
function Kaggle(){const {t}=useT();return <><Title>{t.sk}</Title><div className="grid">{t.kag.map((k,i)=><motion.div key={i} className="card" whileInView={{scale:[.9,1]}} viewport={{once:true}}><div style={{fontSize:52}}>{k[3]}</div><p className="big k" style={{fontSize:'3.6rem'}}><Num v={k[0]} d={0}/> {k[1]}</p><p className="sub" style={{margin:0,fontSize:'1.05rem'}}>{k[2]}</p></motion.div>)}</div><p className="sub" style={{fontSize:'.9rem',maxWidth:700}}>{t.ksrc}</p></>}

function Quiz(){const {t,acc}=useT();const [i,setI]=useState(0),[s,setS]=useState(0),[pk,setPk]=useState(null);const q=t.qz[i];
 if(!q)return <p className="big k">{s}/{t.qz.length} <button onClick={()=>{setI(0);setS(0);setPk(null)}}><RotateCcw size={14}/></button></p>;
 return <div className="card"><h3>{t.quizT} {i+1}/3 — {q[0]}</h3><div className="row">{q[1].map((o,k)=><button key={k} className={'opt '+(pk!==null?(k===q[2]?'ok':k===pk?'no':''):'')} onClick={()=>{if(pk===null){setPk(k);k===q[2]&&setS(s+1)}}}>{pk!==null&&k===q[2]&&<Check size={14}/>}{pk===k&&k!==q[2]&&<XIcon size={14}/>}{o}</button>)}</div>{pk!==null&&<button className="p" onClick={()=>{setI(i+1);setPk(null)}}>›</button>}</div>}

function Why(){const {t,acc,red}=useT();const ic=[ShieldCheck,CircleSlash,Scissors,Zap,ListOrdered,Gauge];
 return <><Title>{t.s7}</Title><div className="grid">{t.w.map((w,i)=>{const I=ic[i];return <motion.div key={i} className="card" whileHover={{y:-6,borderColor:acc}}><span style={{fontSize:44}}>{['🛡️','🕳️','✂️','⚡','📊','🎯'][i]}</span><h3 style={{marginTop:10}}>{w[0]}</h3><p className="sub" style={{margin:0,fontSize:'1rem'}}>{w[1]}</p></motion.div>})}</div>
 <div className="row" style={{marginTop:24}}>{t.lim.map(l=><span key={l} className="chip" style={{position:'static',transform:'none',borderColor:red}}>{l}</span>)}</div><Quiz/></>}

function CodeRun({c,children}){const {t}=useT();const [st,setSt]=useState(0);
 const run=()=>{setSt(1);setTimeout(()=>setSt(2),700)};
 return <div style={{width:'100%',marginTop:14}}><pre style={{margin:0,color:'var(--mu)',fontSize:'.74rem',maxHeight:230,overflow:'auto'}}>{c.code}</pre>
 <div className="row" style={{justifyContent:'flex-start',margin:'10px 0'}}><button className="p" onClick={run} disabled={st===1}>{st===1?'…':t.runc}</button></div>
 {st===2&&<motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}>{children}</motion.div>}</div>}

const R=results;const pct=v=>(v*100).toFixed(1);
function Lab(){const {t,acc,blue,red}=useT();const [e,setE]=useState(0),[n,setN]=useState(0);const ex=R.examples[e],m=R.metrics,ic=['🗂️','🧹','🤖','🎯','📊','🔮'];
 const mk=[['accuracy',m.accuracy],['precision',m.precision],['recall',m.recall],['F1',m.f1],['AUC',m.auc]];
 const lines=['$ python xgboost_experiment.py WA_Fn-UseC_-Telco-Customer-Churn.csv',`Dataset: ${R.rows} rows x ${R.cols} columns`,`Missing TotalCharges: ${R.n_missing} -> median`,`Train: ${R.n_train} | Test: ${R.n_test}`,`Accuracy : ${m.accuracy.toFixed(3)}`,`Precision: ${m.precision.toFixed(3)}`,`Recall   : ${m.recall.toFixed(3)}`,`F1-score : ${m.f1.toFixed(3)}`,`ROC AUC  : ${m.auc.toFixed(3)}`,'Confusion matrix: '+JSON.stringify(R.cm).replace(/,/g,', '),'Top features: '+R.importance.slice(0,3).map(x=>x[0]).join(', ')];
 const run=()=>{setN(1);const id=setInterval(()=>setN(x=>{if(x>=lines.length){clearInterval(id);return x}return x+1}),280)};
 const body=[
 <div style={{width:'100%'}}><p className="big k"><Num v={R.rows} d={0}/> <span className="sub" style={{fontSize:'1rem'}}>{t.rows} × {R.cols} {t.colsL}</span></p>
  <div className="row" style={{justifyContent:'flex-start',gap:6}}>{R.columns.map(c=><span key={c} className="chip" style={{position:'static',transform:'none',fontSize:'.78rem',padding:'3px 10px',borderColor:c==='Churn'?red:'var(--bd)',color:c==='Churn'?red:'inherit',opacity:c==='customerID'?.6:1}}>{c==='Churn'?'🎯 '+t.target+': ':''}{c}</span>)}</div>
  <div style={{display:'flex',height:14,borderRadius:7,overflow:'hidden',margin:'10px 0'}}><div style={{width:R.churn_no/R.rows*100+'%',background:blue}}/><div style={{flex:1,background:red}}/></div>
  <p className="sub" style={{fontSize:'.85rem',margin:0}}>🙂 No {R.churn_no} · 😟 Yes {R.churn_yes} ({pct(R.churn_yes/R.rows)}%)</p>
  <div style={{overflowX:'auto'}}><table style={{fontSize:'.72rem',marginTop:8,borderCollapse:'collapse'}}><thead><tr>{R.preview_cols.map(c=><th key={c} style={{padding:'2px 6px',textAlign:'left',color:'var(--acc)'}}>{c}</th>)}</tr></thead><tbody>{R.preview.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j} style={{padding:'2px 6px',borderBottom:'1px solid var(--bd)',whiteSpace:'nowrap'}}>{c}</td>)}</tr>)}</tbody></table></div></div>,
 <div className="row" style={{justifyContent:'flex-start'}}>{[`${R.n_missing} ${t.blank}`,t.oh,`${R.n_train} ${t.train} / ${R.n_test} ${t.test}`,t.split].map(x=><span key={x} className="chip" style={{position:'static',transform:'none',whiteSpace:'normal'}}>{x}</span>)}</div>,
 <div><p className="big k"><Num v={R.params.n_estimators} d={0}/> <span className="sub" style={{fontSize:'1rem'}}>{t.trees}</span></p><div className="row" style={{justifyContent:'flex-start',gap:6}}>{Object.entries(R.params).map(([k,v])=><span key={k} className="chip" style={{position:'static',transform:'none',fontSize:'.85rem'}}><b className="k">{k}</b> = {String(v)}</span>)}</div></div>,
 <div style={{width:'100%'}}>{mk.map(([k,v])=><div key={k} style={{margin:'6px 0'}}><div style={{display:'flex',justifyContent:'space-between'}}><span>{k}</span><b className="k"><Num v={v*100} d={1}/>%</b></div><motion.div style={{height:8,borderRadius:4,background:acc}} initial={{width:0}} whileInView={{width:v*100+'%'}} viewport={{once:true}} transition={{duration:1}}/></div>)}
  <div style={{display:'grid',gridTemplateColumns:'auto 1fr 1fr',gap:6,marginTop:12,textAlign:'center',fontSize:'.85rem'}}><i/><span>{t.pn} No</span><span>{t.pn} Yes</span>
  {R.cm.map((r,i)=><React.Fragment key={i}><span>{t.an} {i?'Yes':'No'}</span>{r.map((v,j)=><b key={j} style={{padding:10,borderRadius:10,background:i===j?acc:red,color:'#080B10'}}>{v}</b>)}</React.Fragment>)}</div></div>,
 <div style={{width:'100%',height:260,color:'var(--tx)'}}><ResponsiveContainer><BarChart data={R.importance.map(([n,v])=>({n,v:+(v*100).toFixed(1)}))} layout="vertical" margin={{left:10,right:20}}><XAxis type="number" hide/><YAxis type="category" dataKey="n" width={150} tick={{fill:'currentColor',fontSize:11}} axisLine={false} tickLine={false}/><Bar dataKey="v" radius={4} fill={acc}/></BarChart></ResponsiveContainer></div>,
 <div><div className="row" style={{justifyContent:'flex-start',margin:'0 0 8px'}}>{R.examples.map((_,i)=><button key={i} className={e===i?'on':''} onClick={()=>setE(i)}>#{i+1}</button>)}</div>
  <p className="sub" style={{fontSize:'.85rem',margin:'0 0 8px'}}>{ex.contract} · {ex.tenure} m · {ex.internet} · {ex.payment} · TechSupport: {ex.support} · ${ex.monthly}</p>
  <p>{t.pc}: <b className="k"><Num v={ex.p*100} d={1}/>%</b></p><div style={{height:10,borderRadius:5,background:'var(--bd)'}}><motion.div key={e} style={{height:10,borderRadius:5,background:ex.p>.5?red:acc}} initial={{width:0}} animate={{width:ex.p*100+'%'}}/></div>
  <p style={{marginTop:8}}>{t.mpred}: <b style={{color:ex.pred?red:acc}}>{ex.pred?'😢 '+t.leave:'😊 '+t.stay}</b> · {t.act}: <b style={{color:ex.actual?red:acc}}>{ex.actual?t.leave:t.stay}</b> {ex.pred===ex.actual?'✓':'✗'}</p></div>];
 return <><Title>{t.s8}</Title><p className="sub">{t.src}</p><div className="grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,420px),1fr))'}}>{t.lab.map((l,i)=><div key={i} className="card" style={{textAlign:'left',gridColumn:i===2?'1/-1':undefined}}><div style={{fontSize:40}}>{ic[i]}</div><h3 style={{margin:'6px 0 2px'}}>{l[0]}</h3><p className="sub" style={{fontSize:'.85rem',margin:'0 0 10px'}}>{l[1]}</p><CodeRun c={LC[i]}>{body[i]}</CodeRun></div>)}</div></>}

function Final(){const {t,acc,red}=useT();const [c,setC]=useState({Contract:'Month-to-month',InternetService:'Fiber optic',PaymentMethod:'Electronic check',TechSupport:'No',OnlineSecurity:'No',tenure:3,MonthlyCharges:80});const [v,setV]=useState(null),[r,setR]=useState(false);
 const upd=(k,x)=>{setC({...c,[k]:x});setR(false)},p=predict(c),leave=p>.5;
 return <><Title>{t.s9}</Title><div className="card" style={{margin:'26px 0',width:'min(96vw,820px)'}}><p className="sub" style={{margin:0}}>{t.bc}</p>
 <div className="row">{['Contract','InternetService','PaymentMethod','TechSupport','OnlineSecurity'].map(f=><label key={f} style={{display:'flex',flexDirection:'column',textAlign:'left',gap:4}}><span className="sub" style={{margin:0,fontSize:'.85rem'}}>{f}</span><select value={c[f]} onChange={e=>upd(f,e.target.value)}>{cats[f].map(o=><option key={o}>{o}</option>)}</select></label>)}</div>
 <div className="row"><label>tenure: <b className="k">{c.tenure}</b><br/><input type="range" min="1" max="72" value={c.tenure} onChange={e=>upd('tenure',+e.target.value)}/></label><label>MonthlyCharges: <b className="k">${c.MonthlyCharges}</b><br/><input type="range" min="20" max="120" value={c.MonthlyCharges} onChange={e=>upd('MonthlyCharges',+e.target.value)}/></label></div>
 <h3>{t.ask}</h3><div className="row"><button className={v==='s'?'on':''} onClick={()=>setV('s')}>🙂 {t.stay}</button><button className={v==='l'?'on':''} onClick={()=>setV('l')}>😢 {t.leave}</button></div>
 <button className="p" disabled={!v} onClick={()=>setR(true)}>{t.reveal}</button>
 <motion.div key={String(r)+leave} initial={{scale:.5,opacity:0}} animate={{scale:1,opacity:1}} style={{marginTop:14}}>{r&&<><p>{t.votes}: {v==='s'?t.stay:t.leave}</p><p>{t.pc}: <b className="k">{pct(p)}%</b></p><p className="big" style={{fontSize:'2.2rem',color:leave?red:acc}}>{t.mpred}: {leave?t.leave:t.stay}</p><p className="sub" style={{fontSize:'.85rem'}}>{t.live}</p></>}</motion.div></div>
 <p className="t" style={{fontSize:'clamp(1.6rem,5vw,3.6rem)'}}>{t.end[0]}<br/><b>{t.end[1]}</b></p></>}

export function Scenes({go}){const S=[<Hero go={go}/>,<Data/>,<TreeScene/>,<Wrong/>,<Boost/>,<Maths/>,<History/>,<Kaggle/>,<Why/>,<Lab/>,<Final/>];
 return <>{S.map((s,i)=><section key={i} id={'s'+i} className="sc">{s}</section>)}</>}