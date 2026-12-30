(async()=>{let C;try{C=await(await fetch('content.json?t='+Date.now())).json()}catch{return}
const P=C.profile||{},L=()=>document.documentElement.lang==='en',tx=(x,k)=>esc((L()&&x[k+'_en'])||x[k]);
const body=x=>`<p style="white-space:pre-line">${tx(x,'descr')}</p>${(x.media||[]).map(media).join('')}${(x.links||'').split('\n').map(s=>link(s.trim())).join('')}`;
const list=k=>C.items.filter(x=>x.kind===k&&x.visible!==false);
function draw(){$('#services').innerHTML='<h2>Services</h2>'+list('service').map(x=>`<details><summary>${tx(x,'title')}</summary>${body(x)}<a href="#contact">Contact</a></details>`).join('');
$('#work').innerHTML=`<h2>${L()?'Projects':'Projets'}</h2>`+list('project').map(x=>`<article class="p">${x.featured?'★ ':''}<h3>${tx(x,'title')}</h3><small>${esc(x.category)} ${esc(x.date)}</small>${body(x)}</article>`).join('');
const t=(L()&&P.about_en)||P.about;
if(t)$('#about p').textContent=t;
if(P.skills||P.languages){let e=$('#extra');if(!e){e=document.createElement('p');e.id='extra';$('#about div').append(e)}e.textContent=[P.skills,P.languages].filter(Boolean).join(' · ')}
if(safe(P.photo))$('#tilt').src=P.photo;
if(P.name)document.querySelectorAll('h1 b').forEach((b,i)=>b.textContent=P.name.split(' ')[i]||'');
if(P.roles){const r=P.roles.split('\n').filter(Boolean);while(r.length<3)r.push(r[0]);R.fr=R.en=r.slice(0,3)}
if(P.contacts)$('#contact p').innerHTML=P.contacts.split('\n').map(s=>{const[n,v=n]=s.split('|').map(t=>t.trim());const h=/^https:\/\//.test(v)?v:/^[^@\s]+@[^@\s]+$/.test(v)?'mailto:'+v:/^\+?[\d ]{6,}$/.test(v)?'tel:'+v.replace(/ /g,''):'';return h?`<a href="${esc(h)}">${esc(n)}</a>`:''}).join('<br>')}
draw();$('#lang').addEventListener('click',draw)})();
