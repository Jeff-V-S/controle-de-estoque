const CATS=['Discos e abrasivos','Consumíveis','Ferramentas','EPIs','Materiais de pintura','Brocas (ferro)','Brocas (concreto)','Bicos','Arames e fixação','Elétricos','Outros'];
const FIG={"Discos e abrasivos": "<circle class=\"e\" cx=\"24\" cy=\"24\" r=\"20\"/><path class=\"l c\" d=\"M33.0 24.0L40.9 30.2M30.4 30.4L31.6 40.3M24.0 33.0L17.8 40.9M17.6 30.4L7.7 31.6M15.0 24.0L7.1 17.8M17.6 17.6L16.4 7.7M24.0 15.0L30.2 7.1M30.4 17.6L40.3 16.4\"/><circle class=\"v\" cx=\"24\" cy=\"24\" r=\"9\"/><circle class=\"b\" cx=\"24\" cy=\"24\" r=\"3.5\"/>", "Consumíveis": "<path class=\"a\" d=\"M10 6l5-2 10 38-5 2z\"/><path class=\"e\" d=\"M10 6l5-2 2 7-5 2z\"/><path class=\"a\" d=\"M24 5l5-1 3 39-5 1z\"/><path class=\"e\" d=\"M24 5l5-1 .6 8-5 .5z\"/><path class=\"m\" d=\"M39 27l2 5 5 1-4 3 1 6-4-3-5 3 2-6-4-3 5-1z\"/>", "Ferramentas": "<path class=\"a\" d=\"M33 4a10 10 0 0 0-9 14L6 36a4.500 4.500 0 0 0 6 6l18-18A10 10 0 0 0 43 11l-6 6-6-1-1-6z\"/><path class=\"v\" d=\"M8 5l5 3 1 5 9 9-4 4-9-9-5-1-3-5z\"/><path class=\"v\" d=\"M28 30l4-4 11 11a3.500 3.500 0 0 1-5 5z\"/>", "EPIs": "<path class=\"m\" d=\"M7 31C7 18 14 10 24 10s17 8 17 21z\"/><path class=\"m\" d=\"M20 8h8v15h-8z\"/><path class=\"l\" d=\"M14 15v9M34 15v9\"/><rect class=\"m\" x=\"3\" y=\"31\" width=\"42\" height=\"7\" rx=\"3\"/>", "Materiais de pintura": "<rect class=\"v\" x=\"6\" y=\"6\" width=\"30\" height=\"13\" rx=\"3\"/><path class=\"l\" d=\"M36 12h7v12H24v6\"/><rect class=\"e\" x=\"20.500\" y=\"29\" width=\"7\" height=\"15\" rx=\"2.500\"/>", "Brocas (ferro)": "<path class=\"a\" d=\"M19 16h10v22l-5 7-5-7z\"/><path class=\"l\" d=\"M19 24l10-6M19 31l10-6M19 38l10-6\"/><rect class=\"e\" x=\"20\" y=\"3\" width=\"8\" height=\"13\"/>", "Brocas (concreto)": "<path class=\"a\" d=\"M20 18h8v20h-8z\"/><path class=\"l\" d=\"M20 26l8-6M20 33l8-6\"/><path class=\"m\" d=\"M16 38h16l-8 7z\"/><path class=\"e\" d=\"M19 3h10v5h-3v3h3v7H19v-7h3V8h-3z\"/><path class=\"l\" d=\"M5 45h7M36 45h7M7 40h4M37 40h4\"/>", "Bicos": "<path class=\"m\" d=\"M17 14h14v16l-4 9h-6l-4-9z\"/><path class=\"l\" d=\"M17 22h14M17 27h14\"/><rect class=\"e\" x=\"19\" y=\"5\" width=\"10\" height=\"9\"/><path class=\"l\" d=\"M24 39v6\"/>", "Arames e fixação": "<circle class=\"a\" cx=\"17\" cy=\"19\" r=\"14\"/><circle class=\"l\" cx=\"17\" cy=\"19\" r=\"10\"/><circle class=\"b\" cx=\"17\" cy=\"19\" r=\"6\"/><path class=\"e\" d=\"M30 23h14v6H30z\"/><path class=\"a\" d=\"M34 29h6v13l-3 3-3-3z\"/><path class=\"l\" d=\"M34 34l6-2M34 39l6-2\"/>", "Elétricos": "<path class=\"l\" d=\"M24 36v3c0 5 8 6 14 5\"/><path class=\"a\" d=\"M16 4h4v11h-4zM28 4h4v11h-4z\"/><path class=\"t\" d=\"M11 15h26v8c0 8-5 13-13 13s-13-5-13-13z\"/><path class=\"m\" d=\"M26 18l-7 8h4l-1 7 7-9h-4z\"/>", "Outros": "<path class=\"m\" d=\"M5 15l19 8v21L5 35z\"/><path class=\"m\" d=\"M43 15l-19 8v21l19-9z\"/><path class=\"a\" d=\"M5 15l19-9 19 9-19 8z\"/><path class=\"l\" d=\"M14 11l19 8v7\"/>"};
const fig=c=>`<svg class="fig" viewBox="0 0 48 48" aria-hidden="true">${FIG[c]||FIG.Outros}</svg>`;
let catSel='';
const UNS=['un','par','cx','pct','rolo','kg','m','L'];
const TIPO={entrada:'Entrada',saida:'Saída',devolucao:'Devolução',ajuste:'Ajuste'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nf=n=>(Math.round(n*1000)/1000).toLocaleString('pt-BR',{maximumFractionDigits:3});
const sem=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cmp=(a,b)=>a.localeCompare(b,'pt-BR',{numeric:true});
const dois=n=>String(n).padStart(2,'0');
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+dois(d.getMonth()+1)+'-'+dois(d.getDate())};
const dbr=d=>d.split('-').reverse().join('/');
const novoId=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
// Lê número digitado do jeito brasileiro: 1.500 | 2,5 | 2.5
const num=s=>{s=String(s).trim().replace(/\s/g,'');if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'');s=s.replace(',','.');return /^\d+(\.\d+)?$/.test(s)?+s:NaN};
let D={eu:'',itens:[],movs:[]},S={},edit=null,nH=60,idMov=null;

async function api(rota,metodo,corpo){
  let r;try{r=await fetch('/api/'+rota,{method:metodo,headers:corpo?{'Content-Type':'application/json'}:{},body:corpo&&JSON.stringify(corpo)})}catch{throw Error('Sem internet. Nada foi salvo, tente de novo.')}
  const j=await r.json().catch(()=>({}));
  if(r.status===401&&rota==='dados')login();
  if(!r.ok)throw Error(j.erro||'O site não respondeu. Tente de novo.');
  return j}
const envia=c=>api('dados','POST',c);
function login(){$$('dialog[open]').forEach(d=>d.close());$('#carga').hidden=$('#app').hidden=true;$('#login').hidden=false}
async function carrega(){D=await api('dados','GET');S={};for(const m of D.movs)S[m.item]=(S[m.item]||0)+m.delta;for(const k in S)S[k]=Math.round(S[k]*1000)/1000;
  $('#carga').hidden=$('#login').hidden=true;$('#app').hidden=false;pinta()}
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,4000)}

const ativos=()=>D.itens.filter(i=>i.ativo).sort((a,b)=>cmp(a.nome,b.nome));
const sal=i=>S[i.id]||0,baixo=i=>sal(i)<=i.min,item=id=>D.itens.find(i=>i.id===id)||{nome:'?',un:'',cat:'',min:0};
const selo=i=>sal(i)<=0?'<span class="selo zero">Zerado</span>':baixo(i)?'<span class="selo">Comprar</span>':'';
function pinta(){
  $('#nomeEu').textContent=D.eu;const b=ativos().filter(baixo).length;$('#nCom').hidden=!b;$('#nCom').textContent=b;
  const tela=['estoque','comprar','relatorio','historico'].find(t=>'#'+t===location.hash)||'estoque';
  $$('main>section').forEach(s=>s.hidden=s.id!=='v-'+tela);
  $$('nav a').forEach(a=>a.hash==='#'+tela?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const uniq=(k,ini)=>[...new Set([...ini,...D.movs.map(m=>m[k]).filter(Boolean)])].map(v=>`<option value="${esc(v)}">`).join('');
  $('#lO').innerHTML=uniq('obra',['MRV','Direcional','Capital','Uso interno']);$('#lP').innerHTML=uniq('para',[]);
  ({estoque:pEst,comprar:pCom,relatorio:pRel,historico:pHis})[tela]()}
function pEst(){
  const t=sem($('#eB').value),c=catSel,s=$('#eS').value,todos=ativos();
  const l=todos.filter(i=>(!t||sem(i.nome).includes(t))&&(!c||i.cat===c)&&(!s||baixo(i)));
  $('#figs').innerHTML=CATS.map(k=>{const n=todos.filter(i=>i.cat===k&&baixo(i)).length;return `<button data-a="cat" data-c="${esc(k)}" aria-pressed="${k===catSel}">${fig(k)}${esc(k)}${n?`<i title="Itens para comprar">${n}</i>`:''}</button>`}).join('');
  if(!todos.length){$('#eL').innerHTML='<h3>Nenhum item cadastrado</h3><p class="mut">Cadastre os itens com a quantidade que tem hoje na prateleira. Se já tiver uma lista no Excel, use "Cadastrar vários de uma vez".</p>';return}
  $('#eL').innerHTML=[...new Set([...CATS,...l.map(i=>i.cat)])].map(k=>{const g=l.filter(i=>i.cat===k);return g.length?`<h3 class="cat"><b>${fig(k)}${esc(k)}</b><span>${g.length} ${g.length>1?'itens':'item'}</span></h3>`+g.map(i=>{const q=sal(i);
    return `<div class="it ${baixo(i)?'comprar':''}"><div class="no">${esc(i.nome)} ${selo(i)}<small>Avisar em ${nf(i.min)} ${esc(i.un)}</small></div><div><div class="sal">${nf(q)} <small>${esc(i.un)}</small></div><div class="niv" aria-hidden="true"><i style="width:${Math.max(0,Math.min(100,i.min?q/i.min*50:q?100:0))}%"></i>${i.min?'<u></u>':''}</div></div>
    <div class="bt"><button data-a="mov" data-t="saida" data-id="${esc(i.id)}" aria-label="Dar saída de ${esc(i.nome)}">Saída</button><button data-a="mov" data-t="entrada" data-id="${esc(i.id)}" aria-label="Dar entrada de ${esc(i.nome)}">Entrada</button><button class="t" data-a="item" data-id="${esc(i.id)}" aria-label="Editar ${esc(i.nome)}">Editar</button></div></div>`}).join(''):''}).join('')||'<p class="mut">Nenhum item aqui ainda.</p>'}
const compra=()=>ativos().filter(baixo).sort((a,b)=>(sal(a)>0)-(sal(b)>0)||cmp(a.nome,b.nome));
function pCom(){const l=compra();$('#bCop').hidden=!l.length;
  $('#cL').innerHTML=l.length?`<table><thead><tr><th scope="col">Item</th><th scope="col" class="n">Tem</th><th scope="col" class="n">Aviso em</th></tr></thead><tbody>${l.map(i=>`<tr><th scope="row">${esc(i.nome)} ${selo(i)}</th><td class="n">${nf(sal(i))} ${esc(i.un)}</td><td class="n">${nf(i.min)}</td></tr>`).join('')}</tbody></table>`:'<p class="mut">Nada para comprar. Todos os itens estão acima do aviso.</p>'}
function rel(){
  const m=$('#rM').value,g=$('#rG').value,l=D.movs.filter(x=>x.dia.slice(0,7)===m),R={};
  if(g==='tudo'){for(const x of l){const r=(R[x.item]||={e:0,s:0,d:0,a:0});r[{entrada:'e',saida:'s',devolucao:'d',ajuste:'a'}[x.tipo]]+=x.tipo==='saida'?-x.delta:x.delta}
    return{g,l:Object.entries(R).map(([k,v])=>({i:item(k),...v})).sort((a,b)=>cmp(a.i.nome,b.i.nome))}}
  for(const x of l){if(x.tipo!=='saida'&&x.tipo!=='devolucao')continue;const k=(g==='cat'?item(x.item).cat:x[g])||'Não informado',r=((R[k]||={})[x.item]||={s:0,d:0});x.tipo==='saida'?r.s-=x.delta:r.d+=x.delta}
  return{g,l:Object.entries(R).sort((a,b)=>cmp(a[0],b[0])).map(([k,v])=>({k,v:Object.entries(v).map(([id,r])=>({i:item(id),...r})).sort((a,b)=>cmp(a.i.nome,b.i.nome))}))}}
function pRel(){
  if(!$('#rM').value)$('#rM').value=hoje().slice(0,7);const[a,m]=$('#rM').value.split('-');
  const mes=new Date(a,m-1,1).toLocaleDateString('pt-BR',{month:'long',year:'numeric'});$('#rT').textContent='Relatório de '+mes;
  const r=rel(),n=(v,u)=>`<td class="n">${v?nf(v)+(u?' '+esc(u):''):'–'}</td>`;
  $('#rL').innerHTML=!r.l.length?`<p class="mut">Nenhum lançamento em ${mes}.</p>`:r.g==='tudo'?`<table><thead><tr><th scope="col">Item</th><th scope="col" class="n">Entrou</th><th scope="col" class="n">Saiu</th><th scope="col" class="n">Voltou</th><th scope="col" class="n">Ajuste</th><th scope="col" class="n">Tem hoje</th></tr></thead><tbody>${r.l.map(x=>`<tr><th scope="row">${esc(x.i.nome)}</th>${n(x.e)+n(x.s)+n(x.d)+n(x.a)}<td class="n">${nf(sal(x.i))} ${esc(x.i.un)}</td></tr>`).join('')}</tbody></table>`
  :r.l.map(b=>`<h3>${esc(b.k)}</h3><table><thead><tr><th scope="col">Item</th><th scope="col" class="n">Saiu</th><th scope="col" class="n">Voltou</th><th scope="col" class="n">Gasto</th></tr></thead><tbody>${b.v.map(x=>`<tr><th scope="row">${esc(x.i.nome)}</th>${n(x.s)+n(x.d)}<td class="n"><b>${nf(x.s-x.d)} ${esc(x.i.un)}</b></td></tr>`).join('')}</tbody></table>`).join('')}
function pHis(){const t=sem($('#hB').value),l=D.movs.filter(m=>!t||sem([item(m.item).nome,m.obra,m.para,m.quem,m.obs,TIPO[m.tipo]].join(' ')).includes(t));
  $('#hMais').hidden=l.length<=nH;$('#hL').innerHTML=l.slice(0,nH).map(m=>{const i=item(m.item);return `<div class="h"><span class="mut dt">${dbr(m.dia)}</span><p><b>${esc(i.nome)}</b><br><span class="mut">${[TIPO[m.tipo]+(m.obra?' · '+m.obra:''),m.para&&(m.tipo==='saida'?'retirado por ':'devolvido por ')+m.para,m.obs,'lançado por '+m.quem].filter(Boolean).map(esc).join(', ')}</span></p><span class="d ${m.delta>0?'mais':''}">${m.delta>0?'+':'−'}${nf(Math.abs(m.delta))} ${esc(i.un)}</span><button class="t x" data-a="apagar" data-id="${esc(m.id)}">Apagar</button></div>`}).join('')||'<p class="mut">Nenhum lançamento encontrado.</p>'}
function csv(nome,linhas){const c=v=>{v=typeof v==='number'?String(v).replace('.',','):String(v).replace(/^[=+\-@\t]/,"'$&");return '"'+v.replace(/"/g,'""')+'"'};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+linhas.map(l=>l.map(c).join(';')).join('\r\n')],{type:'text/csv'}));a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

const fM=$('#dM form').elements,fI=$('#dI form').elements,fL=$('#dL form').elements;
const erro=(d,t='')=>$(d+' .erro').textContent=t;
function movMuda(){const t=fM.tipo.value,i=D.itens.find(x=>x.id===fM.prod.value);$$('#dM [data-so]').forEach(e=>e.hidden=t==='entrada');fM.obra.required=t!=='entrada';$('#mPara').textContent=t==='saida'?'Quem retirou':'Quem devolveu';$('#mSal').textContent=i?`Tem ${nf(sal(i))} ${i.un} no estoque.`:''}
const A={
  cat(b){const c=b.dataset.c;catSel=catSel===c?'':c;pinta();$(`#figs [data-c="${c}"]`).focus({preventScroll:true});if(catSel)$("#eL").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})},
  mov(b){if(!ativos().length)return toast('Cadastre um item primeiro.');idMov=novoId();$('#dM form').reset();erro('#dM');
    fM.prod.innerHTML='<option value="">Escolha o item</option>'+CATS.map(c=>{const g=ativos().filter(i=>i.cat===c);return g.length?`<optgroup label="${esc(c)}">${g.map(i=>`<option value="${esc(i.id)}">${esc(i.nome)}</option>`).join('')}</optgroup>`:''}).join('');
    fM.tipo.value=b.dataset.t;fM.prod.value=b.dataset.id||'';fM.dia.value=hoje();movMuda();$('#dM').showModal();(b.dataset.id?fM.q:fM.prod).focus()},
  item(b){edit=b.dataset.id?item(b.dataset.id):null;$('#dI form').reset();erro('#dI');if(catSel)fI.cat.value=catSel;$('#dIT').textContent=edit?'Editar item':'Cadastrar item';$('#iQ span').textContent=edit?'Quantidade contada':'Quantidade hoje';$('#iT').hidden=!edit;A.idI=novoId();
    if(edit){fI.nome.value=edit.nome;fI.cat.value=edit.cat;fI.un.value=edit.un;fI.min.value=nf(edit.min);fI.q.value=nf(sal(edit))}$('#dI').showModal()},
  lote(){$('#dL form').reset();erro('#dL');$('#dL').showModal()},
  fecha(b){b.closest('dialog').close()},
  async tirar(){if(!confirm(`Tirar "${edit.nome}" da lista? O histórico continua guardado.`))return;await envia({acao:'tirarItem',id:edit.id});$('#dI').close();await carrega();toast('Item tirado da lista.')},
  async apagar(b){const m=D.movs.find(x=>x.id===b.dataset.id);if(!confirm(`Apagar este lançamento de ${item(m.item).nome}? O estoque volta ao que era.`))return;await envia({acao:'apagarMov',id:m.id});await carrega();toast('Lançamento apagado.')},
  async copiar(){const t='*Lista de compras da Masitech*\n'+compra().map(i=>`- ${i.nome}: tem ${nf(sal(i))} ${i.un}`).join('\n');try{await navigator.clipboard.writeText(t);toast('Lista copiada. É só colar no WhatsApp.')}catch{toast('Não deu para copiar neste navegador.')}},
  imprimir(){print()},hMais(){nH+=60;pHis()},
  async sair(){await api('entrar','DELETE');login()},
  csvH(){csv('historico-estoque.csv',[['Data','Tipo','Item','Categoria','Quantidade','Unidade','Obra','Quem retirou ou devolveu','Observação','Lançado por'],...D.movs.map(m=>{const i=item(m.item);return[dbr(m.dia),TIPO[m.tipo],i.nome,i.cat,m.delta,i.un,m.obra,m.para,m.obs,m.quem]})])},
  csvR(){const r=rel(),nm='relatorio-'+$('#rM').value+'.csv';r.g==='tudo'?csv(nm,[['Item','Unidade','Entrou','Saiu','Voltou','Ajuste','Tem hoje'],...r.l.map(x=>[x.i.nome,x.i.un,x.e,x.s,x.d,x.a,sal(x.i)])]):csv(nm,[[$('#rG').selectedOptions[0].text,'Item','Unidade','Saiu','Voltou','Gasto'],...r.l.flatMap(b=>b.v.map(x=>[b.k,x.i.nome,x.i.un,x.s,x.d,x.s-x.d]))])}};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;try{await A[b.dataset.a](b)}catch(x){toast(x.message)}});
function forma(id,fn){$(id+' form').addEventListener('submit',async e=>{e.preventDefault();const b=e.submitter||$(id+' button.p');erro(id);b.disabled=true;try{const t=await fn();$(id).close();await carrega();toast(t)}catch(x){erro(id,x.message)}finally{b.disabled=false}})}
forma('#dM',async()=>{const q=num(fM.q.value),t=fM.tipo.value;if(!(q>0))throw Error('Digite uma quantidade maior que zero.');
  await envia({acao:'mov',id:idMov,item:fM.prod.value,tipo:t,q,dia:fM.dia.value,obra:t==='entrada'?'':fM.obra.value.trim(),para:t==='entrada'?'':fM.para.value.trim(),obs:fM.obs.value.trim()});return TIPO[t]+' salva.'});
const repetido=(n,id)=>ativos().some(i=>i.id!==id&&sem(i.nome)===sem(n));
forma('#dI',async()=>{const nome=fI.nome.value.trim(),q=num(fI.q.value),min=num(fI.min.value),id=edit?edit.id:A.idI;if(isNaN(q)||isNaN(min))throw Error('Digite só números na quantidade e no aviso.');if(repetido(nome,id))throw Error('Já existe um item com esse nome.');
  await envia({acao:'item',id,nome,cat:fI.cat.value,un:fI.un.value,min,inicial:edit?0:q,dia:hoje()});
  if(edit&&q!==sal(edit))await envia({acao:'contagem',id:novoId(),item:id,q,dia:hoje()});return edit?'Item atualizado.':'Item cadastrado.'});
forma('#dL',async()=>{const v=new Set,l=fL.tx.value.split('\n').map(x=>x.trim()).filter(Boolean).map((x,k)=>{const p=x.split(/\t|;/).map(y=>y.trim()),q=num(p[1]||'0'),min=num(p[2]||'0');
    if(!p[0]||isNaN(q)||isNaN(min))throw Error(`Confira a linha ${k+1}: "${x}"`);if(repetido(p[0])||v.has(sem(p[0])))throw Error(`Item repetido na linha ${k+1}: ${p[0]}`);v.add(sem(p[0]));return{acao:'item',id:novoId(),nome:p[0],cat:fL.cat.value,un:fL.un.value,min,inicial:q,dia:hoje()}});
  if(!l.length)throw Error('Escreva pelo menos um item.');let n=0;try{for(const i of l){await envia(i);n++}}catch(x){fL.tx.value=fL.tx.value.split('\n').filter(y=>y.trim()).slice(n).join('\n');await carrega();throw Error(`${n} cadastrados. Os que faltam ficaram na caixa. ${x.message}`)}return l.length+(l.length>1?' itens cadastrados.':' item cadastrado.')});
$('#login form').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,b=f.querySelector('button');erro('#login');b.disabled=true;try{await api('entrar','POST',{nome:f.nome.value,senha:f.senha.value});f.senha.value='';await carrega()}catch(x){erro('#login',x.message)}finally{b.disabled=false}});
$('#dM form').addEventListener('change',movMuda);
$$('.lc').forEach(s=>s.innerHTML=CATS.map(c=>`<option>${c}</option>`).join(''));$$('.lu').forEach(s=>s.innerHTML=UNS.map(c=>`<option>${c}</option>`).join(''));
$$('#eB,#eS,#rM,#rG,#hB').forEach(e=>e.addEventListener('input',()=>{nH=60;pinta()}));
addEventListener('hashchange',()=>{pinta();scrollTo(0,0)});
setInterval(()=>{if(!document.hidden&&!$('#app').hidden&&!$('dialog[open]'))carrega().catch(()=>{})},20000);
carrega().catch(e=>{if($('#login').hidden)$('#carga').textContent=e.message});
