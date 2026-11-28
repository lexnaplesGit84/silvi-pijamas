import { fontFaces, tokens, logo, logoCss, money, esc } from './shared.mjs';

export function renderSite(data) {
  const { store, sections, products } = data;
  const heroImgs = ['jingle-bell-pink', 'nieve-rosa', 'champagne-elegante-mujer'];

  const card = (p) => `
  <article class="card" data-id="${p.id}" data-gender="${p.gender}" data-section="${p.section}" data-name="${esc(p.name.toLowerCase())}">
    <button class="card-media" data-open="${p.id}" aria-label="Ver ${esc(p.name)}">
      <img class="m1" src="img/${p.id}-0.jpg" alt="${esc(p.name)}" loading="lazy">
      <img class="m2" src="img/${p.id}-1.jpg" alt="" loading="lazy">
      ${p.pair ? '<span class="badge">💞 Para parejas</span>' : ''}
      ${p.gender === 'hombre' ? '<span class="badge badge-men">Él</span>' : ''}
    </button>
    <div class="card-body">
      <h3>${esc(p.name)}</h3>
      <p class="card-color">${esc(p.color)}</p>
      <div class="card-foot">
        <span class="price">${money(p.price)}</span>
        <button class="btn-add" data-open="${p.id}">Elegir talla</button>
      </div>
    </div>
  </article>`;

  const sectionHtml = sections.map((s) => {
    const items = products.filter((p) => p.section === s.id);
    return `
    <section class="group" data-group="${s.id}">
      <div class="group-head"><h2>${esc(s.title)}</h2><p>${esc(s.subtitle)}</p></div>
      <div class="grid">${items.map(card).join('')}</div>
    </section>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Silvi · Pijamas Navideñas | Tienda by Silvia Caicedo</title>
<meta name="description" content="Pre-venta de pijamas navideñas de satén para mujer, hombre y parejas. Envíos en Guayaquil y a todo Ecuador. Pedidos por WhatsApp.">
<meta property="og:title" content="Silvi · Colección Navideña – Pre-venta">
<meta property="og:description" content="${esc(store.preventa)}. Pide por WhatsApp.">
<meta property="og:image" content="img/og.jpg">
<meta name="theme-color" content="#fbe7ec">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎀</text></svg>">
<style>
${fontFaces('fonts/')}
${tokens}
${logoCss}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Poppins',system-ui,sans-serif;color:var(--ink);background:var(--cream);-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}

.topbar{background:var(--wine);color:#fff;text-align:center;font-size:13px;padding:9px 12px;letter-spacing:.3px}
.topbar b{font-weight:600}
header{position:sticky;top:0;z-index:30;background:rgba(255,250,247,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;justify-content:space-between;height:78px}
.nav .logo{--s:.72}
.nav-links{display:flex;gap:26px;font-size:14px;font-weight:500}
.nav-links a{color:var(--ink);text-decoration:none;white-space:nowrap;cursor:pointer}
.nav-links a:hover{color:var(--wine)}
.cart-btn{display:flex;align-items:center;gap:8px;background:var(--teal);color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;font-weight:500}
.cart-count{background:#fff;color:var(--teal);border-radius:999px;min-width:22px;height:22px;display:grid;place-items:center;font-size:12px;font-weight:700}

.hero{background:radial-gradient(1200px 500px at 80% 0%,#fff 0%,transparent 60%),linear-gradient(160deg,var(--blush) 0%,var(--blush-2) 100%);overflow:hidden;position:relative}
.hero .wrap{display:grid;grid-template-columns:1.05fr 1fr;gap:40px;align-items:center;padding-top:56px;padding-bottom:64px}
.kicker{display:inline-block;font-size:12px;letter-spacing:2.5px;text-transform:uppercase;color:var(--wine);font-weight:600;margin-bottom:12px}
.hero h1{font-family:'Playfair Display',serif;font-weight:400;font-size:44px;color:var(--wine-dark);line-height:1}
.hero h1 .script{display:block;font-family:'Great Vibes',cursive;font-size:96px;color:var(--wine);line-height:1.05;margin:4px 0 6px}
.ribbon{display:inline-block;background:linear-gradient(180deg,#e58aa3,#c95576);color:#fff;font-family:'Playfair Display',serif;font-style:italic;font-size:30px;padding:6px 34px;border-radius:6px;box-shadow:0 8px 20px -10px rgba(156,31,63,.6);position:relative}
.hero p.lead{margin:22px 0 26px;font-size:16px;color:#6b5158;max-width:460px;line-height:1.6}
.hero-ctas{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 24px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn-primary{background:var(--wine);color:#fff}
.btn-ghost{background:#fff;color:var(--wine);border:1.5px solid var(--rose)}
.date-pill{margin-top:26px;display:inline-flex;align-items:center;gap:12px;background:#fff;border:1.5px dashed var(--rose);border-radius:16px;padding:12px 18px;font-size:14px}
.date-pill strong{color:var(--wine);font-size:17px;display:block}
.hero-art{position:relative;height:500px}
.hero-art img{position:absolute;object-fit:cover;border-radius:22px;box-shadow:0 24px 50px -24px rgba(110,17,41,.45);border:6px solid #fff}
.hero-art .h1{width:58%;height:78%;left:21%;top:4%;z-index:2}
.hero-art .h2{width:42%;height:58%;left:0;top:30%;transform:rotate(-5deg)}
.hero-art .h3{width:42%;height:58%;right:0;top:26%;transform:rotate(5deg)}
.bow{position:absolute;z-index:3;left:50%;bottom:4%;transform:translateX(-50%);font-size:56px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.15))}

.tools{position:sticky;top:78px;z-index:20;background:var(--cream);padding:18px 0 14px;border-bottom:1px solid var(--line)}
.tools .wrap{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{padding:9px 18px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font-size:14px;font-weight:500}
.chip.on{background:var(--wine);border-color:var(--wine);color:#fff}
.search{flex:0 1 280px;display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid var(--line);border-radius:999px;padding:9px 16px}
.search input{border:0;outline:0;font:inherit;font-size:14px;width:100%;background:none}

.group{padding:42px 0 8px}
.group-head{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin-bottom:20px}
.group-head h2{font-family:'Playfair Display',serif;font-size:30px;color:var(--wine-dark);font-weight:700}
.group-head p{color:var(--muted);font-size:14px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.card{background:#fff;border-radius:20px;overflow:hidden;border:1px solid var(--line);transition:box-shadow .2s, transform .2s}
.card:hover{box-shadow:0 18px 40px -22px rgba(110,17,41,.35);transform:translateY(-3px)}
.card-media{position:relative;display:block;width:100%;aspect-ratio:4/5;overflow:hidden;background:var(--blush)}
.card-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;transition:opacity .4s, transform .6s}
.card-media .m2{opacity:0}
.card:hover .m2{opacity:1}
.card:hover .m1{transform:scale(1.04)}
.badge{position:absolute;left:12px;top:12px;background:rgba(255,255,255,.92);color:var(--wine);font-size:11px;font-weight:600;padding:5px 10px;border-radius:999px}
.badge-men{left:auto;right:12px;background:var(--teal);color:#fff}
.card-body{padding:14px 16px 16px}
.card-body h3{font-family:'Playfair Display',serif;font-size:18px;line-height:1.2;color:var(--ink)}
.card-color{font-size:12.5px;color:var(--muted);margin-top:4px}
.card-foot{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
.price{font-size:20px;font-weight:700;color:var(--wine)}
.btn-add{background:var(--blush);color:var(--wine);padding:8px 14px;border-radius:999px;font-size:13px;font-weight:600}
.btn-add:hover{background:var(--wine);color:#fff}
.empty{display:none;text-align:center;color:var(--muted);padding:40px}

.info{padding:70px 0;background:linear-gradient(180deg,var(--cream),var(--blush))}
.info h2{font-family:'Playfair Display',serif;text-align:center;font-size:34px;color:var(--wine-dark);margin-bottom:6px}
.info .sub{text-align:center;color:var(--muted);margin-bottom:34px}
.info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.info-card{background:#fff;border:2px solid var(--rose);border-radius:24px;padding:26px}
.info-card h3{color:var(--wine);font-size:17px;margin-bottom:12px;display:flex;gap:8px;align-items:center}
.info-card li{list-style:none;font-size:14px;line-height:1.55;padding-left:22px;position:relative;margin-bottom:9px;color:#5c454c}
.info-card li::before{content:'♥';position:absolute;left:0;color:var(--rose-deep)}
.pdf-cta{margin-top:34px;text-align:center}

footer{background:var(--wine-dark);color:#f7dbe3;padding:40px 0 30px;text-align:center;font-size:14px}
footer .logo{--s:.8;margin-bottom:14px}
footer .logo-word,footer .logo-tag{color:#fff}
footer a{color:#fff}
.small{font-size:12px;opacity:.7;margin-top:14px}

/* modal */
.overlay{position:fixed;inset:0;background:rgba(59,42,48,.55);z-index:50;display:none;align-items:center;justify-content:center;padding:16px}
.overlay.show{display:flex}
.modal{background:#fff;border-radius:24px;max-width:860px;width:100%;max-height:92vh;overflow:auto;display:grid;grid-template-columns:1fr 1fr;position:relative}
.modal-gal{background:var(--blush);position:relative}
.modal-gal img{width:100%;height:100%;object-fit:cover;aspect-ratio:4/5}
.thumbs{position:absolute;left:12px;bottom:12px;display:flex;gap:8px}
.thumbs button{width:54px;height:66px;border-radius:10px;overflow:hidden;border:2px solid #fff;opacity:.75}
.thumbs button.on{opacity:1;border-color:var(--wine)}
.thumbs img{width:100%;height:100%;object-fit:cover}
.modal-body{padding:30px 28px}
.modal-body .kick{font-size:11px;letter-spacing:2px;color:var(--rose-deep);font-weight:600;text-transform:uppercase}
.modal-body h3{font-family:'Playfair Display',serif;font-size:30px;line-height:1.1;margin:6px 0 4px;color:var(--wine-dark)}
.modal-body .price{font-size:26px}
.modal-body .desc{color:#6b5158;font-size:14.5px;line-height:1.6;margin:14px 0}
.lbl{font-size:12px;font-weight:600;letter-spacing:1px;margin:16px 0 8px;text-transform:uppercase}
.sizes{display:flex;gap:8px}
.size{width:48px;height:44px;border-radius:12px;border:1.5px solid var(--line);font-weight:600}
.size.on{background:var(--wine);color:#fff;border-color:var(--wine)}
.qty{display:inline-flex;align-items:center;border:1.5px solid var(--line);border-radius:999px}
.qty button{width:40px;height:40px;font-size:18px}
.qty span{min-width:28px;text-align:center;font-weight:600}
.add-row{display:flex;gap:12px;align-items:center;margin-top:20px}
.add-row .btn{flex:1;justify-content:center}
.pair-link{display:block;margin-top:16px;font-size:13.5px;color:var(--teal);text-decoration:underline;text-align:left}
.close{position:absolute;right:14px;top:12px;width:38px;height:38px;border-radius:50%;background:#fff;font-size:20px;z-index:2;box-shadow:0 2px 8px rgba(0,0,0,.12)}
.warn{color:var(--wine);font-size:13px;margin-top:8px;min-height:18px}

/* cart drawer */
.drawer{position:fixed;top:0;right:0;height:100%;height:100dvh;width:min(440px,100%);background:#fff;z-index:60;transform:translateX(100%);transition:transform .3s;display:flex;flex-direction:column;box-shadow:-20px 0 50px -20px rgba(0,0,0,.3)}
.drawer-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.drawer-foot{padding:14px 22px 18px;border-top:1px solid var(--line);background:#fff;box-shadow:0 -8px 20px -14px rgba(0,0,0,.25)}
.sum{display:flex;justify-content:space-between;font-size:14px;margin:3px 0;color:#6b5158}
.sum.disc{color:#1a7f4b;font-weight:600}
.qbtn{width:28px;height:28px;border-radius:50%;border:1.5px solid var(--line);font-weight:700;line-height:1}
.ci-qty{display:inline-flex;align-items:center;gap:8px;margin-top:6px}
.ci .old{text-decoration:line-through;color:var(--muted);font-weight:400;font-size:12px;display:block;text-align:right}
.ci .tag-desc{display:inline-block;background:#e7f6ee;color:#1a7f4b;font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px;margin-top:4px}
.bank-box{margin-top:12px;background:#fff;border:1.5px dashed var(--rose);border-radius:14px;padding:12px 14px;font-size:12.5px;line-height:1.5}
.bank-box b{color:var(--wine)}
.bank-box .bk{padding:6px 0;border-bottom:1px dashed var(--line)}
.bank-box .bk:last-child{border-bottom:0}
.copy{font-size:11px;color:var(--teal);text-decoration:underline;margin-left:6px}
.tiers{margin-top:14px;background:var(--blush);border-radius:14px;padding:10px 14px;font-size:13px}
.tiers b{color:var(--wine)}
.tiers table{width:100%;border-collapse:collapse;margin-top:6px}
.tiers td{padding:3px 0}
.tiers td:last-child{text-align:right;font-weight:600}
.tier-note{font-size:12px;color:#1a7f4b;font-weight:600;margin-top:6px}
.banks{margin-top:40px}
.banks h3{font-family:'Playfair Display',serif;text-align:center;font-size:26px;color:var(--wine-dark);margin-bottom:18px}
.bank-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.bank-card{background:#fff;border-radius:20px;padding:20px 22px;border:1px solid var(--line);box-shadow:0 10px 30px -22px rgba(110,17,41,.5)}
.bank-card h4{font-size:16px;color:var(--teal);margin-bottom:10px}
.bank-card li{list-style:none;font-size:13.5px;line-height:1.6;padding-left:20px;position:relative;color:#5c454c;word-break:break-word}
.bank-card li::before{content:'•';position:absolute;left:4px;color:var(--rose-deep);font-weight:700}
.qty-strip{background:#fff;border:1.5px solid var(--rose);border-radius:16px;padding:12px 18px;margin-top:22px;font-size:14px;text-align:center;color:#5c454c}
.qty-strip b{color:var(--wine)}
main#catalogo{scroll-margin-top:170px}
#info{scroll-margin-top:80px}
.drawer.show{transform:none}
.drawer-head{display:flex;justify-content:space-between;align-items:center;padding:20px 22px;border-bottom:1px solid var(--line)}
.drawer-head h3{font-family:'Playfair Display',serif;font-size:24px;color:var(--wine-dark)}
.drawer-items{padding:8px 22px}
.ci{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px dashed var(--line)}
.ci img{width:64px;height:78px;object-fit:cover;border-radius:10px}
.ci h4{font-size:14px;font-weight:600}
.ci small{color:var(--muted)}
.ci .rm{color:var(--muted);font-size:12px;text-decoration:underline}
.drawer-form{padding:6px 22px 18px;border-top:1px solid var(--line);background:var(--cream)}
.drawer-form label{display:block;font-size:12px;font-weight:600;margin:10px 0 5px}
.drawer-form input,.drawer-form select,.drawer-form textarea{width:100%;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:14px;background:#fff}
.total{display:flex;justify-content:space-between;font-weight:700;font-size:18px;margin:14px 0 4px}
.total span:last-child{color:var(--wine)}
.note{font-size:12px;color:var(--muted);margin-bottom:12px}
.btn-wa{width:100%;justify-content:center;background:#1fa855;color:#fff}
.backdrop{position:fixed;inset:0;background:rgba(59,42,48,.4);z-index:55;display:none}
.backdrop.show{display:block}
.toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(120px);background:var(--teal);color:#fff;padding:12px 20px;border-radius:999px;font-size:14px;z-index:70;transition:transform .3s}
.toast.show{transform:translateX(-50%) translateY(0)}
.fab{position:fixed;right:20px;bottom:20px;z-index:40;width:58px;height:58px;border-radius:50%;background:#1fa855;color:#fff;display:grid;place-items:center;font-size:28px;box-shadow:0 10px 24px -8px rgba(0,0,0,.4);text-decoration:none}

@media (max-width:960px){
  .grid{grid-template-columns:repeat(3,1fr)}
  .hero .wrap{grid-template-columns:1fr;text-align:center}
  .hero p.lead{margin-left:auto;margin-right:auto}
  .hero-ctas{justify-content:center}
  .hero-art{height:400px;max-width:520px;margin:0 auto;width:100%}
  .info-grid{grid-template-columns:1fr}
  .nav{flex-wrap:wrap;height:auto;padding:10px 20px 0}
  .nav-links{order:3;width:100%;overflow-x:auto;gap:18px;padding:10px 0 12px;font-size:13.5px}
  .bank-grid{grid-template-columns:1fr}
  main#catalogo{scroll-margin-top:150px}
}
@media (max-width:640px){
  .grid{grid-template-columns:repeat(2,1fr);gap:12px}
  .hero h1{font-size:32px}.hero h1 .script{font-size:68px}
  .ribbon{font-size:24px}
  .hero-art{height:330px}
  .card-body{padding:10px 12px 12px}.card-body h3{font-size:15px}
  .price{font-size:17px}.btn-add{padding:7px 10px;font-size:12px}
  .modal{grid-template-columns:1fr}
  .tools{position:static;padding:14px 0 10px}
  header{position:sticky}
  .chips{flex-wrap:nowrap;overflow-x:auto;width:100%}
  .chip{white-space:nowrap}
  .search{flex:1 1 100%}
  .group-head h2{font-size:24px}
}
</style>
</head>
<body>
<div class="topbar">🎄 <b>Pre-venta Navidad</b> · ${esc(store.preventa)} · Pedidos por WhatsApp</div>
<header><div class="wrap nav">
  <a href="#" style="text-decoration:none">${logo(1)}</a>
  <nav class="nav-links"><a data-go="todos">Colección</a><a data-go="parejas">💞 Parejas</a><a data-go="mujer">Mujer</a><a data-go="hombre">Hombre</a><a data-go="info">Envíos y pagos</a><a href="catalogo-silvi.pdf" target="_blank">📄 Catálogo PDF</a></nav>
  <button class="cart-btn" id="openCart">🛍️ <span>Mi pedido</span><span class="cart-count" id="cartCount">0</span></button>
</div></header>

<section class="hero"><div class="wrap">
  <div>
    <span class="kicker">Navidad ${new Date().getFullYear()}</span>
    <h1>Colección <span class="script">Navideña</span></h1>
    <span class="ribbon">Pre-venta</span>
    <p class="lead">Pijamas de satén suaves y brillantes para ella, para él y para combinar en pareja. Separa la tuya ahora y recíbela a tiempo para Navidad.</p>
    <div class="hero-ctas"><a class="btn btn-primary" data-go="todos">🛍️ Ver colección</a><a class="btn btn-ghost" href="catalogo-silvi.pdf" target="_blank">📄 Descargar catálogo</a></div>
    <div class="date-pill">📅 <div>Entregas disponibles del<strong>5 al 10 de diciembre</strong></div></div>
  </div>
  <div class="hero-art">
    <img class="h2" src="img/${heroImgs[1]}-0.jpg" alt="">
    <img class="h3" src="img/${heroImgs[2]}-0.jpg" alt="">
    <img class="h1" src="img/${heroImgs[0]}-0.jpg" alt="Pijamas navideñas Silvi">
    <span class="bow">🎀</span>
  </div>
</div></section>

<div class="tools" id="coleccion"><div class="wrap">
  <div class="chips">
    <button class="chip on" data-f="todos">Todos</button>
    <button class="chip" data-f="parejas">💞 Parejas</button>
    <button class="chip" data-f="mujer">Mujer</button>
    <button class="chip" data-f="hombre">Hombre</button>
  </div>
  <label class="search">🔍<input id="q" placeholder="Buscar pijama…" autocomplete="off"></label>
</div></div>

<main class="wrap" id="catalogo"><div class="qty-strip">🎁 <b>Más llevas, menos pagas:</b> desde 2 pijamas del mismo modelo el precio por unidad baja automáticamente en tu pedido.</div>${sectionHtml}<p class="empty" id="empty">No encontramos pijamas con esa búsqueda 🎀</p></main>

<section class="info" id="info"><div class="wrap">
  <h2>¡Somos tienda online!</h2>
  <p class="sub">Así de fácil es comprar en Silvi</p>
  <div class="info-grid">
    <div class="info-card"><h3>🚚 ¿Cómo es el envío?</h3><ul>
      <li><b>Guayaquil:</b> delivery el mismo día (costo según el sector).</li>
      <li><b>Guayaquil por Servientrega:</b> $3 · 24 horas laborables.</li>
      <li><b>Otras provincias:</b> Servientrega $6–$7 · 24 a 48 horas laborables.</li>
      <li>Envíos de lunes a viernes.</li></ul></div>
    <div class="info-card"><h3>💳 ¿Cómo pago?</h3><ul>
      <li>Transferencia o depósito (pago total).</li>
      <li>Pago contra entrega en Guayaquil (solo delivery), con abono mínimo de $10 para confirmar.</li>
      <li>Pre-venta: tu pedido se confirma con el pago o abono.</li></ul></div>
    <div class="info-card"><h3>📏 Tallas y pedidos</h3><ul>
      <li>Tallas S, M, L y XL. Si tienes dudas, escríbenos y te ayudamos a elegir.</li>
      <li>Arma tu pedido aquí y envíalo por WhatsApp con un clic.</li>
      <li>${esc(store.preventa)}.</li></ul></div>
  </div>
  <div class="banks" id="bancos"><h3>💳 Datos para transferencia</h3><div class="bank-grid">${(store.banks || []).map((b) => `<div class="bank-card"><h4>🏦 ${esc(b.bank)}</h4><ul><li>${esc(b.type)}</li><li>Número: <b>${esc(b.number)}</b></li>${b.name ? `<li>Nombre: ${esc(b.name)}</li>` : ''}<li>Cédula / RUC: ${esc(b.id)}</li><li>Correo: ${esc(b.email)}</li></ul></div>`).join('')}</div><p class="sub" style="margin-top:16px">Envía el comprobante por WhatsApp para confirmar tu pedido.</p></div>
  <div class="pdf-cta"><a class="btn btn-primary" href="catalogo-silvi.pdf" target="_blank">📄 Descargar catálogo en PDF</a></div>
</div></section>

<footer><div class="wrap">
  ${logo(1)}
  <p>${esc(store.city)} · Envíos a todo el país</p>
  <p id="socials" style="margin-top:8px"></p>
  <p class="small">Precios en dólares (USD). Imágenes referenciales del producto.</p>
</div></footer>

<a class="fab" id="fab" href="#" target="_blank" aria-label="WhatsApp">💬</a>

<div class="overlay" id="ov"><div class="modal" role="dialog" aria-modal="true">
  <button class="close" id="mClose" aria-label="Cerrar">×</button>
  <div class="modal-gal"><img id="mImg" alt=""><div class="thumbs" id="mThumbs"></div></div>
  <div class="modal-body">
    <span class="kick" id="mKick"></span>
    <h3 id="mName"></h3>
    <div class="price" id="mPrice"></div>
    <p class="desc" id="mDesc"></p>
    <div class="lbl">Talla</div>
    <div class="sizes" id="mSizes"></div>
    <div class="warn" id="mWarn"></div>
    <div class="lbl">Cantidad</div>
    <div class="qty"><button id="qMinus">−</button><span id="qVal">1</span><button id="qPlus">+</button></div>
    <div class="add-row"><button class="btn btn-primary" id="mAdd">Agregar al pedido</button></div>
    <div class="tiers" id="mTiers"></div>
    <button class="pair-link" id="mPair"></button>
  </div>
</div></div>

<div class="backdrop" id="bd"></div>
<aside class="drawer" id="drawer" aria-label="Mi pedido">
  <div class="drawer-head"><h3>Mi pedido</h3><button class="close" style="position:static" id="cClose">×</button></div>
  <div class="drawer-body">
    <div class="drawer-items" id="cItems"></div>
    <div class="drawer-form" id="cForm">
      <label>Nombre</label><input id="fName" placeholder="Tu nombre">
      <label>Entrega</label>
      <select id="fShip">
        <option>Delivery en Guayaquil (costo según sector)</option>
        <option>Servientrega Guayaquil ($3)</option>
        <option>Servientrega otras provincias ($6–$7)</option>
      </select>
      <label>Ciudad / dirección</label><input id="fAddr" placeholder="Ciudad, sector o dirección">
      <label>Pago</label>
      <select id="fPay"><option>Transferencia / depósito</option><option>Contra entrega (abono $10)</option></select>
      <div class="bank-box" id="bankBox"></div>
    </div>
  </div>
  <div class="drawer-foot">
    <div class="sum"><span>Subtotal</span><span id="cSub">$0,00</span></div>
    <div class="sum disc" id="cDiscRow"><span>Descuento por cantidad</span><span id="cDisc">$0,00</span></div>
    <div class="total"><span>Total pijamas</span><span id="cTotal">$0,00</span></div>
    <p class="note">El costo de envío se confirma por WhatsApp.</p>
    <button class="btn btn-wa" id="sendWa">💬 Enviar pedido por WhatsApp</button>
  </div>
</aside>
<div class="toast" id="toast"></div>

<script>
const STORE = ${JSON.stringify(store)};
const PRODUCTS = ${JSON.stringify(products.map(({ img, ...p }) => p))};
const $ = (s) => document.querySelector(s);
const money = (n) => '$' + n.toFixed(2).replace('.', ',');
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const waBase = STORE.whatsapp ? 'https://wa.me/' + STORE.whatsapp : 'https://wa.me/';
$('#fab').href = waBase + '?text=' + encodeURIComponent('¡Hola Silvi! 🎄 Vi tu catálogo navideño y tengo una consulta.');
const soc = [];
if (STORE.instagram) soc.push('<a href="https://instagram.com/' + STORE.instagram + '" target="_blank">Instagram</a>');
if (STORE.tiktok) soc.push('<a href="https://tiktok.com/@' + STORE.tiktok + '" target="_blank">TikTok</a>');
if (STORE.whatsapp) soc.push('<a href="' + waBase + '" target="_blank">WhatsApp ' + (STORE.whatsappDisplay || '') + '</a>');
$('#socials').innerHTML = soc.join(' · ');

// filters
let filter = 'todos', query = '';
function applyFilter() {
  let shown = 0;
  document.querySelectorAll('.card').forEach(c => {
    const okF = filter === 'todos' || (filter === 'parejas' ? c.dataset.section === 'parejas' : c.dataset.gender === filter);
    const okQ = !query || c.dataset.name.includes(query);
    c.style.display = okF && okQ ? '' : 'none';
    if (okF && okQ) shown++;
  });
  document.querySelectorAll('.group').forEach(g => {
    g.style.display = [...g.querySelectorAll('.card')].some(c => c.style.display !== 'none') ? '' : 'none';
  });
  $('#empty').style.display = shown ? 'none' : 'block';
}
document.querySelectorAll('.chip').forEach(b => b.onclick = () => {
  document.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
  b.classList.add('on'); filter = b.dataset.f; applyFilter();
});
function setFilter(f) { document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x.dataset.f === f)); filter = f; applyFilter(); }
document.querySelectorAll('[data-go]').forEach(a => a.onclick = (e) => {
  e.preventDefault();
  const g = a.dataset.go;
  if (g === 'info') { document.getElementById('info').scrollIntoView({ behavior: 'smooth' }); return; }
  setFilter(g);
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});
$('#q').oninput = (e) => { query = e.target.value.trim().toLowerCase(); applyFilter(); };

// cart (kept in memory, with a light localStorage convenience)
let cart = [];
try { cart = JSON.parse(localStorage.getItem('silvi-cart') || '[]').filter(i => byId[i.id]); } catch (e) {}
function saveCart() { try { localStorage.setItem('silvi-cart', JSON.stringify(cart)); } catch (e) {} }
const unitFor = (p, n) => n >= 2 && p.tiers ? p.tiers[String(Math.min(n, 5))] : p.price;
function qtyByProduct() { const m = {}; cart.forEach(i => { m[i.id] = (m[i.id] || 0) + i.q; }); return m; }
function calc() {
  const qp = qtyByProduct(); let sub = 0, tot = 0;
  const lines = cart.map(i => { const p = byId[i.id]; const u = unitFor(p, qp[i.id]); sub += p.price * i.q; tot += u * i.q; return { i, p, u, n: qp[i.id] }; });
  return { lines, sub, tot, disc: sub - tot };
}
function renderCart() {
  const c = calc();
  $('#cartCount').textContent = cart.reduce((a, i) => a + i.q, 0);
  $('#cItems').innerHTML = cart.length ? c.lines.map(({ i, p, u, n }, k) =>
    '<div class="ci"><img src="img/' + p.id + '-0.jpg" alt=""><div><h4>' + p.name + '</h4><small>Talla ' + i.s + ' · ' + money(u) + ' c/u</small>' +
    (u < p.price ? '<br><span class="tag-desc">Precio por llevar ' + n + ' de este modelo</span>' : '') +
    '<div class="ci-qty"><button class="qbtn" data-dec="' + k + '">−</button><b>' + i.q + '</b><button class="qbtn" data-inc="' + k + '">+</button><button class="rm" data-rm="' + k + '">Quitar</button></div></div>' +
    '<div><b>' + money(u * i.q) + '</b>' + (u < p.price ? '<span class="old">' + money(p.price * i.q) + '</span>' : '') + '</div></div>'
  ).join('') : '<p style="padding:30px 0;color:var(--muted);text-align:center">Tu pedido está vacío 🎀<br>Elige tus pijamas favoritas.</p>';
  $('#cSub').textContent = money(c.sub);
  $('#cDisc').textContent = '− ' + money(c.disc);
  $('#cDiscRow').style.display = c.disc > 0.001 ? 'flex' : 'none';
  $('#cTotal').textContent = money(c.tot);
  $('#cForm').style.display = cart.length ? '' : 'none';
  document.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); renderCart(); });
  document.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => { cart[+b.dataset.inc].q++; saveCart(); renderCart(); });
  document.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => { const it = cart[+b.dataset.dec]; it.q--; if (it.q < 1) cart.splice(+b.dataset.dec, 1); saveCart(); renderCart(); });
}
const BANKS = STORE.banks || [];
function bankText(b) { return b.bank + ' — ' + b.type + '\\nNúmero: ' + b.number + (b.name ? '\\nNombre: ' + b.name : '') + '\\nCédula/RUC: ' + b.id + '\\nCorreo: ' + b.email; }
$('#bankBox').innerHTML = '<b>Datos para transferencia</b>' + BANKS.map(b => '<div class="bk">🏦 <b>' + b.bank + '</b> · ' + b.type + '<br>N.º ' + b.number + (b.name ? ' · ' + b.name : '') + '<br>Cédula/RUC ' + b.id + ' · ' + b.email + '</div>').join('');
function toggleBank() { $('#bankBox').style.display = $('#fPay').selectedIndex === 0 ? 'block' : 'none'; }
$('#fPay').onchange = toggleBank; toggleBank();
function openCart() { $('#drawer').classList.add('show'); $('#bd').classList.add('show'); }
function closeCart() { $('#drawer').classList.remove('show'); $('#bd').classList.remove('show'); }
$('#openCart').onclick = openCart; $('#cClose').onclick = closeCart; $('#bd').onclick = closeCart;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2200); }

// modal
let cur = null, size = null, qty = 1;
function openProduct(id) {
  const p = byId[id]; cur = p; size = null; qty = 1;
  $('#mKick').textContent = p.gender === 'hombre' ? 'Para él' : (p.section === 'parejas' ? 'Para ella · parejas' : 'Para ella');
  $('#mName').textContent = p.name; $('#mPrice').textContent = money(p.price);
  $('#mDesc').textContent = p.desc + ' Color: ' + p.color + '.';
  $('#mImg').src = 'img/' + p.id + '-0.jpg';
  $('#mThumbs').innerHTML = [0, 1].map(i => '<button class="' + (i ? '' : 'on') + '" data-i="' + i + '"><img src="img/' + p.id + '-' + i + '.jpg" alt=""></button>').join('');
  document.querySelectorAll('#mThumbs button').forEach(b => b.onclick = () => {
    $('#mImg').src = 'img/' + p.id + '-' + b.dataset.i + '.jpg';
    document.querySelectorAll('#mThumbs button').forEach(x => x.classList.toggle('on', x === b));
  });
  $('#mSizes').innerHTML = STORE.sizes.map(s => '<button class="size" data-s="' + s + '">' + s + '</button>').join('');
  document.querySelectorAll('.size').forEach(b => b.onclick = () => { size = b.dataset.s; $('#mWarn').textContent = ''; document.querySelectorAll('.size').forEach(x => x.classList.toggle('on', x === b)); });
  $('#qVal').textContent = 1; $('#mWarn').textContent = '';
  $('#mTiers').innerHTML = p.tiers ? '<b>🎁 Más llevas, menos pagas</b> (mismo modelo, cualquier talla)<table><tr><td>1 unidad</td><td>' + money(p.price) + ' c/u</td></tr>' + [2, 3, 4, 5].map(n => '<tr><td>' + n + (n === 5 ? ' o más' : '') + ' unidades</td><td>' + money(p.tiers[n]) + ' c/u</td></tr>').join('') + '</table>' : '';
  if (p.pair) { $('#mPair').style.display = 'block'; $('#mPair').textContent = '💞 Combínala con: ' + byId[p.pair].name + ' (' + money(byId[p.pair].price) + ')'; $('#mPair').onclick = () => openProduct(p.pair); }
  else $('#mPair').style.display = 'none';
  $('#ov').classList.add('show');
}
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openProduct(b.dataset.open));
$('#mClose').onclick = () => $('#ov').classList.remove('show');
$('#ov').onclick = (e) => { if (e.target.id === 'ov') $('#ov').classList.remove('show'); };
$('#qMinus').onclick = () => { qty = Math.max(1, qty - 1); $('#qVal').textContent = qty; };
$('#qPlus').onclick = () => { qty = Math.min(20, qty + 1); $('#qVal').textContent = qty; };
$('#mAdd').onclick = () => {
  if (!size) { $('#mWarn').textContent = 'Elige una talla 💕'; return; }
  const ex = cart.find(i => i.id === cur.id && i.s === size);
  if (ex) ex.q += qty; else cart.push({ id: cur.id, s: size, q: qty });
  saveCart(); renderCart(); $('#ov').classList.remove('show'); toast('Agregada a tu pedido 🎀');
};
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#ov').classList.remove('show'); closeCart(); } });

$('#sendWa').onclick = () => {
  if (!cart.length) { toast('Agrega al menos una pijama'); return; }
  const c = calc();
  const lines = c.lines.map(({ i, p, u }) => '• ' + i.q + ' × ' + p.name + ' — Talla ' + i.s + ' — ' + money(u) + ' c/u = ' + money(u * i.q));
  const transfer = $('#fPay').selectedIndex === 0;
  const msg = '¡Hola Silvi! 🎄 Quiero hacer este pedido de la pre-venta navideña:\\n\\n' + lines.join('\\n') +
    (c.disc > 0.001 ? '\\n\\nSubtotal: ' + money(c.sub) + '\\nDescuento por cantidad: −' + money(c.disc) : '') +
    '\\nTotal pijamas: ' + money(c.tot) +
    '\\n\\nNombre: ' + ($('#fName').value || '-') + '\\nEntrega: ' + $('#fShip').value + '\\nDirección: ' + ($('#fAddr').value || '-') + '\\nPago: ' + $('#fPay').value +
    (transfer ? '\\n(Te envío el comprobante de la transferencia por aquí)' : '');
  window.open(waBase + '?text=' + encodeURIComponent(msg), '_blank');
};
renderCart();
</script>
</body>
</html>`;
}
