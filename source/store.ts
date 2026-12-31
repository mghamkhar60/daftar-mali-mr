import {blankState,State} from './types';
const KEY='mr-accounting-v1';
export function load():State{try{const x=localStorage.getItem(KEY);return x?({...blankState,...JSON.parse(x),settings:{...blankState.settings,...JSON.parse(x).settings}}):blankState}catch{return blankState}}
export function save(s:State){localStorage.setItem(KEY,JSON.stringify(s))}
export const uid=()=>crypto.randomUUID();
export const today=()=>new Date().toISOString().slice(0,10);
export function money(n:number,currency='USD'){return new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n)+' '+currency}
export function csvDate(d:string){return d?new Date(d+'T12:00:00').toLocaleDateString('fa-AF-u-ca-persian'):'—'}
export function escapeCsv(v:any){return '"'+String(v??'').replaceAll('"','""')+'"'}