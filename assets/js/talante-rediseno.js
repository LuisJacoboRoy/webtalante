
(function(){
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Nav ---------- */
  var nav = document.getElementById("nav");
  function onNav(){
    nav.classList.toggle("scrolled", window.scrollY > 40);
    document.documentElement.style.setProperty("--nav-h", nav.offsetHeight + "px");
  }
  window.addEventListener("scroll", onNav, {passive:true});
  window.addEventListener("resize", onNav);
  onNav();

  /* ---------- Submenú de Sobre (Team): toque / clic ---------- */
  var sobreItem = document.getElementById("sobreItem");
  var subToggle = document.getElementById("subToggle");
  if(subToggle && sobreItem){
  subToggle.addEventListener("click", function(e){
    e.stopPropagation();
    var open = sobreItem.classList.toggle("open");
    subToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  sobreItem.querySelectorAll(".submenu a").forEach(function(a){
    a.addEventListener("click", function(){
      sobreItem.classList.remove("open");
      subToggle.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("click", function(e){
    if(!sobreItem.contains(e.target)){
      sobreItem.classList.remove("open");
      subToggle.setAttribute("aria-expanded", "false");
    }
  });
  }

  /* ---------- Marquee: duplicar para loop ---------- */
  var mq = document.getElementById("mqTrack");
  if(mq){ mq.innerHTML += mq.innerHTML; }

  /* ---------- Datos oficiales de productos ---------- */
  var ORIGINS = [
    { name:"Café Sierra Norte Juárez", region:"Sierra Norte Juárez, Oaxaca", img:"/assets/img/sn.jpg", alt:"Bolsa oficial de Café Sierra Norte Juárez de Café Talante, foto del repo oficial", desc:"Café de origen de la Sierra Norte Juárez, una de las cuatro regiones cafetaleras de Oaxaca que forman la colección de Café Talante." },
    { name:"Café Mixe", region:"Región Mixe, Oaxaca", img:"/assets/img/108128678_144077003993825_4943864192783728386_n.jpg", alt:"Ilustración botánica oficial del Café Mixe de Café Talante, del repo oficial", desc:"Café de origen de la región Mixe de Oaxaca, parte de la colección oficial de Café Talante." },
    { name:"Café Mazateca", region:"Sierra Mazateca, Oaxaca", img:"/assets/img/producto%20(4).jpg", alt:"Bolsa oficial de Café Mazateca de Café Talante, foto del repo oficial", desc:"Café de origen de la Sierra Mazateca, una de las cuatro regiones de la colección de Café Talante." },
    { name:"Café Sur Pluma", region:"Sur de Oaxaca, región Pluma", img:"/assets/img/467948152_18049729976296805_6019718616916194805_n.jpg", alt:"Bolsa oficial de Café Sur Pluma de Café Talante, foto del repo oficial", desc:"Café de origen del sur de Oaxaca, región Pluma, parte de la colección oficial de Café Talante." }
  ];
  var PRICES = [130, 230, 500];
  var curOrigin = 0, curPrice = 0;

  var picker = document.getElementById("originPicker");
  var priceBtns = document.getElementById("priceBtns");
  var panel = document.getElementById("originPanel");
  var selectOrigin = function(i){
    if(!picker || !panel) return;
    curOrigin = i;
    var o = ORIGINS[i];
    Array.prototype.forEach.call(picker.children, function(t, j){ t.setAttribute("aria-selected", j===i ? "true":"false"); });
    document.getElementById("opImg").src = o.img;
    document.getElementById("opImg").alt = o.alt;
    document.getElementById("opName").textContent = o.name;
    document.getElementById("opDesc").textContent = o.desc;
    document.getElementById("opRegion").textContent = o.region;
    panel.classList.remove("fade-swap"); void panel.offsetWidth; panel.classList.add("fade-swap");
  };
  var selectPrice = function(i){
    if(!priceBtns) return;
    curPrice = i;
    Array.prototype.forEach.call(priceBtns.children, function(t, j){ t.setAttribute("aria-pressed", j===i ? "true":"false"); });
    var el = document.getElementById("opPrice");
    el.innerHTML = "$" + PRICES[i] + " <small>MXN</small>";
    el.classList.remove("fade-swap"); void el.offsetWidth; el.classList.add("fade-swap");
  };
  if(picker && document.getElementById("priceBtns") && document.getElementById("originPanel")){
  ORIGINS.forEach(function(o, i){
    var b = document.createElement("button");
    b.type = "button"; b.className = "origin-tab"; b.setAttribute("role","tab");
    b.setAttribute("aria-selected", i===0 ? "true" : "false");
    b.innerHTML = '<span class="thumb"><img src="'+o.img+'" alt="'+o.alt+'"></span><span class="t"><strong>'+o.name.replace("Café ","")+'</strong><span>Proceso lavado</span></span>';
    b.addEventListener("click", function(){ selectOrigin(i); });
    picker.appendChild(b);
  });

  PRICES.forEach(function(p, i){
    var b = document.createElement("button");
    b.type = "button"; b.className = "price-btn"; b.textContent = "$" + p;
    b.setAttribute("aria-pressed", i===0 ? "true" : "false");
    b.addEventListener("click", function(){ selectPrice(i); });
    priceBtns.appendChild(b);
  });

  }

  /* ---------- Tienda ---------- */
  var grid = document.getElementById("tiendaGrid");
  if(grid){
  ORIGINS.forEach(function(o, i){
    var card = document.createElement("article");
    card.className = "prod reveal"; card.setAttribute("data-delay", String(i % 4));
    card.innerHTML = '<div class="ph"><img src="'+o.img+'" alt="'+o.alt+'" loading="lazy"></div>' +
      '<div class="bd"><h3>'+o.name+'</h3><p>'+o.region+' · Proceso lavado</p>' +
      '<div class="pr"><strong>$130 – $500</strong><span>MXN · según presentación</span></div></div>';
    card.addEventListener("click", function(){
      selectOrigin(i);
      var org = document.getElementById("origenes");
      if(org){ org.scrollIntoView({behavior: reduce ? "auto" : "smooth"}); }
    });
    grid.appendChild(card);
  });

  var rev = document.createElement("article");
  rev.className = "prod reveal";
  rev.innerHTML = '<div class="ph ph--mag"><img src="https://lomejordelcafe.mx/wp-content/uploads/2025/01/Oaxaca-Vol-II_Lo-Mejor-del-Cafe.png" alt="Portada de la edición Oaxaca de la Revista Lo Mejor del Café: ilustración de una mujer con traje tradicional colorido sosteniendo una taza verde" loading="lazy"></div>' +
    '<div class="bd"><h3>Revista Lo Mejor del Café</h3><p>Edición Oaxaca — la revista que celebra el café mexicano dedica esta edición a Oaxaca y a su gente cafetalera. Llévate tu ejemplar en Café Talante y suscríbete en lomejordelcafe.mx para recibir cada nueva edición y no perderte ninguna historia del café de México.</p>' +
    '<p class="cred">Portada: Revista Lo Mejor del Café, edición Oaxaca · <a href="https://lomejordelcafe.mx/ediciones/" target="_blank" rel="noopener">lomejordelcafe.mx</a></p>' +
    '<div class="pr"><strong>$150</strong><span>MXN</span></div></div>';
  grid.appendChild(rev);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function revealCheck(){
    var vh = window.innerHeight;
    revealEls.forEach(function(el){
      if(el.classList.contains("in")) return;
      var r = el.getBoundingClientRect();
      if(r.top < vh * 0.94 && r.bottom > 0) el.classList.add("in");
    });
  }
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    }, {threshold:.08, rootMargin:"0px 0px -6% 0px"});
    revealEls.forEach(function(el){ io.observe(el); });
  }
  window.addEventListener("scroll", revealCheck, {passive:true});
  revealCheck();

  /* ---------- Parallax: capas con velocidades distintas, reversa y zoom en hero ---------- */
  var pEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var heroImg = document.getElementById("heroImg");
  var ticking = false;
  function parallax(){
    ticking = false;
    if(reduce) return;
    var vh = window.innerHeight;
    pEls.forEach(function(el){
      var r = el.parentElement.getBoundingClientRect();
      if(r.bottom < -100 || r.top > vh + 100) return;
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.06;
      var prog = (r.top + r.height/2 - vh/2) * speed;
      el.style.transform = "translateY(" + (-prog) + "px) scale(1.12)";
    });
    var y = window.scrollY;
    if(heroImg && y < vh * 1.2){
      var p = y / vh;
      heroImg.style.transform = "translateY(" + (p * -46) + "px) scale(" + (1.08 + p * 0.14) + ")";
    }
  }
  window.addEventListener("scroll", function(){ if(!ticking){ ticking = true; requestAnimationFrame(parallax); } }, {passive:true});
  window.addEventListener("resize", parallax);
  parallax();

  /* ---------- Proceso: pasos a media pantalla ---------- */
  var stepImgs = document.querySelectorAll("[data-step-img]");
  var stepCap = document.getElementById("stepCap");
  var caps = ["1 · El cafetal","2 · Proceso lavado","3 · El tueste","4 · En barra"];
  var ioSteps = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var s = e.target.getAttribute("data-step");
        stepImgs.forEach(function(im){ im.classList.toggle("on", im.getAttribute("data-step-img") === s); });
        if(stepCap){ stepCap.textContent = caps[parseInt(s,10)]; }
      }
    });
  }, {rootMargin:"-42% 0px -42% 0px"});
  document.querySelectorAll(".paso").forEach(function(p){ ioSteps.observe(p); });

  /* ---------- Slider con auto-avance (sin puntos; flechas y pie de foto) ---------- */
  var slides = document.getElementById("slides");
  if(slides){
  var total = slides.children.length;
  var dotsBox = document.getElementById("dots");
  var idx = 0, timer = null;
  if(dotsBox){
  for(var d = 0; d < total; d++){
    (function(d){
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", "Ir a la foto " + (d+1));
      b.setAttribute("aria-current", d===0 ? "true":"false");
      b.addEventListener("click", function(){ go(d); restart(); });
      dotsBox.appendChild(b);
    })(d);
  }
  }
  function go(i){
    idx = (i + total) % total;
    slides.style.transform = "translateX(-" + (idx * 100) + "%)";
    if(dotsBox){ Array.prototype.forEach.call(dotsBox.children, function(dt, j){ dt.setAttribute("aria-current", j===idx ? "true":"false"); }); }
  }
  function start(){ if(reduce) return; timer = setInterval(function(){ go(idx+1); }, 5000); }
  function stop(){ if(timer) clearInterval(timer); timer = null; }
  function restart(){ stop(); start(); }
  document.getElementById("prevBtn").addEventListener("click", function(){ go(idx-1); restart(); });
  document.getElementById("nextBtn").addEventListener("click", function(){ go(idx+1); restart(); });
  var slider = document.getElementById("slider");
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("touchstart", stop, {passive:true});
  var touchX = null;
  slider.addEventListener("touchstart", function(e){ touchX = e.touches[0].clientX; }, {passive:true});
  slider.addEventListener("touchend", function(e){
    if(touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if(Math.abs(dx) > 42){ go(idx + (dx < 0 ? 1 : -1)); restart(); }
    touchX = null;
  }, {passive:true});
  start();
  }

  /* ---------- Testimonios: carrusel estilo Google, auto-avance a la izquierda ---------- */
  var gTrack = document.getElementById("gTrack");
  if(gTrack){
  var gDotsBox = document.getElementById("gDots");
  var gCards = gTrack.children.length;
  var gIdx = 0, gTimer = null;
  function gVisible(){
    if(window.innerWidth <= 640) return 1;
    if(window.innerWidth <= 1020) return 2;
    return 3;
  }
  function gMax(){ return Math.max(0, gCards - gVisible()); }
  function gStep(){
    if(gCards < 2) return 0;
    var r0 = gTrack.children[0].getBoundingClientRect();
    var r1 = gTrack.children[1].getBoundingClientRect();
    return r1.left - r0.left;
  }
  function gBuildDots(){
    gDotsBox.innerHTML = "";
    for(var i = 0; i <= gMax(); i++){
      (function(n){
        var d = document.createElement("button");
        d.type = "button";
        d.setAttribute("aria-label", "Ir a la posición " + (n + 1) + " del carrusel de testimonios");
        if(n === gIdx) d.className = "on";
        d.addEventListener("click", function(){ gGo(n); gRestart(); });
        gDotsBox.appendChild(d);
      })(i);
    }
  }
  function gGo(i){
    var m = gMax();
    gIdx = ((i % (m + 1)) + m + 1) % (m + 1);
    gTrack.style.transform = "translateX(-" + (gIdx * gStep()) + "px)";
    Array.prototype.forEach.call(gDotsBox.children, function(d, j){ d.classList.toggle("on", j === gIdx); });
  }
  function gStart(){ if(reduce || gTimer) return; gTimer = setInterval(function(){ gGo(gIdx + 1); }, 4200); }
  function gStop(){ if(gTimer) clearInterval(gTimer); gTimer = null; }
  function gRestart(){ gStop(); gStart(); }
  document.getElementById("gPrev").addEventListener("click", function(){ gGo(gIdx - 1); gRestart(); });
  document.getElementById("gNext").addEventListener("click", function(){ gGo(gIdx + 1); gRestart(); });
  var gCar = document.getElementById("gCarousel");
  gCar.addEventListener("mouseenter", gStop);
  gCar.addEventListener("mouseleave", gStart);
  gCar.addEventListener("touchstart", gStop, {passive:true});
  gCar.addEventListener("touchend", function(){ setTimeout(gStart, 2500); }, {passive:true});
  window.addEventListener("resize", function(){ gBuildDots(); gGo(gIdx); });
  gBuildDots();
  gGo(0);
  gStart();
  }

  /* ---------- Aviso de privacidad: el enlace del pie sigue siendo legal.html ---------- */
  var legalView = document.getElementById("legalView");
  var legalLink = document.getElementById("legalLink");
  if(legalView && legalLink){
  function openLegal(){
    legalView.hidden = false;
    requestAnimationFrame(function(){ legalView.classList.add("open"); });
    document.body.classList.add("locked");
    legalView.scrollTop = 0;
    document.getElementById("closeLegal").focus();
  }
  function closeLegal(){
    legalView.classList.remove("open");
    legalView.hidden = true;
    document.body.classList.remove("locked");
    legalLink.focus();
  }
  legalLink.addEventListener("click", function(e){ e.preventDefault(); openLegal(); });
  document.getElementById("closeLegal").addEventListener("click", closeLegal);
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && legalView.classList.contains("open")) closeLegal(); });
  }
})();
