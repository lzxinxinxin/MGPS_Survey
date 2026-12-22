'use strict';
const $=id=>document.getElementById(id);
const {refs,sections,benchmarks}=window.MGPS;
const recent=(Array.isArray(window.MGPS_RECENT)?window.MGPS_RECENT:[])
 .filter(r=>r && /^R[0-9]{3,8}$/.test(r.key) && Number.isInteger(r.year) && typeof r.authors==='string' && typeof r.title==='string').map(r=>({...r,id:r.key,urlSource:'Recent advances',aliases:r.aliases||[],sections:r.sections||[]}));
const refMap=new Map(refs.map(r=>[r.id,r]));
const esc=x=>String(x??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const norm=x=>String(x??'').normalize('NFKD').replace(/\p{M}/gu,'').replace(/[–—]/g,'-').toLowerCase().trim();
const external=(url,label)=>/^https?:\/\//i.test(url)?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:'';
const cite=id=>id?`<a class="nowrap" href="#ref-${id}" title="${esc(refMap.get(id)?.title)}">[${id}]</a>`:'';
const groupLabels={2:'Extraction',3:'Reasoning',4:'Adaptation',5:'Evaluation'};
const hasSec=(r,s)=>!s||r.sections.some(t=>t===s||t.startsWith(s+'.'));
const inYear=(r,y)=>!y||(y==='early'?r.year<=2020:r.year===+y);
function download(data,type,name) {
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([data],{type}));link.download=name;
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
function csv(rows,name) {
 const quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 download('\uFEFF'+rows.map(row=>row.map(quote).join(',')).join('\r\n'),'text/csv;charset=utf-8',name);
}
function options(id,label,items) {
 $(id).replaceChildren(new Option(label,''));
 for (const item of items){const [v,l]=Array.isArray(item)?item:[item,item];$(id).add(new Option(l,v));}
}
function tabs(id,value) {
 for (const btn of $(id).querySelectorAll('button')) btn.setAttribute('aria-pressed',btn.dataset.value===value);
}
function onTab(id,fn){$(id).onclick=e=>{const b=e.target.closest('button');if(b)fn(b.dataset.value);};}
function pagination(prefix,num,page,size,render) {
 const n=Math.ceil(num/size),box=$(prefix+'-pages');box.replaceChildren();
 if(n<2)return;
 const button=(label,p,d=false)=>{const b=document.createElement('button');b.textContent=label;b.disabled=d;b.setAttribute('aria-label','Page '+p);
 if(label==='‹'||label==='›')b.setAttribute('aria-label',label==='‹'?'Previous page':'Next page');
 if(p===page)b.setAttribute('aria-current','page');b.onclick=()=>{render(p);$(prefix+'-result').scrollIntoView({block:'start'});};box.append(b);};
 button('‹',page-1,page===1);
 for(let p=1;p<=n;p++){
  if(p===1||p===n||Math.abs(p-page)<=1)button(p,p);
  else if(p===2||p===n-1){const sp=document.createElement('span');sp.textContent='…';box.append(sp);}
 }
 button('›',page+1,page===n);
}
const empty=msg=>`<div class="empty">${msg}</div>`;
function table(heads,body,cls=''){
 return `<table class="${cls}"><thead><tr>${heads.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')}</tr></thead><tbody>${body}</tbody></table>`;
}
function grouped(rows,heads,rowgen,cls=''){
 let last='',lines='';
 for (const r of rows) {
   if(last!==r.section){last=r.section;lines+=`<tr class="group"><th colspan="${heads.length}"><span>${esc(last)}</span></th></tr>`;}
   lines+=rowgen(r);
 }
 return rows.length?table(heads,lines,cls):empty('No matches. Try a broader search or reset the filters.');
}
$('paper-link').href=window.MGPS_SITE.paperUrl;
$('github-link').href=window.MGPS_SITE.githubUrl;
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=()=>{$('menu').setAttribute('aria-expanded','false');$('nav').classList.remove('open');};
const navLinks=Array.from(document.querySelectorAll('nav a'));
function current(){
 const visible=navLinks.filter(link=>$(link.hash.slice(1)).getBoundingClientRect().top<125).pop();
 navLinks.forEach(link=>link.classList.toggle('current',link===visible));
}
window.addEventListener('scroll',current,{passive:true});current();
$('copy').onclick=async()=>{
 const code=$('citation-code');
 try{await navigator.clipboard.writeText(code.innerText);$('copy').textContent='Copied';}
 catch{const range=document.createRange();range.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(range);
 $('copy').textContent=document.execCommand('copy')?'Copied':'Select and copy';}
 setTimeout(()=>$('copy').textContent='Copy BibTeX',2200);
};

// Performance. A row belongs to one reporting study. Keep the grouping of each source table.
function setViewHash(id){
 if(location.hash==='#'+id)return;
 try{history.replaceState(null,'','#'+id);}catch{/* local file navigation remains usable */}
}
const datasetNames=['Geometry3K','GeoQA','PGPS9K','MathVista','MathVerse'];
let scoreMode='main';
function scoreInit(mode){
 scoreMode=mode;tabs('scores-mode',mode);
 const list=MGPS[mode],ext=mode==='extended',name='data/performance'+(ext?'_extended':'');
 $('score-csv').href=name+'.csv';$('score-tex').href=name+'.tex';$('sq').value='';
 options('sg','All groups',[...new Set(list.map(x=>x.section))]);
 options('sd','All benchmarks',datasetNames.slice(0,ext?5:4).map((n,i)=>[String(i),n]));
 options('sr','All sources',[...new Set(list.map(x=>x.source))].sort((a,b)=>a-b).map(id=>[id,'['+id+'] '+refMap.get(id).title]));
 $('score-warning').innerHTML=ext?'* Retesting on every task was unconfirmed. † The reported percentage is inconsistent with rounding a single unweighted count at the stated test size. These values are retained as reported.':'Method references and reporting sources may differ. MathVista covers geometry questions only.';
 scoreRender();
}
function scoreRender(page=1){
 const mode=scoreMode,ext=mode==='extended',data=MGPS[mode],n=ext?5:4,rows=data.filter(r=>
 (!selected('sg')||r.section===selected('sg'))&&(!selected('sr')||r.source===+selected('sr'))&&
 (!selected('sd')||r.scores[+selected('sd')]!=null)&&norm(r.name+' '+r.scoring+' ['+r.source+'] '+(r.method?'['+r.method+']':'')).includes(norm(selected('sq'))));
 const size=ext?12:20;
 $('score-info').textContent=(ext?'Web supplement':'Table 5')+' · '+rows.length+' of '+data.length+' rows · '+new Set(rows.map(r=>r.source)).size+' reporting '+(new Set(rows.map(r=>r.source)).size===1?'study':'studies');
 const headers=['Method',...datasetNames.slice(0,n),...(ext?['Scoring']:[]),'Source'];
 $('score-result').innerHTML=grouped(rows.slice((page-1)*size,page*size),headers,r=>{
  const scores=r.scores.map((v,i)=>v==null?'<td>–</td>':`<td><button class="score" data-row="${data.indexOf(r)}" data-i="${i}" aria-label="${esc(r.name)} on ${datasetNames[i]}, ${v} percent, view details">${v.toFixed(r.digits[i])}${r.daggers.includes(i)?'<sup>†</sup>':''}</button></td>`).join('');
  return `<tr><td>${esc(r.name)}${r.star?'<sup>*</sup>':''} ${cite(r.method)}</td>${scores}${ext?'<td>'+esc(r.scoring)+'</td>':''}<td>${cite(r.source)}</td></tr>`;
 },mode);pagination('score',rows.length,page,size,scoreRender);
}
const selected=id=>$(id).value;
$('score-result').onclick=e=>{
 const b=e.target.closest('button.score');if(!b)return;
 const r=MGPS[scoreMode][+b.dataset.row],i=+b.dataset.i,source=refMap.get(r.source),label=['Geometry3K','GeoQA','PGPS9K','MathVista-GPS','MathVerse multimodal testmini'][i];
 $('score-body').innerHTML=`<h3 id="detail-name">${esc(r.name)}</h3><h4>${label} · ${r.scores[i].toFixed(r.digits[i])}%${r.daggers.includes(i)?' †':''}</h4>
 <p>${r.method?'Method '+cite(r.method)+' · ':''}Reporting study ${cite(r.source)}${r.location?' · '+esc(r.location):''}</p>
 <p>${external(source.url,source.title)||esc(source.title)}</p>
 <p><b>Scoring</b> &nbsp;${esc(r.scoring)}${r.sizes[i]?' · '+r.sizes[i]+' test questions':''}</p>
 ${r.protocolUrl?'<p>'+external(r.protocolUrl,'Open the source table')+'</p>':''}
 ${r.detailsFrom?'<p>Protocol details matched to the extended row “'+esc(r.detailsFrom)+'” by source and rounded scores.</p>':''}
 ${r.notes?'<p>'+esc(r.notes)+'</p>':''}`;
 $('score-dialog').showModal();
};
$('close-score').onclick=()=>$('score-dialog').close();
$('score-dialog').onclick=e=>{if(e.target.closest('a[href^="#"]'))$('score-dialog').close();};
onTab('scores-mode',v=>{scoreInit(v);setViewHash(v==='extended'?'extended':'performance');});$('score-clear').onclick=()=>scoreInit(scoreMode);
$('score-filters').oninput=()=>scoreRender();scoreInit('main');

// Benchmark filters distinguish exact combinations in the chart from overlapping capabilities.
const focus={P:'Perception',D:'Deduction',C:'Checking'},geom={P:'Plane',S:'Solid',A:'Analytic',U:'Unspecified'},task={G:'Geometry',M:'Mathematics',Sci:'Science',TP:'Theorem proving'},origin={C:'Collected',R:'Reused',G:'Generated'};
const spell=(s,dict,delim='')=>s.split(delim).map(x=>dict[x]||x).join(' · ');
let benchMode;
function benchInit(mode,exact=''){
 benchMode=mode;const diag=mode==='Diagnostic';tabs('bench-mode',mode);$('bq').value='';
 options('bg',diag?'All focus combinations':'All geometry types',diag?['P','D','C','PD','PDC'].map(x=>[x,spell(x,focus)+(x.length===1?' only':'')]):Object.entries(geom));
 options('bt',diag?'Any capability':'All tasks',diag?[...Object.entries(focus),['construct','Construction'],['parse','Diagram parsing']]:Object.entries(task));
 $('bg').value=exact;benchRender();
}
function benchRender(page=1){
 const diag=benchMode==='Diagnostic',f=selected('bg'),t=selected('bt'),q=norm(selected('bq'));
 const rows=benchmarks.filter(r=>r.kind===benchMode&&(!f||(diag?r.focus===f:r.geometry.split('/').includes(f)))&&
 (!t||(diag?(t==='construct'?/construction/i.test(r.task):t==='parse'?/parsing/i.test(r.task):r.focus.includes(t)):r.task.split('/').includes(t)))&&
 norm([r.name,r.task,r.section,r.response,r.lang,spell(r.focus,focus),spell(r.geometry,geom,'/'),spell(r.task,task,'/'),'['+r.ref+']',r.notes].join(' ')).includes(q));
 const heads=diag?['Benchmark','Diagnostic task','Input','Response','Size','Focus','Data']:['Benchmark','Language','Geometry','Size','Task','Answer','Origin','Data'];
 const size=10;
 $('bench-info').textContent=(diag?'Table 6':'Table 4')+' · '+rows.length+(rows.length===1?' entry':' entries');
 $('bench-result').innerHTML=grouped(rows.slice((page-1)*size,page*size),heads,r=>{
  const cells=diag?[r.task,r.input,r.response,r.size,spell(r.focus,focus)]:[r.lang,spell(r.geometry,geom,'/'),r.size,spell(r.task,task,'/'),r.response,spell(r.origin,origin)];
  return `<tr><td title="${esc(r.notes)}">${esc(r.name)} ${cite(r.ref)}</td>${cells.map(c=>'<td>'+esc(c)+'</td>').join('')}<td class="nowrap">${external(r.url,r.name.includes('GeoVAD')?'Preview':'Data')||'–'}</td></tr>`;
 });pagination('bench',rows.length,page,size,benchRender);
}
onTab('bench-mode',v=>{benchInit(v);setViewHash(v==='Diagnostic'?'diagnostic':'benchmarks');});$('bench-clear').onclick=()=>benchInit(benchMode);$('bench-filters').oninput=()=>benchRender();benchInit('End-to-end');

// Paper collection. Later additions have their own ID space and never enter the plots.
let mode='survey',pool=[],filtered=[];
$('recent-tab').textContent='Recent advances · '+recent.length;
function collection(which,section='',year=''){
 mode=which;tabs('paper-mode',mode);pool=mode==='survey'?refs:recent;
 $('pq').value='';
 const secs=Object.keys(sections).filter(x=>x.length===1&&pool.some(r=>hasSec(r,x)));
 options('psec',mode==='survey'?'All sections':'All topics',secs.map(x=>[x,(mode==='survey'?'§'+x+'  ':'')+sections[x]]));
 $('psec').value=section.slice(0,1);
 childOpts('psub',selected('psec'));$('psub').value=section.split('.').slice(0,2).join('.');
 childOpts('pleaf',selected('psub'));$('pleaf').value=section;
 const years=[...new Set(pool.map(r=>r.year))].sort((a,b)=>b-a);
 options('py','All years',[...(years.some(y=>y<=2020)?[['early','≤ 2020']]:[]),...years]);$('py').value=year;
 options('pv','All venues',[...new Set(pool.map(r=>r.venue))].sort());
 options('pr','All resources',[['code','With repository'],['doi','With DOI'],['arxiv','With arXiv ID'],['data','With dataset link']]);
 renderRefs();
}
function childOpts(id,parent){
 const choices=parent?Object.keys(sections).filter(s=>s.startsWith(parent+'.')&&s.split('.').length===parent.split('.').length+1&&pool.some(r=>hasSec(r,s))):[];
 options(id,id==='psub'?'All subsections':'All subtopics',choices.map(s=>[s,'§'+s+' '+sections[s]]));$(id).hidden=!choices.length;
}
function searchRecord(r){
 const names=benchmarks.filter(x=>x.ref===r.id).map(x=>x.name);
 return norm([r.key,r.title,r.authors,r.venue,r.year,...r.aliases,...names,r.doi,r.arxiv,r.url,...r.sections.map(s=>sections[s])].join(' '));
}
const searchMap=new Map(refs.concat(recent).map(r=>[r.id,searchRecord(r)]));
function matches(r,query){
 if(!query)return true;
 const m=query.match(/^(?:\[|#)?(r?\d+)\]?$/i);
 if(m&&!(m[1].length===4&&+m[1]>=1900))return m[1]===String(r.id).toLowerCase();
 const text=searchMap.get(r.id);
 return query.split(/\s+/).every(token=>text.includes(token)||text.replace(/[-_]/g,'').includes(token.replace(/[-_]/g,'')));
}
function renderRefs(page=1){
 const s=selected('pleaf')||selected('psub')||selected('psec'),yr=selected('py'),v=selected('pv'),resource=selected('pr'),query=norm(selected('pq'));
 const base=pool.filter(r=>inYear(r,yr)&&(!v||v===r.venue)&&(!resource||(resource==='data'?benchmarks.some(x=>x.ref===r.id&&x.url):r[resource]))&&matches(r,query));
 $('counts').innerHTML=['','2','3','4','5'].map(k=>`<button data-k="${k}" ${k && !pool.some(r=>hasSec(r,k))?'disabled':''} title="${esc(sections[k]||'All entries')}" style="--c:${k?'var(--t'+k+')':'#244967'}" aria-pressed="${selected('psec')===k}"><strong>${base.filter(r=>hasSec(r,k)).length}</strong>${groupLabels[k]||'All references'}</button>`).join('');
 filtered=base.filter(r=>hasSec(r,s));const size=12;
 $('paper-info').textContent=filtered.length+' of '+pool.length+' references'+(s?' · '+(mode==='survey'?'§'+s+' ':'')+sections[s]:'')+' · '+(mode==='survey'?'Section counts overlap':'Separate from the manuscript');
 for(const id of ['bibdl','csvdl'])$(id).disabled=!filtered.length;
 const records=filtered.slice((page-1)*size,page*size);
 const body=records.map(r=>{
 const categories=Array.from(new Set(r.sections.map(t=>t[0]))).filter(k=>groupLabels[k]);
 const short=r.authors.split(', ').length>4?r.authors.split(', ').slice(0,3).join(', ')+', et al.':r.authors;
 const badges=categories.map(k=>`<span class="tag" style="--c:var(--t${k})">${groupLabels[k]}</span>`).join('')||esc(r.sections.map(s=>sections[s]).join(' · '));
 return `<tr><td>[${r.id}]</td><td><button data-ref="${r.id}" class="titlebtn" aria-expanded="false" aria-controls="rec-${r.id}">${esc(r.title)}</button><span class="byline">${esc(short)}</span></td><td>${r.year}</td><td>${esc(r.venue)}</td><td>${badges}</td></tr>
 <tr class="extra" id="rec-${r.id}" hidden><td colspan="5"><div class="record"></div></td></tr>`;
 }).join('');
 $('paper-result').innerHTML=records.length?table(['Ref.','Title and authors','Year','Venue','Topics'],body):
 empty(!pool.length&&mode==='recent'?'No additions since the manuscript snapshot. Future records will use independent R identifiers.':'No references match these filters. Try a shorter query or reset the filters.');
 pagination('paper',filtered.length,page,size,renderRefs);
}
function paperBib(r){
 if(r.bib)return r.bib;
 const field=s=>String(s).replace(/[{}]/g,'').replace(/[&_%#]/g,c=>'\\'+c);
 return '@misc{mgps'+r.id+',\n  title = {{'+field(r.title)+'}},\n  author = {'+field(r.authors).split(', ').join(' and ')+'},\n  year = {'+r.year+'},\n  howpublished = {'+field(r.venue)+'},'+
  (r.doi?'\n  doi = {'+r.doi+'},':'')+(r.arxiv?'\n  eprint = {'+r.arxiv+'},\n  archivePrefix = {arXiv},':'')+
  '\n  url = {'+r.url+'}\n}';
}
function toggleRecord(b){
 const r=filtered.find(x=>String(x.id)===b.dataset.ref);if(!r)return;
 const tr=$('rec-'+r.id);tr.hidden=!tr.hidden;b.setAttribute('aria-expanded',!tr.hidden);
 if(tr.hidden)return;
 const benchLinks=[...new Set(benchmarks.filter(x=>x.ref===r.id&&x.url).map(x=>external(x.url,x.name+' data')))];
 const venues=[r.venue,r.year,r.doi?'DOI '+r.doi:'',r.arxiv?'arXiv '+r.arxiv:''].filter(Boolean).join(' · ');
 tr.querySelector('.record').innerHTML=`<p>${esc(r.authors)}</p><p>${esc(venues)}</p>
 ${r.aliases.length?'<p><b>Also indexed as</b> &nbsp;'+esc(r.aliases.join(' · '))+'</p>':''}
 <p><b>${mode==='survey'?'Cited in':'Topics'}</b> &nbsp;${r.sections.map(x=>esc((mode==='survey'?'§'+x+' ':'')+sections[x])).join(' · ')}</p>
 <div class="links">${external(r.url,'Paper')}${external(r.code,'Repository')}${benchLinks.join('')}<button data-save="${r.id}">Download BibTeX</button></div>
 <small>Link source · ${esc(r.urlSource)}</small><details><summary>BibTeX</summary><pre>${esc(paperBib(r))}</pre></details>`;
}
$('paper-result').onclick=e=>{
 const title=e.target.closest('button[data-ref]');if(title)toggleRecord(title);
 const save=e.target.closest('button[data-save]');if(save){const r=filtered.find(x=>String(x.id)===save.dataset.save);download(paperBib(r),'text/plain',r.key+'.bib');}
};
$('counts').onclick=e=>{const b=e.target.closest('button');if(b){$('psec').value=b.dataset.k;childOpts('psub',selected('psec'));childOpts('pleaf','');renderRefs();}};
$('ref-filters').onchange=e=>{if(e.target===$('psec'))childOpts('psub',selected('psec'));if(e.target===$('psec')||e.target===$('psub'))childOpts('pleaf',selected('psub'));renderRefs();};
$('pq').oninput=()=>renderRefs();onTab('paper-mode',v=>{collection(v);setViewHash(v==='recent'?'recent':'papers');});$('ref-clear').onclick=()=>collection(mode);
$('bibdl').onclick=()=>download(filtered.map(paperBib).join('\n\n')+'\n','text/plain','mgps-'+mode+'.bib');
$('csvdl').onclick=()=>csv([['ID','Title','Authors','Year','Venue','URL','Topics or sections','DOI','arXiv','Link source','Code or model'],...filtered.map(r=>[r.id,r.title,r.authors,r.year,r.venue,r.url,r.sections.join(', '),r.doi,r.arxiv,r.urlSource,r.code])],'mgps-'+mode+'.csv');
function jump(id){if(location.hash!=='#'+id){try{history.pushState(null,'','#'+id);}catch{location.hash=id;}}$(id).scrollIntoView({block:'start'});}
function openReference(id){
 const later=/^R/i.test(id);
 if(later?!recent.some(r=>r.id===id.toUpperCase()):!refMap.has(+id))return;
 collection(later?'recent':'survey');$('pq').value='['+id+']';renderRefs();const b=$('paper-result').querySelector('.titlebtn');if(b)toggleRecord(b);
 $('paper-info').scrollIntoView({block:'start'});
}
function route(){
 const hash=location.hash;
 const m=hash.match(/^#ref-(R?\d+)$/i);
 if(m){openReference(m[1]);return;}
 if(hash==='#extended'){scoreInit('extended');$('performance').scrollIntoView();}
 if(hash==='#performance'&&scoreMode!=='main')scoreInit('main');
 if(hash==='#diagnostic'){benchInit('Diagnostic');$('benchmarks').scrollIntoView();}
 if(hash==='#benchmarks'&&benchMode!=='End-to-end')benchInit('End-to-end');
 if(hash==='#recent'){collection('recent');$('papers').scrollIntoView();}
 if(hash==='#papers'&&mode!=='survey')collection('survey');
}
window.addEventListener('hashchange',route);
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#ref-"],a[href="#extended"],a[href="#recent"],a[href="#diagnostic"]');if(a&&!e.ctrlKey&&!e.metaKey&&a.hash===location.hash){e.preventDefault();route();}
});
const smallSearch=matchMedia('(max-width: 600px)');
const initialHint=$('pq').placeholder;
function searchHint(){$('pq').placeholder=smallSearch.matches?'Title, author, method or [number]':initialHint;}
searchHint();smallSearch.addEventListener('change',searchHint);
collection('survey');route();
if(!Array.isArray(window.MGPS_RECENT)){
 $('recent-tab').disabled=true;
 $('recent-tab').textContent='Recent advances unavailable';
}
