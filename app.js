import { STAFF, CATS } from "./data.js";
const byId=Object.fromEntries(STAFF.map(s=>[s.id,s]));
const NC=CATS.length;
async function makeApi(){
  if(new URLSearchParams(location.search).has("mock")){const m=await import("./api-mock.js");return m.makeMockApi()}
  const [{firebaseConfig},{makeFirebaseApi}]=await Promise.all([import("./config.js"),import("./api-firebase.js")]);
  if(new URLSearchParams(location.search).has("emu")&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return makeFirebaseApi({apiKey:"demo",projectId:"demo-wwf",emulator:true});
  return makeFirebaseApi(firebaseConfig);
}
const T={pt:{tag:"WWF Moçambique · Votação para o reconhecimento dos colaboradores",admin:"Comissão",
intro1:"Convidamos todos os colaboradores a reconhecer colegas que se destacaram ao longo de 2026 pela qualidade do trabalho, dedicação, colaboração e compromisso com a missão e os valores do WWF Moçambique.",
r1:"Seleccione apenas um colega por categoria. Pode votar em qualquer departamento ou escritório.",r2:"Não vote em si próprio.",r3:"Se não tiver informação suficiente, escolha a opção de abstenção.",r4:"Considere contributos concretos ao longo do ano, sem privilegiar amizades, afinidades pessoais, posição hierárquica ou proximidade geográfica.",
conf:"A votação é confidencial, não anónima: a identidade do votante será utilizada apenas pela comissão autorizada para validar as respostas, incluindo a regra de não auto-votação. Os resultados individuais não serão divulgados. Cada pessoa envia apenas uma resposta.",
whoTitle:"Quem é você?",whoSub:"Escolha o seu nome para começar.",search:"Procurar nome",start:"Começar a votar",next:"Continuar",back:"Voltar",
catOf:(i,n)=>`Categoria ${i} de ${n}`,winners:n=>n==1?"1 vencedor nesta categoria":n+" vencedores nesta categoria",abstain:"Não tenho informação suficiente para votar nesta categoria",
exTitle:"Gostaria de destacar algum exemplo concreto?",exSub:"Opcional. Indique a categoria, o nome do colega e o exemplo do contributo. Evite informação pessoal ou confidencial desnecessária.",
revTitle:"Rever e enviar",votingAs:"A votar como ",notYou:"Não é você? Recomeçar.",edit:"Alterar",abst:"Abstenção",example:"Exemplo",none:"Nenhum",submit:"Enviar votos",
thanks:"Obrigado pelo seu voto!",thanksSub:"Obrigado por contribuir para uma cultura de reconhecimento, respeito e colaboração no WWF Moçambique. Feliz Natal!",
closedTitle:"A votação está encerrada",closedSub:"Fique atento: os vencedores serão revelados em breve.",
revealTitle:"Os vencedores de 2026",revealSub:"Os prémios são revelados um a um durante a celebração.",soon:"A revelar em breve…",
admTitle:"Painel da comissão",admSub:"Visível só para quem pode editar esta página. Durante a revelação, projecte o separador de votação, não este painel.",
kVoted:"votaram",kLeft:"por votar",kPhase:"estado",open:"Aberta",closed:"Encerrada",revealed:"Revelação",
close:"Encerrar votação",reopen:"Reabrir votação",startReveal:"Começar revelação",revealNext:"Revelar: ",allShown:"Todos os prémios revelados",backToClosed:"Esconder resultados",
reset:"Apagar todos os votos",resetSure:"Confirmar: apagar tudo",cancel:"Cancelar",
copyRes:"Copiar resultados",copyCsv:"Copiar boletins (CSV)",copied:"Copiado.",copyFail:"Não foi possível copiar.",
showBoard:"Classificação ao vivo (não projectar)",exList:"Exemplos enviados",notYet:"Quem ainda não votou",noVotes:"Ainda não há votos.",
votes:v=>v==1?"1 voto":v+" votos",voted:"já votou",self:"você",
errTaken:"Este nome já votou. Se não foi você, fale com a comissão.",errAcct:"Esta conta já votou. Cada pessoa vota uma vez, no seu próprio telemóvel.",errGen:"Não foi possível enviar. Tente de novo.",
offline:"A ligar ao servidor de votos…",noDb:"A votação partilhada não está disponível nesta vista. Abra a página no claude.ai com sessão iniciada.",readOnly:"Pode ver a página, mas não tem permissão para votar. Peça acesso à comissão."},
en:{tag:"WWF Mozambique · Staff recognition vote",admin:"Committee",
intro1:"We invite all staff to recognise colleagues who stood out during 2026 for the quality of their work, dedication, collaboration and commitment to the mission and values of WWF Mozambique.",
r1:"Choose only one colleague per category. You can vote for anyone, in any department or office.",r2:"Don't vote for yourself.",r3:"If you don't have enough information, choose the abstain option.",r4:"Think about concrete contributions during the year, not friendships, personal ties, seniority or who sits near you.",
conf:"Voting is confidential, not anonymous: your identity is used only by the authorised committee to validate answers, including the no-self-vote rule. Individual results will not be shared. Everyone sends one response only.",
whoTitle:"Who are you?",whoSub:"Pick your own name to start.",search:"Search name",start:"Start voting",next:"Continue",back:"Back",
catOf:(i,n)=>`Category ${i} of ${n}`,winners:n=>n==1?"1 winner in this category":n+" winners in this category",abstain:"I don't have enough information to vote in this category",
exTitle:"Would you like to highlight a concrete example?",exSub:"Optional. Give the category, the colleague's name and the example of their contribution. Avoid unnecessary personal or confidential information.",
revTitle:"Review and send",votingAs:"Voting as ",notYou:"Not you? Start over.",edit:"Change",abst:"Abstain",example:"Example",none:"None",submit:"Send my votes",
thanks:"Thank you for voting!",thanksSub:"Thank you for helping build a culture of recognition, respect and collaboration at WWF Mozambique. Merry Christmas!",
closedTitle:"Voting is closed",closedSub:"Stay tuned: the winners will be revealed soon.",
revealTitle:"The 2026 winners",revealSub:"Awards are revealed one at a time during the celebration.",soon:"Coming up soon…",
admTitle:"Committee panel",admSub:"Only visible to people who can edit this page. During the reveal, project the voting tab, not this panel.",
kVoted:"voted",kLeft:"still to vote",kPhase:"status",open:"Open",closed:"Closed",revealed:"Reveal",
close:"Close voting",reopen:"Reopen voting",startReveal:"Start the reveal",revealNext:"Reveal: ",allShown:"All awards revealed",backToClosed:"Hide results",
reset:"Delete all votes",resetSure:"Confirm: delete everything",cancel:"Cancel",
copyRes:"Copy results",copyCsv:"Copy ballots (CSV)",copied:"Copied.",copyFail:"Couldn't copy.",
showBoard:"Live ranking (don't project)",exList:"Examples sent",notYet:"Who hasn't voted yet",noVotes:"No votes yet.",
votes:v=>v==1?"1 vote":v+" votes",voted:"voted",self:"you",
errTaken:"This name has already voted. If it wasn't you, talk to the committee.",errAcct:"This account has already voted. Everyone votes once, on their own phone.",errGen:"Couldn't send your votes. Please try again.",
offline:"Connecting to the vote server…",noDb:"Shared voting isn't available in this view. Open the page on claude.ai while signed in.",readOnly:"You can see this page but can't vote. Ask the committee for access."}};
let lang="pt";try{lang=localStorage.getItem("wwf-lang")||"pt"}catch(e){}
const t=k=>T[lang][k];
const $=i=>document.getElementById(i);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const ini=n=>{const w=n.split(" ");return (w[0][0]+(w.length>1?w[w.length-1][0]:"")).toUpperCase()};
const hue=id=>{let h=7;for(const c of id)h=(h*53+c.charCodeAt(0)*17)%360;return h};
const avS=id=>`style="background:hsl(${hue(id)} 42% 34%)"`;
const cname=c=>lang=="pt"?c.pt:c.en, calt=c=>lang=="pt"?c.en:c.pt;

Object.assign(T.pt,{codeLabel:"Código do evento",codeHint:"O código é anunciado na sala durante a celebração.",errCode:"O código do evento não está correcto.",
codeAdm:"Código do evento (opcional)",codeAdmHint:"Se definir um código, só quem o souber pode votar. Anuncie-o na sala.",save:"Guardar código",noCode:"Sem código",codeIsSet:"Código activo: ",codeNone:"Nenhum código: qualquer pessoa com o link pode votar.",
adminLogin:"Acesso da comissão",adminNo:"Esta conta Google não faz parte da comissão.",adminOut:"Sair da comissão",
errAcct:"Este telemóvel já enviou um voto. Cada pessoa vota uma vez, no seu próprio telemóvel.",
noDb:"Não foi possível ligar ao servidor de votos. Verifique a internet e recarregue a página.",needConfig:"A aplicação ainda não está ligada à base de dados (falta o ficheiro config.js)."});
Object.assign(T.en,{codeLabel:"Event code",codeHint:"The code is announced in the room during the celebration.",errCode:"The event code isn't right.",
codeAdm:"Event code (optional)",codeAdmHint:"If you set a code, only people who know it can vote. Announce it in the room.",save:"Save code",noCode:"No code",codeIsSet:"Active code: ",codeNone:"No code: anyone with the link can vote.",
adminLogin:"Committee access",adminNo:"This Google account isn't on the committee.",adminOut:"Leave committee mode",
errAcct:"This phone has already sent a vote. Everyone votes once, on their own phone.",
noDb:"Couldn't reach the vote server. Check the internet connection and reload the page.",needConfig:"The app isn't connected to its database yet (config.js is missing)."});

let S={tab:"vote",view:"who",ci:0,voter:null,votes:{},example:"",done:false,back:false};
let api=null,isAdmin=false,secretCode=null,ties={},tieSel={};
let votedMap={},state={phase:"open"},ballots=[],resetArm=false;
Object.assign(T.pt,{closesIn:"Votação encerra em",closesOn:"18 Dez · 11:00",closedNow:"Votação encerrada",
pinLabel:"PIN da comissão",pinEnter:"Entrar",orGoogle:"Ou entrar com a conta Google",pinWrong:"PIN incorrecto.",pinForReset:"Introduza o PIN para apagar todos os votos",
closeLabel:"Hora de encerramento da votação",closeHint:"Hora de Maputo. Depois desta hora o servidor recusa novos votos.",saveClose:"Guardar hora",saved:"Guardado."});
Object.assign(T.en,{closesIn:"Voting closes in",closesOn:"18 Dec · 11:00",closedNow:"Voting closed",
pinLabel:"Committee PIN",pinEnter:"Enter",orGoogle:"Or sign in with Google",pinWrong:"Wrong PIN.",pinForReset:"Enter the PIN to delete all votes",
closeLabel:"Voting closing time",closeHint:"Maputo time. After this time the server refuses new votes.",saveClose:"Save time",saved:"Saved."});
const DEFAULT_CLOSE=Date.parse("2026-12-18T11:00:00+02:00");
const toMs=v=>v?(v.toMillis?v.toMillis():v instanceof Date?v.getTime():Date.parse(v)):NaN;
const closeMs=()=>{const m=toMs(state.closesAt);return isNaN(m)?DEFAULT_CLOSE:m};
const isClosed=()=>state.phase!="open"||Date.now()>=closeMs();
const fmtClose=ms=>{const d=new Date(ms);return d.toLocaleString(lang=="pt"?"pt-MZ":"en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",timeZone:"Africa/Maputo"})};
let wasClosed=null;
function tick(){
  const left=closeMs()-Date.now(),el=$("clock");
  if(state.phase=="open"&&left>0){
    const h=Math.floor(left/3600000),m=Math.floor(left%3600000/60000),s=Math.floor(left%60000/1000);
    const val=h>0?`${h}h ${String(m).padStart(2,"0")}m`:`${m}:${String(s).padStart(2,"0")}`;
    el.innerHTML=`<small>${esc(t("closesIn"))}</small><b>${val}</b><small>${esc(fmtClose(closeMs()))}</small>`;
  }else el.innerHTML=`<b>${esc(t("closedNow"))}</b>`;
  const c=isClosed();if(wasClosed!==null&&c!==wasClosed)render();wasClosed=c;
}
setInterval(tick,1000);
try{const d=JSON.parse(sessionStorage.getItem("wwf-draft")||"null");if(d)S={...S,...d,tab:"vote"}}catch(e){}
const saveDraft=()=>{try{sessionStorage.setItem("wwf-draft",JSON.stringify(S))}catch(e){}};

function steps(el,k){$(el).innerHTML=Array.from({length:NC+3},(_,i)=>`<span class="${i<=k?"on":""}"></span>`).join("")}
function applyLang(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(e=>{const v=t(e.dataset.t);if(typeof v=="string")e.textContent=v});
  document.querySelectorAll("[data-tp]").forEach(e=>e.placeholder=t(e.dataset.tp));
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang==lang));
  render();tick();
}
function card(s,pressed,disabled,extra){
  return `<button class="p" data-id="${s.id}" aria-pressed="${pressed}" ${disabled?"disabled":""}><span class="av" ${avS(s.id)}>${esc(ini(s.n))}</span><span><b>${esc(s.n)}</b><small>${esc(extra||s.p)}</small></span></button>`;
}
function renderWho(){
  steps("st1",0);
  const q=norm($("qWho").value);
  $("gWho").innerHTML=STAFF.filter(s=>!q||norm(s.n).includes(q)).map(s=>{const v=!!votedMap[s.id];return card(s,S.voter==s.id,v,v?"✓ "+t("voted"):s.p)}).join("");
  $("selWho").textContent=S.voter?byId[S.voter].n:"";
  $("nextWho").disabled=!S.voter||!!votedMap[S.voter];
}
function renderCat(){
  const c=CATS[S.ci];steps("st2",S.ci+1);
  $("catKick").textContent=t("catOf")(S.ci+1,NC);$("catName").innerHTML=icon(c.id,34)+`<span>${esc(cname(c))}</span>`;$("catAlt").textContent=calt(c);
  $("catDesc").textContent=lang=="pt"?c.dpt:c.den;$("catWin").textContent=t("winners")(c.win);
  const q=norm($("qCat").value),v=S.votes[c.id];
  $("gCat").innerHTML=c.ids.filter(id=>!q||norm(byId[id].n).includes(q)).map(id=>card(byId[id],v==id,id==S.voter,id==S.voter?t("self"):"")).join("")
    +`<button class="p abs" data-id="x" aria-pressed="${v=="x"}">${esc(t("abstain"))}</button>`;
  $("selCat").textContent=v?(v=="x"?t("abst"):byId[v].n):"";
  $("nextCat").disabled=!v;
}
function renderReview(){
  steps("st4",NC+2);
  $("votingAs").textContent=t("votingAs")+byId[S.voter].n+". ";
  const a=document.createElement("a");a.href="#";a.textContent=t("notYou");a.style.color="inherit";
  a.onclick=e=>{e.preventDefault();S={...S,view:"who",ci:0,voter:null,votes:{},example:"",back:false};$("example").value="";saveDraft();render()};$("votingAs").append(a);
  const ex=S.example.trim();
  $("revList").innerHTML=CATS.map((c,i)=>{const v=S.votes[c.id];return `<div class="rv"><div><span>${esc(cname(c))}</span><br><b>${esc(v=="x"?t("abst"):byId[v]?.n||"–")}</b></div><a href="#" data-ci="${i}">${esc(t("edit"))}</a></div>`}).join("")
   +`<div class="rv"><div><span>${esc(t("example"))}</span><br><b>${esc(ex?ex.slice(0,90)+(ex.length>90?"…":""):t("none"))}</b></div><a href="#" data-ci="ex">${esc(t("edit"))}</a></div>`;
  $("codeWrap").hidden=!state.codeRequired;
}
function tally(cid){
  const c={};ballots.forEach(b=>{const v=b.votes?.[cid];if(v&&v!="x"&&byId[v]&&v!=b.voter)c[v]=(c[v]||0)+1});
  const arr=Object.entries(c).sort((a,b)=>b[1]-a[1]);
  return arr.map(([id,v])=>({id,v,place:1+arr.filter(x=>x[1]>v).length}));
}
function renderReveal(){
  const res=state.results||[],step=state.step|0;
  $("awards").innerHTML=CATS.map((c,i)=>{
    const r=res.find(x=>x.cat==c.id),shown=i<step;
    const body=shown?(r&&r.winners.length?r.winners.map(w=>{const s=byId[w];return s?`<div class="wn"><span class="av">${esc(ini(s.n))}</span><div><b>${esc(s.n)}</b><small>${esc(s.p)}</small></div></div>`:""}).join(""):`<p class="soon">–</p>`):`<p class="soon">${esc(t("soon"))}</p>`;
    return `<article class="aw ${shown&&i==step-1?"now":""}" id="aw${i}"><div class="note">${esc(calt(c))}</div><h3 class="ich">${icon(c.id,22)}<span>${esc(cname(c))}</span></h3>${body}</article>`;
  }).join("");
}
function confetti(){
  const c=$("conf");const cols=["#f2b632","#c8102e","#fff","#2f97a3"];
  c.innerHTML=Array.from({length:70},(_,i)=>`<i style="left:${Math.random()*100}%;background:${cols[i%4]};animation-delay:${Math.random()*1.2}s"></i>`).join("");
  setTimeout(()=>c.innerHTML="",5000);
}
function catStats(c){
  const pl=tally(c.id),abst=ballots.filter(b=>b.votes?.[c.id]=="x").length,valid=pl.reduce((a,p)=>a+p.v,0);
  let tie=null;const inWin=pl.filter(p=>p.place<=c.win);
  if(inWin.length>c.win){const last=inWin[inWin.length-1],grp=pl.filter(p=>p.v==last.v);tie={place:last.place,v:last.v,ids:grp.map(p=>p.id),seats:c.win-(last.place-1)}}
  if(tie){const d=ties[c.id];if(Array.isArray(d)&&d.length==tie.seats&&d.every(i=>tie.ids.includes(i)))tie.chosen=d}
  return {pl,abst,valid,tie}}
function winnersOf(c){const x=catStats(c);if(x.tie&&x.tie.chosen)return x.pl.filter(p=>p.place<x.tie.place).map(p=>p.id).concat(x.tie.chosen);return x.pl.filter(p=>p.place<=c.win).map(p=>p.id)}
const openTies=()=>CATS.filter(c=>{const x=catStats(c);return x.tie&&!x.tie.chosen});
function donut(pct,label){const r=42,C=2*Math.PI*r;return `<svg viewBox="0 0 100 100" width="120" height="120" role="img" aria-label="${esc(label)}"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--g2)" stroke-width="12" stroke-dasharray="${C*pct} ${C}" transform="rotate(-90 50 50)"/><text x="50" y="55" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor">${Math.round(pct*100)}%</text></svg>`}
function tieBox(c,tie){
  if(tie.chosen)return `<div class="tiebox ok">${esc(t("rChosen")(tie.place,tie.chosen.map(i=>byId[i].n)))} <button class="btn ghost sm" data-tie-edit="${c.id}">${esc(t("rChange"))}</button></div>`;
  const sel=tieSel[c.id]||[];
  return `<div class="tiebox">${esc(t("rTieMsg")(tie.place,tie.v,tie.ids.map(i=>byId[i].n),tie.seats))}<p class="note" style="margin:8px 0 6px">${esc(t("rPick")(tie.seats))}</p><div class="tiepick">`+
    tie.ids.map(i=>`<button class="tp" data-tie="${c.id}" data-id="${i}" aria-pressed="${sel.includes(i)}">${esc(byId[i].n)}</button>`).join("")+
    `</div><button class="btn sm" data-tie-save="${c.id}" ${sel.length==tie.seats?"":"disabled"}>${esc(t("rConfirm"))}</button></div>`}
function renderResults(){
  const el=$("results");if(!el)return;
  if(!ballots.length){el.innerHTML=`<p class="note">${esc(t("noVotes"))}</p>`;return}
  const n=Object.keys(votedMap).length,st=CATS.map(c=>[c,catStats(c)]),open=st.filter(([,x])=>x.tie&&!x.tie.chosen),done=st.filter(([,x])=>x.tie&&x.tie.chosen);
  let h=`<div class="rs-top"><div class="rs-donut">${donut(n/STAFF.length,t("kVoted"))}<div><b>${n} / ${STAFF.length}</b><span>${esc(t("rTurnout"))}</span></div></div>`;
  h+=`<div class="rs-part"><b>${esc(t("rPart"))}</b>`+st.map(([c,x])=>{const tot=x.valid+x.abst||1;return `<div class="rs-pr"><span>${esc(cname(c))}</span><div class="rs-stk"><i style="width:${x.valid/tot*100}%"></i><i class="ab" style="width:${x.abst/tot*100}%"></i></div><small>${x.valid} · ${x.abst}</small></div>`}).join("")+`<p class="note"><span class="key"></span>${esc(t("rValid"))} <span class="key ab"></span>${esc(t("rAbst"))}</p></div></div>`;
  h+=open.length?`<div class="tiewarn">⚠ ${esc(t("rTiesN")(open.length))}</div>`:`<div class="tieok">✓ ${esc(t(done.length?"rTiesDone":"rNoTies"))}</div>`;
  h+=`<div class="rs-grid">`+st.map(([c,x])=>{const max=x.pl[0]?.v||1,show=x.pl.slice(0,8);
    const rows=show.map(p=>{const ch=x.tie&&x.tie.chosen,w=ch?(p.place<x.tie.place||ch.includes(p.id)):p.place<=c.win,tied=x.tie&&!ch&&x.tie.ids.includes(p.id);const pct=x.valid?Math.round(p.v/x.valid*100):0;
      return `<div class="rs-row ${w&&!tied?"w":""} ${tied?"t":""}"><span class="rs-pl">${p.place}</span><div class="rs-nm"><span>${esc(byId[p.id].n)}${tied?` <em>${esc(t("rTie"))}</em>`:""}${ch&&ch.includes(p.id)?` <em class="dec">${esc(t("rDecided"))}</em>`:""}</span><div class="rs-bar"><i style="width:${p.v/max*100}%"></i></div></div><span class="rs-v"><b>${p.v}</b> <small>${pct}%</small></span></div>`}).join("");
    const more=x.pl.length>8?`<p class="note">+${x.pl.length-8} ${esc(t("rMore"))}</p>`:"";
    const tie=x.tie?tieBox(c,x.tie):"";
    return `<div class="rs-card"><h3 class="ich">${icon(c.id,20)}<span>${esc(cname(c))}</span></h3><p class="note">${esc(t("winners")(c.win))} · ${x.valid} ${esc(t("rVotesW"))} · ${x.abst} ${esc(t("rAbstW"))}</p>${tie}${rows||`<p class="note">${esc(t("noVotes"))}</p>`}${more}</div>`}).join("")+`</div>`;
  el.innerHTML=h}
function computeResults(){return CATS.map(c=>({cat:c.id,winners:winnersOf(c)}))}
function renderAdmin(){
  const n=Object.keys(votedMap).length;
  $("kVoted").textContent=n;$("kLeft").textContent=STAFF.length-n;$("kPhase").textContent=t(state.phase)||state.phase;
  $("pBar").style.width=(n/STAFF.length*100)+"%";
  $("board").innerHTML=ballots.length?CATS.map(c=>{const pl=tally(c.id).slice(0,6),max=pl[0]?.v||1;
    return `<h3>${esc(cname(c))} · ${esc(t("winners")(c.win))}</h3>`+(pl.map(p=>`<div class="row ${p.place<=c.win?"w":""}"><b>${p.place}</b><div><div>${esc(byId[p.id].n)}</div><div class="b" style="width:${p.v/max*100}%"></div></div><span>${esc(t("votes")(p.v))}</span></div>`).join("")||`<p class="note">${esc(t("noVotes"))}</p>`)}).join(""):`<p class="note">${esc(t("noVotes"))}</p>`;
  renderResults();
  const exs=ballots.filter(b=>b.example);
  $("exs").innerHTML=exs.length?exs.map(b=>`<div class="ex">${esc(b.example)}</div>`).join(""):`<p class="note">${esc(t("none"))}</p>`;
  $("pending").innerHTML=STAFF.filter(s=>!votedMap[s.id]).map(s=>`<span>${esc(s.n)}</span>`).join("");
  $("codeNow").textContent=state.codeRequired&&secretCode?t("codeIsSet")+secretCode:t("codeNone");
  const a=[],ph=state.phase,step=state.step|0;
  if(ph=="open")a.push(["close",t("close"),""]);
  if(ph=="closed"){a.push(["reveal",t("startReveal"),"gold"]);a.push(["open",t("reopen"),"ghost"])}
  if(ph=="revealed"){
    if(step<NC)a.push(["step",t("revealNext")+cname(CATS[step]),"gold"]);else a.push(["noop",t("allShown"),"ghost"]);
    a.push(["closed",t("backToClosed"),"ghost"]);
  }
  if(!resetArm)a.push(["resetArm",t("reset"),"ghost"]);
  $("resetBox").hidden=!resetArm;
  if(document.activeElement!==$("closeAt")){const d=new Date(closeMs()+2*3600000);$("closeAt").value=d.toISOString().slice(0,16)}
  $("admActs").innerHTML=a.map(([k,l,c])=>`<button class="btn ${c}" data-act="${k}" ${k=="noop"?"disabled":""}>${esc(l)}</button>`).join("");
}
const VIEWS=["vWho","vCat","vEx","vReview","vDone","vClosed","vReveal","vAdmin"];
function show(id){VIEWS.forEach(v=>$(v).hidden=v!=id)}
const ROCK={pt:[
"🎸 Oficialmente, és uma estrela rock da conservação! Só por fazeres parte disto, já mereces um aplauso de pé.",
"🐼 O panda acabou de te fazer uma vénia. Estrela rock da conservação confirmada!",
"🐋 Até as baleias de Inhambane estão a cantar o teu nome. És uma estrela rock da conservação!",
"🌊 Ondas de aplausos desde o Bazaruto até ao Niassa: és uma estrela rock da conservação!",
"🐢 Uma tartaruga marinha acabou de pedir o teu autógrafo. Estrela rock da conservação, sem dúvida!",
"🌳 O embondeiro mais antigo de Moçambique ficou orgulhoso de ti. És uma estrela rock da conservação!",
"🦏 Notícia de última hora: os rinocerontes formaram um clube de fãs em tua honra. Estrela rock da conservação!",
"⛵ Hoje o dhow navega com o teu nome na vela. Só por estares aqui, já és uma estrela rock da conservação!",
"🐘 Os elefantes de Maputo nunca esquecem, e não vão esquecer esta estrela rock da conservação!",
"🦀 Os caranguejos do mangal estão a dançar de lado em tua honra. És uma estrela rock da conservação!",
"🎤 Microfone na mão, panda na plateia: és a estrela rock da conservação deste Natal!",
"🌴 Palmeiras a acenar, golfinhos a saltar: tudo para ti, estrela rock da conservação!"
],en:[
"🎸 You're officially a rock star of conservation! Just being part of this earns you a standing ovation.",
"🐼 The panda just took a bow to you. Conservation rock star confirmed!",
"🐋 Even the whales of Inhambane are singing your name. You're a rock star of conservation!",
"🌊 Waves of applause from Bazaruto to Niassa: you're a rock star of conservation!",
"🐢 A sea turtle just asked for your autograph. Conservation rock star, no doubt!",
"🌳 Mozambique's oldest baobab is proud of you. You're a rock star of conservation!",
"🦏 Breaking news: the rhinos have started a fan club in your honour. Conservation rock star!",
"⛵ Today the dhow sails with your name on its sail. Just by being here, you're a rock star of conservation!",
"🐘 Maputo's elephants never forget, and they won't forget this conservation rock star!",
"🦀 The mangrove crabs are dancing sideways in your honour. You're a rock star of conservation!",
"🎤 Mic in hand, panda in the crowd: you're this Christmas's rock star of conservation!",
"🌴 Palms waving, dolphins leaping: all for you, rock star of conservation!"
]};
Object.assign(T.pt,{rTitle:"Resultados em gráficos (não projectar)",rTurnout:"colaboradores votaram",rPart:"Participação por categoria",rValid:"votos",rAbst:"abstenções",rVotesW:"votos",rAbstW:"abstenções",rMore:"outros com votos",rTie:"empate",rNoTies:"Sem empates nas posições vencedoras.",
rTiesN:n=>n==1?"Há 1 categoria com empate numa posição vencedora. Veja abaixo.":`Há ${n} categorias com empate numa posição vencedora. Veja abaixo.`,
rTieMsg:(pl,v,names,seats)=>`Empate no ${pl}.º lugar: ${names.join(", ")} têm ${v} votos cada, para ${seats} ${seats==1?"lugar":"lugares"}. A comissão deve decidir antes da revelação.`,
rPick:n=>n==1?"Escolha o vencedor:":`Escolha ${n} vencedores:`,rConfirm:"Confirmar decisão",rChange:"Alterar",rDecided:"decisão da comissão",rTiesDone:"Empates resolvidos pela comissão.",rChosen:(pl,names)=>`Empate no ${pl}.º lugar decidido pela comissão: ${names.join(", ")}.`,rNeedTies:"Decida primeiro os empates em Resultados."});
Object.assign(T.en,{rTitle:"Results in charts (don't project)",rTurnout:"staff have voted",rPart:"Participation by category",rValid:"votes",rAbst:"abstentions",rVotesW:"votes",rAbstW:"abstentions",rMore:"others with votes",rTie:"tie",rNoTies:"No ties at winning places.",
rTiesN:n=>n==1?"1 category has a tie at a winning place. See below.":`${n} categories have a tie at a winning place. See below.`,
rTieMsg:(pl,v,names,seats)=>`Tie for place ${pl}: ${names.join(", ")} have ${v} votes each, for ${seats} ${seats==1?"place":"places"}. The committee must decide before the reveal.`,
rPick:n=>n==1?"Pick the winner:":`Pick ${n} winners:`,rConfirm:"Confirm decision",rChange:"Change",rDecided:"committee decision",rTiesDone:"Ties settled by the committee.",rChosen:(pl,names)=>`Tie for place ${pl} settled by the committee: ${names.join(", ")}.`,rNeedTies:"Settle the ties in Results first."});
document.addEventListener("click",async ev=>{
  const b=ev.target.closest("[data-tie],[data-tie-save],[data-tie-edit]");if(!b||!isAdmin)return;
  if(b.dataset.tieEdit){const cid=b.dataset.tieEdit;tieSel[cid]=[...(ties[cid]||[])];try{await api.setTie(cid,null)}catch(e){admFail()}return}
  if(b.dataset.tieSave){const cid=b.dataset.tieSave;try{await api.setTie(cid,tieSel[cid]||[]);delete tieSel[cid]}catch(e){admFail()}return}
  const cid=b.dataset.tie,id=b.dataset.id,x=catStats(CATS.find(c=>c.id==cid));if(!x.tie)return;
  let sel=tieSel[cid]||[];sel=sel.includes(id)?sel.filter(i=>i!=id):(x.tie.seats==1?[id]:sel.concat(id).slice(-x.tie.seats));tieSel[cid]=sel;renderResults()});
Object.assign(T.pt,{catsTitle:"Categorias do prémio",catsSee:"Ver as 8 categorias deste prémio",catsDone:(n,t)=>`${n} de ${t} categorias respondidas`});
Object.assign(T.en,{catsTitle:"Award categories",catsSee:"See the 8 categories of this award",catsDone:(n,t)=>`${n} of ${t} categories answered`});
function rockIdx(){let i;try{i=localStorage.getItem("wwf-rock")}catch(e){}
  if(i==null||isNaN(+i)||+i>=ROCK.en.length){i=Math.floor(Math.random()*ROCK.en.length);try{localStorage.setItem("wwf-rock",i)}catch(e){}}return +i}
const ICP={
c1:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
c2:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
c3:'<path d="M3 21h18"/><path d="M6 17v-4M10 17V9M14 17v-6M18 17V5"/>',
c4:'<path d="M12 22s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
c5:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2c2.6.4 4.5 2.8 4.5 5.8"/>',
c6:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
c7:'<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
c8:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>'};
const icon=(id,sz=22)=>`<svg class="ic" viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICP[id]||""}</svg>`;
function renderSide(on){
  const m=document.querySelector("main");m.classList.toggle("has-side",on);$("side").hidden=!on;if(!on)return;
  const first=CATS.findIndex(c=>!S.votes[c.id]),lim=first<0?NC-1:first,inCat=S.view=="cat";
  const st=i=>{const c=CATS[i];return inCat&&i==S.ci?"cur":S.votes[c.id]?"done":""};
  const can=i=>!!S.voter&&S.view!="who"&&i<=lim;
  const sub=c=>{const v=S.votes[c.id];return v?(v=="x"?t("abst"):byId[v].n):t("winners")(c.win)};
  const nd=CATS.filter(c=>S.votes[c.id]).length;
  $("side").innerHTML=`<h3>${esc(t("catsTitle"))}</h3><ol>`+CATS.map((c,i)=>`<li><button class="sc ${st(i)}" data-goto="${i}" ${can(i)?"":"disabled"} ${st(i)=="cur"?'aria-current="step"':""}>${icon(c.id)}<span><b>${esc(cname(c))}</b><small>${esc(sub(c))}</small></span><i>${st(i)=="done"?"✓":i+1}</i></button></li>`).join("")+`</ol><p class="note">${esc(t("catsDone")(nd,NC))}</p>`;
  $("mcats").innerHTML=CATS.map((c,i)=>`<button class="mc ${st(i)}" data-goto="${i}" ${can(i)?"":"disabled"} aria-label="${esc(cname(c))}">${st(i)=="done"?"✓":i+1}</button>`).join("");
  $("mlist").innerHTML=CATS.map(c=>`<li>${icon(c.id,18)}<span>${esc(cname(c))} <small> · ${esc(t("winners")(c.win))}</small></span></li>`).join("");
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-goto]");if(!b||b.disabled)return;S.ci=+b.dataset.goto;S.view="cat";$("qCat").value="";saveDraft();render();scrollTo(0,0)});
function render(){
  const voting=!(S.tab=="admin"&&isAdmin)&&state.phase!="revealed"&&!S.done&&!isClosed();renderSide(voting);
  $("adminTab").hidden=!isAdmin;$("adminTab").setAttribute("aria-pressed",S.tab=="admin");
  $("adminLogin").textContent=isAdmin?t("adminOut"):t("adminLogin");
  if(S.tab=="admin"&&isAdmin){show("vAdmin");renderAdmin();return}
  if(state.phase=="revealed"){show("vReveal");renderReveal();return}
  if(S.done){document.getElementById("rock").textContent=ROCK[lang=="en"?"en":"pt"][rockIdx()];show("vDone");return}
  if(isClosed()){show("vClosed");return}
  if(S.view=="cat"){show("vCat");renderCat()}
  else if(S.view=="ex"){show("vEx");steps("st3",NC+1)}
  else if(S.view=="review"){show("vReview");renderReview()}
  else{show("vWho");renderWho()}
}
const go=(v,ci)=>{S.view=v;if(ci!=null)S.ci=ci;$("qCat").value="";$("err").hidden=true;saveDraft();render();scrollTo(0,0)};

document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem("wwf-lang",lang)}catch(e){}applyLang()});
$("adminTab").onclick=()=>{S.tab=S.tab=="admin"?"vote":"admin";render();scrollTo(0,0)};
$("qWho").oninput=renderWho;$("qCat").oninput=renderCat;
$("gWho").onclick=e=>{const b=e.target.closest(".p");if(!b||b.disabled)return;S.voter=b.dataset.id;for(const k in S.votes)if(S.votes[k]==S.voter)delete S.votes[k];saveDraft();renderWho()};
$("gCat").onclick=e=>{const b=e.target.closest(".p");if(!b||b.disabled)return;S.votes[CATS[S.ci].id]=b.dataset.id;saveDraft();renderCat()};
$("nextWho").onclick=()=>go("cat",0);
$("backCat").onclick=()=>{if(S.back){S.back=false;return go("review")}S.ci>0?go("cat",S.ci-1):go("who")};
$("nextCat").onclick=()=>{if(S.back){S.back=false;return go("review")}S.ci<NC-1?go("cat",S.ci+1):go("ex")};
$("backEx").onclick=()=>{if(S.back){S.back=false;return go("review")}go("cat",NC-1)};
$("nextEx").onclick=()=>{S.back=false;go("review")};
$("example").oninput=e=>{S.example=e.target.value;saveDraft()};
$("backRev").onclick=()=>go("ex");
$("revList").onclick=e=>{const a=e.target.closest("[data-ci]");if(!a)return;e.preventDefault();S.back=true;a.dataset.ci=="ex"?go("ex"):go("cat",+a.dataset.ci)};
function fail(m){$("err").textContent=m;$("err").hidden=false}
$("submit").onclick=async()=>{
  if(!api){fail(t("noDb"));return}
  const btn=$("submit");btn.disabled=true;$("err").hidden=true;
  try{
    if(isClosed()){fail(t("closedTitle"));render();return}
    if(await api.myBallotExists()){fail(t("errAcct"));return}
    const votes={};CATS.forEach(c=>{const v=S.votes[c.id];votes[c.id]=v&&v!=S.voter?v:"x"});
    await api.submit(S.voter,{voter:S.voter,votes,example:(S.example||"").trim().slice(0,800),code:state.codeRequired?$("code").value.trim():""});
    try{localStorage.setItem("wwf-voted",S.voter);sessionStorage.removeItem("wwf-draft")}catch(e){}
    try{localStorage.removeItem("wwf-rock")}catch(e){}S.done=true;confetti();render();scrollTo(0,0);
  }catch(e){
    if(e?.code=="permission-denied"){
      if(await api.nameTaken(S.voter).catch(()=>false))fail(t("errTaken"));
      else if(await api.myBallotExists().catch(()=>false))fail(t("errAcct"));
      else if(state.codeRequired)fail(t("errCode"));
      else fail(t("closedTitle"));
    }else fail(t("errGen"));
  }finally{btn.disabled=false}
};
function admFail(){$("admErr").textContent=t("errGen");$("admErr").hidden=false}
async function setState(p){try{$("admErr").hidden=true;await api.setState(p)}catch(e){admFail()}}
$("admActs").onclick=async e=>{
  const k=e.target.closest("[data-act]")?.dataset.act;if(!k||!api)return;
  if(k=="close"||k=="closed")return setState({phase:"closed"});
  if(k=="open")return setState({phase:"open"});
  if(k=="reveal"&&openTies().length){const e=$("admErr");e.textContent=t("rNeedTies");e.hidden=false;document.querySelector("details.rs").open=true;return}
  if(k=="reveal")return setState({phase:"revealed",step:0,results:computeResults()});
  if(k=="step"){await setState({step:Math.min(NC,(state.step|0)+1)});confetti();return}
  if(k=="resetArm"){resetArm=true;renderAdmin();$("resetPin").focus();return}
};
$("resetNo").onclick=()=>{resetArm=false;$("resetPin").value="";renderAdmin()};
$("resetGo").onclick=async()=>{
  $("admErr").hidden=true;const pin=$("resetPin").value;
  try{if(!(await api.checkPin(pin))){$("admErr").textContent=t("pinWrong");$("admErr").hidden=false;return}
    await api.resetAll();resetArm=false;$("resetPin").value="";renderAdmin()}catch(e){admFail()}
};
$("saveClose").onclick=async()=>{const v=$("closeAt").value;if(!v)return;const ms=Date.parse(v+":00+02:00");if(isNaN(ms))return;
  try{await api.setState({closesAt:new Date(ms)});$("copyMsg").textContent=t("saved")}catch(e){admFail()}};
$("saveCode").onclick=async()=>{const c=$("newCode").value.trim();if(!c)return;try{await api.setCode(c);secretCode=c;$("newCode").value="";renderAdmin()}catch(e){admFail()}};
$("clearCode").onclick=async()=>{try{await api.setCode(null);secretCode=null;renderAdmin()}catch(e){admFail()}};
async function copy(text){try{await navigator.clipboard.writeText(text);$("copyMsg").textContent=t("copied")}catch(e){$("copyMsg").textContent=t("copyFail")}}
$("copyRes").onclick=()=>copy(CATS.map(c=>{const pl=tally(c.id);return `${c.en} / ${c.pt} (${c.win})\n`+(pl.map(p=>`${p.place}. ${byId[p.id].n} - ${p.v}`).join("\n")||"-")}).join("\n\n"));
$("copyCsv").onclick=()=>{const q=s=>'"'+String(s??"").replace(/"/g,'""')+'"';
  copy([["Voter",...CATS.map(c=>c.en),"Example","Time"].map(q).join(","),...ballots.map(b=>[byId[b.voter]?.n||b.voter,...CATS.map(c=>{const v=b.votes?.[c.id];return v=="x"?"Abstain":byId[v]?.n||""}),b.example,b.at].map(q).join(","))].join("\n"))};
async function becameAdmin(){isAdmin=true;S.tab="admin";$("pinBox").hidden=true;$("pin").value="";
  api.onBallots(b=>{ballots=b;render()});api.onTies(x=>{ties=x||{};render()});secretCode=await api.getCode().catch(()=>null);render();scrollTo(0,0)}
$("adminLogin").onclick=async()=>{
  $("adminMsg").textContent="";
  if(isAdmin){await api.signOutAdmin();isAdmin=false;S.tab="vote";ballots=[];render();return}
  $("pinBox").hidden=!$("pinBox").hidden;if(!$("pinBox").hidden)$("pin").focus();
};
$("pinGo").onclick=async()=>{$("adminMsg").textContent="";
  try{if(await api.pinLogin($("pin").value))return becameAdmin();$("adminMsg").textContent=t("pinWrong")}catch(e){$("adminMsg").textContent=t("pinWrong")}};
$("pin").onkeydown=e=>{if(e.key=="Enter")$("pinGo").click()};
$("googleGo").onclick=async()=>{$("adminMsg").textContent="";
  try{if(await api.signInAdmin())return becameAdmin();$("adminMsg").textContent=t("adminNo")}catch(e){$("adminMsg").textContent=t("adminNo")}};

$("example").value=S.example||"";
applyLang();tick();
(async()=>{
  const st=$("status");st.textContent=t("offline");
  try{api=await makeApi()}catch(e){st.textContent=e?.message=="config"?t("needConfig"):t("noDb");return}
  let loaded=false;setTimeout(()=>{if(!loaded)st.textContent=t("noDb")},12000);
  const ok=()=>{loaded=true;st.textContent=""};
  api.onVoted(m=>{ok();votedMap=m;
    try{const me=localStorage.getItem("wwf-voted");if(me&&votedMap[me])S.done=true;if(me&&!votedMap[me]){localStorage.removeItem("wwf-voted");S.done=false}}catch(e){}
    render()});
  let first=true;
  api.onState(s=>{ok();const prev=state.step|0;state=s||{phase:"open"};const st2=state.step|0;
    tick();render();if(state.phase=="revealed"&&st2>prev&&!first){confetti();$("aw"+(st2-1))?.scrollIntoView({behavior:"smooth",block:"center"})}first=false});
  if(await api.isAdminAlready()){isAdmin=true;api.onBallots(b=>{ballots=b;render()});api.onTies(x=>{ties=x||{};render()});secretCode=await api.getCode().catch(()=>null);render()}
})();
if("serviceWorker" in navigator&&location.protocol=="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
