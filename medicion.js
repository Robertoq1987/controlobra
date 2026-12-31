/* Mide qué botones se usan, con Google Analytics. Nunca manda nombres, teléfonos ni correos.
   begin_checkout: comprar por WhatsApp · contacto_whatsapp: preguntas · generate_lead: ayuda o ebook · chat_abierto */
(function(){
  'use strict';
  var real = /(^|\.)controlobra\.mx$/.test(location.hostname);
  window.coEventos = []; // para revisar en la copia, donde no se manda nada a Google
  window.coMide = function(nombre, datos){
    window.coEventos.push([nombre, datos || {}]);
    if(!real) return;
    var manda = function(){ window.dataLayer = window.dataLayer || []; (function(){ window.dataLayer.push(arguments); })('event', nombre, datos || {}); };
    if(document.readyState === 'complete') manda(); else window.addEventListener('load', function(){ setTimeout(manda, 0); });
  };
  function antes(funcion, mide){
    var original = window[funcion]; if(typeof original !== 'function') return;
    window[funcion] = function(){ try { mide(); } catch(e){} return original.apply(this, arguments); };
  }
  function producto(){ return { item_name: document.getElementById('prodName').textContent, price: Number(document.getElementById('prodPrice').textContent), quantity: 1 }; }
  antes('buyWA', function(){ var p = producto(); window.coMide('begin_checkout', { currency: 'MXN', value: p.price, items: [p], origen: 'producto' }); });
  antes('askWA', function(){ window.coMide('contacto_whatsapp', { origen: 'pregunta de producto', producto: producto().item_name }); });
  antes('checkoutWA', function(){
    var c = JSON.parse(localStorage.getItem('co_cart_p') || '[]'); if(!c.length) return;
    window.coMide('begin_checkout', { currency: 'MXN', value: c.reduce(function(s, x){ return s + x.price; }, 0), items: c.map(function(x){ return { item_name: x.name, price: x.price, quantity: 1 }; }), origen: 'carrito' });
  });
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]'); if(!a) return;
    window.coMide('contacto_whatsapp', { origen: (a.textContent.trim() || a.getAttribute('aria-label') || 'botón').replace(/\s+/g, ' ').slice(0, 60) });
  }, true);
})();
