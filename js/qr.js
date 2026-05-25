import {downloadJSON} from './utils.js';
export const getCompactResultPayload=r=>({source:'EPS_HUB',version:'1.0',appId:r.appId,className:r.className,studentName:r.studentName,observerName:r.observerName,date:r.date,type:r.appId,data:r.payload});
export function generateResultQRCode(result,el){const txt=JSON.stringify(getCompactResultPayload(result));el.innerHTML='';if(window.QRCode){new QRCode(el,{text:txt,width:220,height:220})}else{el.textContent=txt}}
export function bindResultQRActions(result,root){root.querySelector('[data-copy]')?.addEventListener('click',()=>navigator.clipboard.writeText(JSON.stringify(getCompactResultPayload(result))));root.querySelector('[data-download]')?.addEventListener('click',()=>downloadJSON(`result-${result.id}.json`,getCompactResultPayload(result)));}
