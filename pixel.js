/* Meta Pixel com consentimento (LGPD). Preencha PIXEL_ID quando o pixel for criado. */
(function(){
  var PIXEL_ID = "1881009049826702";
  var KEY = "consent_ads";
  var BUY = 'a[href*="pay.hotmart.com"]';

  function loadPixel(){
    if(!PIXEL_ID || window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    fbq('track', 'ViewContent', {content_name:'Plena', value:47.90, currency:'BRL'});
    document.querySelectorAll(BUY).forEach(function(a){
      a.addEventListener('click', function(){ fbq('trackCustom','ClicouComprar',{content_name:'Plena'}); });
    });
  }

  function banner(){
    var d = document.createElement('div');
    d.setAttribute('role','dialog');
    d.style.cssText='position:fixed;left:10px;right:10px;bottom:'+(window.innerWidth<700?'66px':'12px')+';z-index:9999;background:#152238;color:#f8f5ee;border:1px solid #d9b96c;border-radius:12px;padding:8px 12px;font:13px/1.3 system-ui,Arial,sans-serif;max-width:520px;margin:auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    d.innerHTML='<span>Usamos cookies para medir anúncios. <a href="privacidade.html" style="color:#d9b96c">Saiba mais</a></span><span style="display:flex;gap:6px"><button id="ck-ok" style="background:#d9b96c;color:#0c1424;border:0;border-radius:8px;padding:6px 16px;font-weight:700;cursor:pointer">Aceitar</button><button id="ck-no" style="background:transparent;color:#f4f1e8;border:1px solid #b9c7c0;border-radius:8px;padding:6px 12px;cursor:pointer">Recusar</button></span>';
    document.body.appendChild(d);
    d.querySelector('#ck-ok').onclick=function(){localStorage.setItem(KEY,'1');d.remove();loadPixel();};
    d.querySelector('#ck-no').onclick=function(){localStorage.setItem(KEY,'0');d.remove();};
  }

  document.addEventListener('DOMContentLoaded', function(){
    if(!PIXEL_ID) return; // sem pixel configurado: nada aparece
    var c = localStorage.getItem(KEY);
    if(c==='1') loadPixel(); else if(c===null) banner();
  });
})();
