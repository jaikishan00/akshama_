const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;

/* Theme */
const themeBtn=$('#themeBtn');
const setTheme=t=>{root.dataset.theme=t;themeBtn.textContent=t==='dark'?'☀️':'🌙';try{localStorage.setItem('aiw-theme',t)}catch(e){}};
let saved=null;try{saved=localStorage.getItem('aiw-theme')}catch(e){}
setTheme(saved||'dark');
themeBtn.onclick=()=>setTheme(root.dataset.theme==='dark'?'light':'dark');

/* Mobile menu */
const menu=$('#menu');
$('#burger').onclick=()=>menu.classList.toggle('open');
$$('a',menu).forEach(a=>a.onclick=()=>menu.classList.remove('open'));

/* Neural network illustration */
(()=>{const L=[[110,150,200,250,290],[160,240],[200]].length;
const layers=[[[70,110],[70,190],[70,270],[70,330]],[[160,80],[160,160],[160,240],[160,320]],[[250,110],[250,200],[250,290]],[[330,160],[330,240]]];
const net=$('#net'),nodes=$('#nodes'),NS='http://www.w3.org/2000/svg';
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
layers.forEach((l,i)=>{if(i<layers.length-1)l.forEach(a=>layers[i+1].forEach(b=>el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1]},net)))});
layers.flat().forEach((p,i)=>{const c=el('circle',{cx:p[0],cy:p[1],r:7,fill:i%2?'#3b82f6':'#8b5cf6'},nodes);
c.innerHTML=`<animate attributeName="opacity" values="1;.35;1" dur="${2+i%4*.6}s" begin="${i*.2}s" repeatCount="indefinite"/>`})})();

/* Count-up stats */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const n=+e.target.dataset.n;let i=0;const t=setInterval(()=>{e.target.textContent=++i;if(i>=n)clearInterval(t)},90);io.unobserve(e.target)}));
$$('[data-n]').forEach(e=>io.observe(e));

/* Active nav link */
const secs=$$('main section[id]'),links=$$('#menu a');
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('act',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>so.observe(s));

/* Tool filter */
$$('#chips button').forEach(b=>b.onclick=()=>{$$('#chips button').forEach(x=>x.classList.toggle('on',x===b));
$$('.tool').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&!c.dataset.c.split(' ').includes(b.dataset.f)))});

/* Applications */
$$('.app').forEach(b=>b.onclick=()=>{$$('.app').forEach(x=>x.classList.toggle('on',x===b));
$('#appInfo').innerHTML=`<h4>${b.dataset.t}</h4><p>${b.dataset.d}</p>`});

/* ML tabs */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
$$('.panel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.p))});

/* Neural demo */
const inp=$('#inp');const upd=()=>{const v=+inp.value,o=Math.round(v*.8);$('#vi').textContent=v;$('#vo').textContent=o;$('#vd').textContent=o<30?'Weak signal':o<60?'Medium signal':'Strong signal'};
inp.oninput=upd;upd();

/* Search */
const sb=$('#searchBox'),q=$('#q'),res=$('#results');
$('#searchBtn').onclick=()=>{sb.hidden=!sb.hidden;if(!sb.hidden)q.focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')sb.hidden=true});
const index=$$('.searchable').map(el=>{const sec=el.closest('section');const h=$('h3,h4',el)||el;
return{el,sec:$('h2',sec)?.textContent||'Page',title:h.textContent.trim().slice(0,60),text:(el.textContent+' '+(el.dataset.k||'')).toLowerCase()}});
q.oninput=()=>{const t=q.value.trim().toLowerCase();res.innerHTML='';if(t.length<2)return;
const hits=index.filter(i=>i.text.includes(t)).slice(0,6);
if(!hits.length){res.innerHTML='<p>No results. Try another word.</p>';return}
hits.forEach(h=>{const a=document.createElement('a');a.href='#'+h.el.closest('section').id;a.innerHTML=`${h.title}<br><small>${h.sec}</small>`;
a.onclick=()=>{sb.hidden=true;const c=h.el;if(c.classList.contains('tool'))$('#chips [data-f=all]').click();
const p=c.closest('.panel')||(c.classList.contains('panel')?c:null);if(p)$(`.tabs [data-p=${p.id}]`).click();
setTimeout(()=>{c.scrollIntoView({behavior:'smooth',block:'center'});c.style.boxShadow='0 0 0 3px #8b5cf6';setTimeout(()=>c.style.boxShadow='',2200)},60)};
res.appendChild(a)})};

/* Contact form */
$('#form').onsubmit=e=>{e.preventDefault();const f=['#fn','#fe','#fm'].map(s=>$(s)),m=$('#msg');
f.forEach(i=>i.classList.remove('bad'));
const bad=f.filter(i=>!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value)));
if(bad.length){bad.forEach(i=>i.classList.add('bad'));m.className='err';m.textContent='Please fill in every field with a valid email address.';bad[0].focus();return}
m.className='ok';m.textContent=`Thanks, ${f[0].value.trim()}! Your message is ready to send. Connect a backend or form service to deliver it.`;e.target.reset()};

/* Back to top */
const top=$('#top');top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>top.hidden=scrollY<600,{passive:true});
