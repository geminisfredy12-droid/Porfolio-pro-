const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const safe=u=>/^(https:\/\/|media\/[\w.-]+$)/.test(u)?esc(u):'';
function media(m){const u=safe(m.u);if(!u)return'';
 if(m.t.startsWith('image'))return`<img src="${u}" loading="lazy" alt="" onclick="zoom(this.src)" style="width:100%;border-radius:12px;cursor:zoom-in;margin-top:10px">`;
 if(m.t.startsWith('video'))return`<video src="${u}" controls preload="metadata" style="width:100%;margin-top:10px"></video>`;
 return`<p><a href="${u}" target="_blank" rel="noopener">Document PDF</a></p>`}
function link(u){if(!safe(u))return'';const y=u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
 return y&&/youtu/.test(u)?`<iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0"></iframe>`:`<p><a href="${safe(u)}" target="_blank" rel="noopener">${/github\.com/.test(u)?'GitHub':'Démo / Demo'}</a></p>`}
function zoom(s){const d=document.createElement('dialog');d.innerHTML=`<img src="${esc(s)}" style="max-width:90vw;max-height:85vh">`;d.onclick=()=>d.remove();document.body.append(d);d.showModal()}
