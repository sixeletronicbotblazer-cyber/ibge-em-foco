import {useEffect,useState,useRef} from 'react';
import {ArrowRight,BadgeCheck,X} from 'lucide-react';
import {comercial} from './comercial.js';
import {socialProofList,socialProofConfig} from './social-proof.js';
export const examAt='2027-01-31T13:00:00-03:00';
export const examSource='https://ftp.ibge.gov.br/edital/PSS_Censo_Agro/2026_03/EDITAL_03_2026_PSS_RECENSEADOR_IBGE.pdf';
export function Countdown(){
 const [now,setNow]=useState(()=>Date.now());
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer);},[]);
 const seconds=Math.max(0,Math.floor((Date.parse(examAt)-now)/1000));
 const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
 return <aside className="exam-banner" aria-label="Prazo até a prova"><div className="exam-inner"><a href={examSource} target="_blank" rel="noreferrer" className="exam-copy"><span className="exam-dot" aria-hidden="true"/><span><strong>{seconds?'Sua preparação tem uma data.':'Data prevista alcançada.'}</strong><small>Prova prevista: 31/01/2027 · 13h (Brasília) ↗</small></span></a>{seconds>0?<div className="exam-countdown" role="timer" aria-label="Tempo até a data prevista da prova">{values.map((n,i)=><span className="count-unit" key={i}><b>{String(n).padStart(2,'0')}</b><small>{['dias','horas','min','seg'][i]}</small></span>)}</div>:<span className="exam-ended">Consulte o cronograma oficial.</span>}</div></aside>;
}
export function FloatingCTA(){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{const hero=document.querySelector('.hero');const observer=new IntersectionObserver(([entry])=>setVisible(!entry.isIntersecting&&entry.boundingClientRect.bottom<80),{rootMargin:'-80px 0px 0px 0px'});observer.observe(hero);return()=>observer.disconnect();},[]);
 const track=()=>{try{window.fbq&&window.fbq('track','InitiateCheckout');window.clarity&&window.clarity('event','InitiateCheckout');}catch(e){}};
 return <div className={`floating-cta ${visible?'is-visible':''}`} inert={!visible?true:undefined}><div><strong>{comercial.price}</strong><span>5 materiais + 2 bônus</span></div><a className="btn" href={comercial.checkoutUrl||'#oferta'} tabIndex={visible?0:-1} onClick={track} target={comercial.checkoutUrl?'_blank':undefined} rel={comercial.checkoutUrl?'noopener':undefined}>Quero meu kit<ArrowRight size={18} aria-hidden="true"/></a></div>;
}

// Popup de prova social. Prioriza pedidos reais em window.IBGE_PURCHASES
// (verificados pelo vendedor); na ausência deles, roda a lista simulada.
export function PurchaseToast(){
 const [event,setEvent]=useState(null);
 const hideTimer=useRef(null);
 const realSeen=useRef(new Set());

 useEffect(()=>{
  const cfg=socialProofConfig;
  // Embaralha a lista para cada visitante ver uma ordem diferente.
  const order=[...socialProofList];
  for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  let idx=0;

  const nextReal=()=>{
   const rows=Array.isArray(window.IBGE_PURCHASES)?window.IBGE_PURCHASES:[];
   return rows.find(x=>x.id&&x.verified===true&&x.firstName&&x.city&&x.state&&Number.isFinite(Date.parse(x.purchasedAt))&&Date.now()-Date.parse(x.purchasedAt)>=0&&Date.now()-Date.parse(x.purchasedAt)<86400000&&!realSeen.current.has(x.id));
  };
  const show=()=>{
   if(document.hidden){schedule(4000);return;}
   const real=nextReal();
   if(real){
    realSeen.current.add(real.id);
    const minutes=Math.max(0,Math.floor((Date.now()-Date.parse(real.purchasedAt))/60000));
    setEvent({firstName:real.firstName,city:real.city,state:real.state,minutes});
   }else{
    const item=order[idx%order.length];idx++;
    const minutes=cfg.minMinutes+Math.floor(Math.random()*(cfg.maxMinutes-cfg.minMinutes+1));
    setEvent({firstName:item.firstName,city:item.city,state:item.state,minutes});
   }
   clearTimeout(hideTimer.current);
   hideTimer.current=setTimeout(()=>setEvent(null),cfg.visibleFor);
   schedule(cfg.minInterval+Math.random()*(cfg.maxInterval-cfg.minInterval));
  };
  const schedule=(ms)=>{nextTimer=setTimeout(show,ms);};
  let nextTimer=setTimeout(show,cfg.firstDelay);
  return()=>{clearTimeout(nextTimer);clearTimeout(hideTimer.current);};
 },[]);

 if(!event)return null;
 const initials=event.firstName.split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
 const ago=event.minutes<1?'há menos de 1 minuto':event.minutes<60?`há ${event.minutes} minuto${event.minutes===1?'':'s'}`:`há ${Math.floor(event.minutes/60)} h`;
 return <aside className="purchase-toast toast-vibe" role="status" aria-live="polite">
  <span className="toast-avatar" aria-hidden="true">{initials}</span>
  <div className="toast-body">
   <strong>{event.firstName}</strong>
   <p>{event.city}/{event.state} · comprou {ago}</p>
   <small className="toast-verified"><BadgeCheck size={13} aria-hidden="true"/> Compra verificada · Kit IBGE em Foco</small>
   <span className="toast-bar" style={{animationDuration:`${socialProofConfig.visibleFor}ms`}} aria-hidden="true"/>
  </div>
  <button type="button" aria-label="Fechar notificação" onClick={()=>{clearTimeout(hideTimer.current);setEvent(null);}}><X size={16}/></button>
 </aside>;
}
