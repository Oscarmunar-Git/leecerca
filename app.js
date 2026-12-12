(function(){
"use strict";
var B=window.BOOKS||[],E=window.EVENTS||[];
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function el(tag,attrs,kids){var n=document.createElement(tag);for(var k in (attrs||{})){if(k==="class")n.className=attrs[k];else if(k==="text")n.textContent=attrs[k];else n.setAttribute(k,attrs[k])}(kids||[]).forEach(function(c){if(c)n.appendChild(typeof c==="string"?document.createTextNode(c):c)});return n}
function param(n){return new URLSearchParams(location.search).get(n)}
function byId(id){return B.filter(function(b){return b.id===id})[0]}
function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}
function tag(b){var ok=b.avail>0;return el("span",{class:"tag "+(ok?"ok":"no")},[ok?"Disponible":"Prestado"])}
function cover(b,big){return el("div",{class:"cover"+(big?" big":""),style:"background:hsl("+b.hue+",35%,32%)","aria-hidden":"true"},[el("span",{text:b.title})])}
function card(b){var a=el("a",{class:"card",href:"libro.html?id="+encodeURIComponent(b.id)},[cover(b),el("h3",{text:b.title}),el("p",{class:"muted",text:b.author}),tag(b)]);return a}
function fmtDate(iso){var p=iso.split("-"),d=new Date(+p[0],+p[1]-1,+p[2]);return d.toLocaleDateString("es-CO",{weekday:"long",day:"numeric",month:"long"})}
function eventItem(e,full){var li=el("li",{class:"event"},[el("div",{class:"date","aria-hidden":"true"},[el("strong",{text:e.day}),el("span",{text:e.mon})]),el("div",{class:"ev-body"},[el(full?"h2":"h3",{text:e.title,class:"ev-title"}),el("p",{class:"muted",text:e.when+" · "+e.place+" · "+e.seats+" cupos"}),full?el("p",{text:e.info}):null,full?el("span",{class:"chip",text:e.type}):null])]);return li}

// ---- Menú móvil
var tg=$(".nav-toggle");if(tg){tg.addEventListener("click",function(){var o=$("#menu").classList.toggle("open");tg.setAttribute("aria-expanded",o?"true":"false")})}

var page=document.body.getAttribute("data-page");

// ---- Inicio
if(page==="inicio"){
  var f=$("#home-search");f.addEventListener("submit",function(ev){ev.preventDefault();location.href="catalogo.html?q="+encodeURIComponent($("#q").value.trim())});
  var fe=$("#featured");B.slice(0,4).forEach(function(b){fe.appendChild(card(b))});
  var ev=$("#next-events");E.slice(0,3).forEach(function(e){ev.appendChild(eventItem(e,false))});
}

// ---- Catálogo
if(page==="catalogo"){
  var state={q:param("q")||"",cats:[],only:false,langs:[],order:"recientes",page:1},PER=6;
  $("#q").value=state.q;
  function apply(){
    var q=norm(state.q);
    var list=B.filter(function(b){
      if(q&&norm(b.title+" "+b.author).indexOf(q)<0)return false;
      if(state.cats.length&&state.cats.indexOf(b.cat)<0)return false;
      if(state.only&&b.avail<1)return false;
      if(state.langs.length&&state.langs.indexOf(b.lang)<0)return false;
      return true});
    list.sort(function(a,b){return state.order==="recientes"?b.year-a.year:a.title.localeCompare(b.title,"es")});
    var pages=Math.max(1,Math.ceil(list.length/PER));if(state.page>pages)state.page=pages;
    var slice=list.slice((state.page-1)*PER,state.page*PER);
    var grid=$("#grid");grid.innerHTML="";slice.forEach(function(b){grid.appendChild(card(b))});
    $("#count").textContent=list.length?"Mostrando "+slice.length+" de "+list.length+" libros":"No se encontraron libros con esos filtros.";
    var pg=$("#pager");pg.innerHTML="";
    if(pages>1){
      var prev=el("button",{type:"button","aria-label":"Página anterior",text:"‹"});prev.disabled=state.page===1;prev.addEventListener("click",function(){state.page--;apply()});pg.appendChild(prev);
      for(var i=1;i<=pages;i++){(function(i){var b=el("button",{type:"button",text:String(i),"aria-label":"Página "+i});if(i===state.page)b.setAttribute("aria-current","page");b.addEventListener("click",function(){state.page=i;apply()});pg.appendChild(b)})(i)}
      var nx=el("button",{type:"button","aria-label":"Página siguiente",text:"›"});nx.disabled=state.page===pages;nx.addEventListener("click",function(){state.page++;apply()});pg.appendChild(nx)}
  }
  $("#search-form").addEventListener("submit",function(e){e.preventDefault();state.q=$("#q").value.trim();state.page=1;apply()});
  $$("input[name=cat]").forEach(function(i){i.addEventListener("change",function(){state.cats=$$("input[name=cat]:checked").map(function(x){return x.value});state.page=1;apply()})});
  $$("input[name=lang]").forEach(function(i){i.addEventListener("change",function(){state.langs=$$("input[name=lang]:checked").map(function(x){return x.value});state.page=1;apply()})});
  $("#only").addEventListener("change",function(e){state.only=e.target.checked;state.page=1;apply()});
  $("#order").addEventListener("change",function(e){state.order=e.target.value;state.page=1;apply()});
  apply();
}

// ---- Detalle
if(page==="libro"){
  var b=byId(param("id"));var box=$("#detail");
  if(!b){box.appendChild(el("h1",{text:"No encontramos ese libro"}));box.appendChild(el("p",{text:"Puede que el enlace esté incompleto. "}));box.appendChild(el("a",{href:"catalogo.html",text:"Volver al catálogo"}))}
  else{
    document.title=b.title+" · LeeCerca";$("#crumb").textContent=b.title;
    box.appendChild(cover(b,true));
    var info=el("div",{class:"info"},[el("h1",{text:b.title}),el("p",{class:"lead",text:b.author}),
      el("p",{},[el("span",{class:"chip",text:b.cat}),el("span",{class:"chip",text:b.lang})]),
      el("p",{},[tag(b),b.avail>0?" "+b.avail+" de "+b.copies+" copias disponibles":" Todas las copias están prestadas por ahora"]),
      el("dl",{class:"facts"},[el("dt",{text:"Primera publicación"}),el("dd",{text:String(b.year)}),el("dt",{text:"Idioma"}),el("dd",{text:b.lang}),el("dt",{text:"Categoría"}),el("dd",{text:b.cat})])]);
    var actions=el("div",{class:"actions"});
    if(b.avail>0)actions.appendChild(el("a",{class:"btn",href:"reservar.html?id="+encodeURIComponent(b.id),text:"Reservar este libro"}));
    else actions.appendChild(el("span",{class:"btn disabled","aria-disabled":"true",text:"No disponible por ahora"}));
    actions.appendChild(el("a",{class:"btn ghost",href:"catalogo.html",text:"Volver al catálogo"}));
    info.appendChild(actions);box.appendChild(info);
    $("#syn").textContent=b.syn;
    var sug=B.filter(function(x){return x.id!==b.id&&x.cat===b.cat}).concat(B.filter(function(x){return x.id!==b.id&&x.cat!==b.cat})).slice(0,3);
    var sg=$("#sug");sug.forEach(function(x){sg.appendChild(card(x))});
  }
}

// ---- Reservar
if(page==="reservar"){
  var bk=byId(param("id"));var form=$("#res-form");
  if(!bk||bk.avail<1){form.hidden=true;$("#res-side").hidden=true;var m=$("#res-msg");m.hidden=false;m.textContent=!bk?"Primero elige un libro del catálogo.":"Ese libro no está disponible por ahora.";}
  else{
    $("#crumb").textContent=bk.title;
    var side=$("#res-side");side.appendChild(cover(bk));side.appendChild(el("h3",{text:bk.title}));side.appendChild(el("p",{class:"muted",text:bk.author}));side.appendChild(tag(bk));
    side.appendChild(el("p",{text:"Préstamo por 15 días. Sin costo para vecinos."}));side.appendChild(el("p",{text:"Recoge en: Calle 12 #5-30 (ejemplo)."}));
    var d=new Date();d.setDate(d.getDate()+1);var iso=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");$("#fecha").min=iso;
    function err(id,msg){var e=$("#e-"+id);e.textContent=msg||"";var i=$("#"+id);if(msg)i.setAttribute("aria-invalid","true");else i.removeAttribute("aria-invalid");return !msg}
    function validate(){
      var ok=true,first=null;
      function chk(id,msg){var r=err(id,msg);if(!r&&!first)first=$("#"+id);ok=ok&&r}
      var n=$("#nombre").value.trim();chk("nombre",n.length<5||n.indexOf(" ")<0?"Escribe tu nombre y apellido.":"");
      var doc=$("#documento").value.trim();chk("documento",!/^\d{5,12}$/.test(doc)?"Escribe solo números (entre 5 y 12 dígitos).":"");
      chk("correo",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#correo").value.trim())?"Escribe un correo válido, por ejemplo nombre@correo.com.":"");
      var t=$("#telefono").value.trim();chk("telefono",t&&!/^\d{7,10}$/.test(t)?"Si lo escribes, usa solo números (7 a 10 dígitos).":"");
      var f=$("#fecha").value,msg="";if(!f)msg="Elige un día de recogida.";else{var p=f.split("-"),dt=new Date(+p[0],+p[1]-1,+p[2]),dow=dt.getDay();if(f<iso)msg="Elige una fecha desde mañana.";else if(dow===0||dow===1)msg="La biblioteca cierra domingos y lunes. Elige de martes a sábado."}
      chk("fecha",msg);
      var a=$("#acepto");var ea=$("#e-acepto");ea.textContent=a.checked?"":"Debes aceptar el reglamento para continuar.";if(!a.checked){ok=false;if(!first)first=a}
      if(first)first.focus();return ok}
    form.addEventListener("submit",function(ev){ev.preventDefault();if(!validate())return;
      var res={code:"LC-"+(1000+Math.floor(Math.random()*9000)),book:bk.title,author:bk.author,date:$("#fecha").value,name:$("#nombre").value.trim()};
      try{localStorage.setItem("leecerca-reserva",JSON.stringify(res))}catch(e){}
      location.href="confirmacion.html"});
    $("#cancel").addEventListener("click",function(){history.back()});
  }
}

// ---- Confirmación / Mi reserva
if(page==="confirmacion"){
  var r=null;try{r=JSON.parse(localStorage.getItem("leecerca-reserva")||"null")}catch(e){}
  if(!r){$("#ok").hidden=true;$("#none").hidden=false}
  else{$("#code").textContent="Código: "+r.code;$("#c-book").textContent=r.book;$("#c-date").textContent=fmtDate(r.date);$("#c-name").textContent=r.name}
}

// ---- Eventos
if(page==="eventos"){
  var cur="Todos";
  function draw(){var ul=$("#events");ul.innerHTML="";var l=E.filter(function(e){return cur==="Todos"||e.filter===cur});if(!l.length)ul.appendChild(el("li",{text:"No hay eventos de este tipo por ahora."}));l.forEach(function(e){ul.appendChild(eventItem(e,true))})}
  $$("#filters button").forEach(function(btn){btn.addEventListener("click",function(){cur=btn.getAttribute("data-f");$$("#filters button").forEach(function(x){x.setAttribute("aria-pressed",x===btn?"true":"false")});draw()})});
  draw();
}

// ---- Contacto
if(page==="contacto"){
  var cf=$("#contact-form");
  cf.addEventListener("submit",function(ev){ev.preventDefault();var ok=true,first=null;
    function chk(id,bad,msg){var e=$("#e-"+id);e.textContent=bad?msg:"";if(bad){ok=false;if(!first)first=$("#"+id)}}
    chk("cnombre",$("#cnombre").value.trim().length<2,"Escribe tu nombre.");
    chk("ccorreo",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#ccorreo").value.trim()),"Escribe un correo válido.");
    chk("asunto",!$("#asunto").value,"Elige un asunto.");
    chk("mensaje",$("#mensaje").value.trim().length<10,"Escribe un mensaje de al menos 10 caracteres.");
    if(!ok){first.focus();return}
    cf.hidden=true;var s=$("#sent");s.hidden=false;s.focus()});
}

// ---- Cómo se hizo (video)
if(page==="como"){
  var url=(window.VIDEO_URL||"").trim();var slot=$("#video-slot");
  if(url){slot.innerHTML="";var fr=el("iframe",{src:url,title:"Video: cómo se construyó el sitio LeeCerca",allowfullscreen:"",loading:"lazy"});slot.appendChild(fr)}
  else{slot.appendChild(el("p",{class:"muted",text:"El video de la demostración se publicará en este espacio."}))}
}

// ---- Opciones de accesibilidad (tamaño de letra y alto contraste)
(function(){
  var KEY="leecerca-a11y",st={size:0,contrast:false},root=document.documentElement;
  try{var sv=JSON.parse(localStorage.getItem(KEY)||"null");if(sv){st.size=Math.max(0,Math.min(2,sv.size|0));st.contrast=!!sv.contrast}}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
  function apply(){
    if(st.size)root.setAttribute("data-text",String(st.size));else root.removeAttribute("data-text");
    if(st.contrast)root.setAttribute("data-contrast","alto");else root.removeAttribute("data-contrast");
    bm.disabled=st.size<=0;bp.disabled=st.size>=2;
    bc.setAttribute("aria-pressed",st.contrast?"true":"false");
    say.textContent="Tamaño de letra: "+["normal","grande","muy grande"][st.size]+". Alto contraste: "+(st.contrast?"activado":"desactivado")+".";
  }
  var bar=el("div",{class:"a11y-bar",role:"region","aria-label":"Opciones de accesibilidad"});
  var inner=el("div",{class:"wrap a11y-in"});
  var lab=el("span",{class:"a11y-lab",text:"Accesibilidad:"});
  var bm=el("button",{type:"button",class:"a11y-b","aria-label":"A− reducir tamaño de letra"},["A−"]);
  var bp=el("button",{type:"button",class:"a11y-b","aria-label":"A+ aumentar tamaño de letra"},["A+"]);
  var bc=el("button",{type:"button",class:"a11y-b a11y-c","aria-pressed":"false"},["Alto contraste"]);
  var say=el("span",{class:"sr-only","aria-live":"polite"});
  bm.addEventListener("click",function(){if(st.size>0){st.size--;save();apply()}});
  bp.addEventListener("click",function(){if(st.size<2){st.size++;save();apply()}});
  bc.addEventListener("click",function(){st.contrast=!st.contrast;save();apply()});
  [lab,bm,bp,bc,say].forEach(function(n){inner.appendChild(n)});bar.appendChild(inner);
  var hd=document.querySelector("header.site");if(hd&&hd.parentNode)hd.parentNode.insertBefore(bar,hd);
  apply();
})();
})();
