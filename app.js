// Catálogo inicial. Añade aquí nuevos episodios cuando se verifiquen sus datos.
const episodes = [
  {
    number: 40,
    title: "Steam Machine y GTA VI",
    date: "2026-06-30",
    url: "https://javlied.substack.com/p/el-marketing-del-pixel-episodio-40",
    platform: "Substack"
  }
];

const featured = document.querySelector("#featured");
const list = document.querySelector("#episode-list");
const latest = episodes.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];

function formatDate(value){
  return new Intl.DateTimeFormat("es-ES",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(value+"T12:00:00Z"));
}
function episodeMarkup(ep, compact=false){
  return `<div class="cover" aria-hidden="true">🎙</div>
    <div><div class="episode-meta">EPISODIO ${ep.number} · ${formatDate(ep.date)}</div>
    <div class="episode-title">${ep.title}</div><div class="episode-date">Disponible en ${ep.platform}</div></div>
    <div class="episode-actions"><a class="text-link" href="${ep.url}" target="_blank" rel="noopener">Escuchar ↗</a></div>`;
}
featured.innerHTML=episodeMarkup(latest);
list.innerHTML=episodes.slice().sort((a,b)=>b.number-a.number).map(ep=>`<article class="episode">${episodeMarkup(ep,true)}</article>`).join("");

let viewDate=new Date(2026,5,1);
let selectedDate="2026-06-30";
const daysEl=document.querySelector("#calendar-days");
const label=document.querySelector("#month-label");
const detail=document.querySelector("#day-detail");
function drawCalendar(){
  const y=viewDate.getFullYear(),m=viewDate.getMonth();
  label.textContent=new Intl.DateTimeFormat("es-ES",{month:"long",year:"numeric"}).format(viewDate);
  const offset=(new Date(y,m,1).getDay()+6)%7;
  const count=new Date(y,m+1,0).getDate();
  daysEl.innerHTML="";
  for(let i=0;i<offset;i++){const blank=document.createElement("span");daysEl.append(blank);}
  for(let d=1;d<=count;d++){
    const date=`${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const ep=episodes.find(x=>x.date===date);
    const btn=document.createElement("button");
    btn.textContent=d;
    if(ep)btn.classList.add("has-episode");
    if(date===selectedDate)btn.classList.add("selected");
    btn.setAttribute("aria-label",ep?`${d}, ${ep.title}`:`${d}`);
    btn.addEventListener("click",()=>{
      selectedDate=date;drawCalendar();
      const found=episodes.find(x=>x.date===date);
      detail.textContent=found?`${d} de ${label.textContent}: Episodio ${found.number}, «${found.title}».`:`${d} de ${label.textContent}: no hay ninguna publicación confirmada.`;
    });
    daysEl.append(btn);
  }
  if(!selectedDate)detail.textContent="Selecciona un día para consultar las publicaciones.";
}
document.querySelector("#prev-month").addEventListener("click",()=>{viewDate.setMonth(viewDate.getMonth()-1);drawCalendar()});
document.querySelector("#next-month").addEventListener("click",()=>{viewDate.setMonth(viewDate.getMonth()+1);drawCalendar()});
drawCalendar();
detail.textContent="30 de junio de 2026: Episodio 40, «Steam Machine y GTA VI».";
