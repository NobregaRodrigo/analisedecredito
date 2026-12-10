(function portfolio(){
const $=selector=>document.querySelector(selector);
const colors={amber:"var(--attention)",green:"var(--green)",blue:"var(--blue)",gray:"var(--neutral)",risk:"var(--risk)",faint:"var(--track)"};
const scales={
10:{values:[7,2,1],note:"Com dez validações, cada pendência cabe na pauta de uma única equipe.",rows:[["Documentos de entrada","Uma conferência em aberto","Documento"],["Regime da operação","Revisão de um enquadramento","Critério"]],axes:[["Documentos","Entradas e saídas"],["Tributos","Bases e enquadramentos"]]},
24:{values:[18,4,2],note:"Com 24 validações, os cartões resumem o avanço e as pendências ficam agrupadas por assunto.",rows:[["Base de cálculo divergente","Conferência entre duas fontes","Critério"],["Devolução sem referência","Vínculo com a operação de origem","Documento"],["Diferença de período","Competência de reconhecimento","Período"]],axes:[["Escrituração","Cobertura dos documentos"],["Apuração","Consistência dos tributos"],["Obrigações","Evidências de entrega"]]},
100:{values:[68,20,12],note:"Com cem validações, a primeira leitura é por grupo e dependência. O detalhe individual fica para a discussão de cada frente.",rows:[["Dependências entre unidades","Prioridade por impacto no consolidado","Grupo"],["Documentos em revisão","Análise por família de ocorrência","Grupo"],["Prazos concorrentes","Leitura por etapa de fechamento","Grupo"]],axes:[["Por unidade","Distribuição das pendências"],["Por criticidade","Impacto no fechamento"],["Por responsável","Capacidade de revisão"]]}
};
const studyList=[
{id:"fiscal",area:"Fechamento fiscal",title:"Onde o fechamento está travado?",question:"Como a visão do gestor muda quando a mesma equipe passa de dez para cem validações?",choices:["10","24","100"],initial:1,meaning:"Quantidade de validações",discussion:"Quais ocorrências impedem o encerramento e quais podem ser acompanhadas depois?",design:"Em menor escala, mostre cada ocorrência. Em maior escala, apresente primeiro o grupo, a dependência e a criticidade."},
{id:"margem",area:"Resultado gerencial",title:"O que explica a margem?",question:"Duas operações com a mesma receita podem chegar a resultados bem diferentes. Qual parcela explica essa distância?",choices:["Canal próprio","Marketplace"],initial:0,meaning:"Modelo de venda",discussion:"Quais custos devem acompanhar cada canal para que suas margens sejam comparáveis?",design:"Uma ponte de resultado parte da receita líquida e explicita o efeito de produto, taxas e frete até a margem de contribuição."},
{id:"recebimentos",area:"Recebimentos",title:"Diferença de prazo ou de valor?",question:"Um saldo em aberto pode ser apenas uma liquidação futura. Quanto ainda exige investigação?",choices:["Mesmo dia","Após liquidação"],initial:0,meaning:"Momento da leitura",discussion:"Qual janela de liquidação deve ser considerada antes de tratar uma diferença como exceção?",design:"Divida o mesmo lote entre correspondências, defasagens de prazo e valores divergentes. Assim a investigação começa na causa."},
{"id": "inventario-meli", "area": "Inventário MELI · Full", "title": "O que explica a diferença entre ERP e Full?", "question": "Investigue diferenças por SKU entre o saldo do ERP e o estoque disponível para venda no Mercado Livre Full.", "choices": ["Saldos por SKU", "Composição do desvio"], "initial": 0, "meaning": "Recorte da conciliação", "discussion": "Qual parte da diferença está documentada e qual SKU ainda exige investigação?", "design": "Mostre saldo na data de corte, eventos por SKU e diferença residual em uma mesma leitura.", "notes": ["Das 13 unidades de diferença líquida entre ERP e Full, 10 são explicadas por movimentações. Restam 3 a investigar no SKU A.", "Os eventos explicam −10 unidades: −12 em trânsito, +6 devolvidas e −4 por avaria. As 3 unidades restantes se concentram no SKU A."]}
];
studyList.push(...novosEstudos);
const destaqueMeli = studyList.findIndex(s=>s.id==="inventario-meli");
studyList.unshift(studyList.splice(destaqueMeli,1)[0]);
function fiscal(n){const d=scales[n],v=d.values,pct=Math.round(100*v[0]/n);return `<div class="board"><div class="canvas"><span class="kicker">Contabilidade e fiscal</span><h3>Visão geral do fechamento</h3><div class="kpis">${["Previstas","Concluídas","Em revisão","Aguardando"].map((l,i)=>`<div class="kpi"><span>${l}</span><b>${[n,...v][i]}</b></div>`).join("")}</div><div class="progress-box"><div><strong>${pct}% concluído</strong><small>${v[0]} de ${n} validações</small></div><div><div class="track" aria-hidden="true">${v.map(x=>`<i style="flex:${x}"></i>`).join("")}</div><div class="bar-key">${["concluídas","em revisão","aguardando"].map((s,i)=>`<span>${v[i]} ${s}</span>`).join("")}</div></div></div><div class="board-pair"><section class="board-panel"><h4>Pendências para análise</h4>${d.rows.map(([a,b,c])=>`<div class="topic"><div><b>${a}</b><small>${b}</small></div><em>${c}</em></div>`).join("")}</section><section class="board-panel"><h4>Frentes de análise</h4>${d.axes.map(([a,b])=>`<div class="topic"><div><b>${a}</b><small>${b}</small></div></div>`).join("")}</section></div><div class="board-note">Dados fictícios para discussão do conceito</div></div></div>`}
function text(x,y,t,size=14,cls="",anchor="start"){return `<text x="${x}" y="${y}" font-size="${size}" class="${cls}" text-anchor="${anchor}">${t}</text>`}
function rect(x,y,w,h,fill,r=3){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`}
function line(x1,y1,x2,y2,c=colors.faint,dash=""){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" ${dash?'stroke-dasharray="4 4"':''}/>`}
function svg(label,content){return `<svg class="plot" viewBox="0 0 580 205" role="img" aria-label="${label}">${content}</svg>`}
function waterfall(i){const costs=i?[54,17,9]:[54,6,8],margin=100-costs.reduce((a,b)=>a+b,0);
let y=100,x=30;const ys=v=>160-v*1.05;let shapes=text(28,28,"Margem de contribuição por canal",16,"label")+text(28,47,"Índice por 100 de receita líquida",11,"quiet")+line(25,160,553,160);
[100,...costs,margin].forEach((v,k)=>{const total=k===0||k===4,top=total?v:y,bottom=total?0:y-v;shapes+=rect(x,ys(top),78,(top-bottom)*1.05,total?colors.blue:colors.gray,2)+text(x+39,ys(top)-5,(total?"":"−")+v,13,"label","middle")+text(x+39,181,["Receita","Produto","Taxas","Frete","Margem"][k],11,"quiet","middle");if(k<4){const next=k===0?100:bottom;shapes+=line(x+78,ys(next),x+108,ys(next),colors.faint,true)}if(!total)y=bottom;x+=108});return svg(`Receita 100, produto ${costs[0]}, taxas ${costs[1]}, frete ${costs[2]}, margem ${margin}.`,shapes)}
function reconciliation(i){const v=i?[94,0,6]:[76,18,6];let s=text(28,29,"Leitura de um lote de 100 recebíveis",16,"label")+text(28,49,i?"Após a janela de liquidação":"No dia da conferência",11,"quiet");let p=27;v.forEach((x,k)=>{if(x)s+=rect(p,69,x*5.23,33,[colors.green,colors.gray,colors.amber][k],2);p+=x*5.23});["Correspondências","Em trânsito","Divergências"].forEach((l,k)=>{s+=rect(28+k*181,125,7,7,[colors.green,colors.gray,colors.amber][k],2)+text(40+k*181,133,l,12,"quiet")+text(28+k*181,172,v[k],31,"number")});return svg(`Dos 100 recebíveis, ${v[0]} correspondem, ${v[1]} estão em trânsito e ${v[2]} divergem.`,s)}
function stock(){
 const deviations=[-15,6,-4,0];
 let s=text(26,30,"Diferença por SKU · Mercado Livre Full",16,"label")+text(26,50,"Saldo disponível no Full menos ERP, em unidades",11,"quiet")+line(310,62,310,188);
 deviations.forEach((v,i)=>{const y=69+i*30;s+=text(28,y+12,"SKU "+"ABCD"[i],12,"quiet")+rect(v<0?310+v*10:310,y,Math.abs(v)*10,15,colors.blue)+text(v<0?302+v*10:318+v*10,y+12,v>0?"+"+v:String(v),13,"label",v<0?"end":"start")});
 return svg("Full menos ERP por SKU: A menos 15, B mais 6, C menos 4, D zero.",s);
}
function coverage(){let s=text(26,29,"Cobertura das validações",16,"label")+text(26,50,"Fechamento ilustrativo",11,"quiet");const v=[18,4,2];let idx=0;v.forEach((n,k)=>{for(let j=0;j<n;j++,idx++){const col=idx%12,row=Math.floor(idx/12);s+=rect(27+col*44,72+row*35,36,25,[colors.green,colors.amber,colors.gray][k],3)}});s+=text(27,169,"18 concluídas",13,"label")+text(215,169,"4 em revisão",13,"quiet")+text(410,169,"2 aguardando",13,"quiet");return svg("24 validações. 18 concluídas, 4 em revisão e 2 aguardando.",s)}
function barChart(title,unit,labels,values,maxValue,tones=[]) {
 const top = text(26,31,title,16,"label") + text(26,51,unit,11,"quiet");
 const bars = values.map((v,i)=>{
  const y=76+i*36;
  return text(26,y+13,labels[i],12,"quiet")+rect(178,y,288,17,colors.faint)
    +rect(178,y,288*v/maxValue,17,tones[i]||colors.blue)
    +text(480,y+14,String(v),14,"label");
 }).join("");
 return svg(title+" ("+unit+"). "+labels.map((name,i)=>name+": "+values[i]).join(", "),top+bars);
}
const studyTones={
 pagamentos:[colors.gray,colors.green,colors.amber],
 contabil:[colors.green,colors.amber,colors.amber],
 regras:[colors.gray,colors.amber],
};
const charts={margem:waterfall,recebimentos:reconciliation,"inventario-meli":stock};
for(const study of novosEstudos.filter(s=>s.values)){
 charts[study.id]=i=>barChart(study.label,study.unit,study.metrics,study.values[i],Math.max(...study.values.flat()),studyTones[study.id]);
}
function drePreview(){
 const base=demoDre.statement(0);
 const values=[base.management,base.base].map(lines=>lines.reduce((a,b)=>a+b,0)/1000);
 return barChart("Resultados do trimestre","R$ mil · consolidado fictício",["Gerencial","Contábil"],values,Math.max(...values),[colors.blue,colors.gray]);
}
charts.dre=drePreview;
function detailChart(study, i){
 if(study.id==="regras"){
   const cards=study.choices.map((name,k)=>{
     const [within,outside]=study.values[k];
     return `<div class="tolerance-card" ${i===k?'data-selected="true"':""}><span>${name}</span><strong>${outside} para revisão</strong><div class="metric-track" aria-hidden="true"><i style="width:${100*outside/(within+outside)}%;background:var(--attention)"></i></div><small>${within} dentro da tolerância</small></div>`;
   }).join("");
   return `<div class="chart-detail"><h3>Impacto da tolerância na fila</h3><p>Mesma amostra de 50 diferenças nos dois cenários.</p><div class="tolerance-grid">${cards}</div></div>`;
 }
 if(study.id==="margem"){
   const costs=i?[54,17,9]:[54,6,8];
   const net=100-costs.reduce((sum,cost)=>sum+cost,0);
   return '<div class="chart-detail"><h3>Margem de contribuição por canal</h3><p>Índice por 100 de receita líquida</p><div class="waterfall">'+waterfall(i)+'</div><div class="waterfall-values">'+["Receita","Produto","Taxas","Frete","Margem"].map((name,k)=>'<span>'+name+' <b>'+[100,...costs.map(n=>"−"+n),net][k]+'</b></span>').join("")+'</div></div>';
 }
 const receipts=study.id==="recebimentos";
 const labels=receipts?["Conciliados","Em trânsito","Divergências a investigar"]:study.metrics;
 const values=receipts?(i?[94,0,6]:[76,18,6]):study.values[i];
 const tones=receipts?[colors.green,colors.gray,colors.amber]:studyTones[study.id]||[];
 const limit=receipts?100:study.id==="integracoes"?30:Math.max(...study.values.map(row=>row.reduce((a,b)=>a+b,0)));
 const scaleText=receipts?"100 recebíveis":study.id==="integracoes"?"30 dias":limit+" "+study.unit;
 const rows=labels.map((label,k)=>`<div class="metric-row"><span>${label}</span><strong>${values[k]}</strong><div class="metric-track" aria-hidden="true"><i style="width:${values[k]/limit*100}%;background:${tones[k]||colors.blue}"></i></div></div>`).join("");
 return `<div class="chart-detail"><h3>${receipts?"Conciliação dos recebíveis":study.label}</h3><p>Base de comparação · ${scaleText}</p><div class="metric-list">${rows}</div></div>`;
}
function note(id,i){if(id==="fiscal")return scales[[10,24,100][i]].note;
const study=studyList.find(s=>s.id===id);
if(study.notes)return study.notes[i];
if(id==="dre"){
 const data=demoDre.statement(i);
 const delta=data.management.reduce((v,n,k)=>v+n-data.base[k],0);
 return demoDre.scopes[i]+" · Diferença entre resultado gerencial e contábil de "+delta.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0})+" no trimestre.";
}
return {margem:["No canal próprio, 32 de cada 100 de receita líquida permanecem como margem de contribuição.","No marketplace, a margem cai para 20. A diferença de 12 pontos vem de 11 em taxas e 1 em frete."],recebimentos:["Na primeira leitura, 18 recebíveis dependem do prazo de liquidação. Seis já apresentam divergência de valor.","Os 18 recebíveis em trânsito passaram a corresponder. As seis divergências de valor permanecem como foco da análise."]}[id][i]}
function drawHero(value){$("#hero-chart").innerHTML=fiscal(value);$("#hero-note").textContent=scales[value].note;document.querySelectorAll("[data-scale]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.scale)===value)))}
drawHero(24);
document.querySelectorAll("[data-scale]").forEach(b=>b.addEventListener("click",()=>drawHero(Number(b.dataset.scale))));
$("#gallery").innerHTML=studyList.map(s=>`<a class="case" href="#${s.id}"><span class="plate ${s.id}">${s.id==="fiscal"?coverage():charts[s.id](0)}</span><span class="case-copy"><small>${s.area}</small><strong class="case-title">${s.title}</strong><span class="case-desc">${s.question}</span><span class="link">Explorar conceito <span aria-hidden="true">↗</span></span></span></a>`).join("");

const studyPage=$("#study-body");
const side=document.querySelector(".side");
const toggle=side.querySelector(".menu-toggle");
let current=null;
let chosenScope=0;
let chosenBasis=2;
function toggleMenu(on){side.classList.toggle("open",on);toggle.setAttribute("aria-expanded",String(on))}
toggle.addEventListener("click",()=>toggleMenu(!side.classList.contains("open")));
side.addEventListener("click",event=>{if(event.target.closest("a"))toggleMenu(false)});
function variant(i){const s=current;chosenScope=i;$("#concept-chart").innerHTML=paineisConceituais[s.id]?paineisConceituais[s.id](i):s.id==="dre"?demoDre.draw(i,chosenBasis):s.id==="fiscal"?fiscal([10,24,100][i]):detailChart(s,i);$("#reading").textContent=note(s.id,i);studyPage.querySelectorAll("[data-variant]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.variant)===i)))}
function renderRoute(initial=false){
 const hash=location.hash.slice(1)||"inicio";
 const route=({concilia:"recebimentos",estoque:"inventario-meli"})[hash]||hash;
 const entry=studyList.find(s=>s.id===route);
 const active=side.querySelectorAll("[data-menu]");
 const selected=Array.from(active).find(a=>a.dataset.menu===(route==="margem"?"dre":route))||active[0];
 active.forEach(a=>{if(a===selected)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 $("#current-page").textContent=route==="margem"?"Margem por canal":selected.textContent.trim();
 $("#landing").hidden=Boolean(entry);studyPage.hidden=!entry;current=entry;
 if(entry){const s=entry;chosenBasis=2;studyPage.innerHTML='<a class="back-link" href="#estudos">← Galeria de estudos</a>'+`<h1 tabindex="-1" id="concept-title">${s.title}</h1><p id="reading" class="reading" aria-live="polite"></p><figure class="study-figure"><figcaption><span>${s.meaning}</span><span class="switch" role="group" aria-label="${s.meaning}">${s.choices.map((l,i)=>`<button type="button" data-variant="${i}">${l}</button>`).join("")}</span></figcaption><div id="concept-chart"></div></figure><div class="context"><div><small>Pergunta para a empresa</small><p>${s.discussion}</p></div><div><small>Escolha de desenho</small><p>${s.design}</p></div></div>`;variant(s.initial);window.scrollTo({top:0,behavior:"instant"});if(!initial)$("#concept-title").focus({preventScroll:true})}
 else{studyPage.replaceChildren();if(["inicio","estudos","abordagem","cenarios","main"].includes(route)){const target=document.getElementById(route);if(target&&(!initial||location.hash))target.scrollIntoView({block:"start",behavior:"instant"})}}
 toggleMenu(false);
}
studyPage.addEventListener("click",event=>{const basis=event.target.closest("[data-basis]");
 if(basis&&current?.id==="dre"){chosenBasis=Number(basis.dataset.basis);variant(chosenScope);studyPage.querySelector('[data-basis="'+chosenBasis+'"]').focus({preventScroll:true});return}
 const b=event.target.closest("[data-variant]");if(b&&current)variant(Number(b.dataset.variant))});
window.addEventListener("hashchange",()=>renderRoute());
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&side.classList.contains("open")){toggleMenu(false);toggle.focus()}});
const railControl=$("#rail-control");
const screenControl=$("#screen-control");
const layout=document.documentElement;
function setRail(collapsed){
 layout.classList.toggle("compact-menu",collapsed);
 const label=collapsed?"Expandir menu lateral":"Recolher menu lateral";
 railControl.setAttribute("aria-expanded",String(!collapsed));
 railControl.setAttribute("aria-label",label);
 railControl.title=label;
}
try {setRail(localStorage.getItem("atlas-menu")==="compacto");} catch {setRail(false);}
side.querySelectorAll(".side-nav a").forEach(link=>{
 link.title=link.textContent.trim();
 link.setAttribute("aria-label",link.title);
});
railControl.addEventListener("click",()=>{
 const collapsed=!layout.classList.contains("compact-menu");
 setRail(collapsed);
 try {localStorage.setItem("atlas-menu",collapsed?"compacto":"aberto");} catch {}
});
function setPresentation(on){
 layout.classList.toggle("presenting",on);
 screenControl.setAttribute("aria-pressed",String(on));
 screenControl.querySelector("span").textContent=on?"Sair da tela cheia":"Tela cheia";
}
screenControl.addEventListener("click",async ()=>{
 if(layout.classList.contains("presenting")){
   if(document.fullscreenElement) await document.exitFullscreen().catch(()=>{});
   setPresentation(Boolean(document.fullscreenElement));
 }else{
   toggleMenu(false);
   setPresentation(true);
   if(document.fullscreenEnabled) {
     try {await layout.requestFullscreen();} catch { /* Keep the in-page presentation. */ }
   }
 }
});
document.addEventListener("fullscreenchange",()=>setPresentation(Boolean(document.fullscreenElement)));
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&!document.fullscreenElement) setPresentation(false);
});
document.addEventListener("pointerdown",e=>{
 if(side.classList.contains("open")&&!side.contains(e.target)) toggleMenu(false);
});
renderRoute(true);
})();
