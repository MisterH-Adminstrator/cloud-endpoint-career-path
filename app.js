'use strict';
const W=window.CURRICULUM;
const tracks=[
 {code:'AZ-900',name:'Azure Fundamentals',color:'#2563eb',soft:'#dbeafe',start:0,end:2,course:'https://learn.microsoft.com/en-us/training/courses/az-900t00',lab:'https://learn.microsoft.com/en-us/training/azure/'},
 {code:'MD-102',name:'Endpoint Administrator',color:'#0f766e',soft:'#ccfbf1',start:2,end:8,course:'https://learn.microsoft.com/en-us/training/courses/md-102t00',lab:'https://microsoftlearning.github.io/MD-102T00-Microsoft-365-Endpoint-Administrator/'},
 {code:'SC-300',name:'Identity & Access Administrator',color:'#7c3aed',soft:'#ede9fe',start:8,end:13,course:'https://learn.microsoft.com/en-us/training/courses/sc-300t00',lab:'https://github.com/MicrosoftLearning/SC-300-Identity-and-Access-Administrator/tree/master/Instructions/Labs'},
 {code:'AZ-104',name:'Azure Administrator',color:'#ea580c',soft:'#ffedd5',start:13,end:20,course:'https://learn.microsoft.com/en-us/training/courses/az-104t00',lab:'https://github.com/MicrosoftLearning/AZ-104-MicrosoftAzureAdministrator/tree/master/Instructions/Labs'}
];
const weeklyPaths=[
'https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/',
'https://learn.microsoft.com/en-us/training/courses/az-900t00',
'https://learn.microsoft.com/en-us/training/courses/md-102t00',
'https://learn.microsoft.com/en-us/training/courses/md-102t00',
'https://learn.microsoft.com/en-us/training/courses/md-102t00',
'https://learn.microsoft.com/en-us/training/courses/md-102t00',
'https://learn.microsoft.com/en-us/training/courses/md-102t00',
'https://learn.microsoft.com/en-us/training/courses/md-102t00',
'https://learn.microsoft.com/en-us/training/courses/sc-300t00',
'https://learn.microsoft.com/en-us/training/courses/sc-300t00',
'https://learn.microsoft.com/en-us/training/courses/sc-300t00',
'https://learn.microsoft.com/en-us/training/courses/sc-300t00',
'https://learn.microsoft.com/en-us/training/courses/sc-300t00',
'https://learn.microsoft.com/en-us/training/paths/az-104-manage-identities-governance/',
'https://learn.microsoft.com/en-us/training/paths/az-104-manage-storage/',
'https://learn.microsoft.com/en-us/training/paths/az-104-manage-compute-resources/',
'https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/',
'https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/',
'https://learn.microsoft.com/en-us/training/paths/az-104-monitor-backup-resources/',
'https://learn.microsoft.com/en-us/training/courses/az-104t00'];
const specialLessons={
 '0-0':'https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/',
 '0-1':'https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/',
 '14-0':'https://learn.microsoft.com/en-us/training/modules/configure-storage-accounts/'
};
const byWeek=w=>tracks.find(t=>w>=t.start&&w<t.end);
const topicURL=(w,d)=>specialLessons[`${w}-${d}`]||weeklyPaths[w];
const videoURL=(w,d)=>'https://www.youtube.com/results?search_query='+encodeURIComponent(byWeek(w).code+' '+W[w][d+1]+' tutorial');
const $=id=>document.getElementById(id);
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeLink=(label,url)=>`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;
const storageKey='cloud-endpoint-github-v1';
function load(){try{const d=JSON.parse(localStorage.getItem(storageKey)||'{}');return {start:d.start||'2026-12-08',done:d.done||{},scores:d.scores||{}}}catch{return {start:'2026-12-08',done:{},scores:{}}}}
let data=load(),week=0,expanded=0;
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(data))}catch(e){console.warn('Local storage unavailable',e)}}
function dateAt(n){const [y,m,d]=data.start.split('-').map(Number);return new Date(y,m-1,d+n)}
function fmt(n){return dateAt(n).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
function countWeek(w){return W[w].slice(1).filter((_,d)=>data.done[`${w}-${d}`]).length}
function total(){return W.reduce((n,_,w)=>n+countWeek(w),0)}
function renderStats(){const n=total();$('stats').innerHTML=[['Overall progress',Math.round(n/140*100)+'%'],['Days completed',n+'/140'],['Weekly commitment','14 hours'],['Certifications','4']].map(([a,b])=>`<div class="stat"><small>${a}</small><strong>${b}</strong></div>`).join('');$('overallbar').style.width=n/140*100+'%';$('trackcards').innerHTML=tracks.map((t,i)=>{const n=Array.from({length:t.end-t.start},(_,j)=>countWeek(t.start+j)).reduce((a,b)=>a+b,0),max=(t.end-t.start)*7;return `<button class="trackcard" data-track="${i}" style="--accent:${t.color}"><h3>${t.code}</h3><p>${escapeHTML(t.name)}</p><small>${n}/${max} completed</small><div class="bar"><span style="width:${n/max*100}%"></span></div></button>`}).join('')}
function renderNav(){const filter=$('filter').value,q=$('search').value.toLowerCase().trim();$('weeknav').innerHTML=W.map((row,w)=>{const t=byWeek(w);if(filter!=='All'&&t.code!==filter||!row.join(' ').toLowerCase().includes(q))return '';return `<div><button class="weekbtn ${week===w?'active':''}" data-week="${w}" aria-expanded="${expanded===w}" style="--accent:${t.color};--soft:${t.soft}"><div class="weektop"><b>Week ${w+1} ${expanded===w?'▾':'▸'}</b><span class="badge">${t.code}</span></div><div class="topic">${escapeHTML(row[0])}</div><div class="muted">${fmt(w*7)} · ${countWeek(w)}/7 done</div></button>${expanded===w?`<div class="expanded">${row.slice(1).map((topic,d)=>`<div class="minirow"><input type="checkbox" aria-label="Complete day ${w*7+d+1}" data-task="${w}-${d}" ${data.done[`${w}-${d}`]?'checked':''}><div>Day ${d+1}: ${escapeHTML(topic)}<br>${safeLink('Open study topic',topicURL(w,d))}</div></div>`).join('')}</div>`:''}</div>`}).join('')}
function renderDetails(){const t=byWeek(week),row=W[week];$('details').innerHTML=`<section class="card detailhead" style="--accent:${t.color};--soft:${t.soft}"><div class="headrow"><div><span class="badge">${t.code} · Week ${week+1}/20</span><h2>${escapeHTML(row[0])}</h2><div class="muted">${fmt(week*7)} to ${fmt(week*7+6)}</div></div><strong>${countWeek(week)}/7</strong></div><div class="links">${safeLink('Study this week',weeklyPaths[week])}${safeLink('Official course',t.course)}${safeLink('Official lab library',t.lab)}</div><div class="warning">Use personal/test tenants only. Some labs require licenses or may incur Azure charges. Some topics use a relevant course or learning path rather than an individual module; video links open targeted YouTube results.</div></section>${row.slice(1).map((topic,d)=>{const id=`${week}-${d}`,done=!!data.done[id];return `<article class="card lesson ${done?'done':''}"><input class="check" type="checkbox" aria-label="Complete day ${week*7+d+1}" data-task="${id}" ${done?'checked':''}><div><div class="meta">Day ${week*7+d+1} · ${fmt(week*7+d)} · ${d===5?'Lab':d===6?'Review':'Lesson'}</div><h3>${escapeHTML(topic)}</h3><p>40 min Microsoft Learn · 20 min video · 45 min practice · 15 min review and notes.</p><div class="links">${safeLink('📘 Study topic',topicURL(week,d))}${safeLink('▶ Watch topic video',videoURL(week,d))}${safeLink('🧪 Official labs',t.lab)}</div></div></article>`}).join('')}<section class="card checkpoint"><div><b>Weekly checkpoint</b><p class="muted">Practice score (0–100%). Aim for 80–85% before exam booking.</p></div><label><input id="score" type="number" min="0" max="100" value="${escapeHTML(data.scores[week]??'')}" aria-label="Weekly practice score"> %</label></section><div class="pager"><button id="prev" ${week===0?'disabled':''}>← Previous week</button><button id="next" ${week===19?'disabled':''}>Next week →</button></div>`}
function render(){renderStats();renderNav();renderDetails()}
function setWeek(w){week=w;expanded=w;render()}
function toggleTask(id,checked){data.done[id]=checked;persist();render()}
function exportCSV(){const rows=[['Date','Week','Certification','Topic','Status','Study URL','Video URL','Lab URL']];W.forEach((row,w)=>row.slice(1).forEach((topic,d)=>rows.push([fmt(w*7+d),w+1,byWeek(w).code,topic,data.done[`${w}-${d}`]?'Done':'Not started',topicURL(w,d),videoURL(w,d),byWeek(w).lab])));const csv=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='cloud-endpoint-career-tracker.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
$('start').value=data.start;
$('start').addEventListener('change',e=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e.target.value))return;data.start=e.target.value;persist();render()});
$('help').addEventListener('click',()=>$('helptext').classList.toggle('hidden'));
$('export').addEventListener('click',exportCSV);
$('search').addEventListener('input',renderNav);$('filter').addEventListener('change',renderNav);
document.addEventListener('click',e=>{const track=e.target.closest('[data-track]');if(track){setWeek(tracks[Number(track.dataset.track)].start);$('filter').value='All';return}const wk=e.target.closest('[data-week]');if(wk){const w=Number(wk.dataset.week);week=w;expanded=expanded===w?null:w;render();return}if(e.target.id==='prev'&&week>0)setWeek(week-1);if(e.target.id==='next'&&week<19)setWeek(week+1)});
document.addEventListener('change',e=>{if(e.target.matches('[data-task]'))toggleTask(e.target.dataset.task,e.target.checked);if(e.target.id==='score'){const v=e.target.value;if(v===''||Number(v)>=0&&Number(v)<=100){data.scores[week]=v;persist()}else e.target.value=data.scores[week]??''}});
render();
