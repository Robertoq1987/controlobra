/* Asistente de ControlObra: chat con botones, sin IA.
   Se agrega a una página con: <script src="asistente.js" defer></script>
   Para cambiar el WhatsApp, las preguntas o los productos, edita solo la sección DATOS. */
(function(){
  'use strict';
  // ---------- DATOS ----------
  var WHATSAPP = '526672067887';
  var REGISTRO = 'https://script.google.com/macros/s/AKfycbwWm7mCZrAzxpeHkhPZwS6ypLW_f5NKOOnimAhrDBRjrjBbz3i8PFriSnFkEexorOvTCw/exec'; // hoja de prospectos; si se deja vacío, el resumen se manda por WhatsApp
  var AVISO = 'aviso-de-privacidad.html';    // página del aviso de privacidad
  var QUIEN = ['Constructora o contratista', 'Ingeniero o arquitecto', 'Dueño de una obra', 'Inversionista o desarrollador'];
  var NECESITA = ['Un presupuesto o precios unitarios', 'Estimaciones o cobros atrasados', 'Saber si mi obra gana o pierde', 'Ordenar al equipo y los procesos', 'Otra cosa'];
  var CUANDO = ['Esta semana', 'Este mes', 'Solo estoy explorando'];
  var PRODUCTOS = {
    'Precios unitarios': [[1, 'Paquete Catálogos CMIC 2026'], [4, 'Catálogo Vivienda 2026'], [16, 'Tabulador de Precios Unitarios IMIC 2025']],
    'Costo por m² de construcción': [[2, 'Costos Paramétricos (Varela)'], [10, 'Costos Paramétricos (IMIC)'], [15, 'Costos Paramétricos BIMSA 2025']],
    'Estimaciones y control de obra': [[3, 'Formato Estimación de Obra'], [9, 'Formatos Control de Estimaciones'], [11, 'Curso Estimaciones de Obra']],
    'Costo por hora de maquinaria': [[5, 'Catálogo Costos Horarios 2026']]
  };
  // ---------------------------
  if(document.getElementById('co-chat')) return;
  var yo = document.currentScript, base = yo ? yo.src.replace(/asistente\.js.*$/, '') : '';
  var css = '\
#co-chat,#co-chat *{box-sizing:border-box;margin:0}\
#co-chat{font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:15px;line-height:1.5;color:#0d1d33}\
#co-chat [hidden]{display:none!important}\
#co-chat button,#co-chat input,#co-chat textarea{font:inherit;color:inherit}\
#co-chat button{cursor:pointer}\
#co-chat :focus-visible{outline:3px solid #1e6ec8;outline-offset:2px}\
.co-abrir{position:fixed;right:26px;bottom:102px;z-index:930;display:flex;align-items:center;gap:9px;min-height:48px;padding:12px 18px;border:1px solid rgba(255,255,255,.22);border-radius:24px;background:#0a1628;color:#fff!important;font-weight:700!important;box-shadow:0 8px 24px rgba(10,22,40,.3)}\
.co-abrir:hover{background:#14304f}\
.co-abrir svg{width:20px;height:20px;flex:none}\
.co-panel{position:fixed;right:26px;bottom:26px;z-index:10000;display:flex;flex-direction:column;width:384px;height:min(620px,calc(100vh - 52px));background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(10,22,40,.38)}\
.co-cab{display:flex;align-items:center;gap:6px;padding:12px 10px 12px 18px;background:#0a1628;color:#fff}\
.co-cab div{flex:1}.co-cab b{display:block;font-size:16px}.co-cab span{display:block;font-size:12.5px;color:#9bb6d0}\
.co-cab button{min-width:44px;min-height:44px;padding:0 9px;border:0;border-radius:8px;background:transparent;color:#fff!important;font-size:13px!important}\
.co-cab button:hover{background:rgba(255,255,255,.12)}\
.co-cab .co-x{font-size:24px!important;line-height:1}\
.co-log{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:18px;background:#f3f5f8;display:flex;flex-direction:column;gap:10px}\
.co-a,.co-t{max-width:88%;padding:10px 14px;border-radius:14px;white-space:pre-line;overflow-wrap:anywhere}\
.co-a{align-self:flex-start;background:#fff;border:1px solid #dde3ea;border-bottom-left-radius:4px}\
.co-t{align-self:flex-end;background:#14304f;color:#fff;border-bottom-right-radius:4px}\
.co-pie{padding:14px 18px 16px;border-top:1px solid #dde3ea;display:flex;flex-direction:column;gap:8px;max-height:62%;overflow-y:auto}\
.co-op{display:block;width:100%;min-height:44px;padding:10px 14px;text-align:left;text-decoration:none;background:#fff;border:1px solid #b9c6d4;border-radius:10px;font-weight:600!important;color:#0d1d33!important}\
.co-op:hover{border-color:#0a1628;background:#f3f5f8}\
.co-si{display:block;width:100%;min-height:48px;padding:12px 14px;text-align:center;text-decoration:none;border:0;border-radius:10px;background:#b85f00;color:#fff!important;font-weight:700!important}\
.co-si:hover{background:#9c5000}.co-si:disabled{opacity:.65;cursor:default}\
.co-atras{align-self:flex-start;min-height:44px;padding:4px 2px;border:0;background:none;color:#45576b!important;text-decoration:underline;font-size:14px!important}\
.co-f{display:flex;flex-direction:column;gap:10px}\
.co-f label{font-size:13.5px;font-weight:600;color:#45576b}\
.co-f input,.co-f textarea{display:block;width:100%;margin-top:4px!important;padding:10px 12px;border:1px solid #8c9bab;border-radius:8px;background:#fff;color:#0d1d33;font-size:16px!important;font-weight:400}\
.co-f textarea{resize:none;height:68px}\
.co-n{font-size:12.5px;color:#45576b}.co-n a{color:#0d1d33}\
@media(max-width:780px){.co-abrir{right:16px;bottom:calc(18px + var(--co-barra,0px))}.co-panel{right:0;left:0;bottom:0;width:auto;height:min(640px,92vh);height:min(640px,92dvh);border-radius:16px 16px 0 0}}\
@media(max-height:560px){.co-panel{top:0;bottom:0;height:auto;border-radius:0}}\
@media print{#co-chat{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, clase, texto){ var n = document.createElement(tag); if(clase) n.className = clase; if(texto) n.textContent = texto; return n; }
  function mide(n, d){ if(window.coMide) window.coMide(n, d); } // sin datos personales
  function wa(texto){ return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto); }
  function enlace(clase, texto, url, fuera){ var a = el('a', clase, texto); a.href = url; if(fuera){ a.target = '_blank'; a.rel = 'noopener noreferrer'; } return a; }

  var raiz = el('div'); raiz.id = 'co-chat';
  var abrir = el('button', 'co-abrir'); abrir.type = 'button'; abrir.setAttribute('aria-haspopup', 'dialog'); abrir.setAttribute('aria-expanded', 'false');
  abrir.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2.2-2.9A8 8 0 1 1 21 12z"/></svg>';
  abrir.appendChild(el('span', '', '¿Qué necesitas?'));
  var panel = el('div', 'co-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Asistente de ControlObra');
  var cab = el('div', 'co-cab'), tit = el('div'); tit.appendChild(el('b', '', 'ControlObra')); tit.appendChild(el('span', '', 'Asistente automático'));
  var nuevo = el('button', '', 'Reiniciar'); nuevo.type = 'button';
  var cerrar = el('button', 'co-x', '×'); cerrar.type = 'button'; cerrar.setAttribute('aria-label', 'Cerrar el asistente');
  cab.appendChild(tit); cab.appendChild(nuevo); cab.appendChild(cerrar);
  var log = el('div', 'co-log'); log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); log.tabIndex = 0;
  var pie = el('div', 'co-pie');
  panel.appendChild(cab); panel.appendChild(log); panel.appendChild(pie); raiz.appendChild(abrir); raiz.appendChild(panel); document.body.appendChild(raiz);

  var datos = {}, camino = [], turno = 0;
  function dice(t){ log.appendChild(el('div', 'co-a', t)); }
  function digo(t){ log.appendChild(el('div', 'co-t', t)); }
  // Cada paso guarda cómo estaba la plática, para poder regresar
  function paso(f){ camino.push({ f: f, n: log.childElementCount, d: JSON.stringify(datos) }); pinta(f); }
  function pinta(f){
    turno++; pie.textContent = ''; f();
    if(camino.length > 1){ var b = el('button', 'co-atras', 'Regresar'); b.type = 'button'; b.onclick = regresar; pie.appendChild(b); }
    pie.scrollTop = 0; log.scrollTop = log.scrollHeight;
    // En celular no se entra solo al campo, para que el teclado no tape la plática
    var p = pie.querySelector('button,a,input'); if(p && p.tagName === 'INPUT' && window.innerWidth < 781) p = log;
    if(p && !panel.hidden) p.focus({ preventScroll: true });
  }
  function regresar(){
    camino.pop(); var c = camino[camino.length - 1];
    while(log.childElementCount > c.n) log.removeChild(log.lastChild);
    datos = JSON.parse(c.d); pinta(c.f);
  }
  function reinicia(){ log.textContent = ''; datos = {}; camino = []; paso(inicio); }
  function opciones(lista, al){
    lista.forEach(function(t){ var b = el('button', 'co-op', t); b.type = 'button'; b.onclick = function(){ digo(t); al(t); }; pie.appendChild(b); });
  }
  function campo(f, texto, tipo, auto, obligatorio, max){
    var l = el('label', '', texto), i = el(tipo === 'area' ? 'textarea' : 'input'); if(tipo !== 'area') i.type = tipo;
    i.maxLength = max; if(auto) i.autocomplete = auto; i.required = !!obligatorio; l.appendChild(i); f.appendChild(l); return i;
  }

  // ---------- Pasos ----------
  function inicio(){
    dice('Hola. Soy el asistente automático de ControlObra y te llevo a lo que buscas.\n¿Qué necesitas?');
    opciones(['Un catálogo o formato', 'Ayuda con mi obra o empresa'], function(t){ paso(t === 'Un catálogo o formato' ? tema : quien); });
    pie.appendChild(enlace('co-op', 'Otra cosa, por WhatsApp', wa('Hola, vengo de la página de ControlObra y tengo una pregunta.'), true));
  }
  function tema(){
    dice('¿Qué estás buscando?');
    opciones(Object.keys(PRODUCTOS), function(t){ datos.tema = t; paso(productos); });
    pie.appendChild(enlace('co-op', 'No sé cuál me sirve, pregunto por WhatsApp', wa('Hola, vengo de la página de ControlObra. No sé qué catálogo o formato me sirve.'), true));
  }
  function productos(){
    dice('Esto es lo que tenemos. Elige uno para ver qué incluye y su precio.');
    PRODUCTOS[datos.tema].forEach(function(p){ pie.appendChild(enlace('co-op', p[1], base + 'producto.html?id=' + p[0])); });
    pie.appendChild(enlace('co-op', 'Ver todos los productos', base + 'productos.html'));
  }
  function quien(){ dice('Son tres preguntas rápidas y te paso con el Ing. Roberto Quiñonez.\n¿Quién eres?'); opciones(QUIEN, function(t){ datos.quien = t; paso(necesita); }); }
  function necesita(){ dice('¿Qué es lo que más te urge resolver?'); opciones(NECESITA, function(t){ datos.necesita = t; paso(cuando); }); }
  function cuando(){ dice('¿Para cuándo lo necesitas?'); opciones(CUANDO, function(t){ datos.cuando = t; paso(contacto); }); }
  function telefono(v){ var n = v.replace(/\D/g, ''); return n.length >= 10 && n.length <= 15 ? n : ''; }
  function contacto(){
    dice('¿A quién contactamos?');
    var este = turno, f = el('form', 'co-f'), nom = campo(f, 'Nombre', 'text', 'name', true, 80), tel = campo(f, 'WhatsApp, a 10 dígitos', 'tel', 'tel', true, 20),
      cor = campo(f, 'Correo (opcional)', 'email', 'email', false, 120), emp = campo(f, 'Empresa y ciudad (opcional)', 'text', '', false, 100), cas = campo(f, 'Tu caso en pocas palabras (opcional)', 'area', '', false, 500);
    // Campo invisible contra programas de spam
    var tr = el('input'); tr.name = 'sitio'; tr.tabIndex = -1; tr.autocomplete = 'off'; tr.setAttribute('aria-hidden', 'true'); tr.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;padding:0'; f.appendChild(tr);
    var b = el('button', 'co-si', REGISTRO ? 'Enviar mis datos' : 'Ver mi resumen'); b.type = 'submit'; f.appendChild(b);
    var nota = el('p', 'co-n', 'Usaremos tus datos solo para atender tu solicitud.');
    if(AVISO){ nota.appendChild(document.createTextNode(' ')); nota.appendChild(enlace('', 'Aviso de privacidad', base + AVISO, true)); }
    f.appendChild(nota);
    tel.oninput = function(){ tel.setCustomValidity(''); }; nom.oninput = function(){ nom.setCustomValidity(''); };
    f.onsubmit = function(e){
      e.preventDefault(); if(b.disabled) return;
      if(!nom.value.trim()){ nom.setCustomValidity('Escribe tu nombre.'); nom.reportValidity(); return; }
      if(!telefono(tel.value)){ tel.setCustomValidity('Escribe tu número a 10 dígitos, por ejemplo 667 123 4567.'); tel.reportValidity(); return; }
      datos.nombre = nom.value.trim(); datos.whatsapp = telefono(tel.value); datos.correo = cor.value.trim(); datos.empresa = emp.value.trim(); datos.caso = cas.value.trim();
      if(!REGISTRO){ digo(datos.nombre); paso(resumen); return; }
      b.disabled = true; b.textContent = 'Enviando...';
      var envio = JSON.parse(JSON.stringify(datos)); envio.sitio = tr.value;
      var corte = window.AbortController ? new AbortController() : null, reloj = setTimeout(function(){ if(corte) corte.abort(); }, 20000);
      var sigue = function(que){ clearTimeout(reloj); if(que === gracias) mide('generate_lead', { tipo: 'ayuda', perfil: datos.quien, necesita: datos.necesita, cuando: datos.cuando }); if(este !== turno) return; digo(datos.nombre); paso(que); };
      fetch(REGISTRO, { method: 'POST', body: JSON.stringify(envio), signal: corte ? corte.signal : undefined }).then(function(r){ return r.json(); })
      .then(function(r){ sigue(r.ok ? gracias : resumen); }, function(){ sigue(resumen); });
    };
    pie.appendChild(f);
  }
  function lineas(){
    var r = ['Nombre: ' + datos.nombre, 'WhatsApp: ' + datos.whatsapp]; if(datos.correo) r.push('Correo: ' + datos.correo); if(datos.empresa) r.push('Empresa y ciudad: ' + datos.empresa);
    r.push('Perfil: ' + datos.quien, 'Necesito: ' + datos.necesita, 'Para cuándo: ' + datos.cuando); if(datos.caso) r.push('Mi caso: ' + datos.caso);
    return r.join('\n');
  }
  // Botón y no enlace: así la dirección, que lleva datos de la persona, no llega a Google Analytics
  function botonWa(t){ var b = el('button', 'co-si', t); b.type = 'button'; b.onclick = function(){ mide('contacto_whatsapp', { origen: 'chat, ' + t }); window.open(mensaje(), '_blank', 'noopener'); }; pie.appendChild(b); }
  function mensaje(){ return wa('Hola, vengo de la página de ControlObra y necesito ayuda con mi obra o empresa.\n\n' + lineas()); }
  function gracias(){
    camino = camino.slice(-1); // ya se envió: no tiene caso regresar al formulario
    dice('Listo, ' + datos.nombre + '. Recibimos tus datos. El Ing. Roberto Quiñonez te escribe por WhatsApp.');
    dice('Si quieres adelantar, mándale un mensaje o un audio con tu caso.');
    botonWa('Escribirle por WhatsApp');
  }
  // Sin hoja conectada, o si no se pudo confirmar el envío
  function resumen(){
    dice('Este es tu resumen:\n\n' + lineas());
    dice('Falta un paso. Presiona el botón, se abre WhatsApp con el mensaje escrito y ahí lo mandas. Te contesta el Ing. Roberto Quiñonez; si prefieres, explícale tu caso con un audio.');
    botonWa('Enviar por WhatsApp');
  }

  // ---------- Abrir y cerrar ----------
  function barra(){ var m = document.querySelector('.mobile-bar'); raiz.style.setProperty('--co-barra', (m && getComputedStyle(m).display !== 'none' ? m.offsetHeight : 0) + 'px'); }
  function cierra(){ panel.hidden = true; abrir.hidden = false; abrir.setAttribute('aria-expanded', 'false'); abrir.focus(); }
  abrir.onclick = function(){ panel.hidden = false; abrir.hidden = true; abrir.setAttribute('aria-expanded', 'true'); mide('chat_abierto'); if(!camino.length) reinicia(); var p = pie.querySelector('button,a,input'); if(p) p.focus({ preventScroll: true }); };
  cerrar.onclick = cierra; nuevo.onclick = reinicia;
  panel.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ e.stopPropagation(); cierra(); } });
  barra(); window.addEventListener('resize', barra);
})();
