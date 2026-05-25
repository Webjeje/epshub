const DB_NAME='EPS_HUB_DB',DB_VERSION=1,STORES=['classes','students','results','sessions','settings','apps'];
let db;
export async function initDB(){return new Promise((res,rej)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{const d=req.result;STORES.forEach(s=>{if(!d.objectStoreNames.contains(s))d.createObjectStore(s,{keyPath:'id'})})};req.onsuccess=()=>{db=req.result;res(db)};req.onerror=()=>rej(req.error)})}
const tx=(s,m='readonly')=>db.transaction(s,m).objectStore(s);
export const getAll=s=>new Promise((r,j)=>{const q=tx(s).getAll();q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
export const put=(s,v)=>new Promise((r,j)=>{const q=tx(s,'readwrite').put(v);q.onsuccess=()=>r(v);q.onerror=()=>j(q.error)});
export const del=(s,id)=>new Promise((r,j)=>{const q=tx(s,'readwrite').delete(id);q.onsuccess=()=>r();q.onerror=()=>j(q.error)});
export async function clearAll(){for(const s of STORES){await new Promise((r,j)=>{const q=tx(s,'readwrite').clear();q.onsuccess=()=>r();q.onerror=()=>j(q.error)})}}
