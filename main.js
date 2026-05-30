/* ============================================================
   main.js — comportamiento de la landing
   ============================================================ */
(function(){
  /* ---- idioma ---- */
  const saved = localStorage.getItem('tlt_lang') || 'es';
  applyLang(saved);
  document.querySelectorAll('.lang-toggle button').forEach(b=>{
    b.addEventListener('click', ()=> applyLang(b.dataset.lang));
  });

  /* ---- nav scroll ---- */
  const nav = document.querySelector('.nav');
  const onScroll = ()=> nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  /* ---- mobile menu ---- */
  const ham = document.querySelector('.hamburger');
  const mm = document.querySelector('.mobile-menu');
  if(ham){
    ham.addEventListener('click', ()=> mm.classList.add('open'));
    mm.querySelector('.mm-close').addEventListener('click', ()=> mm.classList.remove('open'));
    mm.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mm.classList.remove('open')));
  }

  /* ---- FAQ ---- */
  document.querySelectorAll('.faq').forEach(f=>{
    const btn = f.querySelector('button');
    const ans = f.querySelector('.ans');
    btn.addEventListener('click', ()=>{
      const open = f.classList.contains('open');
      document.querySelectorAll('.faq').forEach(o=>{o.classList.remove('open');o.querySelector('.ans').style.maxHeight=null;});
      if(!open){ f.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
    });
  });

  /* ---- reveal on scroll ---- */
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));

  /* ---- lightbox ---- */
  const lb = document.querySelector('.lightbox');
  const lbImg = lb.querySelector('img');
  document.querySelectorAll('[data-lightbox]').forEach(img=>{
    img.addEventListener('click', ()=>{ lbImg.src = img.getAttribute('data-full') || img.src; lb.classList.add('show'); });
  });
  lb.addEventListener('click', ()=> lb.classList.remove('show'));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') lb.classList.remove('show'); });

  /* ---- contact form ---- */
  const form = document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      form.style.display='none';
      document.querySelector('.form-success').classList.add('show');
    });
  }

  /* ---- newsletter ---- */
  const nl = document.querySelector('.nl-form');
  if(nl){
    nl.addEventListener('submit', e=>{
      e.preventDefault();
      const lang = document.documentElement.lang || 'es';
      nl.innerHTML = '<p style="color:var(--gold-light);font-weight:700;font-size:16px;">'+ (I18N.news_ok[lang]||I18N.news_ok.es) +'</p>';
    });
  }

  /* ---- year ---- */
  const y = document.querySelector('#year');
  if(y) y.textContent = new Date().getFullYear();
})();
