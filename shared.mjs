// Shared brand pieces for the website and the PDF catalog
export const fontFaces = (base) => `
@font-face{font-family:'Great Vibes';src:url('${base}great-vibes-latin-400-normal.woff2') format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:'Playfair Display';src:url('${base}playfair-display-latin-400-normal.woff2') format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:'Playfair Display';src:url('${base}playfair-display-latin-700-normal.woff2') format('woff2');font-weight:700;font-display:swap}
@font-face{font-family:'Playfair Display';src:url('${base}playfair-display-latin-400-italic.woff2') format('woff2');font-weight:400;font-style:italic;font-display:swap}
@font-face{font-family:'Poppins';src:url('${base}poppins-latin-300-normal.woff2') format('woff2');font-weight:300;font-display:swap}
@font-face{font-family:'Poppins';src:url('${base}poppins-latin-400-normal.woff2') format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:'Poppins';src:url('${base}poppins-latin-500-normal.woff2') format('woff2');font-weight:500;font-display:swap}
@font-face{font-family:'Poppins';src:url('${base}poppins-latin-600-normal.woff2') format('woff2');font-weight:600;font-display:swap}
@font-face{font-family:'Poppins';src:url('${base}poppins-latin-700-normal.woff2') format('woff2');font-weight:700;font-display:swap}
`;

export const tokens = `
:root{
  --blush:#fbe7ec; --blush-2:#f6d3dc; --rose:#e99fb3; --rose-deep:#d46f8c;
  --wine:#9c1f3f; --wine-dark:#6e1129; --teal:#11564f; --cream:#fffaf7;
  --ink:#3b2a30; --muted:#8a7178; --gold:#c9a25a; --line:#f0d6de;
}`;

// Cloud + "Silvi" wordmark, as in the brand flyer
export const logo = (size = 1) => `
<div class="logo" style="--s:${size}">
  <svg class="logo-cloud" viewBox="0 0 120 52" aria-hidden="true">
    <path d="M18 46 C6 46 4 32 14 29 C12 18 26 12 34 19 C38 6 58 2 66 15 C74 8 90 12 90 24 C102 22 112 32 106 41 C104 45 100 46 96 46"
      fill="none" stroke="#e99fb3" stroke-width="3" stroke-linecap="round"/>
  </svg>
  <span class="logo-word">Silvi</span>
  <span class="logo-tag">TIENDA BY SILVIA CAICEDO</span>
  <span class="spark s1">✦</span><span class="spark s2">✧</span>
</div>`;

export const logoCss = `
.logo{position:relative;display:inline-flex;flex-direction:column;align-items:center;line-height:1;padding-top:calc(14px*var(--s))}
.logo-cloud{position:absolute;top:0;left:50%;transform:translateX(-50%);width:calc(92px*var(--s));height:auto}
.logo-word{font-family:'Playfair Display',serif;font-weight:700;font-style:italic;color:var(--teal);font-size:calc(46px*var(--s));letter-spacing:.5px;position:relative}
.logo-tag{font-family:'Poppins',sans-serif;font-size:calc(7.5px*var(--s));letter-spacing:calc(1.4px*var(--s));color:var(--teal);margin-top:calc(4px*var(--s));font-weight:500}
.spark{position:absolute;color:var(--rose);font-size:calc(11px*var(--s))}
.spark.s1{left:calc(-10px*var(--s));top:calc(30px*var(--s))}
.spark.s2{right:calc(-12px*var(--s));top:calc(22px*var(--s))}
`;

export const money = (n) => '$' + Number(n).toFixed(2).replace('.', ',');
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
