const demoDre = (function atlasDre(){
const money=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
const labels=["Receita bruta","Deduções da receita","Custos","Despesas comerciais","Despesas administrativas","Despesas com pessoal","Outros resultados operacionais","Depreciação e amortização","Receitas financeiras","Despesas financeiras","Outros resultados","Tributos sobre o lucro"];
// Fictional quarter. Each source figure is in whole reais.
const companies=[
 {name:"Teste 1",accounting:[860000,-94500,-397000,-84300,-47500,-99800,3200,-8600,6400,-9200,1200,-28300],adjustments:{3:6100,4:-1800}},
 {name:"Teste 2",accounting:[635000,-65200,-325300,-47900,-32800,-78400,1400,-5900,3700,-7800,-600,-20200],adjustments:{3:-2400,5:3600}}
];
const results=new Map([[1,["Receita líquida",0,1]],[2,["Lucro bruto",0,2]],[7,["Resultado operacional",0,7]],[9,["Resultado financeiro",8,9]],[10,["Resultado antes dos tributos",0,10]],[11,["Resultado líquido",0,11]]]);
const sum=(numbers,start=0,end=numbers.length-1)=>numbers.slice(start,end+1).reduce((a,b)=>a+b,0);
const scopes=["Consolidado","Teste 1","Teste 2"];
const views=["Gerencial","Contábil","Comparativo"];
function statement(scope){
 const selected=scope===0?companies:[companies[scope-1]];
 const base=labels.map((_,i)=>selected.reduce((total,c)=>total+c.accounting[i],0));
 const management=base.map((v,i)=>v+selected.reduce((total,c)=>total+(c.adjustments[i]||0),0));
 return {base,management};
}
function draw(scope=0,view=2){
 const {base,management}=statement(scope);
 const cols=view===2?["Gerencial","Contábil","Diferença¹"]:[views[view]];
 function line(label,m,a,level=""){const nums=view===2?[m,a,m-a]:[view===0?m:a];return `<tr class="${level}"><th scope="row">${label}</th>${nums.map(x=>`<td>${money.format(x)}</td>`).join("")}</tr>`}
 const subtotals=[];
 const rows=labels.map((label,i)=>{
  let out=line(label,management[i],base[i]);if(results.has(i)){const [name,start,end]=results.get(i);const subtotal=line(name,sum(management,start,end),sum(base,start,end),i===11?"grand":"sub"); subtotals.push(subtotal); out+=subtotal}return out;
 }).join("");
 const table=(name,body)=>`<div class="dre-scroll" tabindex="0" role="region" aria-label="${name}"><table><thead><tr><th scope="col">Descrição</th>${cols.map(c=>`<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>`;
 const kpis=view===2?[["Resultado gerencial",sum(management)],["Resultado contábil",sum(base)],["Diferença entre bases",sum(management)-sum(base)]]:[["Receita líquida",sum(view===0?management:base,0,1)],["Lucro bruto",sum(view===0?management:base,0,2)],["Resultado líquido",sum(view===0?management:base)]];
 return `<div class="dre-demo"><div class="dre-head"><div><span class="kicker">Resultados e patrimônio</span><h3>Demonstração do resultado</h3></div><span>Trimestre ilustrativo · ${scopes[scope]}</span></div><div class="switch" role="group" aria-label="Visão da DRE">${views.map((name,i)=>`<button type="button" data-basis="${i}" aria-pressed="${i===view}">${name}</button>`).join("")}</div><div class="dre-kpis">${kpis.map(([k,v])=>`<div class="kpi"><span>${k}</span><b>${money.format(v)}</b></div>`).join("")}</div>${table("Subtotais da DRE",subtotals.join(""))}<details class="dre-details"><summary>Composição completa da DRE</summary>${table("Composição da DRE",rows)}</details><p class="dre-foot">${view===2?"¹ Gerencial menos contábil. ":""}Os ajustes ilustram diferenças de classificação e competência nas despesas. O consolidado soma as duas empresas fictícias, sem operações entre elas.</p></div>`;
}
return {draw,statement,scopes};
})();
