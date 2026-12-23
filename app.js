/* conversões: Meta Pixel + dataLayer (GTM) */
function erfTrack(ev,origem){try{if(window.fbq)fbq('track',ev,{content_name:origem});(window.dataLayer=window.dataLayer||[]).push({event:ev==='Lead'?'formulario_whatsapp':'clique_whatsapp',origem:origem,pagina:location.pathname})}catch(x){}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(a)erfTrack('Contact','link_whatsapp')},true);

(function(){
var WA="5553999357349";
function wa(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m)}
function $(i){return document.getElementById(i)}
/* Diagnóstico */
var wiz=$('wiz');
if(wiz){
 function val(n){var e=wiz.querySelector('input[name='+n+']:checked');return e?e.value:''}
 function labelOf(n){var e=wiz.querySelector('input[name='+n+']:checked');return e?wiz.querySelector('label[for='+e.id+']').textContent:''}
 function calc(){
  var uso=val('uso'),area=val('area'),pav=val('pav'),pub=val('pub'),pts=0;
  if(uso==='pub'||uso==='evt')pts+=2; if(uso==='ind'||uso==='res')pts+=1;
  if(area==='m')pts+=1; if(area==='g')pts+=2; if(pav==='2')pts+=1; if(pav==='3')pts+=2; if(pub==='a')pts+=2;
  var t,h,list;
  if(pts<=1){t='Provável: licenciamento simplificado';h='CLCB ou PSPCI';list=['Extintores e sinalização em dia','Iluminação de emergência, se exigida','Licenciamento digital, sem projeto completo']}
  else if(pts<=4){t='Pode ser simplificado ou completo';h='PSPCI ou PPCI';list=['Classificação exata na vistoria','Extintores, sinalização, iluminação e saídas','Possível necessidade de alarme']}
  else{t='Provável: PPCI completo';h='PPCI com projeto técnico';list=['Projeto com ART e análise do Corpo de Bombeiros','Saídas de emergência, alarme e iluminação','Hidrantes, brigada ou plano de emergência, conforme a classificação']}
  var msg='Olá! Fiz o diagnóstico no site: '+labelOf('uso')+', '+labelOf('area')+', '+labelOf('pav')+' andar(es), público: '+labelOf('pub')+'. Resultado: '+h+'. Quero uma vistoria.';
  $('res').innerHTML='<span class="tag">Indicação preliminar</span><h3>'+h+'</h3><p><b>'+t+'</b></p><ul>'+list.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><p><a class="btn" href="'+wa(msg)+'">Confirmar com o engenheiro</a></p><p class="fine">Não substitui a visita técnica. O enquadramento depende de área, ocupação, altura e risco.</p>';
 }
 wiz.addEventListener('change',calc);calc();
}
/* Planta */
var H=[
 {n:'Saída de emergência',x:600,y:290,r:'RTCBMRS 11',t:'Rotas e portas livres, abrindo no sentido da fuga, com largura e distância conforme a resolução técnica.',e:'Porta trancada ou obstruída por estoque.'},
 {n:'Extintores',x:110,y:320,r:'RTCBMRS 14',t:'Tipo, capacidade e posição conforme o projeto, com carga e inspeção em dia e sinalização acima.',e:'Altura errada, validade vencida ou equipamento escondido.'},
 {n:'Sinalização',x:480,y:325,r:'RTCBMRS 12',t:'Placas de saída, orientação e equipamentos, visíveis de qualquer ponto da rota de fuga.',e:'Placas apagadas, fora de padrão ou faltando em curvas da rota.'},
 {n:'Iluminação de emergência',x:220,y:140,r:'Conforme o PPCI',t:'Acende quando falta energia e mantém a rota visível pelo tempo de autonomia exigido.',e:'Bateria descarregada por falta de teste periódico.'},
 {n:'Alarme e detecção',x:500,y:135,r:'Quando exigido',t:'Acionadores manuais, avisadores sonoros e, conforme o risco, detecção automática com central.',e:'Central desligada ou acionadores obstruídos.'},
 {n:'Hidrantes e mangotinhos',x:100,y:170,r:'Edificações maiores',t:'Rede, reservatório e mangueiras dimensionados no projeto, com testes e manutenção.',e:'Mangueira vencida e registro sem acesso.'}];
var g=$('hots');
if(g){
 var ns='http://www.w3.org/2000/svg';
 H.forEach(function(h,i){
  var a=document.createElementNS(ns,'g');a.setAttribute('class','hot');a.setAttribute('tabindex','0');a.setAttribute('role','button');a.setAttribute('aria-label',h.n);
  a.innerHTML='<circle class="hit" cx="'+h.x+'" cy="'+h.y+'" r="30"/><circle class="c" cx="'+h.x+'" cy="'+h.y+'" r="17"/><text x="'+h.x+'" y="'+(h.y+5)+'" text-anchor="middle">'+(i+1)+'</text>';
  function on(){[].forEach.call(g.children,function(c){c.classList.remove('on')});a.classList.add('on');
   $('info').innerHTML='<div class="ref">'+h.r+'</div><h3>'+(i+1)+'. '+h.n+'</h3><p>'+h.t+'</p><div class="erro"><b>Ponto de atenção:</b> '+h.e+'</div><p style="margin-top:14px"><a class="btn" href="'+wa('Olá! Quero conferir '+h.n.toLowerCase()+' no meu imóvel.')+'">Conferir no meu imóvel</a></p>'}
  a.addEventListener('click',on);a.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();on()}});
  g.appendChild(a);if(i===0)on();
 });
}
/* Mapa (esquemático, fora de escala) */
var C=[
 {n:'Pelotas',dx:0,dy:0,s:'ppci-pelotas',t:'Sede, Av. Imperador Dom Pedro\u00a0I.'},
 {n:'Capão do Leão',dx:-14,dy:0,s:'ppci-capao-do-leao'},{n:'Arroio do Padre',dx:-8,dy:-12,s:'ppci-arroio-do-padre'},
 {n:'Morro Redondo',dx:-27,dy:20,s:'ppci-morro-redondo'},{n:'Cerrito',dx:-30,dy:-8,s:'ppci-cerrito'},{n:'Pedro Osório',dx:-48,dy:-12,s:'ppci-pedro-osorio'},
 {n:'Turuçu',dx:15,dy:39,s:'ppci-turucu'},{n:'Rio Grande',dx:23,dy:-28,s:'ppci-rio-grande'},
 {n:'Canguçu',dx:-32,dy:41,s:'ppci-cangucu'},{n:'São Lourenço do Sul',dx:35,dy:45,s:'ppci-sao-lourenco-do-sul'}];
var mp=$('map');
if(mp){
 var W=640,Hh=460,cx=330,cy=250,k=4.3,ns2='http://www.w3.org/2000/svg',h='<svg viewBox="0 0 '+W+' '+Hh+'" role="group" aria-label="Mapa esquemático de atendimento">';
 [20,40,60].forEach(function(r){h+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*k)+'" fill="none" stroke="#6b6b6b" stroke-dasharray="5 6"/><text x="'+(cx+r*k*0.72)+'" y="'+(cy-r*k*0.72)+'" fill="#d4bc86" font-size="12" font-family="Barlow,sans-serif">~'+r+' km</text>'});
 C.forEach(function(c,i){var x=cx+c.dx*k,y=cy-c.dy*k;h+='<g class="city" tabindex="0" role="button" data-i="'+i+'" aria-label="'+c.n+'"><circle class="hit" cx="'+x+'" cy="'+y+'" r="22"/><circle cx="'+x+'" cy="'+y+'" r="'+(i?9:13)+'"/>'+(i==0?'<text x="'+x+'" y="'+(y-22)+'" text-anchor="middle">':(c.s=='ppci-capao-do-leao'||c.s=='ppci-sao-lourenco-do-sul')?'<text x="'+(x-14)+'" y="'+(y+4)+'" text-anchor="end">':'<text x="'+(x+14)+'" y="'+(y+4)+'">')+c.n+'</text></g>'});
 mp.innerHTML=h+'</svg>';
 function show(i){var c=C[i];[].forEach.call(mp.querySelectorAll('.city'),function(e){e.classList.toggle('on',+e.dataset.i===i)});
  $('cinfo').innerHTML='<h3>'+c.n+'</h3><p>'+(c.t||'Atendimento com visita técnica no local, mediante agendamento.')+'</p><p><a class="btn" href="'+c.s+'.html">Ver atendimento em '+c.n+'</a></p><p class="fine" style="font-size:.85rem;color:#566675">Posições e distâncias são aproximadas e servem só de referência.</p>'}
 [].forEach.call(mp.querySelectorAll('.city'),function(e){e.addEventListener('click',function(){show(+e.dataset.i)});e.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();show(+e.dataset.i)}})});
 show(0);
}
/* Checklist */
var items=['Extintores dentro da validade e no lugar indicado','Sinalização de saída e orientação visível','Iluminação de emergência testada','Rotas de fuga e portas de saída desobstruídas','Alvará dos bombeiros (APPCI) dentro do prazo','Cópia do PPCI aprovado disponível','Alarme ou acionadores funcionando, se existirem','Hidrantes e mangueiras revisados, com ART de manutenção válida, se existirem','Certificado de brigada de incêndio em dia (equipe treinada para usar os extintores)'];
var ck=$('chk');
if(ck){
 var DK='Não sei quais documentos eu preciso';
 ck.innerHTML=items.map(function(t,i){return '<li><label><input type="checkbox" id="k'+i+'"><span>'+t+'</span></label></li>'}).join('')+'<li class="dk-opt"><label><input type="checkbox" id="kdk"><span>'+DK+'</span></label></li>';
 function upd(){
  var n=0,miss=[],ok=[];items.forEach(function(t,i){if($('k'+i).checked){n++;ok.push(t)}else miss.push(t)});
  var dk=$('kdk').checked,p=Math.round(n/items.length*100);$('bar').style.width=p+'%';
  var msg;
  if(dk){
   msg='Sem problema: o primeiro passo é descobrir o que o seu imóvel exige. <a href="#diagnostico">Faça o diagnóstico rápido</a> ou envie sua lista ao Roger pelo WhatsApp.';
  }else if(n===items.length){msg='Tudo em ordem. Mesmo assim, uma visita técnica confirma.'}
  else{msg='Faltam '+miss.length+' itens, e é aí que a ERF entra. Envie sua lista ao Roger e vamos organizar isso com você.'}
  $('cres').innerHTML='<b>'+n+' de '+items.length+'</b> itens em ordem. '+msg;
  var btn=$('cwa');
  if(btn){
   if(n>0||dk){
    var L=['Olá! Fiz o checklist de segurança contra incêndio no site da ERF.',''];
    if(ok.length){L.push('✅ Em ordem ('+ok.length+'):');ok.forEach(function(t){L.push('- '+t)});L.push('')}
    if(miss.length&&!dk){L.push('❌ Falta resolver ('+miss.length+'):');miss.forEach(function(t){L.push('- '+t)});L.push('')}
    if(dk)L.push('❓ Não sei quais documentos eu preciso.','');
    L.push(dk?'Pode me orientar sobre o que o meu imóvel precisa?':'Pode me ajudar a deixar tudo em dia?');
    btn.href=wa(L.join('\n'));btn.hidden=false;
   }else{btn.hidden=true}
  }}
 ck.addEventListener('change',upd);upd();
}
/* Formulário */
var f=$('f');
if(f)f.addEventListener('submit',function(e){e.preventDefault();
 var m='Olá! Sou '+$('n').value+'. Preciso de: '+$('s').value+'. Local: '+$('c').value+'. Imóvel: '+$('a').value+'.';
 var u=wa(m);$('out').innerHTML='Mensagem pronta. <a href="'+u+'">Abrir no WhatsApp</a>';erfTrack('Lead','formulario_whatsapp');try{window.location.href=u}catch(x){}});
})();

(function(){var WA='5553999357349';var b=document.getElementById('wab'),c=document.getElementById('chat');if(!b||!c)return;
b.addEventListener('click',function(){var o=c.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.getElementById('cf').addEventListener('submit',function(e){e.preventDefault();
var m='Olá! Sou '+document.getElementById('cn').value+'. Preciso de: '+document.getElementById('cm').value+'.';
var u='https://wa.me/'+WA+'?text='+encodeURIComponent(m);erfTrack('Lead','formulario_whatsapp');try{window.location.href=u}catch(x){}});})();

(function(){var v=document.querySelector('.bgv'),h=document.getElementById('hero');if(!v||!h)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,cn=navigator.connection||{};
if(rm||cn.saveData||/(^|-)2g$/.test(cn.effectiveType||''))return;
function go(){var s=v.querySelector('source');if(!s||!s.dataset.src)return;s.src=s.dataset.src;v.addEventListener('playing',function(){h.classList.add('hasv')});v.load();v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){['touchstart','scroll','click'].forEach(function(e){addEventListener(e,function r(){removeEventListener(e,r);v.play&&v.play().catch(function(){})},{passive:true,once:true})})})}
function idle(){(window.requestIdleCallback||function(f){setTimeout(f,300)})(go,{timeout:2500})}
if(document.readyState==='complete')idle();else window.addEventListener('load',idle);
var ticking=false;window.addEventListener('scroll',function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){var y=window.scrollY;if(y<900)v.style.setProperty('--py',Math.round(y*.14)+'px');ticking=false})},{passive:true});})();

/*rv*/(function(){var r=document.querySelector('.rv');if(!r)return;var t=r.querySelector('.rv-track'),p=r.querySelector('.rv-p'),n=r.querySelector('.rv-n'),paused=false;
function step(d){var c=t.querySelector('.rv-card'),w=c.getBoundingClientRect().width+18;if(d>0&&t.scrollLeft+t.clientWidth>=t.scrollWidth-4){t.scrollTo({left:0});return}if(d<0&&t.scrollLeft<=4){t.scrollTo({left:t.scrollWidth});return}t.scrollBy({left:d*w})}
p.addEventListener('click',function(){step(-1)});n.addEventListener('click',function(){step(1)});
r.addEventListener('mouseenter',function(){paused=true});r.addEventListener('mouseleave',function(){paused=false});r.addEventListener('focusin',function(){paused=true});r.addEventListener('touchstart',function(){paused=true},{passive:true});
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var cs=[].slice.call(t.querySelectorAll('.rv-card')),b=document.createElement('div');b.className='rv-belt';cs.forEach(function(c){b.appendChild(c)});
cs.forEach(function(c){var k=c.cloneNode(true);k.setAttribute('aria-hidden','true');[].forEach.call(k.querySelectorAll('a,button'),function(x){x.tabIndex=-1});b.appendChild(k)});
t.appendChild(b);r.classList.add('mq');var w=Math.min(340,innerWidth*.82)+18;b.style.setProperty('--rvd',Math.round(cs.length*w/45)+'s')}})();

/*v4*/(function(){var d=document,r=d.documentElement;r.classList.add('js');
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var hd=d.querySelector('header.top');function sc(){hd&&hd.classList.toggle('sc',window.scrollY>30)}sc();window.addEventListener('scroll',sc,{passive:true});
var mob=d.querySelector('details.mob');
if(mob){[].forEach.call(mob.querySelectorAll('a'),function(l){l.addEventListener('click',function(){mob.removeAttribute('open')})});
 d.addEventListener('keydown',function(e){if(e.key==='Escape')mob.removeAttribute('open')});
 window.addEventListener('resize',function(){if(window.innerWidth>1100)mob.removeAttribute('open')})}
if(red||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.06});
[].forEach.call(d.querySelectorAll('main section:not(.hero) .head,main .cards>*,.why>div,.steps>li,.collage .tile,.tool>*,.sys>*,.about>*,.answer,.tbl,.refs li,.check li'),function(el){
 if(el.getBoundingClientRect().top>window.innerHeight*.9){el.classList.add('rvl');io.observe(el)}});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var n=+e.target.getAttribute('data-count'),t0=null;
 function st(t){if(!t0)t0=t;var p=Math.min((t-t0)/900,1);e.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)})},{threshold:.6});
[].forEach.call(d.querySelectorAll('[data-count]'),function(el){if(el.getBoundingClientRect().top>window.innerHeight*.9)co.observe(el)});
})();

/*v5*/(function(){var d=document,pg=d.getElementById('prog');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(pg&&!rm){var t=false;function u(){var m=d.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(m>0?Math.min(scrollY/m,1):0)+')';t=false}
 addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(u)}},{passive:true});u()}
if(matchMedia('(hover:hover)').matches){[].forEach.call(d.querySelectorAll('.c4,.card,.rv-card'),function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})})}
})();
