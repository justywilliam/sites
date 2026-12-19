/* ==========================================================
   Salón de Belleza · MVP
   ========================================================== */

/* ---- CONFIGURACIÓN ---- */
const WHATSAPP = "34666942603";

/* Instagram: pega aquí los enlaces de las publicaciones o reels (públicos).
   Ejemplo: "https://www.instagram.com/reel/XXXXXXXXX/"
   Mientras esté vacío se muestran 4 espacios "Próximamente". */
const INSTAGRAM = [];

/* ---- TRADUCCIONES ---- */
const T = {
  en:{
    map_text:"Alicante and surroundings, up to Elche.",
    nav_home:"Home",nav_services:"Services",nav_about:"About",nav_gallery:"Gallery",book:"Book Appointment",
    hero_eyebrow:"Modern hair &amp; beauty studio",hero_title:"Crafted for confidence,<br><em>made to shine.</em>",
    hero_text:"Precision cuts, lived-in colour and restorative rituals for every hair type — in a calm studio where we listen first.",
    see_services:"Explore Services",hero_stat:"Happy guests each month",
    about_eyebrow:"About us",about_title:"A modern studio<br><em>for hair that feels like you.</em>",
    about_text:"At Salón de Belleza, great hair starts with listening. Our stylists combine thoughtful consultation with refined technique to create cuts, colour and styling tailored to your texture, lifestyle and identity.",
    serv_eyebrow:"Our services",serv_title:"Services, tailored<br><em>to the way you live.</em>",
    serv_text:"From a quick refresh to a full transformation, every service begins with a one-to-one consultation and finishes with a plan for home.",
    s1_t:"Lived-in Colour",s1_d:"Balayage, glosses and soft dimension, hand-painted to grow out beautifully.",
    s2_t:"Scalp Therapy",s2_d:"A detoxifying cleanse and pressure-point massage for a healthier foundation.",
    s3_t:"Signature Cut",s3_d:"A consultation-led cut, wash and finish shaped to your texture and routine.",
    s4_t:"Blowout &amp; Waves",s4_d:"Glossy blowouts, soft waves and polished finishes for any day that matters.",
    s5_t:"Repair Rituals",s5_d:"Bond-building and gloss treatments that restore strength, softness and shine.",
    s6_t:"Occasion Styling",s6_d:"Camera-ready styling for weddings, celebrations and special occasions.",
    why_eyebrow:"Why us",why_title:"Why guests keep<br><em>coming back.</em>",
    why_text:"Small details, thoughtful care, and great hair every visit is designed to leave you feeling your best.",
    f1_t:"Expert Stylists",f1_d:"Experienced artists trained in cutting, colour and styling for every hair type.",
    f2_t:"Premium Products",f2_d:"Professional, cruelty-free formulas chosen for healthy, beautiful results.",
    f3_t:"Personalised Care",f3_d:"Every visit starts with a consultation tailored to your hair, style and routine.",
    f4_t:"Clean &amp; Safe",f4_d:"Sterilised tools, fresh linens and a calm, spotless studio every day.",
    love_eyebrow:"Client love",love_word:"Kind words",love_tag:"Client story — 01",
    love_quote:"“I’ve never felt this listened to in a salon. Mara explained every step and gave me the softest, most natural colour I’ve ever had.”",
    love_role:"Hair Colour · Guest since 2021",
    gal_eyebrow:"The gallery",gal_title:"Inside the studio,<br><em>in every detail.</em>",
    gal_text:"Fresh colour, soft texture and the quiet rituals in between — a glimpse of a typical day at our salon.",
    ig_title:"Follow us<br><em>on Instagram.</em>",ig_text:"See our latest work, videos and real client transformations.",ig_follow:"Follow on Instagram",
    ig_slot:"Instagram post",ig_soon:"Coming soon",
    faq_eyebrow:"FAQ",faq_title:"Have questions?<br><em>We’ve got answers.</em>",
    faq_text:"Everything you need to know before your first visit. Can’t find what you’re looking for? Our team is happy to help.",
    faq_box_t:"Still curious?",faq_box_d:"We reply within the hour, seven days a week.",contact_us:"Contact Us",
    q1:"What services do you offer?",a1:"Precision cuts, lived-in colour, blowouts and styling, repair treatments, scalp therapy and bridal or occasion hair — for every hair type, texture and length.",
    q2:"How do I book an appointment?",a2:"Fill in the contact form and WhatsApp will open with your details. You can also call or message us directly at +34 666 942 603.",
    q3:"Do you accept walk-ins?",a3:"Yes, when we have a free slot. To secure your spot, we recommend booking in advance.",
    q4:"How long does an appointment take?",a4:"It depends on the service: a cut takes about 45 minutes and a full colour or treatment can take 2 to 3 hours. We’ll confirm when you book.",
    q5:"What products do you use?",a5:"We work with professional, cruelty-free brands chosen to care for the health of your hair.",
    q6:"Can I reschedule my appointment?",a6:"Of course. Let us know at least 24 hours in advance and we’ll find you another day and time.",
    ct_eyebrow:"Get in touch",ct_title:"Let’s create<br><em>your next look.</em>",ct_text:"Have a question, need help choosing a service, or ready to book?",
    phone:"Phone",f_title:"Send us a message",f_req:"Fields marked * are required.",f_name:"Full Name *",f_name_ph:"Jane Doe",
    f_service:"Service",o0:"Choose a service",o1:"Hair Colour",o2:"Signature Haircut",o3:"Hair Styling",o4:"Hair Treatments",o5:"Scalp Care",o6:"Bridal / Occasion Styling",o7:"Other",
    f_msg:"Message *",f_msg_ph:"Tell us about the look you have in mind...",f_send:"Send Message",
    foot_desc:"A modern hair &amp; beauty studio, crafting cuts, colour and care that feel unmistakably you.",
    foot_explore:"Explore",foot_visit:"Visit",foot_addr:"Add address",foot_hours:"Hours",
    h1:"Mon – Fri · 9am – 8pm",h2:"Saturday · 9am – 6pm",h3:"Sunday · 10am – 5pm",
    foot_copy:"© 2026 Salón de Belleza. All rights reserved.",
    wa_hi:"Hello! I'd like to book an appointment.",wa_name:"Name",wa_phone:"Phone",wa_service:"Service",wa_msg:"Message"
  },
  fr:{
    map_text:"Alicante et ses environs, jusqu’à Elche.",
    nav_home:"Accueil",nav_services:"Services",nav_about:"À propos",nav_gallery:"Galerie",book:"Prendre rendez-vous",
    hero_eyebrow:"Studio moderne de coiffure et beauté",hero_title:"Pensé pour votre confiance,<br><em>fait pour briller.</em>",
    hero_text:"Coupes précises, couleur naturelle et rituels réparateurs pour tous les types de cheveux, dans un studio calme où l’on vous écoute d’abord.",
    see_services:"Voir les services",hero_stat:"Clientes ravies chaque mois",
    about_eyebrow:"À propos",about_title:"Un studio moderne<br><em>pour des cheveux qui vous ressemblent.</em>",
    about_text:"Chez Salón de Belleza, de beaux cheveux commencent par l’écoute. Nos coiffeuses associent une consultation attentive à une technique raffinée pour créer coupes, couleurs et coiffures adaptées à votre texture, votre mode de vie et votre identité.",
    serv_eyebrow:"Nos services",serv_title:"Des services pensés<br><em>pour votre façon de vivre.</em>",
    serv_text:"D’une simple retouche à une transformation complète, chaque service commence par une consultation personnalisée et se termine par un plan pour la maison.",
    s1_t:"Couleur naturelle",s1_d:"Balayage, gloss et nuances douces, peints à la main pour une repousse élégante.",
    s2_t:"Soin du cuir chevelu",s2_d:"Nettoyage détox et massage des points de pression pour une base plus saine.",
    s3_t:"Coupe signature",s3_d:"Coupe avec consultation, shampoing et finition adaptés à votre texture et votre routine.",
    s4_t:"Brushing et ondulations",s4_d:"Brushings brillants, ondulations douces et finitions soignées pour chaque jour important.",
    s5_t:"Rituels réparateurs",s5_d:"Soins reconstructeurs et gloss qui redonnent force, douceur et éclat.",
    s6_t:"Coiffures d’événement",s6_d:"Coiffures prêtes pour la photo pour mariages, fêtes et occasions spéciales.",
    why_eyebrow:"Pourquoi nous",why_title:"Pourquoi nos clientes<br><em>reviennent toujours.</em>",
    why_text:"Petits détails, soin attentif et de beaux cheveux à chaque visite, pour que vous repartiez rayonnante.",
    f1_t:"Coiffeuses expertes",f1_d:"Des artistes expérimentées, formées à la coupe, la couleur et la coiffure pour tous les cheveux.",
    f2_t:"Produits premium",f2_d:"Formules professionnelles et cruelty-free, choisies pour un résultat sain et beau.",
    f3_t:"Soin personnalisé",f3_d:"Chaque visite commence par une consultation adaptée à vos cheveux, votre style et votre routine.",
    f4_t:"Propre et sûr",f4_d:"Outils stérilisés, linge propre et un studio calme et impeccable chaque jour.",
    love_eyebrow:"Avis clientes",love_word:"Avis",love_tag:"Histoire de cliente — 01",
    love_quote:"“Je ne me suis jamais sentie aussi écoutée dans un salon. Mara m’a expliqué chaque étape et m’a fait la couleur la plus douce et naturelle que j’aie jamais eue.”",
    love_role:"Couleur · Cliente depuis 2021",
    gal_eyebrow:"La galerie",gal_title:"Dans le studio,<br><em>dans chaque détail.</em>",
    gal_text:"Couleur fraîche, texture douce et les petits rituels entre les deux : un aperçu d’une journée au salon.",
    ig_title:"Suivez-nous<br><em>sur Instagram.</em>",ig_text:"Découvrez nos dernières réalisations, vidéos et vraies transformations de clientes.",ig_follow:"Suivre sur Instagram",
    ig_slot:"Publication Instagram",ig_soon:"Bientôt",
    faq_eyebrow:"Questions fréquentes",faq_title:"Des questions ?<br><em>Nous avons les réponses.</em>",
    faq_text:"Tout ce qu’il faut savoir avant votre première visite. Vous ne trouvez pas ? Notre équipe se fera un plaisir de vous aider.",
    faq_box_t:"Encore des doutes ?",faq_box_d:"Nous répondons en moins d’une heure, sept jours sur sept.",contact_us:"Contactez-nous",
    q1:"Quels services proposez-vous ?",a1:"Coupes précises, couleur naturelle, brushing et coiffage, soins réparateurs, soin du cuir chevelu et coiffures de mariée ou d’événement, pour tous les cheveux.",
    q2:"Comment prendre rendez-vous ?",a2:"Remplissez le formulaire et WhatsApp s’ouvrira avec vos informations. Vous pouvez aussi nous appeler ou écrire au +34 666 942 603.",
    q3:"Acceptez-vous sans rendez-vous ?",a3:"Oui, s’il y a une place libre. Pour être sûre d’avoir votre créneau, nous conseillons de réserver à l’avance.",
    q4:"Combien de temps dure un rendez-vous ?",a4:"Cela dépend du service : une coupe dure environ 45 minutes, une couleur ou un soin complet de 2 à 3 heures. Nous vous le confirmons à la réservation.",
    q5:"Quels produits utilisez-vous ?",a5:"Nous travaillons avec des marques professionnelles et cruelty-free, choisies pour la santé de vos cheveux.",
    q6:"Puis-je modifier mon rendez-vous ?",a6:"Bien sûr. Prévenez-nous au moins 24 heures à l’avance et nous vous trouverons un autre créneau.",
    ct_eyebrow:"Contact",ct_title:"Créons ensemble<br><em>votre prochain look.</em>",ct_text:"Une question, besoin d’aide pour choisir un service ou envie de réserver ?",
    phone:"Téléphone",f_title:"Envoyez-nous un message",f_req:"Les champs marqués * sont obligatoires.",f_name:"Nom complet *",f_name_ph:"Marie Dupont",
    f_service:"Service",o0:"Choisissez un service",o1:"Couleur",o2:"Coupe signature",o3:"Coiffage",o4:"Soins capillaires",o5:"Soin du cuir chevelu",o6:"Mariée / Événement",o7:"Autre",
    f_msg:"Message *",f_msg_ph:"Parlez-nous du look que vous imaginez...",f_send:"Envoyer le message",
    foot_desc:"Un studio moderne de coiffure et beauté, avec des coupes, couleurs et soins qui vous ressemblent.",
    foot_explore:"Explorer",foot_visit:"Nous rendre visite",foot_addr:"Ajouter l’adresse",foot_hours:"Horaires",
    h1:"Lun – Ven · 9h – 20h",h2:"Samedi · 9h – 18h",h3:"Dimanche · 10h – 17h",
    foot_copy:"© 2026 Salón de Belleza. Tous droits réservés.",
    wa_hi:"Bonjour ! Je voudrais prendre rendez-vous.",wa_name:"Nom",wa_phone:"Téléphone",wa_service:"Service",wa_msg:"Message"
  },
  pt:{
    map_text:"Alicante e arredores, até Elche.",
    nav_home:"Início",nav_services:"Serviços",nav_about:"Sobre",nav_gallery:"Galeria",book:"Agendar horário",
    hero_eyebrow:"Estúdio moderno de cabelo e beleza",hero_title:"Feito para sua confiança,<br><em>criado para brilhar.</em>",
    hero_text:"Cortes precisos, cor natural e rituais reparadores para todo tipo de cabelo, em um estúdio tranquilo onde primeiro ouvimos você.",
    see_services:"Ver serviços",hero_stat:"Clientes felizes todo mês",
    about_eyebrow:"Sobre nós",about_title:"Um estúdio moderno<br><em>para um cabelo com a sua cara.</em>",
    about_text:"No Salón de Belleza, um cabelo incrível começa com escuta. Nossas profissionais unem uma consulta atenciosa a uma técnica refinada para criar cortes, cor e penteados de acordo com sua textura, seu estilo de vida e sua identidade.",
    serv_eyebrow:"Nossos serviços",serv_title:"Serviços pensados<br><em>para o seu jeito de viver.</em>",
    serv_text:"De um retoque rápido a uma transformação completa, todo serviço começa com uma consulta individual e termina com um plano de cuidados para casa.",
    s1_t:"Cor natural",s1_d:"Balayage, gloss e nuances suaves, pintados à mão para crescer lindamente.",
    s2_t:"Terapia capilar",s2_d:"Limpeza detox e massagem em pontos de pressão para uma base mais saudável.",
    s3_t:"Corte exclusivo",s3_d:"Corte com consulta, lavagem e finalização de acordo com sua textura e rotina.",
    s4_t:"Escova e ondas",s4_d:"Escovas brilhantes, ondas suaves e acabamentos impecáveis para qualquer dia especial.",
    s5_t:"Rituais reparadores",s5_d:"Tratamentos de reconstrução e brilho que devolvem força, maciez e luz.",
    s6_t:"Penteados para eventos",s6_d:"Penteados prontos para as fotos em casamentos, festas e ocasiões especiais.",
    why_eyebrow:"Por que nós",why_title:"Por que nossas clientes<br><em>sempre voltam.</em>",
    why_text:"Pequenos detalhes, cuidado atencioso e um ótimo resultado em cada visita, para você sair se sentindo incrível.",
    f1_t:"Profissionais experientes",f1_d:"Artistas com experiência, formadas em corte, cor e penteado para todo tipo de cabelo.",
    f2_t:"Produtos premium",f2_d:"Fórmulas profissionais e cruelty-free, escolhidas para um resultado saudável e bonito.",
    f3_t:"Atendimento personalizado",f3_d:"Cada visita começa com uma consulta feita para o seu cabelo, estilo e rotina.",
    f4_t:"Limpo e seguro",f4_d:"Ferramentas esterilizadas, toalhas limpas e um estúdio tranquilo e impecável todos os dias.",
    love_eyebrow:"Depoimentos",love_word:"Depoimentos",love_tag:"História de cliente — 01",
    love_quote:"“Nunca me senti tão ouvida em um salão. A Mara explicou cada passo e me deixou com a cor mais suave e natural que já tive.”",
    love_role:"Coloração · Cliente desde 2021",
    gal_eyebrow:"A galeria",gal_title:"Dentro do estúdio,<br><em>em cada detalhe.</em>",
    gal_text:"Cor fresca, textura suave e os pequenos rituais do dia a dia: um pouco de como é um dia no nosso salão.",
    ig_title:"Siga-nos<br><em>no Instagram.</em>",ig_text:"Veja nossos trabalhos mais recentes, vídeos e transformações reais de clientes.",ig_follow:"Seguir no Instagram",
    ig_slot:"Publicação do Instagram",ig_soon:"Em breve",
    faq_eyebrow:"Perguntas frequentes",faq_title:"Tem dúvidas?<br><em>Temos as respostas.</em>",
    faq_text:"Tudo o que você precisa saber antes da primeira visita. Não encontrou? Nossa equipe terá prazer em ajudar.",
    faq_box_t:"Ainda tem dúvidas?",faq_box_d:"Respondemos em menos de uma hora, sete dias por semana.",contact_us:"Fale conosco",
    q1:"Quais serviços vocês oferecem?",a1:"Cortes precisos, cor natural, escova e penteados, tratamentos reparadores, terapia capilar e penteados para noivas e eventos, para todo tipo de cabelo.",
    q2:"Como faço para agendar?",a2:"Preencha o formulário de contato e o WhatsApp abrirá com seus dados. Você também pode ligar ou mandar mensagem para +34 666 942 603.",
    q3:"Atendem sem horário marcado?",a3:"Sim, se houver horário livre. Para garantir sua vaga, recomendamos agendar com antecedência.",
    q4:"Quanto tempo dura um atendimento?",a4:"Depende do serviço: um corte leva cerca de 45 minutos e uma coloração ou tratamento completo pode levar de 2 a 3 horas. Confirmamos ao agendar.",
    q5:"Quais produtos vocês usam?",a5:"Trabalhamos com marcas profissionais e cruelty-free, escolhidas para cuidar da saúde do seu cabelo.",
    q6:"Posso remarcar meu horário?",a6:"Claro. Avise com pelo menos 24 horas de antecedência e encontramos outro dia e horário.",
    ct_eyebrow:"Contato",ct_title:"Vamos criar juntas<br><em>seu próximo visual.</em>",ct_text:"Tem alguma dúvida, precisa de ajuda para escolher um serviço ou quer agendar?",
    phone:"Telefone",f_title:"Envie uma mensagem",f_req:"Os campos com * são obrigatórios.",f_name:"Nome completo *",f_name_ph:"Maria Silva",
    f_service:"Serviço",o0:"Escolha um serviço",o1:"Coloração",o2:"Corte exclusivo",o3:"Penteado",o4:"Tratamentos capilares",o5:"Cuidado do couro cabeludo",o6:"Noivas / Eventos",o7:"Outro",
    f_msg:"Mensagem *",f_msg_ph:"Conte para nós o visual que você imagina...",f_send:"Enviar mensagem",
    foot_desc:"Um estúdio moderno de cabelo e beleza, com cortes, cor e cuidados que têm a sua cara.",
    foot_explore:"Explore",foot_visit:"Visite-nos",foot_addr:"Colocar endereço",foot_hours:"Horário",
    h1:"Seg – Sex · 9h – 20h",h2:"Sábado · 9h – 18h",h3:"Domingo · 10h – 17h",
    foot_copy:"© 2026 Salón de Belleza. Todos os direitos reservados.",
    wa_hi:"Olá! Quero agendar um horário.",wa_name:"Nome",wa_phone:"Telefone",wa_service:"Serviço",wa_msg:"Mensagem"
  }
};
/* Textos en español que solo usa el JavaScript (el resto se lee del HTML) */
const ES_EXTRA = {ig_slot:"Publicación de Instagram",ig_soon:"Próximamente",
  wa_hi:"¡Hola! Quiero reservar una cita.",wa_name:"Nombre",wa_phone:"Teléfono",wa_service:"Servicio",wa_msg:"Mensaje"};

const FLAGS = {
  es:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/></svg>',
  en:'<svg viewBox="0 0 60 30"><clipPath id="u"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="v"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><g clip-path="url(#u)"><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#v)" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></svg>',
  fr:'<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#002395"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ED2939"/></svg>',
  pt:'<svg viewBox="0 0 30 20"><rect width="12" height="20" fill="#006600"/><rect x="12" width="18" height="20" fill="#FF0000"/><circle cx="12" cy="10" r="4" fill="#FFCC00"/><circle cx="12" cy="10" r="2.6" fill="#fff" stroke="#FF0000" stroke-width="1.2"/></svg>'
};
const NAMES = {es:"Español",en:"English",fr:"Français",pt:"Português"};

/* guardar el español original del HTML */
const ES = Object.assign({}, ES_EXTRA);
document.querySelectorAll("[data-i18n]").forEach(el => { ES[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll("[data-i18n-ph]").forEach(el => { ES[el.dataset.i18nPh] = el.placeholder; });

let lang = "es";
function t(k){ return (lang === "es" ? ES : (T[lang] || {}))[k] ?? ES[k] ?? k; }

function setLang(l){
  lang = T[l] || l === "es" ? l : "es";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.getElementById("flagNow").innerHTML = FLAGS[lang];
  document.querySelectorAll(".lang-menu li").forEach(li => li.classList.toggle("on", li.dataset.l === lang));
  renderInstagram();
  try{ localStorage.setItem("salon-idioma", lang); }catch(e){}
}

/* menú de idiomas */
const langBox = document.getElementById("lang");
const langMenu = document.getElementById("langMenu");
Object.keys(NAMES).forEach(k => {
  const li = document.createElement("li");
  li.dataset.l = k;
  li.innerHTML = `<span class="flag">${FLAGS[k]}</span>${NAMES[k]}`;
  li.onclick = () => { setLang(k); langBox.classList.remove("open"); };
  langMenu.appendChild(li);
});
document.getElementById("langBtn").onclick = e => { e.stopPropagation(); langBox.classList.toggle("open"); };
document.addEventListener("click", () => langBox.classList.remove("open"));

/* menú móvil */
const burger = document.getElementById("burger");
const mm = document.getElementById("mobileMenu");
burger.onclick = () => { burger.classList.toggle("on"); mm.classList.toggle("open"); };
mm.querySelectorAll("a").forEach(a => a.onclick = () => { burger.classList.remove("on"); mm.classList.remove("open"); });

/* animaciones al hacer scroll (aparecer + zoom) */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
}), {threshold: .15});
document.querySelectorAll(".reveal,.zoom-in").forEach(el => io.observe(el));

/* hero: carrusel de fotos con zoom suave */
(function(){
  const slides=[...document.querySelectorAll("#heroSlides .slide")];
  const dots=document.getElementById("heroDots");
  let i=0, timer;
  slides.forEach((_,k)=>{const b=document.createElement("button");b.setAttribute("aria-label","Foto "+(k+1));b.onclick=()=>{go(k);restart();};dots.appendChild(b);});
  function go(k){slides[i].classList.remove("on");dots.children[i].classList.remove("on");i=(k+slides.length)%slides.length;slides[i].classList.add("on");dots.children[i].classList.add("on");}
  function restart(){clearInterval(timer);timer=setInterval(()=>go(i+1),5000);}
  dots.children[0].classList.add("on");restart();
})();

/* galería infinita: duplicar fotos */
const track = document.getElementById("track");
track.innerHTML += track.innerHTML;

/* Instagram */
function renderInstagram(){
  const grid = document.getElementById("igGrid");
  if (!INSTAGRAM.length){
    const icon = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>';
    grid.innerHTML = Array(4).fill(0).map(() =>
      `<a class="ig-slot" href="https://www.instagram.com/" target="_blank" rel="noopener">${icon}<strong>${t("ig_slot")}</strong><span>${t("ig_soon")}</span></a>`).join("");
    return;
  }
  if (grid.dataset.done) return;
  grid.dataset.done = 1;
  grid.innerHTML = INSTAGRAM.map(u =>
    `<div class="ig-post"><blockquote class="instagram-media" data-instgrm-permalink="${u}" data-instgrm-version="14"></blockquote></div>`).join("");
  const s = document.createElement("script");
  s.src = "https://www.instagram.com/embed.js"; s.async = true;
  document.body.appendChild(s);
}

/* formulario -> WhatsApp */
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const sel = document.getElementById("fServ");
  const serv = sel.value ? sel.options[sel.selectedIndex].text : "";
  const lines = [
    t("wa_hi"), "",
    `*${t("wa_name")}:* ${v("fNom")}`,
    `*Email:* ${v("fMail")}`,
    v("fTel") ? `*${t("wa_phone")}:* ${v("fTel")}` : "",
    serv ? `*${t("wa_service")}:* ${serv}` : "",
    `*${t("wa_msg")}:* ${v("fMsg")}`
  ].filter((x, i) => x !== "" || i === 1);
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
});

/* mapa de la zona (Alicante hasta Elche) */
(function(){
  const el=document.getElementById("mapa");
  if(!el||!window.L)return;
  const m=L.map(el,{scrollWheelZoom:false,zoomControl:true}).setView([38.36,-0.53],10);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"&copy; OpenStreetMap"}).addTo(m);
  L.circle([38.36,-0.54],{radius:19500,color:"#6B4F32",weight:2,fillColor:"#B99762",fillOpacity:.18}).addTo(m);
  [["Alicante",38.3452,-0.4810,"bottom"],["San Vicente del Raspeig",38.3964,-0.5255,"left"],["San Juan",38.4014,-0.4366,"bottom"],["El Campello",38.4286,-0.3972,"right"],["Mutxamel",38.4141,-0.4459,"top"],["Elche",38.2669,-0.6984,"left"]].forEach(p=>{
    const off={top:[0,-6],bottom:[0,6],left:[-6,0],right:[6,0]}[p[3]];
    L.circleMarker([p[1],p[2]],{radius:6,color:"#fff",weight:2,fillColor:"#6B4F32",fillOpacity:1}).addTo(m).bindTooltip(p[0],{permanent:true,direction:p[3],offset:off,className:"pueblo"});
  });
})();

/* botón WhatsApp flotante: aparece a los 15 segundos */
const waF=document.getElementById("waFloat");
function waFloatLink(){ waF.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t("wa_hi"))}`; }
waF.addEventListener("click", waFloatLink);
setTimeout(()=>{ waFloatLink(); waF.classList.add("show"); }, 15000);

/* idioma inicial */
let saved = null;
try{ saved = localStorage.getItem("salon-idioma"); }catch(e){}
setLang(saved || "es");
