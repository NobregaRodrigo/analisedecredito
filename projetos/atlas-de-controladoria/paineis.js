const paineisConceituais = (function portfolioPanels(){
 const usd=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"USD"});
 const percent=new Intl.NumberFormat("pt-BR",{maximumFractionDigits:1,minimumFractionDigits:1,signDisplay:"exceptZero"});
 const signed=n=>n>0?"+"+n:String(n);
 function cards(items){return `<div class="ops-cards">${items.map(([label,value])=>`<div class="kpi"><span>${label}</span><b>${value}</b></div>`).join("")}</div>`}
 function table(name,labels,rows){return `<div class="dre-scroll" tabindex="0" role="region" aria-label="${name}"><table><thead><tr>${labels.map(l=>`<th scope="col">${l}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map((v,i)=>`<td data-col="${labels[i+1]}">${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
 function panel(kicker,title,body){return `<div class="dre-demo"><div class="dre-head"><div><span class="kicker">${kicker} · cenário fictício</span><h3>${title}</h3></div></div>${body}</div>`}
 const payments=i=>{
 const [review,done,diff]=i?[3,54,3]:[12,43,5];
 const exceptions=i?[1,1,1]:[2,2,1];
 return panel("Contas a pagar","Da integração à conferência",cards([["Integrados",review+done+diff],["Em conferência",review],["Feitos",done],["Com divergência",diff]])+`<div class="progress-box"><div><strong>${Math.round(done/60*100)}% conferidos sem divergência</strong><small>${done} de 60 títulos</small></div><div class="track" role="img" aria-label="${done} feitos, ${review} em conferência e ${diff} com divergência"><i style="flex:${done}"></i><i style="flex:${review};background:var(--neutral)"></i><i style="flex:${diff};background:var(--attention)"></i></div></div><h4>Divergências por motivo</h4>`+table("Motivos de divergência",["Motivo","Títulos","Comparação sugerida"],[["Valor diferente",exceptions[0],"Título × extrato"],["Sem correspondência",exceptions[1],"Identificador × referência"],["Possível duplicidade",exceptions[2],"Favorecido × valor × data"]])+`<p class="dre-foot">“Feito” indica que título e extrato coincidem no exemplo. A leitura representa o resultado da conferência financeira.</p>`);
 };
 const offers=[{name:"Fornecedor A",bottle:7.40,tooling:6000,days:55},{name:"Fornecedor B",bottle:7.75,tooling:1200,days:45},{name:"Fornecedor C",bottle:8.10,tooling:0,days:38}];
 function quotes(i){
 const units=6000,target=8;
 const data=offers.map(v=>({...v,price:v.bottle+(i?v.tooling/units:0)}));
 const best=data.reduce((a,b)=>a.price<b.price?a:b);
 return panel("Cotações de perfumaria","Quanto custa cada frasco na mesma base?",cards([["Cotações solicitadas","5"],["Propostas recebidas","3 de 5"],["Preço-alvo / frasco",usd.format(target)],["Menor preço comparável",usd.format(best.price)]])+`<p class="panel-spec">Lote de 6.000 frascos de 50 ml de uma fragrância, com válvula, tampa e cartucho. Propostas em dólares, na origem, sem frete internacional e tributos.</p>`+table("Comparação das propostas de perfume",["Cotação","Produto / un.","Molde por lote","Comparável / un.","Desvio do alvo","Prazo"],data.map(v=>[v.name,usd.format(v.bottle),usd.format(v.tooling),v===best?'<strong class="quote-best">'+usd.format(v.price)+'</strong>':usd.format(v.price),'<strong class="'+(v.price>target?"above-target":"within-target")+'">'+percent.format(100*(v.price/target-1))+"%</strong>",v.days+" dias"]))+`<p class="dre-foot">${i?"O custo do molde está dividido pelos 6.000 frascos do primeiro lote.":"O preço unitário considera o produto acabado com embalagem. O molde aparece à parte."} Desvio = (preço comparável ÷ preço-alvo − 1) × 100.</p>`);
 }
 const items=[
 {sku:"SKU A",erp:120,full:105,transit:-12,returns:0,damage:0,tip:"Remessa de 12 unidades ainda em trânsito na data de corte. Restam 3 unidades para investigar."},
 {sku:"SKU B",erp:80,full:86,transit:0,returns:6,damage:0,tip:"Seis unidades devolvidas voltaram ao disponível no Full. A entrada no ERP ficou para o dia seguinte."},
 {sku:"SKU C",erp:100,full:96,transit:0,returns:0,damage:-4,tip:"Quatro unidades ficaram indisponíveis por avaria. O ERP do exemplo ainda as considerava vendáveis."},
 {sku:"SKU D",erp:50,full:50,transit:0,returns:0,damage:0,tip:"Os dois saldos coincidem na data de corte."}
 ];
 const residual=v=>v.full-v.erp-v.transit-v.returns-v.damage;
 const total=f=>items.reduce((n,v)=>n+f(v),0);
 function inventory(i){
 const ERP=total(v=>v.erp),full=total(v=>v.full);
 return panel("Inventário MELI · Mercado Livre Full","Conciliação por SKU",'<div class="inventory">'+cards([["ERP · unidades",ERP],["Full disponível",full],["Full − ERP",signed(full-ERP)],["Desvio sem explicação",signed(total(residual))]])+`</div><p class="panel-spec">Mesma data de corte, mesmo SKU e saldo vendável. O exemplo distingue a remessa enviada ao Full da quantidade efetivamente recebida e disponível para venda.</p>`+(i?
 table("Composição da diferença Full menos ERP",["SKU","Em trânsito","Devoluções","Avarias","A investigar"],items.map(v=>[v.sku,signed(v.transit),signed(v.returns),signed(v.damage),signed(residual(v))])):
 table("Saldos ERP e Full por SKU",["SKU","ERP","Full","Full − ERP","A investigar"],items.map(v=>[v.sku,v.erp,v.full,signed(v.full-v.erp),residual(v)?'<strong class="pending-value">'+signed(residual(v))+'</strong>':"0"])))+`<h4>Evidências por SKU</h4>${items.slice(0,3).map(v=>`<details class="evidence"><summary>${v.sku} · ${v.transit?"Recebimento de remessa":v.returns?"Retorno de devolução":"Avaria no Full"}</summary><p>${v.tip}</p></details>`).join("")}`);
 }
 return {pagamentos:payments,cotacoes:quotes,"inventario-meli":inventory};
})();
