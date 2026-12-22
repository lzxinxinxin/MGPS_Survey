'use strict';
(()=>{
const bins=['early','2021','2022','2023','2024','2025','2026'];
const label=y=>y==='early'?'≤2020':y;
const perBin=bins.map(y=>refs.filter(r=>inYear(r,y)));
const diag=benchmarks.filter(b=>b.kind==='Diagnostic');
const colors={P:'#31847e',D:'#507ba6',C:'#886aa0'};
const ink='#21394f',muted='#506478',rule='#dce5ec';
const text=(x,y,value,size=14,anchor='middle',color=muted,weight=400)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${esc(value)}</text>`;
const line=(x,y,u,v,color=rule,w=1)=>`<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const rect=(x,y,w,h,c,r=0,cls='')=>`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function group(action,hint,body){
 return `<g data-select="${action}" tabindex="0" role="button" aria-label="${esc(hint)}"><title>${esc(hint)}</title>${body}</g>`;
}
function plot(id,w,h,body,caption,filename,rows){
 $(id).innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="${esc(caption)}" role="group" font-family="Arial, Helvetica, sans-serif"><title>${esc(caption)}</title>${body}</svg>`;
 const box=document.querySelector('[data-for="'+id+'"]');
 box.innerHTML='<small>'+ui('Download','下载')+'</small><button>SVG</button><button>PNG</button><button>CSV</button>';
 const [svg,png,spreadsheet]=box.querySelectorAll('button');
 function standalone(){
 const copy=$(id).firstChild.cloneNode(true);
 copy.querySelectorAll('g[role]').forEach(e=>['role','tabindex','data-select'].forEach(key=>e.removeAttribute(key)));
 const add=caption.length>52?42:38;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w+32}" height="${h+add+34}" viewBox="0 0 ${w+32} ${h+add+34}" font-family="Arial, Helvetica, sans-serif">
 ${rect(0,0,w+32,h+add+34,'white')}${text(16,26,caption,16,'start',ink,600)}
 <g transform="translate(16,${add})">${copy.innerHTML}</g>
 ${text(16,h+add+18,ui('MGPS Survey   ·   Manuscript collection   ·   December 2026','MGPS Survey   ·   稿件文献   ·   2026 年 12 月'),12,'start',muted)}</svg>`;
 }
 svg.onclick=()=>download(standalone(),'image/svg+xml;charset=utf-8',filename+'.svg');
 png.onclick=()=>{
 const image=new Image();image.onload=()=>{
 const canvas=document.createElement('canvas');canvas.width=image.width*3;canvas.height=image.height*3;
 canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
 canvas.toBlob(blob=>download(blob,'image/png',filename+'.png'));
 };image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(standalone());};
 spreadsheet.onclick=()=>csv(rows,filename+'.csv');
 const activate=e=>{
 if(e.type==='keydown'&&![' ','Enter'].includes(e.key))return;
 const target=e.target.closest('[data-select]');if(!target)return;e.preventDefault();
 const [kind,x,y]=target.dataset.select.split('|');
 if(kind==='cap'){benchInit('Diagnostic',x);jump('benchmarks');setViewHash('diagnostic');}
 else {collection('survey',y||'',x);jump('papers');}
 };
 $(id).onclick=activate;$(id).onkeydown=activate;
}
function annual(){
 let s='';const base=218;
 for(let tick=0;tick<=100;tick+=20){
 const y=base-tick*1.88;
 s+=text(29,y+4,tick,12,'end')+line(37,y,470,y,tick?rule:'#92a2b2');
 }
 s+=line(99,21,99,220,'#c4cfd7',1);
 const rows=[['Year','Count','Share (%)']];
 bins.forEach((b,i)=>{
 const count=perBin[i].length,share=(100*count/refs.length).toFixed(1);
 const x=68+i*61.4,y=base-count*1.88;
 rows.push([label(b),count,share]);
 s+=group('year|'+b,label(b)+' · '+count+ui(' references (',' 条文献 (')+share+'%)',
 rect(x-27,9,55,238,'transparent')+rect(x-17,y,34,base-y,i===0?'#a4b6c6':'#47779e',2,'tile')+
 text(x,y-8,count,15,'middle',ink,600)+text(x,240,label(b),13));
 });
 plot('years',482,258,s,ui('Publication years of the '+refs.length+' survey references',refs.length+' 条文献的发表年份分布'),'mgps-years',rows);
}
function coverage(){
 const keys=['P','D','C','PD','PDC'],cols=[28,72,116],rows=[['Focus','Count','Benchmarks']];
 let s='';
 'PDC'.split('').forEach((key,i)=>{const x=[12,171,320][i];s+=dot(x+6,17,5,colors[key])+text(x+19,22,term(focus[key]),14,'start',ink,500)+text(cols[i],51,key,13,'middle',colors[key],700);});
 for(let tick=0;tick<=15;tick+=5){let x=154+tick*20.6;s+=text(x,51,tick,12)+line(x,59,x,244);}
 keys.forEach((key,i)=>{
 const entries=diag.filter(d=>d.focus===key),n=entries.length,y=79+36.6*i;
 rows.push([key,n,entries.map(d=>d.name).join(', ')]);
 let parts=rect(2,y-16,474,32,'transparent');
 if(key.length>1)parts+=line(cols[0],y,cols[key.length-1],y,'#536e82',2.5);
 'PDC'.split('').forEach((t,j)=>{parts+=dot(cols[j],y,key.includes(t)?6.6:4,key.includes(t)?colors[t]:'#dfe6eb');});
 parts+=rect(154,y-10,n*20.6,20,colors[key]||'#50647a',2,'tile')+text(164+n*20.6,y+5,n,15,'start',ink,600);
 s+=group('cap|'+key,spell(key,focus)+' · '+n+' · '+entries.map(x=>x.name).join(', '),parts);
 });
 plot('coverage',482,258,s,ui('Capability combinations in '+diag.length+' diagnostic benchmarks',diag.length+' 个诊断基准的能力组合'),'mgps-diagnostic-coverage',rows);
}
let scope='topics',metric='count';
function heat(){
 const topics=scope==='topics',share=metric==='share';
 const secs=topics?['2','3','4','5']:['3.1','3.2','3.3'];
 const values=secs.map(s=>perBin.map(set=>set.filter(r=>hasSec(r,s)).length));
 const max=share?100:Math.ceil(Math.max(...values.flat())/10)*10;
 const colors=['#f3f7fa','#dfebf3','#c2d9e9','#9fc3db','#74a5c7','#4e87b0','#346893','#204c70'];
 const color=n=>Math.min(7,Math.max(0,Math.ceil(n/max*7)));
 const rowH=47,left=318,width=102,gap=5,H=secs.length*rowH+86;
 const rows=[['Section','Topic','Year','References in topic','All references in year','Share (%)']];
 let s=text(2,23,ui('Section','章节'),14,'start',muted,600);
 bins.forEach((y,j)=>{s+=text(left+width*j+48,23,label(y),14,'middle',muted,600);});
 secs.forEach((sec,i)=>{
 const y=34+rowH*i;
 s+=rect(2,y+8,3,25,(topics?['#88679d','#53846c','#b46d41','#527da5']:['#53846c','#527da5','#88679d'])[i]);
 s+=text(15,y+26,'§'+sec+'  '+sections[sec],14,'start',ink,500);
 bins.forEach((bucket,j)=>{
 const count=values[i][j],total=perBin[j].length,percent=(count*100/total).toFixed(1);
 const index=color(share?+percent:count),x=left+width*j;
 rows.push([sec,sections[sec],label(bucket),count,total,percent]);
 s+=group('cell|'+bucket+'|'+sec,sections[sec]+' · '+label(bucket)+' · '+count+ui(' of ',' / ')+total+' ('+percent+'%)',rect(x,y,width-gap,42,colors[index],3,'tile')+text(x+48,y+26,share?percent+'%':count,15,'middle',index>=5?'white':ink,600));
 });
 });
 s+=text(4,H-13,share?ui('Share of all references in each period','占该时期全部文献的比例'):ui('Distinct references in each section','每节引用的文献数（节内去重）'),13,'start');
 s+=text(742,H-13,0,13,'end');
 colors.forEach((c,i)=>{s+=rect(752+i*27,H-25,27,13,c);});
 s+=text(978,H-13,max+(share?'%':''),13,'start');
 const name=zh?(topics?'综述主题':'求解范式')+'与发表年份 · '+(share?'各时期占比（%）':'文献数量'):(topics?'Survey topics':'Solver sections')+' by publication year · '+(share?'within-period share (%)':'reference count');
 plot('heatmap',1032,H,s,name,'mgps-'+scope+'-'+metric,rows);
 $('heat-note').textContent=zh?(share?'百分比的分母为同一时期内综述引用的全部文献数。':'同一文献在每节只计一次，也可以被不同章节引用。')+(topics?'主题对应论文第 2 至 5 节。':'统计范围为第 3.1 至 3.3 节引用的全部文献，包括背景研究。一个求解器可能对应多篇文献。'):(share?'Each percentage uses all survey references from the same period as its denominator. ':'A reference counts once per section and can appear in several sections. ')+(topics?'Topics follow Sections 2–5 of the manuscript.':'Counts include all works cited in Sections 3.1–3.3, including background studies. They do not count individual solvers.');
 tabs('scope',scope);tabs('metric',metric);
}
onTab('scope',v=>{scope=v;heat();});onTab('metric',v=>{metric=v;heat();});
annual();coverage();heat();
})();
