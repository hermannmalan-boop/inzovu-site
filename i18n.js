/* INZOVU AFRICA — bascule FR / EN (i18n léger, sans dépendance) */
(function () {
  "use strict";

  // Dictionnaire FR -> EN (textes visibles, placeholders, options)
  var M = {
    // Navigation
    "Accueil": "Home",
    "À propos": "About",
    "Mission & Vision": "Mission & Vision",
    "Notre raison d'être": "Our purpose",
    "Pourquoi nous choisir": "Why choose us",
    "Nos engagements": "Our commitments",
    "Notre équipe": "Our team",
    "Des experts africains": "African experts",
    "Nos produits": "Our products",
    "Gestion financière des projets": "Project financial management",
    "Paie & ressources humaines": "Payroll & HR",
    "Gestion financière & comptable": "Financial & accounting management",
    "Nos services": "Our services",
    "Contact": "Contact",
    "Demander une démo": "Request a demo",

    // Hero
    "IT Solution · Business Development": "IT Solution · Business Development",
    "Votre réussite est": "Your success is",
    "codée": "coded",
    "dans notre ADN.": "into our DNA.",
    "Inzovu conçoit des solutions logicielles sur mesure — applications web & mobile, systèmes de gestion, plateformes cloud — et modernise vos processus métiers grâce à l'IA, l'IoT et l'analyse de données.": "Inzovu designs custom software solutions — web & mobile apps, management systems, cloud platforms — and modernizes your business processes with AI, IoT and data analytics.",
    "Rencontrez-nous": "Get in touch",
    "Expertise locale africaine": "Local African expertise",
    "Solutions sur mesure": "Tailored solutions",
    "Conformité & sécurité": "Compliance & security",

    // Partenaires
    "Ils nous font confiance": "They trust us",

    // Services (accueil)
    "L'excellence logicielle au service de votre transformation": "Software excellence to power your transformation",
    "Innovateurs de solutions digitales, nous conjuguons développement de pointe et stratégie métier pour des organisations performantes et durables.": "As digital solution innovators, we blend cutting-edge development with business strategy for high-performing, sustainable organizations.",
    "Développement sur mesure": "Custom development",
    "Applications web et mobiles conçues exactement selon vos besoins, robustes, évolutives et maintenables dans le temps.": "Web and mobile applications built exactly to your needs — robust, scalable and maintainable over time.",
    "En savoir plus": "Learn more",
    "Intégration de systèmes": "Systems integration",
    "Connexion fluide de vos outils : ERP, CRM, APIs et Mobile Money (MTN, Orange Money, Wave) pour un système d'information unifié.": "Seamless connection of your tools: ERP, CRM, APIs and Mobile Money (MTN, Orange Money, Wave) for a unified information system.",
    "Conseil & transformation": "Consulting & transformation",
    "Audit, feuille de route et stratégie digitale pour franchir une étape décisive dans la modernisation de votre entreprise.": "Audit, roadmap and digital strategy to take a decisive step in modernizing your business.",
    "Expérience utilisateur (UX)": "User experience (UX)",
    "Design digital centré sur l'utilisateur : interfaces claires, esthétiques et efficaces qui maximisent l'adoption.": "User-centered digital design: clear, elegant and effective interfaces that maximize adoption.",
    "Sécurité & conformité": "Security & compliance",
    "Protection des données et sécurité applicative, conformes à la loi ivoirienne n°2013-450 (ARTCI) et aux standards internationaux.": "Data protection and application security, compliant with Ivorian law no. 2013-450 (ARTCI) and international standards.",
    "Fournitures informatiques": "IT supplies",
    "Votre partenaire B2B : ordinateurs, serveurs, équipements réseaux et accessoires des marques leaders, avec un SAV réactif.": "Your B2B partner: computers, servers, network equipment and accessories from leading brands, with responsive after-sales support.",

    // Split "Gagnez en performance"
    "Transformation digitale": "Digital transformation",
    "Gagnez en performance et en productivité": "Enhance your performance and productivity",
    "Re-saisies, données obsolètes, processus contraints… La traçabilité de vos opérations devient un enjeu majeur vis-à-vis de l'État, de vos clients et de vos prestataires.": "Re-keying, outdated data, constrained processes… The traceability of your operations becomes a major stake with the State, your clients and your providers.",
    "Vous avez besoin de faire évoluer vos logiciels d'entreprise, mais ni le temps ni l'expérience pour mener ces projets. C'est là qu'Inzovu intervient.": "You need to evolve your enterprise software, but have neither the time nor the experience to run these projects. That is where Inzovu steps in.",
    "Élimination des doubles saisies": "Elimination of double data entry",
    "et des erreurs de données.": "and data errors.",
    "Traçabilité complète": "Full traceability",
    "de toutes vos opérations.": "of all your operations.",
    "Accompagnement de bout en bout": "End-to-end support",
    ", du cadrage à la maintenance.": ", from scoping to maintenance.",
    "Plus à propos de nous": "More about us",

    // Produits (accueil)
    "Des solutions métiers prêtes à déployer": "Business solutions ready to deploy",
    "Trois systèmes intégrés conçus pour les organisations africaines, des projets de développement aux entreprises privées.": "Three integrated systems designed for African organizations, from development projects to private companies.",

    // Méthode
    "Solutions personnalisées": "Custom solutions",
    "Notre méthode pour des applications sur mesure": "Our method for custom applications",
    "Quatre étapes, un seul interlocuteur, de l'idée à la mise en production.": "Four steps, one point of contact, from idea to production.",
    "Analyse des besoins & conception": "Needs analysis & design",
    "Rencontres avec les parties prenantes, analyse des processus existants, définition du cahier des charges et conception de l'architecture (wireframes, prototypes).": "Stakeholder meetings, analysis of existing processes, requirements definition and architecture design (wireframes, prototypes).",
    "Développement & implémentation": "Development & implementation",
    "Choix des technologies, développement des modules, intégration d'API tierces et mise en place des environnements, dans le respect des bonnes pratiques de code et de sécurité.": "Technology choices, module development, third-party API integration and environment setup, following code and security best practices.",
    "Tests & validation": "Testing & validation",
    "Tests unitaires, d'intégration, de performance et de sécurité, recette utilisateur, correction des bugs et optimisation.": "Unit, integration, performance and security testing, user acceptance, bug fixing and optimization.",
    "Déploiement & maintenance": "Deployment & maintenance",
    "Mise en production cloud, formation des utilisateurs, documentation, monitoring et évolutions continues (sécurité, compatibilité, nouvelles fonctionnalités).": "Cloud production release, user training, documentation, monitoring and continuous improvements (security, compatibility, new features).",

    // Stats
    "Statistiques": "Key figures",
    "Votre partenaire de confiance": "Your trusted partner",
    "Des repères vérifiables plutôt que des promesses : ce sur quoi vous pouvez compter.": "Verifiable facts rather than promises: what you can count on.",
    "Années d'expérience": "Years of experience",
    "Clients satisfaits": "Satisfied clients",
    "Projets réalisés": "Projects delivered",
    "Fournitures effectuées": "Supplies delivered",

    // Témoignages
    "Témoignages": "Testimonials",
    "Ce que disent nos clients": "What our clients say",
    "Directeur Général": "Managing Director",
    "Spécialiste en Gestion financière": "Financial Management Specialist",
    "Chef Comptable": "Chief Accountant",
    "Coordination": "Coordination",
    "Une équipe à l'écoute, réactive et qui maîtrise les réalités du terrain africain. L'accompagnement a fait toute la différence.": "An attentive, responsive team that understands the realities of the African field. The support made all the difference.",
    "La traçabilité de nos opérations s'est nettement améliorée. Un partenaire fiable que nous recommandons sans réserve.": "The traceability of our operations has clearly improved. A reliable partner we recommend without reservation.",

    // CTA
    "Travaillez avec nous": "Work with us",
    "Commençons à parler de votre projet": "Let's start talking about your project",
    "Un appel de 30 minutes suffit pour explorer ensemble ce que nous pouvons construire pour vous.": "A 30-minute call is all it takes to explore together what we can build for you.",
    "Contactez-nous": "Contact us",
    "Logiciels sur mesure": "Custom software",
    "Cloud & DevOps": "Cloud & DevOps",
    "Data & BI": "Data & BI",

    // Footer
    "Inzovu (« éléphant » en kinyarwanda) — symbole de force, de mémoire et de sagesse. Nous accélérons la transformation digitale des organisations africaines.": "Inzovu ('elephant' in Kinyarwanda) — a symbol of strength, memory and wisdom. We accelerate the digital transformation of African organizations.",
    "Entreprise": "Company",
    "Prestations": "Services",
    "Produits": "Products",
    "Tous droits réservés.": "All rights reserved.",
    "Digitaliser vos processus.": "Digitize your processes.",

    // Page Produits
    "Solutions métiers": "Business solutions",
    "Des systèmes intégrés pensés pour l'Afrique": "Integrated systems designed for Africa",
    "Trois plateformes éprouvées pour digitaliser la finance, la paie et la comptabilité de vos projets et organisations.": "Three proven platforms to digitize the finance, payroll and accounting of your projects and organizations.",
    "Produit 01": "Product 01",
    "Produit 02": "Product 02",
    "Produit 03": "Product 03",
    "Système Intégré de Gestion Financière des Projets de Développement": "Integrated Financial Management System for Development Projects",
    "SIGEFIP pilote l'ensemble du cycle financier des projets de développement : programmation budgétaire, engagements, décaissements, suivi des bailleurs et reporting. Une réponse aux exigences de traçabilité des ONG, agences publiques et programmes financés.": "SIGEFIP governs the entire financial cycle of development projects — budget programming, commitments, disbursements, donor monitoring and reporting — while meeting the traceability requirements of NGOs, public agencies and donor-funded programs.",
    "Budgétisation pluriannuelle et suivi des engagements": "Multi-year budgeting and commitment tracking",
    "Gestion des décaissements et des bailleurs de fonds": "Management of disbursements and donors",
    "Reporting financier conforme aux exigences des bailleurs": "Financial reporting compliant with donor requirements",
    "Missions & ateliers : calendrier, budget, équipe, per diem (transport & restauration), bénéficiaires, notes de frais, TDR et rapports": "Missions & workshops: schedule, budget, team, per diem (transport & catering), beneficiaries, expense reports, ToR and reports",
    "Système Intégré de Gestion de la Paie et des Ressources Humaines": "Integrated Payroll and Human Resources Management System",
    "IMIRIMO automatise la gestion du capital humain : paie, déclarations sociales, gestion des carrières, congés et administration du personnel. Une plateforme unique, fiable et conforme aux obligations légales locales.": "IMIRIMO automates human capital management: payroll, social declarations, career management, leave and personnel administration. A single, reliable platform compliant with local legal obligations.",
    "Calcul automatisé de la paie et bulletins de salaire": "Automated payroll calculation and payslips",
    "Déclarations sociales et fiscales conformes": "Compliant social and tax declarations",
    "Gestion des congés, carrières et dossiers du personnel": "Management of leave, careers and personnel files",
    "Système Intégré de Gestion Financière et Comptable des Entreprises et Organisations": "Integrated Financial and Accounting Management System for Companies and Organizations",
    "Tous vos modules réunis": "All your modules in one place",
    "Budget, ordres de paiement, marchés, bordereaux, DRF, paie, missions & ateliers… Un point d'entrée unique vers chaque processus métier, avec des indicateurs clés en temps réel.": "Budget, payment orders, procurement, transmittals, fund requests, payroll, missions & workshops… A single entry point to every business process, with key indicators in real time.",
    "Gestion des marchés & conventions": "Procurement & agreements management",
    "Marchés, bons de commande et conventions suivis du lancement à l'exécution, avec montants engagés et statuts visibles d'un coup d'œil.": "Procurement, purchase orders and agreements tracked from launch to execution, with committed amounts and statuses visible at a glance.",

    // Page Contact
    "Parlons de votre projet": "Let's talk about your project",
    "Un appel de 30 minutes suffit pour explorer ensemble ce que nous pouvons construire pour vous. Notre équipe vous répond sous 24h ouvrées.": "A 30-minute call is all it takes to explore together what we can build for you. Our team replies within 24 business hours.",
    "Coordonnées": "Contact details",
    "Écrivez-nous, appelez-nous ou passez nous voir. Nous serons ravis d'échanger.": "Write to us, call us or drop by. We'll be glad to talk.",
    "Adresse": "Address",
    "Téléphone": "Phone",
    "Email": "Email",
    "Horaires": "Hours",
    "Du lundi au vendredi · 8h – 20h": "Monday to Friday · 8am – 8pm",
    "Envoyez-nous un message": "Send us a message",
    "Tous les champs marqués d'un * sont requis.": "All fields marked with * are required.",
    "Nom complet *": "Full name *",
    "Organisation": "Organization",
    "Email *": "Email *",
    "Sujet *": "Subject *",
    "Votre message *": "Your message *",
    "Envoyer le message": "Send message",
    "Vos informations restent confidentielles et ne servent qu'à traiter votre demande.": "Your information stays confidential and is only used to process your request.",
    // Options du formulaire
    "Sélectionnez…": "Select…",
    "Demande de démo": "Demo request",
    "Produit SIGEFIP / IMIRIMO / IMARIPRO": "SIGEFIP / IMIRIMO / IMARIPRO product",
    "Autre": "Other",
    // Placeholders
    "Votre nom": "Your name",
    "Votre entreprise": "Your company",
    "vous@exemple.com": "you@example.com",
    "+225 ...": "+225 ...",
    "Décrivez votre besoin ou votre projet…": "Describe your need or project…",

    // Widgets injectés (WhatsApp / Assistant IA)
    "Écrivez-nous sur WhatsApp": "Message us on WhatsApp",
    "Envoyer sur WhatsApp": "Send via WhatsApp",
    "— ou —": "— or —",
    "Assistant INZOVU": "INZOVU Assistant",
    "Réponses sur nos produits": "Answers about our products",
    "Bonjour 👋 Je suis l'assistant INZOVU. Posez-moi vos questions sur SIGEFIP, IMIRIMO, IMARIPRO ou nos services.": "Hello 👋 I'm the INZOVU assistant. Ask me about SIGEFIP, IMIRIMO, IMARIPRO or our services.",
    "Posez votre question…": "Ask your question…",

    // Fils d'Ariane
    "/ À propos": "/ About",
    "/ Nos produits": "/ Our products",
    "/ Nos services": "/ Our services",
    "/ Contact": "/ Contact",

    // Accueil — cartes produits & témoignages
    "Finance projets": "Project finance",
    "Gestion financière des projets de développement": "Financial management of development projects",
    "Système intégré pour piloter le cycle financier complet des projets de développement, du budget au décaissement.": "An integrated system to manage the entire financial cycle of development projects, from budget to disbursement.",
    "Découvrir": "Explore",
    "Paie & RH": "Payroll & HR",
    "Gestion de la paie et des ressources humaines": "Payroll and human resources management",
    "Automatisez la paie, le suivi des carrières et l'administration du personnel dans une plateforme unique et conforme.": "Automate payroll, career tracking and personnel administration in a single, compliant platform.",
    "Compta": "Accounting",
    "Gestion financière et comptable des entreprises": "Financial and accounting management for companies",
    "Comptabilité, trésorerie et reporting pour entreprises et organisations, conforme aux référentiels SYSCOHADA révisé et SYCEBNL.": "Accounting, treasury and reporting for companies and organizations, compliant with the revised SYSCOHADA and SYCEBNL standards.",
    "Ce que nos clients disent de nous": "What our clients say about us",
    "Le processus de la paie est devenu simple, rapide et fiable. Ce qui nous prenait plusieurs jours se traite désormais en quelques heures, sans erreurs ni stress en fin de mois.": "The payroll process has become simple, fast and reliable. What used to take us several days is now handled in a few hours, with no errors or month-end stress.",
    "Inzovu a su comprendre nos contraintes de gestion de projet et livrer une solution qui a transformé notre suivi financier au quotidien.": "Inzovu understood our project-management constraints and delivered a solution that transformed our day-to-day financial tracking.",
    "Inzovu (« éléphant » en kinyarwanda) — symbole de force, de mémoire et de sagesse. Nous accélérons la transformation digitale des organisations africaines pour une performance durable.": "Inzovu ('elephant' in Kinyarwanda) — a symbol of strength, memory and wisdom. We accelerate the digital transformation of African organizations for sustainable performance.",
    "Lun – Ven · 8h – 20h": "Mon – Fri · 8am – 8pm",
    "INZOVU AFRICA. Tous droits réservés.": "INZOVU AFRICA. All rights reserved.",

    // Page À propos
    "À propos d'Inzovu": "About Inzovu",
    "La force de l'éléphant, au service du digital africain": "The elephant's strength, serving Africa's digital transformation",
    "Inzovu — « éléphant » en kinyarwanda — symbolise la force, la mémoire et la sagesse. Nous accompagnons entreprises, startups, ONG et institutions dans leur transformation digitale.": "Inzovu — 'elephant' in Kinyarwanda — embodies strength, memory and wisdom. We support companies, startups, NGOs and institutions in their digital transformation.",
    "Qui sommes-nous": "Who we are",
    "Une société africaine de développement logiciel sur mesure": "An African custom software development company",
    "Nous concevons des solutions logicielles adaptées aux besoins spécifiques de nos clients et modernisons leurs processus métiers grâce à des outils digitaux avancés : intelligence artificielle, IoT et analyse de données.": "We design software solutions tailored to our clients' specific needs and modernize their business processes with advanced digital tools: artificial intelligence, IoT and data analytics.",
    "Notre connaissance fine du marché africain et notre proximité avec nos clients font la différence à chaque étape, de l'idée à l'exploitation.": "Our deep knowledge of the African market and our closeness to our clients make the difference at every step, from idea to operation.",
    "Excellence": "Excellence",
    "Des standards de qualité élevés sur chaque livrable.": "High quality standards on every deliverable.",
    "Ancrage local": "Local roots",
    "Une expertise pensée pour les réalités africaines.": "Expertise designed for African realities.",
    "Réactivité": "Responsiveness",
    "Une équipe disponible, sur le même fuseau que vous.": "An available team, in the same time zone as you.",
    "Fiabilité": "Reliability",
    "Des solutions robustes, sécurisées et durables.": "Robust, secure and durable solutions.",
    "Notre mission": "Our mission",
    "Accélérer et optimiser la transformation digitale des organisations pour une performance durable, en plaçant la technologie au service des objectifs métiers de chaque client.": "To accelerate and optimize the digital transformation of organizations for sustainable performance, putting technology at the service of each client's business goals.",
    "Notre vision": "Our vision",
    "Devenir le partenaire technologique de référence en Afrique, reconnu pour la qualité de ses solutions sur mesure et sa capacité à digitaliser durablement les processus des organisations.": "To become the leading technology partner in Africa, recognized for the quality of its custom solutions and its ability to sustainably digitize organizations' processes.",
    "Des engagements concrets": "Concrete commitments",
    "Ce qui nous distingue d'un prestataire international ou offshore.": "What sets us apart from an international or offshore provider.",
    "Proximité & réactivité": "Closeness & responsiveness",
    "Même langue, même fuseau horaire, même contexte. Vous parlez à des interlocuteurs qui comprennent votre réalité.": "Same language, same time zone, same context. You speak with people who understand your reality.",
    "TCO maîtrisé": "Controlled TCO",
    "Pas de coûts cachés liés aux décalages, à la communication ou au turnover : un coût total de possession transparent.": "No hidden costs from time differences, communication or turnover: a transparent total cost of ownership.",
    "Approche MVP / PoC": "MVP / PoC approach",
    "Nous réduisons le risque initial avec des preuves de concept et des MVP avant tout engagement lourd.": "We reduce initial risk with proofs of concept and MVPs before any heavy commitment.",
    "Protection des données et conformité aux normes locales et internationales intégrées dès la conception.": "Data protection and compliance with local and international standards, built in from the design stage.",
    "Cadrage rigoureux": "Rigorous scoping",
    "Un atelier de cadrage précède toute proposition pour garantir un chiffrage juste et réaliste.": "A scoping workshop precedes every proposal to ensure fair and realistic pricing.",
    "Maîtrise du Mobile Money": "Mobile Money expertise",
    "Intégrations MTN, Orange Money, Wave et autres : nous connaissons les enjeux des paiements mobiles africains.": "MTN, Orange Money, Wave and other integrations: we understand the challenges of African mobile payments.",
    "Des experts passionnés": "Passionate experts",
    "Développeurs, designers, architectes cloud et consultants réunis autour d'une même ambition.": "Developers, designers, cloud architects and consultants united by a shared ambition.",
    "Développement": "Development",
    "Web, mobile et back-end performants.": "High-performing web, mobile and back-end.",
    "Design & UX": "Design & UX",
    "Interfaces claires et adoptées.": "Clear interfaces designed for adoption.",
    "Infrastructures fiables et scalables.": "Reliable, scalable infrastructures.",
    "Conseil & stratégie": "Consulting & strategy",
    "Feuilles de route digitales.": "Digital roadmaps.",
    "Discutons de votre transformation digitale": "Let's discuss your digital transformation",
    "Nous contacter": "Contact us",

    // Page Services
    "L'excellence logicielle et la transformation stratégique": "Software excellence and strategic transformation",
    "Un accompagnement complet, du conseil à la maintenance, pour faire de la technologie un véritable levier de performance.": "Complete support, from consulting to maintenance, to make technology a true performance lever.",
    "Applications web et mobiles (iOS & Android), plateformes, dashboards et e-commerce conçus exactement selon vos besoins.": "Web and mobile apps (iOS & Android), platforms, dashboards and e-commerce built exactly to your needs.",
    "Connexion de vos ERP, CRM, APIs et Mobile Money (MTN, Orange Money, Wave) pour un système d'information unifié et fluide.": "Connection of your ERP, CRM, APIs and Mobile Money (MTN, Orange Money, Wave) for a unified, seamless information system.",
    "Architecture Cloud & DevOps": "Cloud architecture & DevOps",
    "Conception, migration et exploitation d'infrastructures cloud (AWS, GCP, Azure) fiables, sécurisées et scalables.": "Design, migration and operation of reliable, secure and scalable cloud infrastructures (AWS, GCP, Azure).",
    "Data & Business Intelligence": "Data & Business Intelligence",
    "Dashboards, analytics et reporting pour transformer vos données en décisions, avec l'appui de l'IA et de l'IoT.": "Dashboards, analytics and reporting to turn your data into decisions, powered by AI and IoT.",
    "Expérience utilisateur (UX) & design": "User experience (UX) & design",
    "Recherche utilisateur, wireframes, prototypes et interfaces soignées qui maximisent l'adoption de vos solutions.": "User research, wireframes, prototypes and polished interfaces that maximize adoption of your solutions.",
    "Sécurité applicative et protection des données, conformes à la loi ivoirienne n°2013-450 (ARTCI) et aux standards internationaux.": "Application security and data protection, compliant with Ivorian law no. 2013-450 (ARTCI) and international standards.",
    "Conseil en transformation": "Transformation consulting",
    "Audit de l'existant, feuille de route et stratégie digitale pour structurer durablement votre transformation.": "Audit of the existing setup, roadmap and digital strategy to structure your transformation sustainably.",
    "Catalogue B2B complet : ordinateurs, serveurs, équipements réseaux et accessoires des marques leaders, livraison rapide.": "Complete B2B catalog: computers, servers, network equipment and accessories from leading brands, fast delivery.",
    "Maintenance & support": "Maintenance & support",
    "Monitoring, mises à jour de sécurité, évolutions et support réactif pour pérenniser vos applications.": "Monitoring, security updates, enhancements and responsive support to keep your applications running.",
    "Fournitures informatiques et technologiques": "IT and technology supplies",
    "Du matériel fiable, livré vite, suivi après": "Reliable hardware, delivered fast, supported after",
    "Ordinateurs, serveurs, équipements réseaux et accessoires des marques leaders, pour équiper vos équipes et vos projets sans attendre — avec un SAV qui répond.": "Computers, servers, network equipment and accessories from leading brands, to equip your teams and projects without delay — with after-sales support that answers.",
    "Livraison rapide": "Fast delivery",
    "Prix compétitifs": "Competitive prices",
    "Support technique": "Technical support",
    "SAV réactif": "Responsive after-sales",
    "Notre méthode": "Our method",
    "Une démarche éprouvée en 4 étapes": "A proven 4-step approach",
    "Identification des objectifs métiers, analyse des processus, cahier des charges et conception de l'architecture (wireframes, prototypes).": "Identification of business goals, process analysis, requirements and architecture design (wireframes, prototypes).",
    "Choix technologiques, développement des modules, intégration d'API et mise en place des environnements de dev, test et production.": "Technology choices, module development, API integration and setup of dev, test and production environments.",
    "Tests unitaires, d'intégration, de performance et de sécurité, recette utilisateur et optimisation.": "Unit, integration, performance and security testing, user acceptance and optimization.",
    "Déploiement cloud, formation, documentation, monitoring et évolutions continues.": "Cloud deployment, training, documentation, monitoring and continuous improvements.",
    "Un projet en tête ? Commençons à parler": "Have a project in mind? Let's begin the conversation",
    "Un atelier de cadrage nous permet de vous proposer un chiffrage juste et réaliste.": "A scoping workshop lets us offer you fair and realistic pricing.",
    "Demander un devis": "Request a quote",

    // Page Produits — IMARIPRO, galerie, CTA
    "IMARIPRO couvre la comptabilité générale et analytique, la trésorerie, la facturation et le reporting financier, conformes aux référentiels": "IMARIPRO covers general and analytical accounting, treasury, invoicing and financial reporting, compliant with the",
    "SYSCOHADA révisé": "revised SYSCOHADA",
    "et": "and",
    "(entités à but non lucratif). La solution idéale pour les entreprises, ONG et organisations qui veulent fiabiliser leurs comptes.": "(non-profit entities). The ideal solution for companies, NGOs and organizations seeking to strengthen the reliability of their financial records.",
    "Comptabilité conforme SYSCOHADA révisé & SYCEBNL": "Accounting compliant with revised SYSCOHADA & SYCEBNL",
    "Gestion de trésorerie et facturation": "Treasury management and invoicing",
    "Tableaux de bord et reporting financier en temps réel": "Dashboards and real-time financial reporting",
    "En images": "A closer look",
    "SIGEFIP en action": "SIGEFIP in action",
    "Une interface claire et complète pour piloter budget, marchés et paiements de bout en bout.": "A clear, complete interface to manage budget, procurement and payments end to end.",
    "Circuit de validation maîtrisé": "Controlled approval workflow",
    "Bordereaux de transmission au Contrôle Financier, suivi des visas et traçabilité complète de chaque ordre de paiement.": "Transmittal slips to the Financial Control, visa tracking and full traceability of every payment order.",
    "Besoin sur mesure ?": "A bespoke requirement?",
    "Nous développons aussi des solutions dédiées": "We also develop dedicated solutions",
    "Aucun de nos produits ne correspond exactement à votre besoin ? Parlons-en.": "If none of our products is an exact fit for your needs, let's discuss it.",
    "Voir nos services": "See our services",
  "Inzovu Africa · Abidjan": "Inzovu Africa · Abidjan",
  "Des outils à leur mesure.": "Tools built to fit.",
  "Finance de projets, paie, comptabilité ou application sur mesure.": "Project finance, payroll, accounting or a custom-built application.",
  "Découvrir les produits": "Explore the products",
  "Le cycle financier de vos projets, du budget au décaissement.": "Your projects’ financial cycle, from budget to disbursement.",
  "Budget, ordres de paiement, marchés, missions : une traçabilité complète, conçue pour les programmes financés par des bailleurs.": "Budget, payment orders, procurement, missions: end-to-end traceability, built for donor-funded programmes.",
  "La paie et les ressources humaines, sans ressaisie.": "Payroll and HR, without re-entry.",
  "Bulletins, déclarations sociales et fiscales, carrières et congés, dans une plateforme unique et conforme.": "Payslips, social and tax filings, careers and leave, in one compliant platform.",
  "Une comptabilité qui va jusqu’à la liasse fiscale.": "Accounting that goes all the way to the tax return.",
  "SYSCOHADA révisé et SYCEBNL, lettrage automatique, rapprochement bancaire, et la DSF Côte d’Ivoire prête à déposer.": "Revised SYSCOHADA and SYCEBNL, automatic matching, bank reconciliation, and the Côte d’Ivoire DSF ready to file.",
  "Sur mesure": "Custom-built",
  "Quand aucun logiciel ne correspond, nous construisons le vôtre.": "When no software fits, we build yours.",
  "Applications web et mobiles, intégration de vos ERP et du Mobile Money, cloud, data. Un atelier de cadrage, puis un chiffrage juste.": "Web and mobile applications, ERP and Mobile Money integration, cloud, data. A scoping workshop, then a fair quote.",
  "logiciels métiers : finances de projets, paie & RH, comptabilité": "business applications: project finance, payroll & HR, accounting",
  "programmes financés par des bailleurs équipés": "donor-funded programmes equipped",
  "référentiels comptables : SYSCOHADA révisé et SYCEBNL": "accounting standards: revised SYSCOHADA and SYCEBNL",
  "de délai de première réponse, en jours ouvrés": "first-response time, on working days"
  };

  Object.assign(M, {
  "Abidjan · Solutions digitales pour les organisations": "Abidjan · Digital solutions for organizations",
  "Vos métiers.": "Your business.",
  "Des outils": "The right tools",
  "à leur mesure.": "built around it.",
  "Finance, paie, comptabilité ou sur mesure : des outils clairs, utiles au quotidien.": "Finance, payroll, accounting or custom-built: clear tools, useful every day.",
  "Parlons de votre besoin": "Let’s discuss your needs",
  "Explorer nos solutions": "Explore our solutions",
  "Une équipe à Abidjan. Un accompagnement du cadrage au support.": "A team in Abidjan. Support from scoping to ongoing maintenance.",
  "Votre point de départ": "Your starting point",
  "Quel processus souhaitez-vous simplifier ?": "Which process would you like to simplify?",
  "Piloter les finances de vos projets": "Manage your project finances",
  "Organiser la paie et les ressources humaines": "Organize payroll and human resources",
  "Structurer votre comptabilité et votre trésorerie": "Structure your accounting and cash management",
  "Un besoin spécifique ? Construisons votre application.": "A specific need? Let’s build your application.",
  "Logiciels métiers": "Business software",
  "Applications sur mesure": "Custom applications",
  "Des solutions concrètes pour vos enjeux métiers": "Practical solutions for your business needs",
  "Connecter vos outils, fiabiliser vos données, simplifier vos opérations : nous partons de votre quotidien pour concevoir la bonne solution.": "Connect your tools, improve data reliability and simplify operations: we start with your everyday work to design the right solution.",
  "Trois produits. Trois besoins essentiels.": "Three products. Three essential needs.",
  "Choisissez votre point de départ : le suivi financier des projets, la gestion de la paie ou la comptabilité de votre organisation.": "Choose your starting point: project financial management, payroll or your organization’s accounting.",
  "Du besoin métier à la solution opérationnelle": "From business needs to working solutions",
  "Nous cadrons votre projet, développons les outils et accompagnons leur utilisation. Applications, intégration, cloud et support : une démarche adaptée à votre organisation.": "We scope your project, develop the tools and support their use. Applications, integration, cloud and support: an approach tailored to your organization.",
  "Le bon logiciel pour le bon métier": "The right software for your business",
  "Comparez SIGEFIP, IMIRIMO et IMARIPRO selon vos besoins. Découvrez leurs usages, puis échangeons sur votre contexte et les modules utiles à votre équipe.": "Compare SIGEFIP, IMIRIMO and IMARIPRO based on your needs. Explore their uses, then discuss your context and the modules your team needs.",
  "Commençons par votre besoin": "Let’s start with your needs",
  "Décrivez votre organisation, votre processus actuel et ce que vous souhaitez améliorer. Nous pourrons orienter l’échange vers une démo produit ou un projet sur mesure.": "Tell us about your organization, your current process and what you want to improve. We can guide the discussion toward a product demo or a custom project.",
  "Votre prochain projet commence par un échange.": "Your next project starts with a conversation.",
  "Présentez-nous vos objectifs. Identifions ensemble le produit ou l’accompagnement adapté.": "Tell us your goals. Let’s identify the right product or support together.",
  "Choisir une solution": "Choose a solution",
  "À chaque besoin, son point de départ.": "A starting point for every need.",
  "Vous gérez des projets financés": "You manage funded projects",
  "Budgets, marchés, paiements et suivi financier.": "Budgets, procurement, payments and financial tracking.",
  "Découvrir SIGEFIP": "Explore SIGEFIP",
  "Vous gérez des équipes": "You manage teams",
  "Paie, congés et administration du personnel.": "Payroll, leave and personnel administration.",
  "Découvrir IMIRIMO": "Explore IMIRIMO",
  "Vous gérez une organisation": "You manage an organization",
  "Comptabilité, trésorerie, facturation et reporting.": "Accounting, cash management, invoicing and reporting.",
  "Découvrir IMARIPRO": "Explore IMARIPRO",
  "Aller au contenu": "Skip to content",
  "Votre activité, votre besoin, vos outils actuels…": "Your activity, your needs, your current tools…"
});

  Object.assign(M, {"La technologie au service de vos métiers": "Technology that serves your business"});
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };
  var current = "fr";

  function ws(raw, side) { var m = raw.match(side === 0 ? /^\s*/ : /\s*$/); return m ? m[0] : ""; }

  function translateTextNodes(on) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var p = node.parentNode;
      if (!p || SKIP[p.nodeName]) return;
      var raw = node.nodeValue;
      var t = raw.replace(/\s+/g, " ").trim();
      if (!t) return;
      if (on) {
        if (node.__fr == null) node.__fr = raw;
        var en = M[t];
        if (en != null) node.nodeValue = ws(raw, 0) + en + ws(raw, 1);
      } else if (node.__fr != null) {
        node.nodeValue = node.__fr;
      }
    });
  }

  function translateAttrs(on) {
    // placeholders
    document.querySelectorAll("[placeholder]").forEach(function (el) {
      if (on) {
        if (el.dataset.frPh == null) el.dataset.frPh = el.getAttribute("placeholder");
        var en = M[(el.dataset.frPh || "").trim()];
        if (en != null) el.setAttribute("placeholder", en);
      } else if (el.dataset.frPh != null) {
        el.setAttribute("placeholder", el.dataset.frPh);
      }
    });
  }

  function apply(lang) {
    current = lang === "en" ? "en" : "fr";
    var on = current === "en";
    translateTextNodes(on);
    translateAttrs(on);
    document.documentElement.lang = current;
    try { localStorage.setItem("inzovu_lang", current); } catch (e) {}
    var btn = document.querySelector(".lang-toggle");
    if (btn) btn.textContent = on ? "FR" : "EN";
  }

  function buildToggle() {
    var cta = document.querySelector(".nav-cta");
    if (!cta || document.querySelector(".lang-toggle")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "lang-toggle";
    b.setAttribute("aria-label", "Changer de langue / Switch language");
    b.textContent = current === "en" ? "FR" : "EN";
    b.style.cssText = "font:600 0.82rem/1 var(--font-display,Inter),sans-serif;letter-spacing:.06em;padding:9px 13px;border-radius:100px;border:1.5px solid var(--grey-300,#bfbfbf);background:transparent;color:var(--black,#0d0d0d);cursor:pointer;transition:.3s;";
    b.addEventListener("mouseenter", function () { b.style.borderColor = "var(--black,#0d0d0d)"; b.style.background = "var(--black,#0d0d0d)"; b.style.color = "#fff"; });
    b.addEventListener("mouseleave", function () { b.style.borderColor = "var(--grey-300,#bfbfbf)"; b.style.background = "transparent"; b.style.color = "var(--black,#0d0d0d)"; });
    b.addEventListener("click", function () { apply(current === "en" ? "fr" : "en"); });
    cta.insertBefore(b, cta.firstChild);
  }

  // Traduire les nœuds injectés dynamiquement (WhatsApp, assistant IA) quand EN actif
  var mo = new MutationObserver(function (muts) {
    if (current !== "en") return;
    var todo = false;
    muts.forEach(function (m) { if (m.addedNodes && m.addedNodes.length) todo = true; });
    if (todo) { translateTextNodes(true); translateAttrs(true); }
  });

  // Exposé pour le contrôle de couverture (repérer les textes non traduits)
  window.__i18nMissing = function () {
    var out = {}, walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = walker.nextNode())) {
      var p = n.parentNode; if (!p || SKIP[p.nodeName]) continue;
      var t = n.nodeValue.replace(/\s+/g, " ").trim();
      if (t.length >= 2 && /[A-Za-zÀ-ÿ]/.test(t) && M[t] == null) out[t] = 1;
    }
    document.querySelectorAll("[placeholder]").forEach(function (el) { var v = (el.getAttribute("placeholder") || "").trim(); if (v && M[v] == null) out[v] = 1; });
    return Object.keys(out);
  };

  function init() {
    buildToggle();
    var saved = "fr";
    try { saved = localStorage.getItem("inzovu_lang") || "fr"; } catch (e) {}
    if (saved === "en") apply("en"); else current = "fr";
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
