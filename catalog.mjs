import { fontFaces, tokens, logo, logoCss, money, esc } from './shared.mjs';

// Print catalog (A4). imgBase / fontBase are file:// URLs during the build.
export function renderCatalog(data, imgBase, fontBase) {
  const { store, sections, products } = data;
  const secTitle = Object.fromEntries(sections.map((s) => [s.id, s.title]));
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const img = (p, i) => `${imgBase}${p.id}-${i}.jpg`;

  const block = (p, flip) => `
  <div class="prod ${flip ? 'flip' : ''}">
    <div class="pics">
      <img class="big" src="${img(p, 0)}">
      <img class="small" src="${img(p, 1)}">
    </div>
    <div class="txt">
      <div class="kick">${p.section === 'parejas' ? (p.gender === 'hombre' ? 'Para él · combina en pareja' : 'Para ella · combina en pareja') : esc(secTitle[p.section])}</div>
      <h2>${esc(p.name)}</h2>
      <div class="color">${esc(p.color)}</div>
      <p class="desc">${esc(p.desc)}</p>
      <div class="sz"><span>Tallas</span>${store.sizes.map((s) => `<b>${s}</b>`).join('')}</div>
      ${p.pair ? `<div class="pair">💞 Combínala con <b>${esc(byId[p.pair].name)}</b></div>` : ''}
      <div class="pricing"><div class="tag"><small>Precio</small>${money(p.price)}</div>
      ${p.tiers ? `<div class="tiersline"><div class="tt">🎁 Más llevas, menos pagas</div>${[2, 3, 4, 5].map((n) => `<div>${n}${n === 5 ? ' o más' : ''} unidades: <b>${money(p.tiers[n])}</b> c/u</div>`).join('')}</div>` : ''}</div>
    </div>
  </div>`;

  const pages = [];
  for (let i = 0; i < products.length; i += 2) pages.push(products.slice(i, i + 2));

  const prodPages = pages.map((pair, k) => `
  <section class="page inner">
    <div class="head">${logo(0.55)}<span class="pg">Colección Navideña · Pre-venta</span></div>
    ${pair.map((p, j) => block(p, j % 2 === 1)).join('<div class="sep">✦ ✦ ✦</div>')}
    <div class="foot"><span>${esc(store.preventa)}</span><span>${k + 3}</span></div>
  </section>`).join('');

  const priceRows = sections.map((s) => `
    <tr class="sec"><td colspan="6">${esc(s.title)}</td></tr>
    ${products.filter((p) => p.section === s.id).map((p) => `<tr><td>${esc(p.name)}${p.gender === 'hombre' ? ' <em>(él)</em>' : ''}</td><td>${money(p.price)}</td>${[2, 3, 4, 5].map((n) => `<td>${p.tiers ? money(p.tiers[n]) : ''}</td>`).join('')}</tr>`).join('')}`).join('');
  const banks = (store.banks || []).map((b) => `<div class="bk"><b>${esc(b.bank)}</b><br>${esc(b.type)}<br>N.º <b>${esc(b.number)}</b>${b.name ? '<br>' + esc(b.name) : ''}<br>CI/RUC ${esc(b.id)}<br>${esc(b.email)}</div>`).join('');

  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>
${fontFaces(fontBase)}
${tokens}
${logoCss}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Poppins',sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:var(--cream)}

/* cover */
.cover{background:radial-gradient(140mm 90mm at 75% 10%,#fff 0%,transparent 70%),linear-gradient(170deg,var(--blush) 0%,var(--blush-2) 100%);text-align:center}
.cover .top{padding-top:16mm}
.cover .logo{--s:1.55}
.collage{position:relative;height:118mm;margin:8mm 14mm 0}
.collage img{position:absolute;object-fit:cover;object-position:top;border:2.2mm solid #fff;border-radius:7mm;box-shadow:0 6mm 12mm -6mm rgba(110,17,41,.45)}
.collage .c1{width:74mm;height:108mm;left:50%;transform:translateX(-50%);top:0;z-index:2}
.collage .c2{width:58mm;height:84mm;left:6mm;top:22mm;transform:rotate(-6deg)}
.collage .c3{width:58mm;height:84mm;right:6mm;top:18mm;transform:rotate(6deg)}
.cover h1{font-family:'Playfair Display',serif;font-weight:400;font-size:34pt;color:var(--wine-dark);margin-top:10mm;line-height:1}
.cover .script{margin-top:3mm}
.cover .script{font-family:'Great Vibes',cursive;font-size:76pt;color:var(--wine);line-height:.95}
.ribbon{display:inline-block;margin-top:2mm;background:linear-gradient(180deg,#e58aa3,#c95576);color:#fff;font-family:'Playfair Display',serif;font-style:italic;font-size:24pt;padding:2mm 14mm;border-radius:2mm;position:relative}
.ribbon::before,.ribbon::after{content:'';position:absolute;top:2.5mm;width:9mm;height:100%;background:#c95576;z-index:-1}
.ribbon::before{left:-6mm;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,35% 50%)}
.ribbon::after{right:-6mm;clip-path:polygon(0 0,100% 0,65% 50%,100% 100%,0 100%)}
.cta{margin-top:6mm;font-family:'Playfair Display',serif;font-style:italic;font-size:17pt;color:var(--wine-dark)}
.date{display:inline-block;margin-top:4mm;background:#fff;border:.5mm dashed var(--rose);border-radius:6mm;padding:3mm 9mm;font-size:11pt}
.date b{display:block;color:var(--wine);font-size:16pt;font-weight:700}

/* how to buy */
.how{padding:10mm 14mm}
.how .head{margin-bottom:6mm}
.how h2{font-family:'Playfair Display',serif;font-size:30pt;color:var(--wine-dark);text-align:center}
.how .sub{text-align:center;font-family:'Great Vibes',cursive;font-size:26pt;color:var(--rose-deep);margin-top:-2mm}
.boxes{margin-top:6mm;display:grid;gap:4mm}
.box{border:.6mm solid var(--rose);border-radius:7mm;padding:4.5mm 7mm;background:#fff}
.box h3{color:var(--wine);font-size:14pt;margin-bottom:3mm}
.box li{list-style:none;padding-left:6mm;position:relative;font-size:10.5pt;line-height:1.55;margin-bottom:1.6mm}
.box li::before{content:'♥';position:absolute;left:0;color:var(--rose-deep)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-top:5mm}
.step{background:var(--blush);border-radius:6mm;padding:5mm 4mm;text-align:center;font-size:9.5pt;line-height:1.4}
.step b{display:block;font-family:'Playfair Display',serif;font-size:20pt;color:var(--wine)}

.idx-title{font-family:'Great Vibes',cursive;font-size:28pt;color:var(--wine);text-align:center;margin-top:4mm}
.idx{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-top:2mm}
.idx div{text-align:center;font-size:8.5pt;line-height:1.3}
.idx img{width:100%;height:40mm;object-fit:cover;object-position:top;border-radius:5mm;border:1.2mm solid #fff;box-shadow:0 3mm 6mm -4mm rgba(110,17,41,.4);margin-bottom:2mm}
.idx b{display:block;color:var(--wine-dark)}
.idx span{color:var(--muted)}
/* product pages */
.inner{padding:10mm 14mm 0}
.head{display:flex;justify-content:space-between;align-items:center;border-bottom:.3mm solid var(--line);padding-bottom:3mm}
.head .pg{font-size:8.5pt;letter-spacing:1.5px;text-transform:uppercase;color:var(--rose-deep);font-weight:600}
.prod{display:grid;grid-template-columns:92mm 1fr;gap:9mm;height:121mm;margin-top:6mm;align-items:center}
.prod.flip{grid-template-columns:1fr 92mm}
.prod.flip .pics{order:2}
.pics{position:relative;height:118mm}
.pics .big{width:80mm;height:112mm;object-fit:cover;object-position:top;border-radius:7mm;border:1.6mm solid #fff;box-shadow:0 4mm 10mm -5mm rgba(110,17,41,.4);background:var(--blush)}
.pics .small{position:absolute;right:0;bottom:0;width:36mm;height:48mm;object-fit:cover;object-position:top;border-radius:5mm;border:1.4mm solid #fff;box-shadow:0 3mm 8mm -4mm rgba(110,17,41,.45);background:var(--blush)}
.flip .pics .big{margin-left:12mm}
.flip .pics .small{right:auto;left:0}
.kick{font-size:8pt;letter-spacing:1.6px;text-transform:uppercase;color:var(--rose-deep);font-weight:600}
.txt h2{font-family:'Playfair Display',serif;font-size:24pt;line-height:1.05;color:var(--wine-dark);margin:2mm 0 1.5mm}
.color{font-size:10pt;color:var(--teal);font-weight:500}
.desc{font-size:10pt;line-height:1.6;color:#6b5158;margin:3.5mm 0}
.sz{display:flex;align-items:center;gap:2mm;font-size:8.5pt}
.sz span{margin-right:1mm;text-transform:uppercase;letter-spacing:1px;font-weight:600}
.sz b{width:8.5mm;height:7.5mm;border:.35mm solid var(--rose);border-radius:2mm;display:grid;place-items:center;font-size:9pt}
.pair{margin-top:3mm;font-size:9.5pt;color:var(--teal)}
.tag{margin-top:5mm;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:31mm;height:31mm;border-radius:50%;background:var(--wine);color:#fff;font-size:21pt;font-weight:700;box-shadow:0 0 0 1.6mm #fff,0 0 0 2.2mm var(--rose)}
.tag small{font-size:7.5pt;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;opacity:.85}
.sep{text-align:center;color:var(--rose);letter-spacing:4mm;font-size:9pt;margin-top:3mm}
.foot{position:absolute;left:14mm;right:14mm;bottom:8mm;display:flex;justify-content:space-between;font-size:8pt;color:var(--muted);border-top:.3mm solid var(--line);padding-top:2.5mm}

/* back */
.back{background:linear-gradient(170deg,var(--blush) 0%,var(--blush-2) 100%);padding:10mm 14mm;text-align:center}
.pricing{display:flex;align-items:center;gap:5mm;margin-top:4mm}
.pricing .tag{margin-top:0;flex:none;width:27mm;height:27mm;font-size:18pt}
.tiersline{background:#e7f6ee;border-radius:3mm;padding:2mm 3mm;font-size:8pt;white-space:nowrap;line-height:1.55;color:#3b2a30}
.tiersline .tt{color:#1a7f4b;font-weight:700;margin-bottom:.5mm}
.tiersline b{color:var(--wine)}
tr.hd td{background:var(--rose-deep);color:#fff;font-weight:600;font-size:8.5pt;text-align:center}
tr.hd td:first-child{text-align:left}
.banks{margin-top:5mm;text-align:left}
.bt{font-weight:700;color:var(--wine);font-size:12pt;text-align:center;margin-bottom:2.5mm}
.bgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}
.bk{background:#fff;border:.4mm dashed var(--rose);border-radius:3mm;padding:2.5mm 3.5mm;font-size:8.5pt;line-height:1.45;word-break:break-word}
.bk b{color:var(--teal)}
.back h2{font-family:'Playfair Display',serif;font-size:22pt;color:var(--wine-dark);margin-top:3mm}
table{width:100%;border-collapse:collapse;margin-top:4mm;background:#fff;border-radius:5mm;overflow:hidden;font-size:9.5pt;text-align:left}
td{padding:1.6mm 3mm;border-bottom:.3mm solid var(--line)}
td+td{text-align:right;white-space:nowrap}
td:nth-child(2){font-weight:700;color:var(--wine)}
tr.sec td{background:var(--wine);color:#fff;font-weight:600;font-size:9pt;letter-spacing:1px;text-transform:uppercase}
em{color:var(--muted);font-style:normal;font-size:9pt}
.contact{margin-top:4mm;font-family:'Great Vibes',cursive;font-size:30pt;color:var(--wine)}
.contact-line{font-size:11pt;margin-top:1mm}
</style></head><body>

<section class="page cover">
  <div class="top">${logo(1)}</div>
  <div class="collage">
    <img class="c2" src="${img(byId['nieve-rosa'], 0)}">
    <img class="c3" src="${img(byId['champagne-elegante-mujer'], 0)}">
    <img class="c1" src="${img(byId['jingle-bell-pink'], 0)}">
  </div>
  <h1>Colección</h1>
  <div class="script">Navideña</div>
  <div class="ribbon">Pre-venta</div>
  <div class="cta">🛍️ ¡Ya puedes hacer tu pedido!</div>
  <div class="date">📅 Entregas disponibles del <b>5 al 10 de diciembre</b></div>
</section>

<section class="page how">
  <div class="head">${logo(0.55)}<span class="pg">Colección Navideña · Pre-venta</span></div>
  <h2>¡Somos tienda online!</h2>
  <div class="sub">así de fácil es comprar</div>
  <div class="steps">
    <div class="step"><b>1</b>Elige tu pijama y tu talla</div>
    <div class="step"><b>2</b>Escríbenos por WhatsApp${store.whatsapp ? '<br>' + esc(store.whatsappDisplay) : ''}</div>
    <div class="step"><b>3</b>Confirma con tu pago o abono</div>
    <div class="step"><b>4</b>Recíbela del 5 al 10 de diciembre</div>
  </div>
  <div class="boxes">
    <div class="box"><h3>🚚 ¿Cómo es el envío?</h3><ul>
      <li><b>En Guayaquil:</b> delivery el mismo día (costo según el sector) o Servientrega $3 (24 horas laborables).</li>
      <li><b>Otras provincias:</b> Servientrega entre $6 y $7 (entrega en 24 a 48 horas laborables).</li>
      <li>Envíos de lunes a viernes.</li></ul></div>
    <div class="box"><h3>💳 ¿Cómo es el pago?</h3><ul>
      <li>Transferencia o depósito (pago total).</li>
      <li>Pago contra entrega en Guayaquil (solo delivery), con abono mínimo de $10 para confirmar tu pedido.</li></ul></div>
    <div class="box"><h3>📏 Tallas</h3><ul>
      <li>Disponibles en S, M, L y XL. ¿Dudas con tu talla? Escríbenos y te ayudamos.</li>
      <li>Pijamas de satén: suaves, frescas y con brillo elegante.</li></ul></div>
  </div>
  <div class="idx-title">Nuestra colección</div>
  <div class="idx">${sections.map((s) => { const p = products.find((x) => x.section === s.id); return `<div><img src="${img(p, 0)}"><b>${esc(s.title)}</b><span>${products.filter((x) => x.section === s.id).length} modelo${products.filter((x) => x.section === s.id).length === 1 ? "" : "s"}</span></div>`; }).join('')}</div>
</section>

${prodPages}

<section class="page back">
  ${logo(1.1)}
  <h2>Lista de precios</h2>
  <table><tr class="hd"><td>Precio por unidad según cantidad (mismo modelo)</td><td>1 u</td><td>2 u</td><td>3 u</td><td>4 u</td><td>5+ u</td></tr>${priceRows}</table>
  <div class="banks"><div class="bt">💳 Datos para transferencia</div><div class="bgrid">${banks}</div></div>
  <div class="contact">¡Haz tu pedido!</div>
  <div class="contact-line">${store.whatsapp ? 'WhatsApp ' + esc(store.whatsappDisplay) + ' · ' : ''}${esc(store.city)}</div>
  <div class="contact-line" style="color:var(--wine);font-weight:600;margin-top:2mm">${esc(store.preventa)}</div>
</section>
</body></html>`;
}
