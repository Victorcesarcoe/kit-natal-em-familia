/* =====================================================================
   app.js: monta a página a partir de config.js e cuida do rastreamento.
   Não tem texto, preço nem imagem de nenhum produto. Em geral não precisa editar.
   ===================================================================== */
(function(){
'use strict';
var P = window.PRODUTO;
if(!P){ document.body.textContent = 'Erro: config.js não carregou.'; return; }
var A = P.ajustes || {}, M = P.marca || {}, C = P.comercial || {}, R = P.rastreamento || {};
var pend = [];

function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function brl(n){ return 'R$ ' + Number(n).toFixed(2).replace('.', ','); }
/* Dado que falta: entra na lista de pendências. Só aparece escrito na página em modo prévia; na versão final não mostra nada. */
function ph(label){ if(pend.indexOf(label) < 0) pend.push(label); return A.preview ? '<span class="ph">[' + esc(label) + ']</span>' : ''; }
/* Texto com marcações: {preco} {produto} {dias} {email} e **negrito** */
function tok(s){
  return esc(s)
    .replace(/\{preco\}/g, brl(C.preco))
    .replace(/\{produto\}/g, esc(M.produto))
    .replace(/\{dias\}/g, esc(C.garantiaDias))
    .replace(/\{email\}/g, function(){ return M.emailSuporte ? '<a href="mailto:' + esc(M.emailSuporte) + '">' + esc(M.emailSuporte) + '</a>' : ph('e-mail de suporte'); })
    .replace(/\{reembolso\}/g, function(){
      if(!C.reembolsoUrl) return ph('página de reembolso');
      var host = C.reembolsoUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      return '<a href="' + esc(C.reembolsoUrl) + '" rel="noopener">' + esc(host) + '</a>';
    })
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}
var OK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--cor-apoio)"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="var(--cor-botao)"/></svg>';
function buy(where, texto, block){ return '<a class="btn buy' + (block ? ' block' : '') + '" href="#comprar" data-where="' + where + '">' + tok(texto || C.textoBotao) + '</a>'; }
function lista(arr){ return (arr || []).map(function(i){ return '<li>' + tok(i) + '</li>'; }).join(''); }

var S = {
  hero: function(d){
    var im = d.imagens || {}, fan = '';
    function img(k, c){ return im[k] ? '<img class="' + c + '" src="' + esc(im[k].src) + '" alt="' + esc(im[k].alt) + '">' : ''; }
    if(im.esquerda || im.direita) fan = '<div class="fan" aria-label="Imagens do produto">' + img('esquerda','a') + img('direita','b') + img('centro','c') + '</div>';
    else if(im.centro) fan = '<div class="fan um">' + img('centro','c') + '</div>';
    return '<section class="hero" id="topo"><div class="wrap"><h1>' + tok(d.titulo) + '</h1><p class="sub">' + tok(d.subtitulo) + '</p>' +
      (d.apoio ? '<p class="apoio">' + tok(d.apoio) + '</p>' : '') +
      '<div class="cta">' + buy('topo') + '</div><p class="micro">' + tok(d.micro) + '</p>' + fan + '</div></section>';
  },
  entrega: function(d){
    return '<section class="entrega"><div class="wrap"><div class="in"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0l-4-4m4 4l4-4M5 18v2h14v-2" stroke="var(--cor-principal-d)" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><p>' + tok(d.texto) + '</p></div></div></section>';
  },
  destaques: function(d){
    return '<section class="destaques"><div class="wrap"><h2>' + tok(d.titulo) + '</h2>' + (d.texto ? '<p class="muted" style="margin-top:10px">' + tok(d.texto) + '</p>' : '') +
      '<div class="dgrid">' + d.itens.map(function(i){
        var minis = (i.minis || []).map(function(m){ return '<img loading="lazy" src="' + esc(m.img) + '" alt="' + esc(m.alt) + '">'; }).join('');
        return '<figure class="dest"><img loading="lazy" class="big" src="' + esc(i.img) + '" alt="' + esc(i.alt) + '">' +
          (minis ? '<div class="minis">' + minis + '</div>' : '') +
          '<figcaption><b>' + tok(i.titulo) + '</b><span>' + tok(i.texto) + '</span></figcaption></figure>';
      }).join('') + '</div>' + (d.botao ? '<div class="cta-c">' + buy('destaques') + '</div>' : '') + '</div></section>';
  },
  momento: function(d){ return '<section class="momento"><div class="wrap"><p class="quote">' + tok(d.citacao) + '</p><p>' + tok(d.texto) + '</p></div></section>'; },
  passos: function(d){
    return '<section class="passos"><div class="wrap"><h2>' + tok(d.titulo) + '</h2><ol class="steps">' +
      d.itens.map(function(i, n){ return '<li><span class="n">' + (n + 1) + '</span><div><b>' + tok(i.titulo) + '</b><span class="t">' + tok(i.texto) + '</span></div></li>'; }).join('') + '</ol></div></section>';
  },
  conteudo: function(d){
    var nums = (d.numeros || []).map(function(n){ return '<div><b>' + esc(n.valor) + '</b><span>' + tok(n.rotulo) + '</span></div>'; }).join('');
    var ex = d.extras ? '<div class="extras"><h3>' + tok(d.extras.titulo) + '</h3><ul>' + lista(d.extras.itens) + '</ul></div>' : '';
    return '<section class="conteudo" id="conteudo"><div class="wrap"><h2>' + tok(d.titulo) + '</h2>' + (nums ? '<div class="count">' + nums + '</div>' : '') +
      '<ul class="list">' + d.itens.map(function(i){ return '<li>' + OK + '<p>' + tok(i) + '</p></li>'; }).join('') + '</ul>' + ex + '</div></section>';
  },
  galeria: function(d){
    return '<section class="galeria" id="dentro"><div class="head"><h2>' + tok(d.titulo) + '</h2><p style="margin-top:10px">' + tok(d.texto) + '</p></div>' +
      '<div class="scroller" id="scroller" tabindex="0" aria-label="' + esc(d.titulo) + '">' +
      d.paginas.map(function(p){ return '<figure class="card"><img loading="lazy" src="' + esc(p.img) + '" alt="' + esc(p.alt) + '"><figcaption>' + tok(p.legenda) + '</figcaption></figure>'; }).join('') +
      '</div><div class="nav"><button type="button" id="prev" aria-label="Anterior">&#8249;</button><button type="button" id="next" aria-label="Próxima">&#8250;</button></div></section>';
  },
  publico: function(d){
    return '<section class="publico"><div class="wrap"><h2>' + tok(d.titulo) + '</h2><div class="cols">' +
      '<div class="box yes"><h3>' + tok(d.sim.titulo) + '</h3><ul>' + lista(d.sim.itens) + '</ul></div>' +
      '<div class="box no"><h3>' + tok(d.nao.titulo) + '</h3><ul>' + lista(d.nao.itens) + '</ul></div></div>' +
      (d.nota ? '<p class="muted" style="margin-top:16px">' + tok(d.nota) + '</p>' : '') + '</div></section>';
  },
  oferta: function(d){
    var bump = C.bump ? '<p class="pay">' + tok('No checkout você poderá incluir também **' + C.bump.nome + '**: ' + C.bump.texto + ', por ' + brl(C.bump.preco) + '. É opcional.') + '</p>' : '';
    return '<section class="oferta" id="oferta"><div class="wrap"><h2>' + tok(d.titulo) + '</h2><div class="price">' +
      '<div class="nome">' + tok(d.nome || M.produto) + '</div><div class="v"><small>R$</small> ' + C.preco.toFixed(2).replace('.', ',') + '</div>' +
      '<div class="u">' + tok(d.unidade) + '</div><ul>' + lista(d.itens) + '</ul>' + (d.aviso ? '<p class="timing">' + tok(d.aviso) + '</p>' : '') +
      (P.entrega ? '<p class="digital">' + tok(P.entrega.texto) + '</p>' : '') + buy('oferta', d.botao, true) + '</div>' + bump + (C.notaPagamento ? '<p class="pay" style="margin-top:8px">' + tok(C.notaPagamento) + '</p>' : '') + '</div></section>';
  },
  garantia: function(d){
    return '<section class="garantia"><div class="wrap"><div class="in"><div class="seal"><div><b>' + esc(C.garantiaDias) + '</b><span>dias</span></div></div>' +
      '<div><h3>' + tok(d.titulo) + '</h3><p style="margin-top:6px">' + tok(d.texto) + '</p></div></div></div></section>';
  },
  faq: function(d){
    return '<section class="faq" id="duvidas"><div class="wrap"><h2 style="margin-bottom:12px">' + tok(d.titulo) + '</h2>' +
      d.itens.map(function(i){ return '<details><summary>' + tok(i.p) + '</summary><p>' + tok(i.r) + '</p></details>'; }).join('') + '</div></section>';
  },
  fecho: function(d){
    return '<section class="fecho"><div class="wrap"><h2>' + tok(d.titulo) + '</h2><p>' + tok(d.texto) + '</p>' +
      (d.assinatura ? '<p class="assin">' + tok(d.assinatura) + '</p>' : '') + buy('fecho', d.botao) + '</div></section>';
  }
};

function topo(){
  return '<header class="top"><div class="bar"><div class="brand">' + STAR + esc(M.produto) + '</div><div class="tag">' + esc(M.etiquetaTopo || '') + '</div></div></header>';
}
/* Rodapé: mostra só o que estiver preenchido em config.js. Campo vazio não aparece (nada é inventado) e entra nas pendências. */
function rodape(){
  var id = [];
  if(M.empresa) id.push(esc(M.empresa)); else if(M.exigirIdentificacao !== false) pend.push('nome da empresa ou do responsável');
  if(M.documento) id.push(esc(M.documento)); else if(M.exigirIdentificacao !== false) pend.push('CNPJ ou CPF');
  var links = (M.links || []).map(function(l){
    if(l.url) return '<a href="' + esc(l.url) + '">' + esc(l.texto) + '</a>';
    pend.push(l.texto + ' (página)'); return '';
  }).join('');
  var suporte = '';
  if(M.emailSuporte) suporte = '<p>Suporte: <a href="mailto:' + esc(M.emailSuporte) + '">' + esc(M.emailSuporte) + '</a></p>'; else pend.push('e-mail de suporte');
  return '<footer class="foot"><div class="wrap"><p><b>' + esc(M.produto) + '</b>' + (id.length ? ' · ' + id.join(' · ') : '') + '</p>' + suporte +
    (links ? '<div class="l">' + links + '</div>' : '') + '<p>' + tok(M.aviso || '') + '</p></div></footer>';
}

/* ---- monta a página ---- */
var html = topo();
(P.secoes || []).forEach(function(nome){
  if(!S[nome]){ console.warn('Seção desconhecida em "secoes":', nome); return; }
  if(!P[nome]){ console.warn('Falta o bloco "' + nome + '" no config.js'); return; }
  html += S[nome](P[nome]);
});
html += rodape() + '<div class="sticky" id="sticky">' + buy('barra') + '</div><div id="aviso" role="status"></div>';
var app = document.getElementById('app');
app.innerHTML = html;

/* checklist de pendências */
if(!C.checkoutUrl) pend.push('link do checkout');
if(!R.pixelId) pend.push('ID do pixel');
if(A.preview){
  var fx = document.createElement('div'); fx.id = 'faixaPrevia';
  fx.innerHTML = 'Prévia para aprovação (preview: true em config.js).<small>Pendências: ' + (pend.length ? esc(pend.join(', ')) : 'nenhuma') + '</small>';
  document.body.insertBefore(fx, document.body.firstChild);
} else if(pend.length){ console.warn('Pendências antes de divulgar:', pend.join(', ')); }
if(M.produto && P.seo && P.seo.titulo) document.title = P.seo.titulo;

/* ---- em modo prévia, pede aos buscadores para não indexar a página ---- */
if(A.preview){ try{ var mr = document.createElement('meta'); mr.name = 'robots'; mr.content = 'noindex, nofollow'; document.head.appendChild(mr); }catch(e){} }

/* ---- pixel e eventos (só fora do modo prévia) ---- */
var pixelAtivo = !!(R.pixelId && !A.preview);
function track(nome, dados, custom){ try{ if(pixelAtivo && window.fbq) window.fbq(custom ? 'trackCustom' : 'track', nome, dados || {}); }catch(e){} }
if(pixelAtivo){
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', String(R.pixelId));
  window.fbq('track', 'PageView');
}
var dadosProduto = { content_name: M.produto, value: C.preco, currency: 'BRL' };

/* ---- botões de compra ---- */
function urlCheckout(){
  if(!C.checkoutUrl) return '';
  if(R.repassarParametros === false || !location.search) return C.checkoutUrl;
  try{
    var u = new URL(C.checkoutUrl), q = new URLSearchParams(location.search);
    q.forEach(function(v, k){ if(!u.searchParams.has(k)) u.searchParams.set(k, v); });
    return u.toString();
  }catch(e){ return C.checkoutUrl; }
}
var aviso = document.getElementById('aviso'), tt;
function say(msg){ aviso.textContent = msg; aviso.style.display = 'block'; clearTimeout(tt); tt = setTimeout(function(){ aviso.style.display = 'none'; }, 3500); }
/* Todos os botões .buy usam o mesmo C.checkoutUrl. O href já vai pronto (abrir em nova aba e toque longo funcionam). */
Array.prototype.forEach.call(document.querySelectorAll('.buy'), function(a){
  var u0 = urlCheckout(); if(u0) a.setAttribute('href', u0);
  a.addEventListener('click', function(ev){
    if(R.eventoCliqueComprar) track(R.eventoCliqueComprar, dadosProduto, true);
    var url = urlCheckout();
    if(url){ a.setAttribute('href', url); return; }
    ev.preventDefault();
    say(A.preview ? 'Prévia: o link do checkout entra aqui.' : 'Checkout ainda não configurado.');
    if(!A.preview) console.error('comercial.checkoutUrl está vazio em config.js');
  });
});

/* ---- observadores: ViewContent, barra fixa, galeria ---- */
if('IntersectionObserver' in window){
  var alvo = R.viewContentSecao && document.getElementById(R.viewContentSecao), visto = false;
  if(alvo) new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting && !visto){ visto = true; track('ViewContent', dadosProduto); } }); }, { threshold: .3 }).observe(alvo);
  var hero = document.getElementById('topo'), st = document.getElementById('sticky');
  if(hero) new IntersectionObserver(function(es){ es.forEach(function(e){ st.classList.toggle('on', !e.isIntersecting); }); }, { threshold: 0 }).observe(hero);
}
var sc = document.getElementById('scroller');
if(sc){
  var passo = function(d){ var c = sc.querySelector('.card'); if(c) sc.scrollBy({ left: d * (c.getBoundingClientRect().width + 14), behavior: 'smooth' }); };
  document.getElementById('prev').addEventListener('click', function(){ passo(-1); });
  document.getElementById('next').addEventListener('click', function(){ passo(1); });
  sc.addEventListener('keydown', function(e){ if(e.key === 'ArrowRight'){ passo(1); e.preventDefault(); } if(e.key === 'ArrowLeft'){ passo(-1); e.preventDefault(); } });
}
})();
