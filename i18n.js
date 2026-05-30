/* ============================================================
   i18n — diccionario ES / EN
   ============================================================ */
const I18N = {
  /* nav */
  nav_about:    {es:"Nosotros",        en:"About"},
  nav_services: {es:"Servicios",       en:"Services"},
  nav_dest:     {es:"Destinos",        en:"Destinations"},
  nav_gallery:  {es:"Galería",         en:"Gallery"},
  nav_faq:      {es:"Preguntas",       en:"FAQ"},
  nav_contact:  {es:"Contacto",        en:"Contact"},
  nav_cta:      {es:"Planear mi crucero", en:"Plan my cruise"},

  /* hero */
  hero_script:  {es:"Viajes elevados en el mar", en:"Elevated journeys at sea"},
  hero_h1a:     {es:"Tu crucero, ", en:"Your cruise, "},
  hero_h1b:     {es:"perfecto.",    en:"perfected."},
  hero_lead:    {es:"Más de 50 cruceros y 300 noches en alta mar nos enseñaron la diferencia entre un viaje que cumple y uno que la supera. Diseñamos el tuyo, de principio a fin.",
                 en:"50+ cruises and 300+ nights at sea taught us the difference between a trip that meets expectations and one that exceeds them. We design yours, end to end."},
  hero_cta1:    {es:"Planear mi crucero", en:"Plan my cruise"},
  hero_cta2:    {es:"Conocer a Fabiana y Marco", en:"Meet Fabiana & Marco"},
  hero_scroll:  {es:"Descubre", en:"Discover"},

  /* stats */
  stat1_l:{es:"Cruceros vividos", en:"Cruises experienced"},
  stat2_l:{es:"Noches en el mar", en:"Nights at sea"},
  stat3_l:{es:"Asesoría sin costo", en:"No-cost advising"},
  stat4_l:{es:"Dedicación a tu viaje", en:"Devoted to your trip"},

  /* about */
  about_eye:{es:"Nuestra historia", en:"Our story"},
  about_h2:{es:"No somos una agencia genérica.", en:"We are not a generic agency."},
  about_p1:{es:"Somos Fabiana y Marco, y fundamos The Level Travel porque creemos que cada viaje merece ser perfecto, no solo bueno.",
            en:"We are Fabiana and Marco, and we founded The Level Travel because we believe every journey deserves to be perfect — not just good."},
  about_quote:{es:"Hemos dormido en esos camarotes, comido en esos restaurantes y bajado en esos puertos.",
               en:"We've slept in those cabins, dined in those restaurants and stepped off in those ports."},
  about_p2:{es:"Conocemos de primera mano lo que hace inolvidable un crucero. Si llevas tiempo pensando en tu primer viaje —o en el próximo— estás en el lugar correcto.",
            en:"We know firsthand what makes a cruise unforgettable. If you've been thinking about your first cruise — or your next one — you're in the right place."},
  about_who:{es:"Fabiana & Marco · Fundadores, The Level Travel LLC", en:"Fabiana & Marco · Founders, The Level Travel LLC"},
  seal_sm:{es:"Cruceros vividos", en:"Cruises sailed"},

  /* why / services */
  serv_eye:{es:"Cómo te ayudamos", en:"How we help"},
  serv_h2:{es:"Asesoría real, de gente que ha estado a bordo.", en:"Real advice, from people who've been aboard."},
  serv_sub:{es:"Todo lo que necesitas para reservar con confianza y disfrutar sin preocuparte por los detalles.",
            en:"Everything you need to book with confidence and enjoy without worrying about the details."},
  s1_h:{es:"Asesoría personalizada", en:"Personalized advising"},
  s1_p:{es:"Una conversación honesta sobre tus expectativas, presupuesto y estilo de viaje. Sin costo y sin compromiso.",
        en:"An honest conversation about your expectations, budget and travel style. Free and with no obligation."},
  s2_h:{es:"Reserva de cruceros", en:"Cruise booking"},
  s2_p:{es:"Comparamos líneas, barcos, camarotes e itinerarios para encontrar el que de verdad encaja contigo. Nosotros gestionamos todo.",
        en:"We compare lines, ships, cabins and itineraries to find the one that truly fits you. We handle everything."},
  s3_h:{es:"Acompañamiento total", en:"End-to-end support"},
  s3_p:{es:"Desde la primera idea hasta que regresas a casa. Te guiamos en documentos, excursiones, propinas y cada detalle.",
        en:"From the first idea until you're back home. We guide you through documents, excursions, gratuities and every detail."},

  /* steps */
  steps_eye:{es:"Así trabajamos", en:"How it works"},
  steps_h2:{es:"Tu viaje, en tres pasos simples", en:"Your trip, in three simple steps"},
  st1_h:{es:"Conversamos", en:"We talk"},
  st1_p:{es:"Nos cuentas qué sueñas. Escuchamos tus fechas, presupuesto y a quién viajas acompañando.",
         en:"You tell us your dream. We listen to your dates, budget and who you're travelling with."},
  st2_h:{es:"Diseñamos", en:"We design"},
  st2_p:{es:"Te presentamos opciones cuidadas, con los pros y contras reales de cada barco e itinerario.",
         en:"We present curated options, with the real pros and cons of each ship and itinerary."},
  st3_h:{es:"Navegas", en:"You sail"},
  st3_p:{es:"Reservamos, organizamos cada detalle y te acompañamos hasta que vuelves a casa con recuerdos para siempre.",
         en:"We book, arrange every detail and stay with you until you return home with memories for life."},

  /* destinations */
  dest_eye:{es:"Destinos populares", en:"Popular destinations"},
  dest_h2:{es:"A dónde puedes navegar", en:"Where you can sail"},
  dest_sub:{es:"Algunos de los rincones que conocemos y amamos. ¿No ves el tuyo? Lo armamos a tu medida.",
            en:"A few of the corners we know and love. Don't see yours? We'll build it for you."},
  d1_k:{es:"Caribe & Bahamas", en:"Caribbean & Bahamas"}, d1_h:{es:"Aguas turquesa", en:"Turquoise waters"},
  d1_p:{es:"Playas privadas, parques acuáticos y sol todo el año. Ideal para familias.", en:"Private beaches, water parks and year-round sun. Perfect for families."},
  d2_k:{es:"Fiordos Noruegos", en:"Norwegian Fjords"}, d2_h:{es:"Naturaleza imponente", en:"Breathtaking nature"},
  d2_p:{es:"Montañas, cascadas y pueblos de cuento navegando entre fiordos.", en:"Mountains, waterfalls and storybook villages between the fjords."},
  d3_k:{es:"Mediterráneo", en:"Mediterranean"}, d3_h:{es:"Costas griegas", en:"Greek coastlines"},
  d3_p:{es:"Islas, historia y gastronomía bajo el sol del Mediterráneo.", en:"Islands, history and cuisine under the Mediterranean sun."},
  d4_k:{es:"Asia & Japón", en:"Asia & Japan"}, d4_h:{es:"Oriente milenario", en:"Timeless East"},
  d4_p:{es:"Templos, cultura y paisajes que solo se descubren puerto a puerto.", en:"Temples, culture and landscapes discovered port by port."},

  /* gallery */
  gal_eye:{es:"Momentos reales", en:"Real moments"},
  gal_h2:{es:"Postales de nuestros viajes", en:"Postcards from our journeys"},
  gal_sub:{es:"Fotos tomadas por nosotros, a bordo y en puerto. Esto es lo que te espera.",
           en:"Photos we took ourselves, aboard and ashore. This is what awaits you."},

  /* quote band */
  band_q:{es:"Decidimos que era hora de compartir todo lo que sabemos. Porque cada viaje merece ser perfecto, no solo bueno.",
          en:"We decided it was time to share everything we know. Because every journey deserves to be perfect, not just good."},
  band_by:{es:"— Fabiana & Marco", en:"— Fabiana & Marco"},

  /* faq */
  faq_eye:{es:"Preguntas frecuentes", en:"Frequently asked"},
  faq_h2:{es:"Lo que más nos preguntan", en:"What people ask us most"},
  q1:{es:"¿Tiene algún costo su asesoría?", en:"Is your advising free?"},
  a1:{es:"No. Nuestra asesoría es completamente gratuita y sin compromiso. Vivimos de las líneas de crucero, no de cobrarte a ti, así que reservar con nosotros normalmente cuesta lo mismo —o menos— que hacerlo por tu cuenta.",
      en:"No. Our advising is completely free and with no obligation. We're compensated by the cruise lines, not by you, so booking with us usually costs the same — or less — than doing it yourself."},
  q2:{es:"Nunca he hecho un crucero. ¿Pueden ayudarme?", en:"I've never cruised. Can you help me?"},
  a2:{es:"¡Es nuestra especialidad! Te explicamos todo en lenguaje claro: qué línea encaja contigo, qué camarote elegir, qué incluye y qué no, y cómo aprovechar cada día a bordo.",
      en:"It's our specialty! We explain everything in plain language: which line fits you, which cabin to choose, what's included and what isn't, and how to make the most of every day aboard."},
  q3:{es:"¿Con qué líneas de crucero trabajan?", en:"Which cruise lines do you work with?"},
  a3:{es:"Trabajamos con las principales líneas —Royal Caribbean, Celebrity, Norwegian, Disney, MSC y más— para recomendarte con total libertad la que mejor se adapte a ti, no la que más nos convenga.",
      en:"We work with all the major lines — Royal Caribbean, Celebrity, Norwegian, Disney, MSC and more — so we can freely recommend the one that fits you best, not the one that suits us."},
  q4:{es:"¿Pueden organizar vuelos, hoteles y excursiones?", en:"Can you arrange flights, hotels and excursions?"},
  a4:{es:"Sí. Coordinamos todo el viaje: vuelos, noches de hotel antes o después, traslados y excursiones en cada puerto para que solo te preocupes por disfrutar.",
      en:"Yes. We coordinate the whole trip: flights, pre- or post-cruise hotel nights, transfers and shore excursions, so all you have to do is enjoy."},
  q5:{es:"¿Cómo empiezo?", en:"How do I start?"},
  a5:{es:"Llena el formulario de contacto o escríbenos por WhatsApp. Te respondemos personalmente y agendamos una primera charla sin costo.",
      en:"Fill out the contact form or message us on WhatsApp. We'll reply personally and set up a first no-cost chat."},

  /* newsletter */
  news_eye:{es:"Boletín", en:"Newsletter"},
  news_h2:{es:"Ofertas y consejos, directo a tu correo", en:"Deals & tips, straight to your inbox"},
  news_p:{es:"Únete a nuestra lista y recibe promociones de cruceros, guías de destinos y los secretos que solo se aprenden navegando.",
          en:"Join our list for cruise promotions, destination guides and the secrets you only learn by sailing."},
  news_ph:{es:"Tu correo electrónico", en:"Your email address"},
  news_btn:{es:"Suscribirme", en:"Subscribe"},
  news_note:{es:"Sin spam. Solo lo bueno. Cancela cuando quieras.", en:"No spam. Only the good stuff. Unsubscribe anytime."},
  news_ok:{es:"¡Gracias! Revisa tu correo pronto.", en:"Thank you! Watch your inbox soon."},

  /* contact */
  ct_eye:{es:"Hablemos", en:"Let's talk"},
  ct_h2:{es:"Planea tu próximo crucero con nosotros", en:"Plan your next cruise with us"},
  ct_intro:{es:"Cuéntanos a dónde sueñas ir. Te respondemos personalmente —Fabiana o Marco— para diseñar un viaje hecho a tu medida. Sin costo.",
            en:"Tell us where you dream of going. One of us — Fabiana or Marco — will reply personally to design a trip made just for you. Free of charge."},
  ct_email_l:{es:"Escríbenos", en:"Email us"},
  ct_wa_l:{es:"WhatsApp", en:"WhatsApp"},
  ct_wa_s:{es:"Respuesta rápida", en:"Quick reply"},
  ct_ig_l:{es:"Síguenos", en:"Follow us"},
  ct_reply_l:{es:"Respondemos personalmente", en:"We reply personally"},
  ct_reply_s:{es:"Normalmente en menos de 24 horas", en:"Usually within 24 hours"},

  /* form */
  f_name:{es:"Nombre completo", en:"Full name"},
  f_email:{es:"Correo electrónico", en:"Email"},
  f_phone:{es:"Teléfono / WhatsApp", en:"Phone / WhatsApp"},
  f_dest:{es:"Destino de interés", en:"Destination of interest"},
  f_dest_ph:{es:"Ej. Caribe, Mediterráneo, Alaska…", en:"e.g. Caribbean, Mediterranean, Alaska…"},
  f_dates:{es:"Fechas aproximadas", en:"Approximate dates"},
  f_dates_ph:{es:"Ej. Julio 2026, flexible", en:"e.g. July 2026, flexible"},
  f_travelers:{es:"Número de viajeros", en:"Number of travelers"},
  f_budget:{es:"Presupuesto aproximado (por persona)", en:"Approx. budget (per person)"},
  f_budget_opt:{es:["Selecciona…","Menos de $1,000","$1,000 – $2,500","$2,500 – $5,000","Más de $5,000","Prefiero no decir"],
                en:["Select…","Under $1,000","$1,000 – $2,500","$2,500 – $5,000","Over $5,000","Prefer not to say"]},
  f_trav_opt:{es:["Selecciona…","1 viajero","2 viajeros","3–4 viajeros","5+ / Grupo","Familia con niños"],
              en:["Select…","1 traveler","2 travelers","3–4 travelers","5+ / Group","Family with kids"]},
  f_msg:{es:"Cuéntanos más (opcional)", en:"Tell us more (optional)"},
  f_msg_ph:{es:"Ocasión especial, preferencias, dudas…", en:"Special occasion, preferences, questions…"},
  f_submit:{es:"Enviar solicitud", en:"Send request"},
  f_foot:{es:"Al enviar aceptas que te contactemos sobre tu viaje. No compartimos tus datos.",
          en:"By submitting you agree to be contacted about your trip. We never share your data."},
  f_ok_h:{es:"¡Solicitud enviada!", en:"Request sent!"},
  f_ok_p:{es:"Gracias por escribirnos. Fabiana o Marco te responderán muy pronto para empezar a planear.",
          en:"Thanks for reaching out. Fabiana or Marco will get back to you very soon to start planning."},
  req:{es:"requerido", en:"required"},

  /* footer */
  ft_desc:{es:"Agencia de cruceros fundada por dos viajeros apasionados. Diseñamos experiencias en el mar pensadas en cada detalle.",
           en:"A cruise agency founded by two passionate travelers. We design experiences at sea, considered in every detail."},
  ft_explore:{es:"Explorar", en:"Explore"},
  ft_contact:{es:"Contacto", en:"Contact"},
  ft_follow:{es:"Síguenos", en:"Follow us"},
  ft_rights:{es:"Todos los derechos reservados.", en:"All rights reserved."},
  ft_made:{es:"Viajes elevados en el mar", en:"Elevated journeys at sea"},
};

function applyLang(lang){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.getAttribute('data-i18n');
    if(I18N[k] && I18N[k][lang]!=null) el.textContent = I18N[k][lang];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    const k = el.getAttribute('data-i18n-ph');
    if(I18N[k] && I18N[k][lang]!=null) el.setAttribute('placeholder', I18N[k][lang]);
  });
  document.querySelectorAll('[data-i18n-opt]').forEach(sel=>{
    const k = sel.getAttribute('data-i18n-opt');
    if(I18N[k] && I18N[k][lang]){
      const opts = I18N[k][lang];
      [...sel.options].forEach((o,i)=>{ if(opts[i]!=null) o.textContent = opts[i]; });
    }
  });
  document.querySelectorAll('.lang-toggle button').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang===lang);
  });
  localStorage.setItem('tlt_lang', lang);
}
