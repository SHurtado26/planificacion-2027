// Iconos SVG de línea (sin emojis). ic('run') -> <svg>
window.ICONS={
  run:'<circle cx="14.5" cy="4" r="2"/><path d="M8.5 21l2.5-5.5 3 2.5v4.5M6 12.5l3-3.5 4.5 1 2.5 3 3 1M11 15.5l-1.5-6"/>',
  bike:'<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M5.5 17l4-8h5.5l3.5 8M9.5 9l3 8h-7M13.5 6h2.5"/>',
  swim:'<circle cx="17" cy="6" r="2"/><path d="M2 18c2 0 2.5-1.5 5-1.5s3 1.5 5 1.5 2.5-1.5 5-1.5 3 1.5 5 1.5M5 13.5l5.5-4.5 4.5 3.5"/>',
  gym:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
  race:'<path d="M5 21V3.5M5 4h12l-2.5 4.5L17 13H5"/>',
  rest:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  food:'<path d="M7 3v18M4.5 3v5.5a2.5 2.5 0 0 0 5 0V3M17.5 21V3c-2.5 1.5-3.5 4-3.5 8h3.5"/>',
  chart:'<path d="M3 21h18M6 17v-6M11 17V5M16 17v-9M21 17v-3"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
  miss:'<circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/>',
  ok:'<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.8 2.8L16.2 9.5"/>',
  warn:'<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  prev:'<path d="M15 5l-7 7 7 7"/>', next:'<path d="M9 5l7 7-7 7"/>',
  up:'<path d="M6 15l6-6 6 6"/>', down:'<path d="M6 9l6 6 6-6"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  dot:'<circle cx="12" cy="12" r="2.5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'
};
window.ic=(n,cls)=>`<svg class="ic ${cls||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||ICONS.dot}</svg>`;
// Tema claro/oscuro: se guarda en el navegador; por defecto sigue al sistema.
(function(){ let m=null; try{ m=localStorage.getItem('tema'); }catch(e){}
  if(!m) m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  document.documentElement.dataset.theme=m; })();
window.toggleTheme=function(){
  const m=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=m; try{ localStorage.setItem('tema',m); }catch(e){}
  const b=document.getElementById('themeBtn'); if(b) b.innerHTML=ic(m==='dark'?'sun':'moon');
  if(window.onTheme) setTimeout(window.onTheme,30);
};
// Común a las tres páginas: barra superior, portada, animaciones al hacer scroll y números que cuentan.
(function(){
  const PAGES=[['entrenamiento.html','Calendario'],['dashboard.html','Análisis'],['proyeccion.html','Proyección']];
  window.siteChrome=function(opt){
    const here=location.pathname.split('/').pop()||'entrenamiento.html';
    const ini=(opt.nombre||'').split(' ').map(w=>w[0]).slice(0,2).join('');
    const bar=document.createElement('div'); bar.className='topbar';
    bar.innerHTML=`<div class="in"><a class="brand" href="entrenamiento.html">${ini}<span>·27</span></a>
      <nav class="tabs">${PAGES.map(([h,t])=>`<a href="${h}" class="${h===here||(here==='index.html'&&h==='entrenamiento.html')?'on':''}">${t}</a>`).join('')}</nav>
      <span class="upd">Actualizado ${String(opt.generated||'').replace('T',' ')}</span>
      <button class="theme" id="themeBtn" onclick="toggleTheme()" aria-label="Cambiar entre modo claro y oscuro" title="Modo claro / oscuro">${ic(document.documentElement.dataset.theme==='dark'?'sun':'moon')}</button></div>`;
    document.body.prepend(bar);
    const hero=document.getElementById('hero'); if(!hero) return;
    hero.innerHTML=`<div class="cover" style="--cover:url('assets/portada.jpg')"></div>
      <div class="profile"><div class="avatar" id="avatar">${ini}</div>
      <div class="who"><h1>${opt.nombre||''}</h1><div class="sub">${opt.equipo||''}</div></div>
      <div class="hstats">${(opt.stats||[]).map(s=>`<div class="hstat"><span>${s[0]}</span>${String(s[1]).startsWith('<b')?s[1]:'<b>'+s[1]+'</b>'}</div>`).join('')}</div></div>`;
    const img=new Image(); img.onload=()=>{ const a=document.getElementById('avatar'); a.style.backgroundImage="url('assets/perfil.jpg')"; a.textContent='';
      a.classList.add('zoomable'); a.title='Ver foto'; a.onclick=()=>viewPhoto('assets/perfil.jpg'); }; img.src='assets/perfil.jpg';
    const im2=new Image(); im2.onload=()=>{ const c=hero.querySelector('.cover'); c.classList.add('zoomable'); c.title='Ver foto'; c.onclick=()=>viewPhoto('assets/portada.jpg'); }; im2.src='assets/portada.jpg';
    countUp(hero);
  };
  // ver una foto en grande: clic fuera, en la X o Esc para cerrar
  window.viewPhoto=function(src){
    const o=document.createElement('div'); o.className='photoview';
    o.innerHTML=`<img src="${src}" alt=""><button class="pvclose" aria-label="Cerrar">${ic('close')}</button>`;
    const close=()=>{ o.classList.remove('on'); setTimeout(()=>o.remove(),200); document.removeEventListener('keydown',esc); };
    const esc=e=>{ if(e.key==='Escape') close(); };
    o.onclick=e=>{ if(e.target.tagName!=='IMG') close(); };
    document.addEventListener('keydown',esc); document.body.appendChild(o); requestAnimationFrame(()=>o.classList.add('on'));
  };
  // números que cuentan desde 0: <b data-n="63">63</b>
  window.countUp=function(root){
    (root||document).querySelectorAll('[data-n]').forEach(el=>{
      if(el._done) return; el._done=true;
      const end=parseFloat(el.dataset.n), dec=+(el.dataset.d||0), pre=el.dataset.pre||'', suf=el.dataset.suf||'';
      if(isNaN(end)) return; const t0=performance.now(), dur=900;
      const step=t=>{ const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3), v=end*e;
        el.textContent=pre+v.toLocaleString('es-CO',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf; if(k<1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  };
  // aparecer al hacer scroll (y que los gráficos se "dibujen")
  const io=('IntersectionObserver' in window)? new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); countUp(e.target); io.unobserve(e.target);} }),{threshold:.08}) : null;
  window.revealAll=function(sel){
    document.querySelectorAll(sel).forEach(el=>{ if(el._rv) return; el._rv=true; el.classList.add('reveal'); io? io.observe(el) : el.classList.add('in'); });
  };
})();
