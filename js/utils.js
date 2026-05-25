export const createId=(p='id')=>`${p}_${crypto.randomUUID?.()||Math.random().toString(36).slice(2)}`;
export const formatDate=d=>new Date(d).toLocaleString('fr-FR');
export const formatTime=ms=>{const m=Math.floor(ms/60000),s=Math.floor(ms%60000/1000),cs=Math.floor(ms%1000/10);return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`};
export const downloadJSON=(f,d)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download=f;a.click();URL.revokeObjectURL(a.href)};
export const readJSONFile=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{try{res(JSON.parse(r.result))}catch(e){rej(e)}};r.onerror=rej;r.readAsText(f)});
export const showToast=(m)=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)};
export const confirmAction=(m)=>Promise.resolve(confirm(m));
