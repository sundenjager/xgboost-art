import React,{createContext,useContext,useEffect,useState,useCallback} from 'react';
import {Sun,Moon,Languages,Maximize2} from 'lucide-react';
import {T} from './i18n.js';
import {Scenes} from './scenes.jsx';
export const Ctx=createContext();export const useT=()=>useContext(Ctx);
export default function App(){
 const [lang,setLang]=useState('en'),[theme,setTheme]=useState('dark'),[pres,setPres]=useState(false),[cur,setCur]=useState(0);
 const t=T[lang],N=9;
 useEffect(()=>{document.documentElement.dataset.theme=theme;document.documentElement.lang=lang},[theme,lang]);
 const go=useCallback(i=>document.getElementById('s'+Math.max(0,Math.min(N-1,i)))?.scrollIntoView({behavior:'smooth'}),[]);
 useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setCur(+e.target.id.slice(1))),{threshold:.5});
  for(let i=0;i<N;i++)io.observe(document.getElementById('s'+i));return()=>io.disconnect()},[]);
 useEffect(()=>{const h=e=>{if(['INPUT','SELECT'].includes(e.target.tagName))return;
  if(['ArrowDown','ArrowRight',' '].includes(e.key)){e.preventDefault();go(cur+1)}
  if(['ArrowUp','ArrowLeft'].includes(e.key)){e.preventDefault();go(cur-1)}};
  addEventListener('keydown',h);return()=>removeEventListener('keydown',h)},[cur,go]);
 const dark=theme==='dark',acc=dark?'#A3FF68':'#3E8E00',blue=dark?'#3d9bff':'#1b63c4',red=dark?'#ff5d6c':'#d72f40';
 return <Ctx.Provider value={{t,acc,blue,red}}><div className={pres?'pres':''}>
  <div className="bar" style={{width:(cur/(N-1))*100+'%'}}/>
  <nav className="nav"><b style={{fontFamily:'Fraunces',marginRight:8}}>XGB</b>
   <div className="dots">{t.ch.map((c,i)=><button key={i} className={cur===i?'on':''} title={c} onClick={()=>go(i)}>{i+1}</button>)}</div>
   <button onClick={()=>setLang(lang==='en'?'fr':'en')}><Languages size={16}/>{lang==='en'?'FR':'EN'}</button>
   <button aria-label="theme" onClick={()=>setTheme(dark?'light':'dark')}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
   <button title={t.pres} onClick={()=>setPres(!pres)}><Maximize2 size={16}/></button></nav>
  <Scenes go={go}/></div></Ctx.Provider>}
