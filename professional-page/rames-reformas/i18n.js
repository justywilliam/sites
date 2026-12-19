/* Rames: selector de idioma con banderas (es, de, fr, en) */
(function () {
  const LANGS = [
    ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français'], ['en', 'English']
  ];
  let fid = 0;
  const flag = code => {
    const id = 'uk' + (fid++);
    const f = {
      es: '<rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/>',
      de: '<rect width="60" height="40" fill="#000"/><rect y="13.33" width="60" height="13.34" fill="#DD0000"/><rect y="26.67" width="60" height="13.33" fill="#FFCE00"/>',
      fr: '<rect width="60" height="40" fill="#fff"/><rect width="20" height="40" fill="#002654"/><rect x="40" width="20" height="40" fill="#CE1126"/>',
      en: '<clipPath id="' + id + '"><path d="M30,20h30v20zv20h-30zh-30v-20zv-20h30z"/></clipPath><rect width="60" height="40" fill="#012169"/><path d="M0,0L60,40M60,0L0,40" stroke="#fff" stroke-width="8"/><path d="M0,0L60,40M60,0L0,40" clip-path="url(#' + id + ')" stroke="#C8102E" stroke-width="5"/><path d="M30,0v40M0,20h60" stroke="#fff" stroke-width="12"/><path d="M30,0v40M0,20h60" stroke="#C8102E" stroke-width="7"/>'
    }[code];
    return '<svg class="flag" viewBox="0 0 60 40" aria-hidden="true">' + f + '</svg>';
  };

  // Traducciones: texto original en español -> [alemán, francés, inglés]
  const T = {
    'Inicio': ['Start', 'Accueil', 'Home'],
    'Servicios': ['Leistungen', 'Services', 'Services'],
    'Antes y después': ['Vorher und nachher', 'Avant et après', 'Before and after'],
    'Opiniones': ['Bewertungen', 'Avis', 'Reviews'],
    'Contacto': ['Kontakt', 'Contact', 'Contact'],
    'Pinturas y Reformas': ['Malerarbeiten & Renovierungen', 'Peinture & Rénovation', 'Painting & Renovations'],
    'Pinturas y reformas en Alicante': ['Malerarbeiten und Renovierungen in Alicante', 'Peinture et rénovation à Alicante', 'Painting and renovations in Alicante'],
    'Tu casa,': ['Ihr Zuhause,', 'Votre maison,', 'Your home,'],
    'como nueva.': ['wie neu.', 'comme neuve.', 'like new.'],
    'Pintamos y reformamos tu piso, casa o local. Trabajo limpio, precio claro y trato directo.': ['Wir streichen und renovieren Ihre Wohnung, Ihr Haus oder Ihr Geschäft. Saubere Arbeit, klare Preise und direkter Kontakt.', 'Nous peignons et rénovons votre appartement, votre maison ou votre local. Travail propre, prix clair et contact direct.', 'We paint and renovate your flat, house or business premises. Clean work, clear prices and direct contact.'],
    'Pide presupuesto gratis': ['Kostenloses Angebot anfordern', 'Demander un devis gratuit', 'Get a free quote'],
    'Ver trabajos': ['Arbeiten ansehen', 'Voir nos travaux', 'See our work'],
    'Presupuesto sin compromiso': ['Unverbindliches Angebot', 'Devis sans engagement', 'No-obligation quote'],
    'Alicante y alrededores': ['Alicante und Umgebung', 'Alicante et ses environs', 'Alicante and surrounding areas'],
    'Respuesta rápida por WhatsApp': ['Schnelle Antwort per WhatsApp', 'Réponse rapide sur WhatsApp', 'Quick reply on WhatsApp'],
    'Lo que hacemos': ['Was wir machen', 'Ce que nous faisons', 'What we do'],
    'Consultar': ['Anfragen', 'Nous consulter', 'Ask us'],
    'Pintura interior': ['Innenanstrich', 'Peinture intérieure', 'Interior painting'],
    'Paredes y techos con acabado limpio.': ['Wände und Decken mit sauberem Finish.', 'Murs et plafonds avec une finition soignée.', 'Walls and ceilings with a clean finish.'],
    'Fachadas y exteriores': ['Fassaden und Außenbereiche', 'Façades et extérieurs', 'Façades and exteriors'],
    'Pintura de fachadas, muros y terrazas.': ['Anstrich von Fassaden, Mauern und Terrassen.', 'Peinture de façades, murs et terrasses.', 'Painting of façades, walls and terraces.'],
    'Cocinas': ['Küchen', 'Cuisines', 'Kitchens'],
    'Reforma completa o cambio de muebles y encimera.': ['Komplettrenovierung oder neue Schränke und Arbeitsplatte.', 'Rénovation complète ou nouveaux meubles et plan de travail.', 'Full renovation or new units and worktop.'],
    'Baños': ['Bäder', 'Salles de bain', 'Bathrooms'],
    'Plato de ducha, alicatado y muebles nuevos.': ['Duschwanne, Fliesen und neue Möbel.', 'Receveur de douche, carrelage et meubles neufs.', 'Shower tray, tiling and new furniture.'],
    'Reformas integrales': ['Komplettsanierungen', 'Rénovations complètes', 'Full renovations'],
    'Pisos y casas, de principio a fin.': ['Wohnungen und Häuser, von Anfang bis Ende.', 'Appartements et maisons, du début à la fin.', 'Flats and houses, from start to finish.'],
    'Salones y dormitorios': ['Wohn- und Schlafzimmer', 'Salons et chambres', 'Living rooms and bedrooms'],
    'Suelos, techos, puertas y pintura.': ['Böden, Decken, Türen und Anstrich.', 'Sols, plafonds, portes et peinture.', 'Floors, ceilings, doors and painting.'],
    'Mueve la barra y compara': ['Schieben Sie den Regler und vergleichen Sie', 'Déplacez la barre et comparez', 'Move the slider and compare'],
    'Antes': ['Vorher', 'Avant', 'Before'],
    'Después': ['Nachher', 'Après', 'After'],
    'Cocina': ['Küche', 'Cuisine', 'Kitchen'],
    'Reforma completa de cocina': ['Komplette Küchenrenovierung', 'Rénovation complète de cuisine', 'Complete kitchen renovation'],
    'Salón': ['Wohnzimmer', 'Salon', 'Living room'],
    'Salón renovado con pintura y techos nuevos': ['Renoviertes Wohnzimmer mit neuem Anstrich und neuen Decken', 'Salon rénové avec peinture et plafonds neufs', 'Living room renovated with new paint and ceilings'],
    'Reforma integral': ['Komplettsanierung', 'Rénovation complète', 'Full renovation'],
    'Vivienda reformada de arriba abajo': ['Von oben bis unten renovierte Wohnung', 'Logement rénové de fond en comble', 'Home renovated from top to bottom'],
    'Fotos de ejemplo. Se sustituirán por trabajos reales de Rames.': ['Beispielfotos. Sie werden durch echte Arbeiten von Rames ersetzt.', 'Photos d’exemple. Elles seront remplacées par de vrais travaux de Rames.', 'Sample photos. They will be replaced with real Rames projects.'],
    'Así de fácil': ['So einfach geht’s', 'C’est simple', 'It’s that easy'],
    'Cómo trabajamos': ['So arbeiten wir', 'Comment nous travaillons', 'How we work'],
    'Escríbenos': ['Schreiben Sie uns', 'Écrivez-nous', 'Message us'],
    'Mándanos por WhatsApp qué quieres hacer y, si puedes, unas fotos.': ['Schicken Sie uns per WhatsApp, was Sie vorhaben, und wenn möglich ein paar Fotos.', 'Envoyez-nous sur WhatsApp ce que vous souhaitez faire et, si possible, quelques photos.', 'Tell us on WhatsApp what you want done and, if you can, send a few photos.'],
    'Presupuesto gratis': ['Kostenloses Angebot', 'Devis gratuit', 'Free quote'],
    'Vamos a verlo y te damos un precio cerrado, sin sorpresas.': ['Wir sehen es uns an und nennen Ihnen einen Festpreis, ohne Überraschungen.', 'Nous venons voir et vous donnons un prix ferme, sans surprises.', 'We come to see it and give you a fixed price, with no surprises.'],
    'Obra terminada': ['Fertige Arbeit', 'Travaux terminés', 'Job done'],
    'Hacemos el trabajo en el plazo acordado y te lo dejamos limpio.': ['Wir erledigen die Arbeit im vereinbarten Zeitraum und hinterlassen alles sauber.', 'Nous réalisons les travaux dans les délais convenus et laissons tout propre.', 'We finish the work on the agreed date and leave everything clean.'],
    'Lo que dicen nuestros clientes': ['Was unsere Kunden sagen', 'Ce que disent nos clients', 'What our clients say'],
    'Aquí va la opinión real de un cliente (por ejemplo, copiada de Google).': ['Hier steht die echte Bewertung eines Kunden (zum Beispiel von Google).', 'Ici, l’avis réel d’un client (par exemple, copié de Google).', 'A real client review goes here (for example, copied from Google).'],
    'Nombre del cliente': ['Name des Kunden', 'Nom du client', 'Client name'],
    'Espacio reservado: poner aquí opiniones reales de clientes antes de publicar.': ['Platzhalter: Vor der Veröffentlichung hier echte Kundenbewertungen einfügen.', 'Espace réservé : mettre ici de vrais avis clients avant la publication.', 'Placeholder: add real client reviews here before publishing.'],
    '¿Hablamos de': ['Sprechen wir über', 'Parlons de', 'Shall we talk about'],
    'tu obra?': ['Ihr Projekt?', 'votre projet ?', 'your project?'],
    'Escríbenos por WhatsApp y te respondemos lo antes posible. Trabajamos en Alicante y alrededores.': ['Schreiben Sie uns per WhatsApp und wir antworten so schnell wie möglich. Wir arbeiten in Alicante und Umgebung.', 'Écrivez-nous sur WhatsApp et nous vous répondrons au plus vite. Nous travaillons à Alicante et ses environs.', 'Message us on WhatsApp and we will reply as soon as possible. We work in Alicante and the surrounding areas.'],
    'Escribir por WhatsApp': ['Per WhatsApp schreiben', 'Écrire sur WhatsApp', 'Message on WhatsApp'],
    'Tu nombre': ['Ihr Name', 'Votre nom', 'Your name'],
    '¿Qué necesitas?': ['Was brauchen Sie?', 'De quoi avez-vous besoin ?', 'What do you need?'],
    'Pintura exterior / fachada': ['Außenanstrich / Fassade', 'Peinture extérieure / façade', 'Exterior painting / façade'],
    'Reforma de cocina': ['Küchenrenovierung', 'Rénovation de cuisine', 'Kitchen renovation'],
    'Reforma de baño': ['Badrenovierung', 'Rénovation de salle de bain', 'Bathroom renovation'],
    'Otro trabajo': ['Andere Arbeit', 'Autre travail', 'Other job'],
    'Zona': ['Gebiet', 'Zone', 'Area'],
    'Enviar por WhatsApp': ['Per WhatsApp senden', 'Envoyer sur WhatsApp', 'Send on WhatsApp'],
    'El': ['Der', 'Le', 'The'],
    'león': ['Löwe', 'lion', 'lion'],
    'de Pinturas y Reformas': ['der Malerarbeiten und Renovierungen', 'de la peinture et de la rénovation', 'of painting and renovations'],
    'Rames Pinturas y Reformas · Fotos de ejemplo: Unsplash': ['Rames Malerarbeiten & Renovierungen · Beispielfotos: Unsplash', 'Rames Peinture & Rénovation · Photos d’exemple : Unsplash', 'Rames Painting & Renovations · Sample photos: Unsplash'],
    'Ej.: Laura': ['z. B.: Laura', 'Ex. : Laura', 'E.g.: Laura'],
    'Ej.: Alicante centro': ['z. B.: Alicante Zentrum', 'Ex. : Alicante centre', 'E.g.: Alicante centre'],
    'Cambiar entre fondo negro y blanco': ['Zwischen schwarzem und weißem Hintergrund wechseln', 'Basculer entre fond noir et fond blanc', 'Switch between black and white background'],
    'Fondo negro / blanco': ['Schwarzer / weißer Hintergrund', 'Fond noir / blanc', 'Black / white background'],
    "Pintores y reformistas en Alicante": ["Maler und Renovierungsprofis in Alicante", "Peintres et rénovateurs à Alicante", "Painters and renovation experts in Alicante"],
    "Tu reforma,": ["Ihre Renovierung,", "Votre rénovation,", "Your renovation,"],
    "sin sorpresas.": ["ohne Überraschungen.", "sans surprises.", "no surprises."],
    "Precio cerrado antes de empezar, fechas que se cumplen y tu casa limpia al terminar.": ["Festpreis vor Arbeitsbeginn, eingehaltene Termine und ein sauberes Zuhause am Ende.", "Prix ferme avant de commencer, délais respectés et maison propre à la fin.", "A fixed price before we start, deadlines we keep and a clean home when we finish."],
    "Presupuesto gratis y sin compromiso": ["Kostenloses, unverbindliches Angebot", "Devis gratuit et sans engagement", "Free, no-obligation quote"],
    "Tu reforma en 3 pasos": ["Ihre Renovierung in 3 Schritten", "Votre rénovation en 3 étapes", "Your renovation in 3 steps"],
    "Mándanos unas fotos": ["Schicken Sie uns ein paar Fotos", "Envoyez-nous quelques photos", "Send us a few photos"],
    "Por WhatsApp, en 2 minutos. Sin llamadas ni formularios largos.": ["Per WhatsApp, in 2 Minuten. Ohne Anrufe und lange Formulare.", "Sur WhatsApp, en 2 minutes. Sans appels ni longs formulaires.", "On WhatsApp, in 2 minutes. No calls, no long forms."],
    "Precio cerrado y gratis": ["Kostenloser Festpreis", "Prix ferme et gratuit", "Free fixed price"],
    "Lo vemos en persona y te lo damos por escrito. Lo que acordamos es lo que pagas.": ["Wir sehen es uns vor Ort an und geben Ihnen den Preis schriftlich. Was wir vereinbaren, ist das, was Sie zahlen.", "Nous venons voir sur place et vous le donnons par écrit. Ce que nous convenons, c’est ce que vous payez.", "We see it in person and give it to you in writing. What we agree is what you pay."],
    "Disfruta tu casa nueva": ["Genießen Sie Ihr neues Zuhause", "Profitez de votre maison rénovée", "Enjoy your new home"],
    "Cumplimos la fecha, protegemos tus muebles y lo dejamos todo limpio.": ["Wir halten den Termin ein, schützen Ihre Möbel und hinterlassen alles sauber.", "Nous respectons la date, protégeons vos meubles et laissons tout propre.", "We meet the deadline, protect your furniture and leave everything clean."],
    "Empezar por WhatsApp": ["Per WhatsApp starten", "Commencer sur WhatsApp", "Start on WhatsApp"],
    "“Nos reformaron el baño entero en una semana. Precio cerrado desde el primer día y ni un euro más. Lo dejaron todo impecable.”": ["„Sie haben unser ganzes Bad in einer Woche renoviert. Festpreis vom ersten Tag an und keinen Euro mehr. Alles war tadellos.“", "« Ils ont rénové toute notre salle de bain en une semaine. Prix ferme dès le premier jour, pas un euro de plus. Tout était impeccable. »", "“They renovated our whole bathroom in one week. Fixed price from day one and not a euro more. They left everything spotless.”"],
    "“Pintaron todo el piso mientras estábamos de vacaciones. Rápidos, limpios y muy cuidadosos con los muebles. Repetiremos seguro.”": ["„Sie haben die ganze Wohnung gestrichen, während wir im Urlaub waren. Schnell, sauber und sehr sorgfältig mit den Möbeln. Gerne wieder.“", "« Ils ont peint tout l’appartement pendant nos vacances. Rapides, propres et très soigneux avec les meubles. Nous referons appel à eux. »", "“They painted the whole flat while we were on holiday. Fast, clean and very careful with the furniture. We’ll definitely use them again.”"],
    "“Buscábamos a alguien de confianza para la cocina y acertamos. Cumplieron las fechas y nos mandaban fotos del avance por WhatsApp.”": ["„Wir suchten jemanden Vertrauenswürdigen für die Küche und haben ihn gefunden. Termine eingehalten und Fortschrittsfotos per WhatsApp.“", "« Nous cherchions quelqu’un de confiance pour la cuisine et nous l’avons trouvé. Délais respectés et photos de l’avancement sur WhatsApp. »", "“We were looking for someone we could trust with our kitchen and we found them. They kept to the dates and sent us progress photos on WhatsApp.”"],
    "Nosotros": ["Über uns", "À propos", "About us"],
    "Sobre nosotros": ["Über uns", "À propos de nous", "About us"],
    "Más de 20 años reformando hogares en Alicante": ["Über 20 Jahre Renovierungen in Alicante", "Plus de 20 ans à rénover des logements à Alicante", "Over 20 years renovating homes in Alicante"],
    "En Rames trabajamos solo con profesionales: pintores y reformistas con oficio, que hacen el trabajo rápido, limpio y bien a la primera.": ["Bei Rames arbeiten wir nur mit Profis: erfahrene Maler und Handwerker, die schnell, sauber und auf Anhieb richtig arbeiten.", "Chez Rames, nous ne travaillons qu’avec des professionnels : des peintres et rénovateurs expérimentés qui travaillent vite, proprement et bien du premier coup.", "At Rames we only work with professionals: skilled painters and renovators who do the job fast, clean and right the first time."],
    "Por eso cada vez más familias y negocios de Alicante nos confían su casa, y por eso no paramos de crecer.": ["Deshalb vertrauen uns immer mehr Familien und Unternehmen in Alicante ihr Zuhause an – und deshalb wachsen wir stetig.", "C’est pourquoi de plus en plus de familles et d’entreprises d’Alicante nous confient leur maison, et pourquoi nous ne cessons de grandir.", "That’s why more and more families and businesses in Alicante trust us with their homes, and why we keep growing."],
    "Años de experiencia en el sector": ["Jahre Erfahrung in der Branche", "Années d’expérience dans le secteur", "Years of experience"],
    "Precio cerrado antes de empezar": ["Festpreis vor Arbeitsbeginn", "Prix ferme avant de commencer", "Fixed price before we start"],
    "Trato directo, sin intermediarios": ["Direkter Kontakt, ohne Vermittler", "Contact direct, sans intermédiaires", "Direct contact, no middlemen"],
    "Hablar por WhatsApp": ["Per WhatsApp schreiben", "Discuter sur WhatsApp", "Chat on WhatsApp"],
    "Llamar": ["Anrufen", "Appeler", "Call"],
    "Llamar ahora": ["Jetzt anrufen", "Appeler maintenant", "Call now"],
    "Escríbenos o llámanos": ["Schreiben oder rufen Sie uns an", "Écrivez-nous ou appelez-nous", "Message or call us"],
    "Por WhatsApp o por teléfono, como prefieras. Mándanos unas fotos y te respondemos rápido.": ["Per WhatsApp oder Telefon, wie Sie möchten. Schicken Sie uns ein paar Fotos und wir antworten schnell.", "Sur WhatsApp ou par téléphone, comme vous préférez. Envoyez-nous quelques photos et nous répondons vite.", "On WhatsApp or by phone, whatever suits you. Send us a few photos and we’ll reply fast."],
    "Presupuesto profesional gratis": ["Kostenloses Profi-Angebot", "Devis professionnel gratuit", "Free professional quote"],
    "Vamos a verlo y te damos un precio cerrado por escrito. Lo que acordamos es lo que pagas.": ["Wir sehen es uns an und geben Ihnen einen schriftlichen Festpreis. Was wir vereinbaren, ist das, was Sie zahlen.", "Nous venons voir et vous donnons un prix ferme par écrit. Ce que nous convenons, c’est ce que vous payez.", "We come and see it and give you a fixed price in writing. What we agree is what you pay."],
    "Preguntas frecuentes": ["Häufige Fragen", "Questions fréquentes", "FAQ"],
    "Resolvemos tus dudas": ["Wir beantworten Ihre Fragen", "Nous répondons à vos questions", "Your questions answered"],
    "¿Cuánto cuesta el presupuesto?": ["Was kostet das Angebot?", "Combien coûte le devis ?", "How much does the quote cost?"],
    "Es gratis y sin compromiso. Vamos a verlo y te damos un precio cerrado por escrito.": ["Es ist kostenlos und unverbindlich. Wir sehen es uns an und geben Ihnen einen schriftlichen Festpreis.", "Il est gratuit et sans engagement. Nous venons voir et vous donnons un prix ferme par écrit.", "It’s free and with no obligation. We come and see it and give you a fixed price in writing."],
    "¿En qué zonas trabajáis?": ["In welchen Gebieten arbeiten Sie?", "Dans quelles zones travaillez-vous ?", "Which areas do you cover?"],
    "En Alicante ciudad y alrededores: San Vicente del Raspeig, San Juan, El Campello, Mutxamel y Elche.": ["In Alicante und Umgebung: San Vicente del Raspeig, San Juan, El Campello, Mutxamel und Elche.", "À Alicante et ses environs : San Vicente del Raspeig, San Juan, El Campello, Mutxamel et Elche.", "Alicante city and surroundings: San Vicente del Raspeig, San Juan, El Campello, Mutxamel and Elche."],
    "¿Cuánto tarda una reforma?": ["Wie lange dauert eine Renovierung?", "Combien de temps dure une rénovation ?", "How long does a renovation take?"],
    "Depende del trabajo: pintar un piso suele llevar pocos días y un baño completo, alrededor de una semana. Te damos la fecha antes de empezar y la cumplimos.": ["Das hängt von der Arbeit ab: Eine Wohnung zu streichen dauert meist wenige Tage, ein komplettes Bad etwa eine Woche. Wir nennen Ihnen den Termin vorher und halten ihn ein.", "Cela dépend des travaux : peindre un appartement prend en général quelques jours, une salle de bain complète environ une semaine. Nous vous donnons la date avant de commencer et nous la respectons.", "It depends on the job: painting a flat usually takes a few days and a full bathroom about a week. We give you the date before we start and we keep it."],
    "¿Cómo os contacto?": ["Wie erreiche ich Sie?", "Comment vous contacter ?", "How do I contact you?"],
    "Por WhatsApp o por teléfono al 666 942 603. Es la forma más rápida y práctica: nos mandas unas fotos y te respondemos enseguida.": ["Per WhatsApp oder telefonisch unter 666 942 603. Das ist der schnellste und praktischste Weg: Schicken Sie uns ein paar Fotos und wir antworten sofort.", "Sur WhatsApp ou par téléphone au 666 942 603. C’est le moyen le plus rapide et pratique : envoyez-nous quelques photos et nous répondons tout de suite.", "On WhatsApp or by phone on 666 942 603. It’s the fastest, most practical way: send us a few photos and we’ll reply right away."],
    "Creado por": ["Erstellt von", "Créé par", "Created by"],
    "Trabajamos en toda esta zona": ["Wir arbeiten im gesamten Gebiet", "Nous intervenons dans toute cette zone", "We work across this whole area"],
    "Alicante y alrededores, hasta Elche.": ["Alicante und Umgebung, bis Elche.", "Alicante et ses environs, jusqu’à Elche.", "Alicante and surroundings, up to Elche."],
    "Mapa de la zona de servicio de Rames en Alicante": ["Karte des Einsatzgebiets von Rames in Alicante", "Carte de la zone d’intervention de Rames à Alicante", "Map of the Rames service area in Alicante"],
    "Equipo": ["Team", "Équipe", "Team"],
    "Equipo completo": ["Komplettes Team", "Équipe complète", "Full team"],
    "Un solo equipo para toda tu reforma": ["Ein Team für Ihre gesamte Renovierung", "Une seule équipe pour toute votre rénovation", "One team for your whole renovation"],
    "Pintores, albañiles, electricistas, fontaneros y especialistas en pladur y suelos trabajando juntos. No tienes que buscar ni coordinar a nadie más: nosotros nos encargamos de todo.": ["Maler, Maurer, Elektriker, Installateure sowie Trockenbau- und Bodenspezialisten arbeiten zusammen. Sie müssen niemanden sonst suchen oder koordinieren: Wir kümmern uns um alles.", "Peintres, maçons, électriciens, plombiers et spécialistes du placo et des sols travaillent ensemble. Vous n’avez personne d’autre à chercher ni à coordonner : nous nous occupons de tout.", "Painters, builders, electricians, plumbers and drywall and flooring specialists working together. You don’t need to find or coordinate anyone else: we take care of everything."],
    "Pintores": ["Maler", "Peintres", "Painters"],
    "Albañiles": ["Maurer", "Maçons", "Builders"],
    "Electricistas": ["Elektriker", "Électriciens", "Electricians"],
    "Fontaneros": ["Installateure", "Plombiers", "Plumbers"],
    "Pladur": ["Trockenbau", "Placo", "Drywall"],
    "Suelos y alicatados": ["Böden und Fliesen", "Sols et carrelage", "Floors and tiling"],
    "de nuestros clientes nos recomiendan": ["unserer Kunden empfehlen uns", "de nos clients nous recommandent", "of our clients recommend us"],
    "años de experiencia y profesionalidad": ["Jahre Erfahrung und Professionalität", "ans d’expérience et de professionnalisme", "years of experience and professionalism"],
    "¿Hablamos de tu proyecto?": ["Sprechen wir über Ihr Projekt?", "On parle de votre projet ?", "Shall we talk about your project?"],
    "Reforma integral de piso o casa": ["Komplettsanierung von Wohnung oder Haus", "Rénovation complète d’appartement ou de maison", "Full flat or house renovation"],
    "Pladur y falsos techos": ["Trockenbau und abgehängte Decken", "Placo et faux plafonds", "Drywall and false ceilings"],
    "Electricidad": ["Elektrik", "Électricité", "Electrical work"],
    "Fontanería": ["Sanitär", "Plomberie", "Plumbing"],
    "Email (opcional)": ["E-Mail (optional)", "E-mail (facultatif)", "Email (optional)"],
    "tu@email.com": ["ihre@email.com", "votre@email.com", "you@email.com"],
    "“Reformamos el piso entero en Alicante: cocina, dos baños, suelos, electricidad y pintura. Un solo equipo para todo y entregado en la fecha prometida. El cambio es increíble.”": ["„Wir haben die ganze Wohnung in Alicante renoviert: Küche, zwei Bäder, Böden, Elektrik und Anstrich. Ein Team für alles und pünktlich zum versprochenen Termin fertig. Die Veränderung ist unglaublich.“", "« Nous avons rénové tout l’appartement à Alicante : cuisine, deux salles de bain, sols, électricité et peinture. Une seule équipe pour tout et livré à la date promise. Le changement est incroyable. »", "“We renovated our whole flat in Alicante: kitchen, two bathrooms, floors, electrics and painting. One team for everything, finished on the promised date. The change is incredible.”"],
    "“Compramos una casa antigua en Playa de San Juan y la dejaron como nueva de arriba abajo. Nos explicaron cada paso y el presupuesto no se movió ni un euro.”": ["„Wir haben ein altes Haus in Playa de San Juan gekauft und sie haben es von oben bis unten wie neu gemacht. Jeder Schritt wurde erklärt und das Budget hat sich um keinen Euro verändert.“", "« Nous avons acheté une vieille maison à Playa de San Juan et ils l’ont remise à neuf de fond en comble. Ils nous ont expliqué chaque étape et le devis n’a pas bougé d’un euro. »", "“We bought an old house in Playa de San Juan and they made it like new from top to bottom. They explained every step and the budget didn’t move a single euro.”"],
    "Alicante centro": ["Alicante Zentrum", "Alicante centre", "Alicante centre"],
    "Tu reforma en 5 pasos": ["Ihre Renovierung in 5 Schritten", "Votre rénovation en 5 étapes", "Your renovation in 5 steps"],
    "Visita gratuita": ["Kostenloser Besuch", "Visite gratuite", "Free visit"],
    "Vamos a tu casa, medimos y te asesoramos sin compromiso.": ["Wir kommen zu Ihnen, messen aus und beraten Sie unverbindlich.", "Nous venons chez vous, prenons les mesures et vous conseillons sans engagement.", "We come to your home, take measurements and advise you with no obligation."],
    "Presupuesto cerrado": ["Festpreis-Angebot", "Devis ferme", "Fixed-price quote"],
    "Por escrito, con precio, materiales y fechas de inicio y fin.": ["Schriftlich, mit Preis, Materialien sowie Start- und Endtermin.", "Par écrit, avec prix, matériaux et dates de début et de fin.", "In writing, with price, materials and start and finish dates."],
    "Obra con seguimiento": ["Arbeiten mit Fortschrittsberichten", "Travaux avec suivi", "Work with progress updates"],
    "Un solo equipo, tu casa protegida y fotos del avance por WhatsApp.": ["Ein Team, Ihr Zuhause geschützt und Fortschrittsfotos per WhatsApp.", "Une seule équipe, votre maison protégée et des photos de l’avancement sur WhatsApp.", "One team, your home protected and progress photos on WhatsApp."],
    "Entrega revisada": ["Geprüfte Übergabe", "Livraison vérifiée", "Checked handover"],
    "Revisamos todo contigo y te lo dejamos limpio y listo para disfrutar.": ["Wir prüfen alles gemeinsam mit Ihnen und übergeben es sauber und bereit zum Genießen.", "Nous vérifions tout avec vous et vous laissons tout propre et prêt à profiter.", "We check everything with you and leave it clean and ready to enjoy."],
    'Pedir presupuesto': ['Angebot anfordern', 'Demander un devis', 'Get a quote'],
    'Cerrar': ['Schließen', 'Fermer', 'Close'],
    'Escribir por WhatsApp ': ['Per WhatsApp schreiben', 'Écrire sur WhatsApp', 'Message on WhatsApp']
  };
  const IDX = { de: 0, fr: 1, en: 2 };

  const PAGE = {
    es: ['Rames · Pinturas y Reformas Profesionales en Alicante | Presupuesto gratis'],
    de: ['Maler und Renovierungen in Alicante | Rames'],
    fr: ['Peintres et rénovation à Alicante | Rames'],
    en: ['Painters and Renovations in Alicante | Rames']
  };

  // Mensajes de WhatsApp en cada idioma
  const MSG = {
    es: 'Hola Rames, he visto vuestra web y quiero pedir un presupuesto.',
    de: 'Hallo Rames, ich habe Ihre Website gesehen und möchte ein Angebot anfordern.',
    fr: 'Bonjour Rames, j’ai vu votre site et je voudrais demander un devis.',
    en: 'Hi Rames, I saw your website and would like to ask for a quote.'
  };
  const FORM = {
    es: (n, s, z) => 'Hola Rames' + (n ? ', soy ' + n : '') + '. Necesito: ' + s + (z ? ' en ' + z : '') + '. ¿Me podéis dar presupuesto?',
    de: (n, s, z) => 'Hallo Rames' + (n ? ', ich bin ' + n : '') + '. Ich brauche: ' + s + (z ? ' in ' + z : '') + '. Können Sie mir ein Angebot machen?',
    fr: (n, s, z) => 'Bonjour Rames' + (n ? ', je suis ' + n : '') + '. J’ai besoin de : ' + s + (z ? ' à ' + z : '') + '. Pouvez-vous me faire un devis ?',
    en: (n, s, z) => 'Hi Rames' + (n ? ', I’m ' + n : '') + '. I need: ' + s + (z ? ' in ' + z : '') + '. Could you give me a quote?'
  };
  const TEL = '34666942603';
  const wa = t => 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(t);

  // Guardar los textos originales en español
  const nodes = [];
  const walk = el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentNode.closest('script,style,.lang') || !n.nodeValue.trim()) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n;
    while ((n = w.nextNode())) {
      const key = n.nodeValue.trim();
      if (T[key]) nodes.push({ n, orig: n.nodeValue, key });
    }
  };
  const attrs = [];
  const grabAttrs = () => {
    document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
      ['placeholder', 'aria-label', 'title'].forEach(a => {
        const v = el.getAttribute(a);
        if (v && T[v.trim()]) attrs.push({ el, a, orig: v });
      });
    });
  };

  const apply = lang => {
    const i = IDX[lang];
    nodes.forEach(o => {
      if (lang === 'es') { o.n.nodeValue = o.orig; return; }
      const lead = o.orig.match(/^\s*/)[0], trail = o.orig.match(/\s*$/)[0];
      o.n.nodeValue = lead + T[o.key][i] + trail;
    });
    attrs.forEach(o => o.el.setAttribute(o.a, lang === 'es' ? o.orig : T[o.orig.trim()][i]));
    document.documentElement.lang = lang;
    document.title = PAGE[lang][0];
    document.querySelectorAll('a.wa').forEach(a => { a.href = wa(MSG[lang]); });
    const btn = document.querySelector('.lang-btn');
    if (btn) btn.innerHTML = flag(lang) + '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>';
    document.querySelectorAll('.lang-menu button').forEach(b => b.setAttribute('aria-current', b.dataset.l === lang));
    cur = lang;
  };

  // Estilos del selector
  const css = document.createElement('style');
  css.textContent =
    '.lang{position:relative}' +
    '.lang-btn{display:flex;align-items:center;gap:4px;height:44px;padding:0 8px 0 10px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}' +
    '.flag{width:26px;height:18px;border-radius:3px;display:block;box-shadow:0 0 0 1px rgba(0,0,0,.15)}' +
    '.chev{width:16px;height:16px}' +
    '.lang-menu{position:absolute;right:0;top:52px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:6px;display:none;min-width:170px;box-shadow:0 12px 32px rgba(0,0,0,.3);z-index:70}' +
    '.lang.open .lang-menu{display:block}' +
    '.lang-menu button{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border:0;border-radius:10px;background:transparent;color:var(--ink);font:500 15px Geist,system-ui,sans-serif;cursor:pointer;min-height:44px;text-align:left}' +
    '.lang-menu button:hover,.lang-menu button[aria-current=true]{background:var(--bg2)}' +
    '.lang-menu button[aria-current=true]{color:var(--gold)}' +
    '@media(max-width:520px){.bar{gap:8px}}';
  document.head.appendChild(css);

  // Crear el selector junto al botón de tema
  const box = document.createElement('div');
  box.className = 'lang';
  box.innerHTML = '<button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Idioma / Language"></button>' +
    '<div class="lang-menu" role="menu">' + LANGS.map(l => '<button type="button" role="menuitem" data-l="' + l[0] + '">' + flag(l[0]) + l[1] + '</button>').join('') + '</div>';
  const tema = document.getElementById('tema');
  tema.parentNode.insertBefore(box, tema);
  const btn = box.querySelector('.lang-btn');
  btn.addEventListener('click', e => { e.stopPropagation(); const o = box.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  box.querySelectorAll('.lang-menu button').forEach(b => b.addEventListener('click', () => {
    apply(b.dataset.l);
    try { localStorage.setItem('rames-idioma', b.dataset.l); } catch (e) {}
    box.classList.remove('open'); btn.setAttribute('aria-expanded', false);
  }));
  document.addEventListener('click', e => { if (!box.contains(e.target)) { box.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') box.classList.remove('open'); });

  // Formulario: mensaje en el idioma elegido
  let cur = 'es';
  const form = document.getElementById('form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault(); e.stopImmediatePropagation();
    const n = document.getElementById('f-nom').value.trim();
    const sel = document.getElementById('f-serv');
    const s = sel.options[sel.selectedIndex].text;
    const z = document.getElementById('f-zona').value.trim();
    const em = (document.getElementById('f-mail') || { value: '' }).value.trim();
    const ML = { es: ' Mi email: ', de: ' Meine E-Mail: ', fr: ' Mon e-mail : ', en: ' My email: ' };
    window.open(wa(FORM[cur](n, s, z) + (em ? ML[cur] + em : '')), '_blank', 'noopener');
  }, true);

  // Idioma inicial: el elegido antes, o el del móvil/navegador, o español
  walk(document.body);
  grabAttrs();
  let start = 'es';
  try { start = localStorage.getItem('rames-idioma') || ''; } catch (e) { start = ''; }
  if (!start) {
    const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
    start = IDX[nav] !== undefined ? nav : 'es';
  }
  if (!LANGS.some(l => l[0] === start)) start = 'es';
  apply(start);
})();
