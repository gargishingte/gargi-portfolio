(() => {
  const translations = new Map([
    ["Gargi Shingte - Visual Communication", "Gargi Shingte - Visuelle Kommunikation"],
    ["Work - Gargi Shingte", "Arbeiten - Gargi Shingte"],
    ["About - Gargi Shingte", "Über mich - Gargi Shingte"],
    ["Graphic Design & Art Direction - Gargi Shingte", "Grafikdesign & Art Direction - Gargi Shingte"],
    ["Murals & Spatial Design - Gargi Shingte", "Wandmalerei & Raumgestaltung - Gargi Shingte"],
    ["Illustration - Gargi Shingte", "Illustration - Gargi Shingte"],
    ["Contact - Gargi Shingte", "Kontakt - Gargi Shingte"],
    ["Brand-Coherent Editorial Campaign - Gargi Shingte", "Markenkohärente Editorial-Kampagne - Gargi Shingte"],
    ["Cube-Fold Sales Brochure - Gargi Shingte", "Würfelfalz-Vertriebsbroschüre - Gargi Shingte"],
    ["10-Year Anniversary Campaign - Gargi Shingte", "Kampagne zum 10-jährigen Jubiläum - Gargi Shingte"],
    ["Advertising Campaign Assets - Gargi Shingte", "Werbe- und Kampagnenmaterialien - Gargi Shingte"],
    ["Motion & Video Design - Gargi Shingte", "Motion & Video Design - Gargi Shingte"],
    ["Zula Children’s Book - Gargi Shingte", "Zula Kinderbuch - Gargi Shingte"],
    ["Beachside Café Mural - Gargi Shingte", "Wandmalerei für ein Strandcafé - Gargi Shingte"],
    ["Ice Cream Headquarters Mural - Gargi Shingte", "Wandmalerei für eine Eiscreme-Zentrale - Gargi Shingte"],
    ["Tropical Resort Mural - Gargi Shingte", "Tropische Wandmalerei für ein Resort - Gargi Shingte"],
    ["Menu", "Menü"],
    ["Work", "Arbeiten"],
    ["Selected work", "Ausgewählte Arbeiten"],
    ["Portfolio", "Portfolio"],
    ["Work across disciplines.", "Arbeiten über Disziplinen hinweg."],
    ["Explore selected projects by area of practice. Projects tagged Art Direction reflect concept development and visual oversight alongside hands-on design.", "Entdecken Sie ausgewählte Projekte nach Arbeitsbereich. Mit Art Direction gekennzeichnete Projekte verbinden Konzeptentwicklung und visuelle Leitung mit praktischer Gestaltung."],
    ["All Work", "Alle Arbeiten"],
    ["Graphic Design", "Grafikdesign"],
    ["Art Direction", "Art Direction"],
    ["Spatial Design", "Raumgestaltung"],
    ["Editorial & Information Design", "Editorial- & Informationsdesign"],
    ["Brand Campaigns & Art Direction", "Markenkampagnen & Art Direction"],
    ["Motion & Digital Communication", "Motion & digitale Kommunikation"],
    ["A technical publication translated into a clear editorial and campaign system.", "Eine technische Publikation, übersetzt in ein klares Editorial- und Kampagnensystem."],
    ["Dense technical information transformed into an intuitive, tactile sales tool.", "Komplexe technische Informationen, verwandelt in ein intuitives, haptisches Vertriebsinstrument."],
    ["A commemorative identity developed across events, merchandise and digital communication.", "Eine Jubiläumsidentität, entwickelt für Events, Merchandise und digitale Kommunikation."],
    ["Brand-led campaign communication adapted across international formats and channels.", "Markengeführte Kampagnenkommunikation, adaptiert für internationale Formate und Kanäle."],
    ["Technical and product stories communicated through animation, editing and motion.", "Technische Inhalte und Produktgeschichten, vermittelt durch Animation, Schnitt und Motion."],
    ["A dreamlike, site-specific mural designed and hand-painted for a beachside café.", "Eine traumhafte, ortsspezifische Wandmalerei für ein Strandcafé, gestaltet und von Hand gemalt."],
    ["A large-scale workplace mural celebrating the brand’s natural fruits and flavours.", "Eine großformatige Wandmalerei am Arbeitsplatz, die die natürlichen Früchte und Sorten der Marke feiert."],
    ["A tropical botanical mural connecting a South Goa resort with its surroundings.", "Eine tropisch-botanische Wandmalerei, die ein Resort in Süd-Goa mit seiner Umgebung verbindet."],
    ["Collaborative mural execution bringing natural ingredients into a retail environment.", "Eine gemeinsam umgesetzte Wandmalerei, die natürliche Zutaten in den Verkaufsraum bringt."],
    ["A published picture book developed through drawing, painting and digital composition.", "Ein veröffentlichtes Bilderbuch, entwickelt durch Zeichnung, Malerei und digitale Komposition."],
    ["5+ years of experience", "Mehr als 5 Jahre Erfahrung"],
    ["Hospitality", "Gastronomie & Hotellerie"],
    ["Workplace", "Arbeitswelt"],
    ["Retail", "Einzelhandel"],
    ["Children’s Book Illustration", "Kinderbuchillustration"],
    ["Graphic Design & Art Direction", "Grafikdesign & Art Direction"],
    ["Murals & Spatial Design", "Wandmalerei & Raumgestaltung"],
    ["About", "Über mich"],
    ["Contact", "Kontakt"],
    ["Hello / Hallo", "Hallo / Hello"],
    ["Art Director, Graphic Designer & Illustrator", "Art Director, Grafikdesignerin und Illustratorin"],
    ["Hamburg-based with 5+ years of experience and an MA in Visual Communication, I create clear, engaging work across branding, editorial design and illustration.", "Mit Sitz in Hamburg, mehr als fünf Jahren Erfahrung und einem Master in Visueller Kommunikation entwickle ich klare, ansprechende Arbeiten in Branding, Editorial Design und Illustration."],
    ["Open to work · Hamburg, Germany", "Offen für neue Aufgaben · Hamburg, Deutschland"],
    ["View selected work", "Ausgewählte Arbeiten ansehen"],
    ["Start a conversation", "Kontakt aufnehmen"],
    ["Let’s work together", "Lassen Sie uns zusammenarbeiten"],
    ["Hamburg, Germany · Immediately available", "Hamburg, Deutschland · Ab sofort verfügbar"],
    ["Featured work", "Ausgewählte Arbeiten"],
    ["Published Illustrator", "Veröffentlichte Illustratorin"],
    ["Zula Tribe · 2026", "Zula Tribe · 2026"],
    ["MA Visual Communication", "Master Visuelle Kommunikation"],
    ["Grade 1.3 · Top of class", "Note 1,3 · Jahrgangsbeste"],
    ["Cosphatec GmbH", "Cosphatec GmbH"],
    ["Brand & marketing design", "Marken- & Marketingdesign"],
    ["Former Studio Founder", "Ehemalige Studiogründerin"],
    ["Independent creative practice", "Unabhängige Kreativpraxis"],
    ["View all Graphic Design", "Alle Grafikdesign-Projekte"],
    ["Brand-Coherent Editorial Campaign", "Markenkohärente Editorial-Kampagne"],
    ["Editorial design · Art direction", "Editorial Design · Art Direction"],
    ["10-Year Anniversary Campaign", "Kampagne zum 10-jährigen Jubiläum"],
    ["Identity · Campaign · Merchandise", "Identität · Kampagne · Merchandise"],
    ["Services", "Leistungen"],
    ["What can we", "Was können wir"],
    ["create together?", "gemeinsam gestalten?"],
    ["A multidisciplinary practice spanning graphic design and art direction, illustration, and large-scale spatial work-shaped around your message, audience and context.", "Eine multidisziplinäre Praxis aus Grafikdesign und Art Direction, Illustration und großformatiger Raumgestaltung - abgestimmt auf Ihre Botschaft, Zielgruppe und den jeweiligen Kontext."],
    ["Design with clarity.", "Design mit Klarheit."],
    ["Brand identities, campaigns, publications and digital communication that make complex information clear and engaging.", "Markenidentitäten, Kampagnen, Publikationen und digitale Kommunikation, die komplexe Informationen klar und ansprechend vermitteln."],
    ["Identity", "Identität"],
    ["Editorial", "Editorial Design"],
    ["Campaigns", "Kampagnen"],
    ["Explore Graphic Design", "Grafikdesign entdecken"],
    ["Illustration with character.", "Illustration mit Charakter."],
    ["Distinctive illustrations that bring warmth, personality and storytelling to brands, publications and spaces.", "Eigenständige Illustrationen, die Marken, Publikationen und Räumen Wärme, Persönlichkeit und Geschichten verleihen."],
    ["Brand illustration", "Markenillustration"],
    ["Packaging", "Verpackung"],
    ["Commissions", "Auftragsarbeiten"],
    ["Explore Illustration", "Illustration entdecken"],
    ["Murals that transform spaces.", "Wandmalerei, die Räume verwandelt."],
    ["Custom mural concepts that give workplaces, hospitality venues and community spaces a memorable identity.", "Individuelle Wandgestaltung, die Arbeitsplätzen, Gastronomie- und Gemeinschaftsräumen eine unverwechselbare Identität verleiht."],
    ["Concept development", "Konzeptentwicklung"],
    ["Artwork", "Illustration"],
    ["Spatial planning", "Räumliche Planung"],
    ["Installation", "Umsetzung"],
    ["Explore Murals & Spatial Design", "Wandmalerei & Raumgestaltung entdecken"],
    ["Have a project in mind?", "Haben Sie ein Projekt im Sinn?"],
    ["About me", "Über mich"],
    ["I turn complex ideas into thoughtful, engaging visual experiences.", "Ich verwandle komplexe Ideen in durchdachte, ansprechende visuelle Erlebnisse."],
    ["I’m a Hamburg-based art director, graphic designer and illustrator with 5+ years of experience across brand communication, editorial design and illustration.", "Ich bin Art Director, Grafikdesignerin und Illustratorin mit Sitz in Hamburg und mehr als fünf Jahren Erfahrung in Markenkommunikation, Editorial Design und Illustration."],
    ["View experience", "Berufserfahrung ansehen"],
    ["Download CV", "Lebenslauf herunterladen"],
    ["Hamburg, Germany", "Hamburg, Deutschland"],
    ["At a glance", "Auf einen Blick"],
    ["5+ years of multidisciplinary visual communication.", "Mehr als 5 Jahre multidisziplinäre visuelle Kommunikation."],
    ["MA Visual Communication", "Master Visuelle Kommunikation"],
    ["Graduated top of the class with distinction.", "Als Jahrgangsbeste mit Auszeichnung abgeschlossen."],
    ["Graphic design & art direction", "Grafikdesign & Art Direction"],
    ["Brand communication, editorial design, campaigns, print, digital and motion.", "Markenkommunikation, Editorial Design, Kampagnen, Print, Digital und Motion."],
    ["Illustration & spatial design", "Illustration & Raumgestaltung"],
    ["Children’s books, sketchnoting, murals and live-event engagement / workshops.", "Kinderbücher, Sketchnoting, Wandmalerei und Live-Event-Formate / Workshops."],
    ["Languages", "Sprachen"],
    ["English - Fluent (C1)", "Englisch - Fließend (C1)"],
    ["German - B1, progressing toward B2", "Deutsch - B1, auf dem Weg zu B2"],
    ["Hindi - Native", "Hindi - Muttersprache"],
    ["Marathi - Native", "Marathi - Muttersprache"],
    ["Originally from India and now based in Hamburg, my path into design began after studying finance and working in internal audit at Grant Thornton. I later transitioned into the creative field and established an independent design practice in India before moving to Germany to pursue a Master’s degree in Visual Communication.", "Ursprünglich aus Indien und heute in Hamburg ansässig, führte mich mein Weg zum Design über ein Finanzstudium und eine Tätigkeit in der internen Revision bei Grant Thornton. Später wechselte ich in die Kreativbranche, gründete in Indien ein unabhängiges Designstudio und zog anschließend für meinen Master in Visueller Kommunikation nach Deutschland."],
    ["Working across different industries, cultures and creative disciplines has shaped the way I approach visual communication. I combine conceptual thinking with a structured, hands-on process, creating work across print, digital and physical spaces.", "Die Arbeit in unterschiedlichen Branchen, Kulturen und kreativen Disziplinen prägt meinen Ansatz zur visuellen Kommunikation. Ich verbinde konzeptionelles Denken mit einem strukturierten, praxisnahen Prozess und gestalte für Print, digitale Medien und physische Räume."],
    ["My practice brings together graphic design, art direction and illustration, with a particular interest in visual storytelling and in transforming complex information into communication that feels clear, engaging and considered.", "Meine Praxis verbindet Grafikdesign, Art Direction und Illustration. Mein besonderes Interesse gilt dem visuellen Storytelling und der Übersetzung komplexer Informationen in eine klare, ansprechende und durchdachte Kommunikation."],
    ["Experience", "Erfahrung"],
    ["Current and previous experience.", "Aktuelle und frühere Erfahrung."],
    ["March 2026 · Hamburg", "März 2026 · Hamburg"],
    ["Master’s in Visual Communication", "Master in Visueller Kommunikation"],
    ["Graduated top of the class with distinction, developing a research-led practice focused on visual storytelling, illustration and communication design.", "Masterabschluss mit Auszeichnung als Jahrgangsbeste; Entwicklung einer forschungsbasierten Praxis mit Schwerpunkt auf visuellem Storytelling, Illustration und Kommunikationsdesign."],
    ["2024-present · Hamburg", "2024-heute · Hamburg"],
    ["Brand and marketing design · Cosphatec GmbH", "Marken- und Marketingdesign · Cosphatec GmbH"],
    ["An ongoing collaboration that began with one year as a working student within the in-house marketing team, followed by six months as a part-time graphic designer and continued as an independent freelance designer.", "Eine fortlaufende Zusammenarbeit, die mit einem Jahr als Werkstudentin im internen Marketingteam begann, auf sechs Monate als Grafikdesignerin in Teilzeit folgte und als selbstständige Designerin fortgeführt wird."],
    ["Creating editorial publications, campaigns, product launches, trade-fair graphics and motion content for an international B2B cosmetics company.", "Gestaltung von Editorial-Publikationen, Kampagnen, Produkteinführungen, Messegrafiken und Motion Content für ein internationales B2B-Kosmetikunternehmen."],
    ["March 2026-present · Hamburg", "März 2026-heute · Hamburg"],
    ["Freelance graphic designer", "Freiberufliche Grafikdesignerin"],
    ["2025-March 2026 · Hamburg", "2025-März 2026 · Hamburg"],
    ["Graphic designer · Cosphatec GmbH", "Grafikdesignerin · Cosphatec GmbH"],
    ["Worked within the brand and marketing team across editorial, campaign, print, digital and motion projects.", "Arbeit im Marken- und Marketingteam an Editorial-, Kampagnen-, Print-, Digital- und Motion-Projekten."],
    ["2024-2025 · Hamburg", "2024-2025 · Hamburg"],
    ["Working student · Cosphatec GmbH", "Werkstudentin · Cosphatec GmbH"],
    ["Supported the in-house marketing team with visual communication for an international B2B cosmetics company.", "Unterstützung des internen Marketingteams bei der visuellen Kommunikation für ein internationales B2B-Kosmetikunternehmen."],
    ["July 2026 · Berlin", "Juli 2026 · Berlin"],
    ["Children’s book illustration · Zula Tribe", "Kinderbuchillustration · Zula Tribe"],
    ["Illustrated the German-language children’s book", "Illustration des deutschsprachigen Kinderbuchs"],
    [", my first published book as an illustrator.", ", meiner ersten Veröffentlichung als Buchillustratorin."],
    ["Founder · Independent creative studio", "Gründerin · Unabhängiges Kreativstudio"],
    ["Founded and led a multidisciplinary design studio specialising in branding, editorial design, illustration and environmental graphics. Developed visual identities, campaign assets, experiential marketing activations, trade fair graphics, live graphic recording and large-scale murals for clients across corporate, HR tech, hospitality, retail and sustainability sectors.", "Gründung und Leitung eines multidisziplinären Designstudios mit Spezialisierung auf Branding, Editorial Design, Illustration und Environmental Graphics. Entwicklung visueller Identitäten, Kampagnenmaterialien, erlebnisorientierter Marketingaktivierungen, Messegrafiken, Live Graphic Recording und großformatiger Wandmalereien für Kundinnen und Kunden aus den Bereichen Corporate, HR-Tech, Hospitality, Einzelhandel und Nachhaltigkeit."],
    ["Core skills", "Kernkompetenzen"],
    ["Art direction · Graphic design · Illustration", "Art Direction · Grafikdesign · Illustration"],
    ["Branding · Editorial · Campaigns · Print · Digital · Motion · Spatial design", "Branding · Editorial · Kampagnen · Print · Digital · Motion · Raumgestaltung"],
    ["Tools & collaborators", "Tools & Zusammenarbeit"],
    ["A versatile toolkit, shaped by the work.", "Ein vielseitiges Toolkit, abgestimmt auf die Aufgabe."],
    ["From print and motion to illustration and AI-assisted workflows, I choose the tools that best serve the idea.", "Von Print und Motion bis Illustration und KI-gestützten Workflows wähle ich die Werkzeuge, die der Idee am besten dienen."],
    ["Software I use", "Software, die ich nutze"],
    ["Published by", "Veröffentlicht bei"],
    ["Worked with", "Zusammengearbeitet mit"],
    ["Internal audit · Grant Thornton", "Interne Revision · Grant Thornton"],
    ["Worked in internal audit before transitioning into the creative field, developing an analytical and structured perspective that continues to inform my design practice.", "Tätigkeit in der internen Revision vor dem Wechsel in die Kreativbranche. Die dort entwickelte analytische und strukturierte Perspektive prägt meine Designpraxis bis heute."],
    ["Downloads", "Downloads"],
    ["Curriculum vitae.", "Lebenslauf."],
    ["Download my current CV in English or German.", "Meinen aktuellen Lebenslauf auf Englisch oder Deutsch herunterladen."],
    ["PDF / English", "PDF / Englisch"],
    ["Curriculum Vitae", "Englischer Lebenslauf"],
    ["English-language CV with my profile, experience and skills.", "Englische Version mit Profil, Berufserfahrung und Kenntnissen."],
    ["Download English CV", "Englischen Lebenslauf herunterladen"],
    ["Want to know more?", "Möchten Sie mehr erfahren?"],
    ["Let’s make the next idea clear, thoughtful and memorable.", "Lassen Sie uns die nächste Idee klar, durchdacht und einprägsam gestalten."],
    ["Based in Hamburg and immediately available for full-time and freelance opportunities.", "Mit Sitz in Hamburg und ab sofort für Festanstellungen und freiberufliche Projekte verfügbar."],
    ["Email", "E-Mail"],
    ["Send an email", "E-Mail senden"],
    ["View profile", "Profil ansehen"],
    ["English PDF", "Englisches PDF"],
    ["Deutscher Lebenslauf", "Deutscher Lebenslauf"],
    ["Location & availability", "Standort & Verfügbarkeit"],
    ["Immediately available", "Ab sofort verfügbar"],
    ["Availability", "Verfügbarkeit"],
    ["LinkedIn profile", "LinkedIn-Profil"],
    ["CV in English", "Lebenslauf auf Englisch"],
    ["CV in German", "Lebenslauf auf Deutsch"],
    ["Let’s work together.", "Lassen Sie uns zusammenarbeiten."],
    ["01 / Graphic Design & Art Direction", "01 / Grafikdesign & Art Direction"],
    ["Clear ideas, made visible.", "Klare Ideen, sichtbar gemacht."],
    ["Focused work across editorial, interactive design, event identity, advertising, and motion-created for in-house teams and international campaigns.", "Fokussierte Arbeiten in Editorial Design, interaktivem Design, Event-Identität, Werbung und Motion - entwickelt für interne Teams und internationale Kampagnen."],
    ["All", "Alle"],
    ["Interactive", "Interaktiv"],
    ["Event identity", "Event-Identität"],
    ["Advertising", "Werbung"],
    ["Motion & video", "Motion & Video"],
    ["Interactive design", "Interaktives Design"],
    ["Trade fair collateral · Information design", "Messekommunikation · Informationsdesign"],
    ["Advertising Campaign Assets", "Werbe- und Kampagnenmaterialien"],
    ["Campaign design · Art direction · AI-assisted visuals", "Kampagnendesign · Art Direction · KI-gestützte Visuals"],
    ["Motion & Video Design", "Motion & Video Design"],
    ["Motion design · Storyboarding · Editing · Production", "Motion Design · Storyboarding · Schnitt · Produktion"],
    ["No projects in this category yet.", "In dieser Kategorie gibt es noch keine Projekte."],
    ["Have a design project in mind?", "Haben Sie ein Designprojekt im Sinn?"],
    ["03 / Murals & Spatial Design", "03 / Wandmalerei & Raumgestaltung"],
    ["Stories at scale.", "Geschichten im großen Maßstab."],
    ["Large-scale, site-responsive artwork that brings warmth, energy and a memorable sense of place to hospitality, retail and workplace environments.", "Großformatige, ortsspezifische Kunst, die Gastronomie-, Einzelhandels- und Arbeitsräumen Wärme, Energie und eine unverwechselbare Atmosphäre verleiht."],
    ["Workplace", "Arbeitsumfeld"],
    ["Retail", "Einzelhandel"],
    ["Hospitality", "Gastronomie"],
    ["Beachside Café Mural", "Wandmalerei für ein Strandcafé"],
    ["Ice Cream Headquarters Mural", "Wandmalerei für eine Eiscreme-Zentrale"],
    ["Tropical Resort Mural", "Tropische Wandmalerei für ein Resort"],
    ["Concept · Mural design · Illustration · On-site hand painting", "Konzept · Wandgestaltung · Illustration · Handmalerei vor Ort"],
    ["Concept · Botanical illustration · Mural design · On-site hand painting", "Konzept · Botanische Illustration · Wandgestaltung · Handmalerei vor Ort"],
    ["Have a wall or space in mind?", "Haben Sie eine Wand oder einen Raum im Sinn?"],
    ["02 / Illustration", "02 / Illustration"],
    ["Drawn stories.", "Gezeichnete Geschichten."],
    ["Expressive image-making for children’s books, editorial contexts, packaging and ideas that deserve a little more character.", "Ausdrucksstarke Bildwelten für Kinderbücher, Editorial-Kontexte, Verpackungen und Ideen, die etwas mehr Charakter verdienen."],
    ["Children’s books", "Kinderbücher"],
    ["Zula Children’s Book", "Zula Kinderbuch"],
    ["Visual development · Mixed-media illustration · Published book", "Visuelle Entwicklung · Mixed-Media-Illustration · Veröffentlichtes Buch"],
    ["Have an illustration project in mind?", "Haben Sie ein Illustrationsprojekt im Sinn?"],
    ["All Design projects", "Alle Designprojekte"],
    ["All Illustration projects", "Alle Illustrationsprojekte"],
    ["All Murals", "Alle Wandmalerei-Projekte"],
    ["Category", "Kategorie"],
    ["Client", "Kunde"],
    ["Role", "Rolle"],
    ["Deliverables", "Ergebnisse"],
    ["Scope", "Leistungsumfang"],
    ["Medium", "Medium"],
    ["Software", "Software"],
    ["2D animation: Procreate · Procreate Dreams · Premiere Pro", "2D-Animation: Procreate · Procreate Dreams · Premiere Pro"],
    ["Footage editing: Premiere Pro · Photoshop · After Effects", "Footage-Schnitt: Premiere Pro · Photoshop · After Effects"],
    ["Publisher", "Verlag"],
    ["Writer", "Autor"],
    ["Illustrator", "Illustratorin"],
    ["Context", "Kontext"],
    ["Previous project", "Vorheriges Projekt"],
    ["Next project", "Nächstes Projekt"],
    ["Your browser does not support embedded video.", "Ihr Browser unterstützt eingebettete Videos nicht."],
    ["A text-heavy internal publication transformed into an engaging customer-facing sales tool for teams across Germany and France.", "Eine textlastige interne Publikation wurde in ein ansprechendes, kundenorientiertes Vertriebsinstrument für Teams in Deutschland und Frankreich verwandelt."],
    ["Editorial Design", "Editorial Design"],
    ["Editorial Design · Art Direction · Image Research · Campaign Adaptation", "Editorial Design · Art Direction · Bildrecherche · Kampagnenadaption"],
    ["Sales Publication · Social Media Campaign · Print and Digital Assets", "Vertriebspublikation · Social-Media-Kampagne · Print- und Digitalmaterialien"],
    ["Building a visual system", "Entwicklung eines visuellen Systems"],
    ["A cohesive editorial language across print and digital.", "Eine kohärente Editorial-Sprache für Print und Digital."],
    ["The publication’s visual language was defined through typography, section dividers, colour hierarchy and structured page layouts. Image research, colour grading and AI-assisted visual development helped create a consistent image style throughout the publication.", "Die visuelle Sprache der Publikation wurde durch Typografie, Kapiteltrenner, Farbhierarchie und strukturierte Seitenlayouts definiert. Bildrecherche, Farbkorrektur und KI-gestützte Bildentwicklung sorgten für einen einheitlichen Bildstil."],
    ["The editorial system was then adapted into a coordinated social media campaign, allowing the same content and visual identity to work across print and digital formats.", "Das Editorial-System wurde anschließend in eine koordinierte Social-Media-Kampagne übertragen, sodass Inhalte und visuelle Identität in Print- und Digitalformaten konsistent funktionieren."],
    ["The publication received positive feedback across the company’s international offices and went into a second print run.", "Die Publikation erhielt positives Feedback aus den internationalen Niederlassungen und ging in eine zweite Auflage."],
    ["Grids", "Raster"],
    ["Typography", "Typografie"],
    ["Section pages", "Kapitel-Seiten"],
    ["Image editing", "Bildbearbeitung"],
    ["Publication spreads", "Publikations-Doppelseiten"],
    ["Social posts", "Social-Media-Beiträge"],
    ["A complex product and formulation compatibility table redesigned as an engaging, tactile sales tool for prospective clients at in-cosmetics Global 2026 in Paris.", "Eine komplexe Kompatibilitätstabelle für Produkte und Formulierungen wurde als ansprechendes, haptisches Vertriebsinstrument für potenzielle Kunden auf der in-cosmetics Global 2026 in Paris neu gestaltet."],
    ["Interactive Design", "Interaktives Design"],
    ["Interactive Print and Information Design", "Interaktives Print- und Informationsdesign"],
    ["Concept Development · Information Design · Print Design · Art Direction", "Konzeptentwicklung · Informationsdesign · Print Design · Art Direction"],
    ["Interactive Fold-out Brochure · Product Compatibility Guide · Trade Fair Collateral", "Interaktive Faltbroschüre · Produktkompatibilitäts-Guide · Messekommunikation"],
    ["Readable tables, playful structure", "Lesbare Tabellen, spielerische Struktur"],
    ["A fold-out navigation system for dense information.", "Ein auffaltbares Navigationssystem für komplexe Informationen."],
    ["The original information was dense and difficult to navigate in a conventional brochure format. I developed an interactive cube-fold structure that separates the content into connected panels, allowing users to explore different product and formulation combinations more intuitively.", "Die ursprünglichen Informationen waren dicht und in einer konventionellen Broschüre schwer zu erfassen. Ich entwickelte eine interaktive Würfelfalz-Struktur, die Inhalte auf miteinander verbundene Flächen verteilt und Produkt- und Formulierungskombinationen intuitiver zugänglich macht."],
    ["Colour hierarchy, contrast and spatial organisation were used to simplify the technical information. The final format turns a functional product guide into a memorable branded object that encourages physical interaction.", "Farbhierarchie, Kontrast und räumliche Organisation vereinfachen die technischen Informationen. Das Format verwandelt einen funktionalen Produktleitfaden in ein einprägsames Markenobjekt, das zur Interaktion einlädt."],
    ["The brochure debuted at in-cosmetics Global 2026 in Paris and was subsequently adopted by the company’s German and French teams as a core sales and client-communication tool.", "Die Broschüre wurde auf der in-cosmetics Global 2026 in Paris vorgestellt und anschließend von den deutschen und französischen Teams als zentrales Vertriebs- und Kommunikationsmittel übernommen."],
    ["Brochure design", "Broschürendesign"],
    ["Ideation", "Ideenentwicklung"],
    ["Brand-led colour organisation", "Markenbasierte Farbordnung"],
    ["Print-ready artwork", "Druckfertige Daten"],
    ["Miniature models", "Miniaturmodelle"],
    ["Information design", "Informationsdesign"],
    ["A commemorative visual identity created to celebrate the tenth anniversary of Cosphatec’s Shanghai subsidiary. The objective was to connect the international brand identity with a meaningful visual reference to Shanghai.", "Eine visuelle Jubiläumsidentität zum zehnjährigen Bestehen der Shanghai-Niederlassung von Cosphatec. Ziel war es, die internationale Markenidentität mit einem bedeutungsvollen Bezug zu Shanghai zu verbinden."],
    ["Event Identity", "Event-Identität"],
    ["Event Identity and Campaign Design", "Event-Identität und Kampagnendesign"],
    ["Tenth anniversary of Cosphatec’s Shanghai subsidiary", "Zehnjähriges Jubiläum der Shanghai-Niederlassung von Cosphatec"],
    ["Logo Design · Visual Identity · Campaign Design · Merchandise Design", "Logodesign · Visuelle Identität · Kampagnendesign · Merchandise-Design"],
    ["Anniversary Logo · Event Graphics · Merchandise · Digital Screens · Social Media Assets", "Jubiläumslogo · Eventgrafiken · Merchandise · Digitale Screens · Social-Media-Materialien"],
    ["Building a multi-platform experience", "Entwicklung eines plattformübergreifenden Erlebnisses"],
    ["From identity to experience.", "Von der Identität zum Erlebnis."],
    ["I designed an anniversary mark that combines the numeral ten with the brand’s signature magnolia and the city flower of Shanghai. The result creates a clear connection between the company, its location and the significance of the anniversary.", "Ich gestaltete ein Jubiläumszeichen, das die Zahl Zehn mit der charakteristischen Magnolie der Marke und der Stadtblume Shanghais verbindet. So entsteht eine klare Verbindung zwischen Unternehmen, Standort und Jubiläum."],
    ["The identity was developed into a flexible campaign system for events, trade fairs, digital screens, merchandise and international client communications.", "Die Identität wurde zu einem flexiblen Kampagnensystem für Events, Messen, digitale Screens, Merchandise und internationale Kundenkommunikation ausgebaut."],
    ["The anniversary mark became the centre of a year-long campaign, creating a recognisable visual presence across physical and digital touchpoints.", "Das Jubiläumszeichen wurde zum Mittelpunkt einer einjährigen Kampagne und schuf über physische und digitale Kontaktpunkte hinweg einen hohen Wiedererkennungswert."],
    ["A two-year body of advertising and marketing work developed across international campaigns, product communications, trade fairs and industry publications.", "Eine zweijährige Sammlung von Werbe- und Marketingarbeiten für internationale Kampagnen, Produktkommunikation, Messen und Fachpublikationen."],
    ["Advertising and Marketing Design", "Werbe- und Marketingdesign"],
    ["Campaign Design · Art Direction · Image Manipulation · AI-assisted Visual Development", "Kampagnendesign · Art Direction · Bildmanipulation · KI-gestützte Bildentwicklung"],
    ["Advertorials · Flyers · Posters · Trade Fair Graphics · Digital Screens · Print and Digital Campaign Assets", "Advertorials · Flyer · Poster · Messegrafiken · Digitale Screens · Print- und Digitalkampagnen"],
    ["Building campaign visuals", "Entwicklung von Kampagnenvisuals"],
    ["From concepts to communication.", "Von Konzepten zur Kommunikation."],
    ["I created campaign assets across a wide range of formats, including product advertorials, flyers, posters, banners, brochures and digital screens. Each project required the central campaign concept to remain consistent while adapting to different dimensions, audiences and communication channels.", "Ich entwickelte Kampagnenmaterialien in zahlreichen Formaten, darunter Produkt-Advertorials, Flyer, Poster, Banner, Broschüren und digitale Screens. Dabei blieb das zentrale Kampagnenkonzept über unterschiedliche Formate, Zielgruppen und Kanäle hinweg konsistent."],
    ["Photography, image manipulation and AI-assisted visual development were combined to create distinctive campaign imagery while maintaining alignment with the wider brand identity.", "Fotografie, Bildmanipulation und KI-gestützte Bildentwicklung wurden kombiniert, um eigenständige Kampagnenbilder im Einklang mit der übergeordneten Markenidentität zu schaffen."],
    ["The work established a consistent stream of brand-led communication across multiple campaigns, markets and formats, supporting both individual product stories and larger international events.", "Die Arbeiten etablierten eine kontinuierliche markengeführte Kommunikation über verschiedene Kampagnen, Märkte und Formate hinweg - für einzelne Produktgeschichten ebenso wie für internationale Veranstaltungen."],
    ["A collection of motion and video work created to communicate product information, formulation concepts and new launches through clear and engaging visual storytelling.", "Eine Auswahl an Motion- und Videoarbeiten, die Produktinformationen, Formulierungskonzepte und Neueinführungen durch klares, ansprechendes visuelles Storytelling vermitteln."],
    ["Motion Design and Video Production", "Motion Design und Videoproduktion"],
    ["Storyboarding · Illustration · 2D Animation · Video Editing · Content Production", "Storyboarding · Illustration · 2D-Animation · Videoschnitt · Content-Produktion"],
    ["Animated Explainer · Product Launch Video · Product Formulation Video", "Animiertes Erklärvideo · Produktlaunch-Video · Formulierungsvideo"],
    ["From storyboards to motion", "Vom Storyboard zur Bewegung"],
    ["Communicating through motion.", "Kommunikation durch Bewegung."],
    ["For the 2D explainer video, I developed the visual narrative through storyboarding, illustration and animation to translate technical information.", "Für das 2D-Erklärvideo entwickelte ich die visuelle Erzählung durch Storyboarding, Illustration und Animation, um technische Informationen verständlich zu übersetzen."],
    ["The product launch and formulation video combined footage selection, visual sequencing and editing to present the product and its development process in a concise, engaging format.", "Das Produktlaunch- und Formulierungsvideo verbindet Materialauswahl, visuelle Abfolge und Schnitt, um Produkt und Entwicklungsprozess prägnant und ansprechend zu präsentieren."],
    ["The two projects demonstrate complementary motion skills: using illustration and animation to explain complex ideas, and using filmed content and editing to create polished product-focused communication.", "Die beiden Projekte zeigen sich ergänzende Motion-Kompetenzen: Illustration und Animation erklären komplexe Inhalte, während Filmmaterial und Schnitt eine präzise produktorientierte Kommunikation schaffen."],
    ["Explainer video", "Erklärvideo"],
    ["A 2D animated explainer shaped through storyboarding, illustration, animation and sound to communicate the subject clearly and engagingly.", "Ein 2D-animiertes Erklärvideo, entwickelt durch Storyboarding, Illustration, Animation und Ton, um das Thema klar und ansprechend zu vermitteln."],
    ["Product launch & formulation", "Produktlaunch & Formulierung"],
    ["A product-focused launch and formulation film combining footage selection, visual sequencing, editing and content production.", "Ein produktorientierter Launch- und Formulierungsfilm, der Materialauswahl, visuelle Abfolge, Schnitt und Content-Produktion verbindet."],
    ["A published children’s book for Zula Tribe, written by Miggy Wattson and illustrated through a lively mixed-media process combining hand-painted textures, drawing and digital composition.", "Ein veröffentlichtes Kinderbuch für Zula Tribe, geschrieben von Miggy Wattson und illustriert in einem lebendigen Mixed-Media-Prozess aus handgemalten Texturen, Zeichnung und digitaler Komposition."],
    ["Children’s Book Illustration", "Kinderbuchillustration"],
    ["Visual Development · Character Design · Mixed-media Illustration · Final Artwork", "Visuelle Entwicklung · Character Design · Mixed-Media-Illustration · Reinzeichnung"],
    ["Analog Painting · Drawing · Digital Composition", "Analoge Malerei · Zeichnung · Digitale Komposition"],
    ["From sketchbook to storybook", "Vom Skizzenbuch zum Bilderbuch"],
    ["Painted marks, lively characters and a world made for young readers.", "Gemalte Spuren, lebendige Figuren und eine Welt für junge Leser:innen."],
    ["The visual development began with loose sketches exploring character movement, relationships and the rhythm of each page. Expressive poses and bright colour give the two central characters a warm, energetic presence throughout the story.", "Die visuelle Entwicklung begann mit freien Skizzen zu Bewegung, Beziehungen und Seitenrhythmus. Ausdrucksstarke Posen und leuchtende Farben verleihen den beiden Hauptfiguren eine warme, dynamische Präsenz."],
    ["Original marks and painted textures were made by hand, then refined and assembled digitally. This hybrid process preserves the spontaneity and tactile quality of analog media while giving every illustration a clear narrative focus and a cohesive finish.", "Originale Spuren und gemalte Texturen entstanden von Hand und wurden anschließend digital verfeinert und zusammengesetzt. Dieser hybride Prozess bewahrt die Spontaneität und haptische Qualität analoger Medien und gibt jeder Illustration einen klaren erzählerischen Fokus."],
    ["The completed artwork was published by Zula Tribe as a full picture book, carrying the character of pencil, paint and collage from the earliest studies through to the printed pages.", "Die fertigen Illustrationen wurden von Zula Tribe als vollständiges Bilderbuch veröffentlicht und tragen den Charakter von Bleistift, Farbe und Collage von den ersten Studien bis zu den gedruckten Seiten."],
    ["Visual development", "Visuelle Entwicklung"],
    ["Character design", "Character Design"],
    ["Page composition", "Seitenkomposition"],
    ["Analog painting", "Analoge Malerei"],
    ["Digital finishing", "Digitale Ausarbeitung"],
    ["Published artwork", "Veröffentlichte Illustrationen"],
    ["Process / Time-lapse", "Prozess / Zeitraffer"],
    ["Building the lawn page", "Entstehung der Wiesenseite"],
    ["A glimpse into the mixed-media workflow as the hand-painted lawn texture, drawing and digitally developed characters come together in the finished illustration.", "Ein Einblick in den Mixed-Media-Workflow, bei dem handgemalte Wiesentextur, Zeichnung und digital entwickelte Figuren zur fertigen Illustration zusammenfinden."],
    ["Mural at night", "Wandmalerei bei Nacht"],
    ["Completed mural", "Fertige Wandmalerei"],
    ["Painting in progress", "Malprozess"],
    ["Artist on site", "Künstlerin vor Ort"],
    ["Mural in context", "Wandmalerei im Raum"],
    ["Painted detail", "Gemaltes Detail"],
    ["Completed tropical mural", "Fertige tropische Wandmalerei"],
    ["Painting process", "Malprozess"],
    ["Finished wall in context", "Fertige Wand im Raum"],
    ["On-site production", "Umsetzung vor Ort"],
    ["Lettering and botanical detail", "Schriftzug und botanisches Detail"],
    ["01 / Mural at night", "01 / Wandmalerei bei Nacht"],
    ["02 / Completed mural", "02 / Fertige Wandmalerei"],
    ["03 / Painting in progress", "03 / Malprozess"],
    ["04 / Artist on site", "04 / Künstlerin vor Ort"],
    ["01 / Completed mural", "01 / Fertige Wandmalerei"],
    ["02 / Mural in context", "02 / Wandmalerei im Raum"],
    ["03 / Painted detail", "03 / Gemaltes Detail"],
    ["01 / Completed tropical mural", "01 / Fertige tropische Wandmalerei"],
    ["02 / Painting process", "02 / Malprozess"],
    ["03 / Finished wall in context", "03 / Fertige Wand im Raum"],
    ["04 / On-site production", "04 / Umsetzung vor Ort"],
    ["05 / Lettering and botanical detail", "05 / Schriftzug und botanisches Detail"],
    ["2019-2024 · India", "2019-2024 · Indien"],
    ["India", "Indien"],
    ["Editorial design · Art direction · Campaign adaptation", "Editorial Design · Art Direction · Kampagnenadaption"],
    ["Cube-Fold Sales Brochure", "Würfelfalz-Vertriebsbroschüre"],
    ["Identity · Campaign · Merchandise · Social", "Identität · Kampagne · Merchandise · Social Media"],
    ["01 / Publication overview", "01 / Publikationsübersicht"],
    ["02 / Formulation spread", "02 / Formulierungs-Doppelseite"],
    ["03 / Face care", "03 / Gesichtspflege"],
    ["04 / Sustainability", "04 / Nachhaltigkeit"],
    ["05 / Social campaign", "05 / Social-Media-Kampagne"],
    ["01 / Open format", "01 / Geöffnetes Format"],
    ["02 / Folded system", "02 / Gefaltetes System"],
    ["03 / In use", "03 / In Anwendung"],
    ["04 / Inside artwork", "04 / Innengestaltung"],
    ["05 / Outside artwork", "05 / Außengestaltung"],
    ["06 / Cover cards", "06 / Titelkarten"],
    ["07 / Guide cover", "07 / Titel des Guides"],
    ["Anniversary logo", "Jubiläumslogo"],
    ["Event key visual", "Event-Key-Visual"],
    ["Screen designs", "Screen-Designs"],
    ["Posters", "Poster"],
    ["Banners", "Banner"],
    ["Invitations", "Einladungen"],
    ["Tote bags", "Stofftaschen"],
    ["Digital displays", "Digitale Displays"],
    ["Environmental applications", "Anwendungen im Raum"],
    ["01 / Anniversary logo - light", "01 / Jubiläumslogo - hell"],
    ["02 / Anniversary logo - dark", "02 / Jubiläumslogo - dunkel"],
    ["03 / Banner system", "03 / Bannersystem"],
    ["05 / Event screen", "05 / Event-Screen"],
    ["06 / Interview feature", "06 / Interview-Beitrag"],
    ["07 / Packaging", "07 / Verpackung"],
    ["08 / Wayfinding", "08 / Leitsystem"],
    ["Advertorials", "Advertorials"],
    ["Campaign key visuals", "Kampagnen-Key-Visuals"],
    ["Photoshop compositing", "Photoshop-Compositing"],
    ["Colour grading", "Farbkorrektur"],
    ["AI-assisted imagery", "KI-gestützte Bildwelten"],
    ["Event graphics", "Eventgrafiken"],
    ["01 / Event billboard", "01 / Event-Werbetafel"],
    ["02 / Email signature", "02 / E-Mail-Signatur"],
    ["03 / Product flyers", "03 / Produktflyer"],
    ["04 / Flyer series", "04 / Flyerserie"],
    ["05 / Campaign spread", "05 / Kampagnen-Doppelseite"],
    ["06 / Square flyers", "06 / Quadratische Flyer"],
    ["07 / Anniversary timeline", "07 / Jubiläums-Zeitleiste"],
    ["Motion & Video", "Motion & Video"],
    ["Video stills", "Videostills"],
    ["Storyboard frames", "Storyboard-Frames"],
    ["Animated explainer", "Animiertes Erklärvideo"],
    ["Product launch video", "Produktlaunch-Video"],
    ["Video production", "Videoproduktion"],
    ["Sequence frames", "Sequenz-Frames"],
    ["01 / 2D Animation", "01 / 2D-Animation"],
    ["02 / Video Editing", "02 / Videoschnitt"],
    ["01 / Finished illustration", "01 / Fertige Illustration"],
    ["02 / Process 1 - Composition sketch", "02 / Prozess 1 - Kompositionsskizze"],
    ["03 / Process 2 - Analog painting", "03 / Prozess 2 - Analoge Malerei"],
    ["04 / Process 3 - Finished illustration", "04 / Prozess 3 - Fertige Illustration"],
    ["05 / Published book", "05 / Veröffentlichtes Buch"],
    ["06 / Printed story spread", "06 / Gedruckte Doppelseite"],
    ["07 / Composition sketch", "07 / Kompositionsskizze"],
    ["08 / Character artwork", "08 / Figurenillustration"],
    ["09 / Final page artwork", "09 / Finale Seitenillustration"],
    ["10 / Published spreads", "10 / Veröffentlichte Doppelseiten"],
    ["11 / Illustrator page", "11 / Illustratorinnen-Seite"],
    ["12 / Published outcome", "12 / Veröffentlichtes Ergebnis"],
    ["04 / Merchandise", "04 / Merchandise"],
    ["Hospitality Mural", "Wandmalerei für die Gastronomie"],
    ["Workplace Mural", "Wandmalerei für Arbeitsräume"],
    ["Retail Mural", "Wandmalerei für den Einzelhandel"],
    ["Concept · Mural Design · Illustration · On-site Hand Painting", "Konzept · Wandgestaltung · Illustration · Handmalerei vor Ort"],
    ["Concept · Botanical Illustration · Mural Design · On-site Hand Painting", "Konzept · Botanische Illustration · Wandgestaltung · Handmalerei vor Ort"],
    ["Collaborative On-site Hand Painting · Mural Execution", "Gemeinsame Handmalerei vor Ort · Umsetzung"],
    ["A dreamlike coastal escape", "Ein traumhafter Rückzugsort am Meer"],
    ["An atmospheric mural designed for Sufna, a beachside café whose name means “dream” in Punjabi. The artwork interprets an idyllic beach life through the café’s distinctive pink-and-blue brand palette.", "Eine atmosphärische Wandmalerei für Sufna, ein Strandcafé, dessen Name auf Punjabi „Traum“ bedeutet. Die Illustration interpretiert ein idyllisches Leben am Meer in der markanten pink-blauen Farbwelt des Cafés."],
    ["The concept brings together a moonlit landscape, flowing water, tropical surroundings and a relaxed central figure. Deep blues create the feeling of an evening by the sea, while vivid pink and lavender details connect the artwork to Sufna’s visual identity. Designed specifically for the café environment, the composition transforms the wall into an immersive scene that reflects both the meaning of the brand name and the experience of a dreamlike coastal escape.", "Das Konzept verbindet eine mondbeschienene Landschaft, fließendes Wasser, tropische Umgebung und eine entspannte zentrale Figur. Tiefe Blautöne erzeugen die Stimmung eines Abends am Meer, während leuchtendes Pink und Lavendel die Verbindung zur visuellen Identität von Sufna herstellen. Die eigens für das Café entwickelte Komposition verwandelt die Wand in eine immersive Szene, die sowohl die Bedeutung des Markennamens als auch das Gefühl eines traumhaften Rückzugsortes am Meer vermittelt."],
    ["I designed and hand-painted the mural entirely on site, creating a distinctive visual focal point and a memorable backdrop for the café’s guests.", "Ich entwarf und malte die Wandgestaltung vollständig vor Ort und schuf damit einen markanten visuellen Mittelpunkt und eine einprägsame Kulisse für die Gäste des Cafés."],
    ["Beachside café", "Strandcafé"],
    ["Celebrating fruits and flavours", "Eine Feier von Früchten und Aromen"],
    ["A large-scale workplace mural created for the Mumbai headquarters of Naturals Ice Cream, one of India’s most recognised ice cream brands. The brief was to celebrate the fruits and flavours at the heart of the brand.", "Eine großformatige Wandmalerei für die Zentrale von Naturals Ice Cream in Mumbai, einer der bekanntesten Eiscrememarken Indiens. Die Aufgabe war, die Früchte und Aromen im Zentrum der Marke zu feiern."],
    ["The mural draws inspiration from the wide variety of natural fruits and ingredients used across Naturals’ ice cream flavours. Botanical forms, fruit illustrations, figures and expressive colour come together in an energetic composition that reflects the freshness and personality of the brand. The design was developed in response to the scale and structure of the headquarters wall, ensuring that the composition remained visually engaging across the entire space.", "Die Wandmalerei ist von der großen Vielfalt natürlicher Früchte und Zutaten der Naturals-Eissorten inspiriert. Botanische Formen, Fruchtillustrationen, Figuren und ausdrucksstarke Farben verbinden sich zu einer dynamischen Komposition, die Frische und Persönlichkeit der Marke widerspiegelt. Das Design reagiert auf Maßstab und Struktur der Wand und bleibt über die gesamte Fläche visuell spannend."],
    ["I designed and hand-painted the mural on site, transforming a functional workplace wall into a vibrant expression of the Naturals brand and its product story.", "Ich entwarf und malte die Wandgestaltung vor Ort und verwandelte eine funktionale Wand im Arbeitsumfeld in einen lebendigen Ausdruck der Marke Naturals und ihrer Produktgeschichte."],
    ["Naturals Ice Cream Headquarters, Mumbai", "Naturals Ice Cream Zentrale, Mumbai"],
    ["A tropical welcome", "Ein tropischer Empfang"],
    ["A tropical botanical mural created for Simrose, a beachside resort in the village of Agonda in South Goa. The brief was to bring the lush greenery of the surrounding coastal landscape into the resort environment.", "Eine tropisch-botanische Wandmalerei für Simrose, ein Strandresort im Dorf Agonda in Süd-Goa. Ziel war es, das üppige Grün der umliegenden Küstenlandschaft in die Resortumgebung zu übertragen."],
    ["The composition uses tropical fruit trees, flowers and layered foliage to create an immersive botanical scene.", "Die Komposition nutzt tropische Obstbäume, Blüten und geschichtetes Blattwerk, um eine immersive botanische Szene zu schaffen."],
    ["I designed and hand-painted the mural on site, transforming the wall into an inviting focal point that strengthens the resort’s connection to its natural surroundings.", "Ich entwarf und malte die Wandgestaltung vor Ort und verwandelte die Wand in einen einladenden Mittelpunkt, der die Verbindung des Resorts zu seiner natürlichen Umgebung stärkt."],
    ["Simrose Resort, Agonda, South Goa", "Simrose Resort, Agonda, Süd-Goa"],
    ["Project overview", "Projektübersicht"],
    ["Location", "Ort"],
    ["Year", "Jahr"],
    ["Creative Direction and Design", "Creative Direction und Design"],
    ["Have a project in mind?", "Haben Sie ein Projekt im Sinn?"]
  ]);

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const languageKey = "gargi-portfolio-language";
  let currentLanguage = "en";
  let observer;

  function savedLanguage() {
    try {
      return localStorage.getItem(languageKey) === "de" ? "de" : "en";
    } catch {
      return "en";
    }
  }

  function rememberLanguage(language) {
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The switch still works for the current page when storage is unavailable.
    }
  }

  function preserveWhitespace(raw, replacement) {
    const leading = raw.match(/^\s*/)?.[0] || "";
    const trailing = raw.match(/\s*$/)?.[0] || "";
    return `${leading}${replacement}${trailing}`;
  }

  function translateTextNode(node, language) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const english = originalText.get(node);
    const normalized = english.replace(/\s+/g, " ").trim();
    if (!normalized) return;
    const translated = translations.get(normalized);
    node.nodeValue = language === "de" && translated
      ? preserveWhitespace(english, translated)
      : english;
  }

  function translateAttributes(element, language) {
    if (!originalAttributes.has(element)) {
      const values = {};
      ["aria-label", "title", "placeholder"].forEach((attribute) => {
        if (element.hasAttribute(attribute)) values[attribute] = element.getAttribute(attribute);
      });
      originalAttributes.set(element, values);
    }
    const originals = originalAttributes.get(element);
    Object.entries(originals).forEach(([attribute, english]) => {
      const translated = translations.get(english);
      element.setAttribute(attribute, language === "de" && translated ? translated : english);
    });
  }

  function translateSubtree(root, language) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (!root.parentElement?.closest(".language-toggle, script, style, noscript")) {
        translateTextNode(root, language);
      }
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
    if (root.matches?.(".language-toggle, script, style, noscript")) return;

    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root, language);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (!node.parentElement?.closest(".language-toggle, script, style, noscript")) {
          translateTextNode(node, language);
        }
      } else if (!node.matches(".language-toggle, script, style, noscript")) {
        translateAttributes(node, language);
      }
      node = walker.nextNode();
    }
  }

  function updateToggle() {
    const toggle = document.querySelector(".language-toggle");
    if (!toggle) return;
    const germanActive = currentLanguage === "de";
    toggle.textContent = germanActive ? "EN" : "DE";
    toggle.setAttribute("aria-label", germanActive ? "Switch to English" : "Auf Deutsch wechseln");
    toggle.title = germanActive ? "English" : "Deutsch";
  }

  function updateLanguageLinks() {
    document.querySelectorAll("[data-language-href-en][data-language-href-de]").forEach((link) => {
      link.setAttribute(
        "href",
        currentLanguage === "de"
          ? link.dataset.languageHrefDe
          : link.dataset.languageHrefEn
      );
    });
  }

  function applyLanguage(language, persist = true) {
    currentLanguage = language === "de" ? "de" : "en";
    document.documentElement.lang = currentLanguage;
    translateSubtree(document.body, currentLanguage);

    if (!document.documentElement.dataset.i18nEnglishTitle) {
      document.documentElement.dataset.i18nEnglishTitle = document.title;
    }
    const englishTitle = document.documentElement.dataset.i18nEnglishTitle;
    document.title = currentLanguage === "de"
      ? translations.get(englishTitle) || englishTitle
      : englishTitle;

    updateLanguageLinks();
    updateToggle();
    if (persist) rememberLanguage(currentLanguage);
  }

  function addToggle() {
    const navigation = document.querySelector("#site-nav, .site-nav");
    if (!navigation || navigation.querySelector(".language-toggle")) return;
    const toggle = document.createElement("button");
    toggle.className = "language-toggle";
    toggle.type = "button";
    toggle.addEventListener("click", () => {
      applyLanguage(currentLanguage === "de" ? "en" : "de");
    });
    navigation.append(toggle);
    updateToggle();
  }

  function initialize() {
    currentLanguage = savedLanguage();
    addToggle();
    applyLanguage(currentLanguage, false);

    observer = new MutationObserver((mutations) => {
      observer.disconnect();
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => translateSubtree(node, currentLanguage));
      });
      addToggle();
      updateToggle();
      observer.observe(document.body, { childList: true, subtree: true });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
