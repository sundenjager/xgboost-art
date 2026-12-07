import model from './model.json';
export const cats=model.cats;
export function predict(raw){const {names,defaults,base,trees}=model;const r={...defaults,...raw};r.TotalCharges=r.tenure*r.MonthlyCharges;
 const x=names.map(n=>{if(n.startsWith('num__'))return +r[n.slice(5)];const s=n.slice(5),i=s.indexOf('_');return r[s.slice(0,i)]===s.slice(i+1)?1:0});
 let z=Math.log(base/(1-base));const walk=n=>{while(Array.isArray(n)){const v=x[n[0]];n=(v==null||Number.isNaN(v))?(n[4]?n[2]:n[3]):(v<n[1]?n[2]:n[3])}return n};
 for(const t of trees)z+=walk(t);return 1/(1+Math.exp(-z))}
