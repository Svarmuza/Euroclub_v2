import type { Pathnames } from '@/i18n/routing';

export const EUROCLUB_CONTACT = {
    company: 'Euroclub d.o.o.',
    phoneDisplay: '+385 (0)95 907-9116',
    phoneHref: 'tel:+385959079116',
    email: 'info@euroclub.hr',
    location: 'Vodice, Hrvatska',
    resort: 'Imperial Resort, Vodice',
    youtubeEmbed: 'https://www.youtube.com/embed/WNgjjgMvyIo?autoplay=1',
    youtubeWatch: 'https://www.youtube.com/watch?v=WNgjjgMvyIo',
    socials: {
        facebook: 'https://web.facebook.com/EuroclubDalmatia',
        instagram: 'https://www.instagram.com/euroclub_croatia/',
        youtube: 'https://www.youtube.com/watch?v=WNgjjgMvyIo',
        tiktok: 'https://www.tiktok.com/@euroclubdalmatia',
    },
};

export const HOME_IMAGES = {
    heroVideo: '/uploads/naslovnica/video_2025_naslovnica.mp4',
    heroDesktop: '/uploads/vodice/hero-2027.webp',
    heroMobile: '/uploads/vodice/hero-2027.webp',
    languageAcademy: '/uploads/programi/oxford/euroclub_oxford_english.webp',
    sportAcademy: '/uploads/programi/sport/euroclub_sport_1800.webp',
    academyX: '/uploads/programi/digital academy/euroclub_digital_academy.webp',
    euroclub16Plus: '/uploads/12-17/euroclub_teen_ljetni_kamp01.jpg',
    skillsForLife: '/uploads/naslovnica/dica.webp',
    adventure: {
        rafting: '/uploads/7-12/izleti/Rafting river cetina.webp',
        jetski: '/uploads/7-12/izleti/jetski.webp',
        gokart: '/uploads/7-12/izleti/go kart.webp',
        dalmaland: '/uploads/7-12/izleti/Dalmaland.webp',
    },
    activities: {
        beach: '/uploads/naslovnica/euroclub_beach.webp',
        pool: '/uploads/vodice/imperial-pool.webp',
        parties: '/uploads/about/euroclub_party.webp',
        sports: '/uploads/programi/sport/gallery/euroclub_sport01.webp',
        create: '/uploads/programi/glamour/GLAMOUR01.webp',
        waterFun: '/uploads/7-12/izleti/wind_surfing.webp',
        trips: '/uploads/7-12/izleti/boat trip kornati.webp',
        friends: '/uploads/programi/leadership/teen_leadership.webp',
    },
    juniorCard: '/uploads/programi/junior/euroclub_ljetni_kamp_za_djecu.jpg',
    teenCard: '/uploads/12-17/euroclub_teen_ljetni_kamp01.jpg',
    vodicePanorama: '/uploads/vodice/imperial-panorama.webp',
    vodicePool: '/uploads/vodice/imperial-pool.webp',
    vodiceHarbour: '/uploads/vodice/vodice-harbour.webp',
    vodiceBeach: '/uploads/vodice/vodice-pebble-beach.webp',
    testimonials: {
        camper: '/uploads/programi/junior_academy/junior_animator01.webp',
        parent: '/uploads/about/euroclub_mentors.jpg',
        teacher: '/uploads/programi/oxford/galerija/euroclub_oxford03.webp',
        mobileMarko: '/uploads/programi/junior_academy/junior_animator01.webp',
    },
    blog: {
        bestCamp: '/uploads/vodice/imperial-panorama.webp',
        englishSea: '/uploads/7-12/izleti/boat trip kornati.webp',
        skills: '/uploads/naslovnica/dica.webp',
        familyHoliday: '/uploads/vodice/vodice-harbour.webp',
    },
    finalCtaDesktop: '/uploads/vodice/vodice-harbour.webp',
    finalCtaMobile: '/uploads/vodice/vodice-pebble-beach.webp',
};

export interface AcademyItem {
    id: string;
    title: string;
    subtitle?: string;
    highlightRibbon?: string;
    highlightRibbonColor?: 'red' | 'blue';
    badge?: string;
    image: string;
    desktopBullets: string[];
    mobileDescription: string;
    ctaDesktop: string;
    ctaMobile: string;
    href: Pathnames;
    theme: 'blue' | 'green' | 'purple' | 'navy';
}

export const ACADEMIES: AcademyItem[] = [
    {
        id: 'language',
        title: 'LANGUAGE ACADEMY',
        subtitle: 'Oxford English',
        image: HOME_IMAGES.languageAcademy,
        desktopBullets: [
            'Engleski za sve razine (A1 – C2)',
            'Hrvatski / njemački / talijanski / francuski (min. 10 polaznika po jeziku)',
        ],
        mobileDescription:
            'Engleski jezik za sve razine (A1 – C2) uz izvorne govornike. Također u ponudi: talijanski, njemački, francuski i hrvatski (uz min. 10 polaznika).',
        ctaDesktop: 'ISTRAŽI PROGRAM',
        ctaMobile: 'SAZNAJ VIŠE',
        href: '/oxford-english',
        theme: 'blue',
    },
    {
        id: 'sport',
        title: 'SPORT ACADEMY',
        highlightRibbon: 'Jedini sportski kamp na engleskom jeziku u Hrvatskoj!',
        highlightRibbonColor: 'red',
        image: HOME_IMAGES.sportAcademy,
        desktopBullets: [
            'Sport, natjecanja i timski duh',
            'Međunarodna ekipa',
            'Razina engleskog: najmanje B1',
        ],
        mobileDescription:
            'Jedini sportski kamp na engleskom u Hrvatskoj! Više od 20 sportova na kopnu, u moru i na bazenu. Potrebno je osnovno znanje engleskog.',
        ctaDesktop: 'ISTRAŽI PROGRAM',
        ctaMobile: 'SAZNAJ VIŠE',
        href: '/sports',
        theme: 'green',
    },
    {
        id: 'academy-x',
        title: 'ACADEMY X',
        highlightRibbon: 'Think, Create, Challenge.',
        highlightRibbonColor: 'blue',
        image: HOME_IMAGES.academyX,
        desktopBullets: [
            'Dnevni izazovi, kreativni projekti, digitalni i leadership program',
            'Na engleskom jeziku',
            'Potrebna govorna razina engleskog',
        ],
        mobileDescription:
            'Dnevni izazovi, kreativni projekti, digitalni i leadership program – na engleskom jeziku. Razvijaj kritičko razmišljanje i timski rad.',
        ctaDesktop: 'ISTRAŽI PROGRAM',
        ctaMobile: 'SAZNAJ VIŠE',
        href: '/digital-academy',
        theme: 'purple',
    },
    {
        id: 'euroclub-16',
        title: 'EUROCLUB 16+',
        badge: 'NEW',
        image: HOME_IMAGES.euroclub16Plus,
        desktopBullets: [
            'Junior Animator (16+)',
            'Teacher Assistant (16+)',
            'Praktično iskustvo, odgovornost i leadership',
            'Govorna razina engleskog',
        ],
        mobileDescription:
            'Junior Animator (16+) i Teacher Assistant (16+). Praktično iskustvo rada s djecom, odgovornost i leadership na engleskom jeziku.',
        ctaDesktop: 'SAZNAJ VIŠE',
        ctaMobile: 'SAZNAJ VIŠE',
        href: '/junior-animator',
        theme: 'navy',
    },
];

export const DESKTOP_TRUST_STATS = [
    { value: '35+', label: 'godina iskustva', icon: 'graduation' as const },
    { value: '135.000+', label: 'polaznika', icon: 'users' as const },
    { value: '55+', label: 'zemalja', icon: 'globe' as const },
    { value: '24/7', label: 'nadzor i sigurnost', icon: 'shield' as const },
    { value: '1 : 6–8', label: 'voditelj na broj djece', icon: 'group' as const },
    { value: 'Vodice,', label: 'Hrvatska', icon: 'hotel' as const },
];

export const MOBILE_TRUST_STATS = [
    { value: '35+', label: 'godina iskustva', icon: 'star' as const },
    { value: '135.000+', label: 'polaznika', icon: 'users' as const },
    { value: '55+', label: 'zemalja', icon: 'globe' as const },
    { value: '24/7', label: 'nadzor i sigurnost', icon: 'shield' as const },
];

export const DESKTOP_SKILLS = [
    'Samopouzdanje',
    'Komunikacija',
    'Timski rad',
    'Rješavanje problema',
    'Kreativnost',
    'Empatija',
    'Kritičko razmišljanje',
    'Samostalnost',
];

export const MOBILE_SKILLS = [
    { label: 'Samopouzdanje', icon: 'trophy' as const },
    { label: 'Komunikacija', icon: 'message' as const },
    { label: 'Timski rad', icon: 'users' as const },
    { label: 'Kreativnost', icon: 'lightbulb' as const },
    { label: 'Rješavanje problema', icon: 'settings' as const },
    { label: 'Empatija', icon: 'heart' as const },
    { label: 'Odgovornost', icon: 'shield' as const },
    { label: 'Liderstvo', icon: 'mountain' as const },
];

export const ADVENTURE_CARDS = [
    { title: 'RAFTING', image: HOME_IMAGES.adventure.rafting },
    { title: 'JET SKI', image: HOME_IMAGES.adventure.jetski },
    { title: 'GO KART', image: HOME_IMAGES.adventure.gokart },
    { title: 'DALMALAND', image: HOME_IMAGES.adventure.dalmaland },
];

export const ACTIVITY_STRIP = [
    { label: 'BEACH', image: HOME_IMAGES.activities.beach },
    { label: 'POOL', image: HOME_IMAGES.activities.pool },
    { label: 'PARTIES', image: HOME_IMAGES.activities.parties },
    { label: 'SPORTS', image: HOME_IMAGES.activities.sports },
    { label: 'CREATE', image: HOME_IMAGES.activities.create },
    { label: 'WATER FUN', image: HOME_IMAGES.activities.waterFun },
    { label: 'TRIPS', image: HOME_IMAGES.activities.trips },
    { label: 'FRIENDS', image: HOME_IMAGES.activities.friends },
];

export const WHY_PARENTS_ITEMS = [
    {
        title: 'Sigurnost od 1991.',
        desc: 'Desetljeća iskustva, 24/7 nadzor i iskusni voditelji.',
        mobileText: 'Sigurnost od 1991.',
        icon: 'shield' as const,
        color: 'text-[#0066CC]',
    },
    {
        title: 'Razvoj samostalnosti',
        desc: 'Odgovornost, samopouzdanje i životne vještine.',
        mobileText: 'Razvoj samostalnosti',
        icon: 'sprout' as const,
        color: 'text-[#16A34A]',
    },
    {
        title: 'Međunarodno iskustvo',
        desc: 'Djeca iz cijelog svijeta. Engleski kao dio svakodnevnice.',
        mobileText: 'Međunarodno iskustvo – djeca iz više zemalja',
        icon: 'globe' as const,
        color: 'text-[#002B6B]',
    },
    {
        title: 'Grupe po uzrastu i predznanju',
        desc: 'Nastava u manjim grupama uz izvorne govornike.',
        mobileText: 'Grupe po predznanju i uzrastu – uz izvorne govornike',
        icon: 'users' as const,
        color: 'text-[#00449E]',
    },
    {
        title: 'Sve na jednom mjestu',
        desc: 'More, bazen, sport, prehrana, smještaj i zabava.',
        mobileText: 'Sve na jednom mjestu (smještaj, prehrana, program, nadzor 24/7)',
        icon: 'sun' as const,
        color: 'text-[#F59E0B]',
    },
];

export const DESKTOP_ALL_INCLUSIVE = [
    { text: 'Smještaj u hotelu Imperial Vodice', icon: 'hotel' as const },
    { text: 'Puni pansion (3 obroka dnevno + pića)', icon: 'utensils' as const },
    { text: '20 lekcija ili vođenih aktivnosti tjedno (45 min)', icon: 'book' as const },
    { text: 'More, bazen i sport', icon: 'waves' as const },
    { text: 'Dnevni i večernji program', icon: 'sparkles' as const },
    { text: '24/7 nadzor i podrška', icon: 'shield' as const },
];

export const MOBILE_ALL_INCLUSIVE = [
    { text: 'Smještaj u hotelu (u četverokrevetnim sobama)', icon: 'hotel' as const },
    { text: 'Puni pansion (3 obroka dnevno)', icon: 'utensils' as const },
    { text: '20 × 45 minuta nastave tjedno (za 3 akademije)*', icon: 'graduation' as const },
    { text: 'Bogat dnevni i večernji program', icon: 'users' as const },
    { text: 'More, bazen i sport', icon: 'waves' as const },
    { text: 'Nadzor i podrška 24/7', icon: 'shield' as const },
    { text: 'Skills for Life – razvoj životnih vještina', icon: 'star' as const },
    { text: 'Međunarodna ekipa i nova prijateljstva', icon: 'globe' as const },
];

export const COMPARISON_ROWS = [
    { feature: 'Iskustvo i tradicija', euroclub: 'Od 1991. (35+ god.)', others: 'Kraći staž' },
    { feature: 'Izvorni govornici', euroclub: 'Da (Oxford English)', others: 'Ovisno o kampu' },
    { feature: 'Višesportski program', euroclub: '20+ sportova (more i kopno)', others: '1 – 2 sporta' },
    { feature: 'Kreativni i leadership program', euroclub: 'Academy X (projekti, digitalni)', others: 'Ograničen program' },
    { feature: 'Skills for Life', euroclub: 'U svim programima', others: 'Rijetko' },
    { feature: 'Djeca iz više zemalja', euroclub: 'Da (međunarodno okruženje)', others: 'Uglavnom iste zemlje' },
    { feature: 'Cjelovita organizacija', euroclub: 'Smještaj, prehrana, program, nadzor 24/7', others: 'Djelomična organizacija' },
];

export const DESKTOP_TESTIMONIALS = [
    {
        quote: '„Najbolje ljeto ikad! Upoznala sam prijatelje iz cijelog svijeta, puno naučila i postala samostalnija.”',
        author: 'KAMPERKA, 15 god.',
        image: HOME_IMAGES.testimonials.camper,
    },
    {
        quote: '„Vratila se sretnija, samopouzdanija i zrelija. Euroclub je više od kampa – to je iskustvo za život!”',
        author: 'RODITELJ',
        image: HOME_IMAGES.testimonials.parent,
    },
    {
        quote: '„Izvrsna organizacija, motivirana djeca i sjajna međunarodna atmosfera. Pravi kamp za razvoj mladih.”',
        author: 'NASTAVNIK, UK',
        image: HOME_IMAGES.testimonials.teacher,
    },
];

export const MOBILE_TESTIMONIALS = [
    {
        quote: '„Ovdje sam stekao prijatelje iz cijelog svijeta, poboljšao engleski i naučio puno o sebi. Najbolje ljeto ikad!”',
        author: 'Marko (15), Njemačka',
        image: HOME_IMAGES.testimonials.mobileMarko,
    },
    {
        quote: '„Vratila se sretnija, samopouzdanija i zrelija. Euroclub je više od kampa – to je iskustvo za život!”',
        author: 'Roditelj polaznice, Zagreb',
        image: HOME_IMAGES.testimonials.parent,
    },
    {
        quote: '„Izvrsna organizacija, motivirana djeca i sjajna međunarodna atmosfera. Svako ljeto se rado vraćam.”',
        author: 'Nastavnik, UK',
        image: HOME_IMAGES.testimonials.teacher,
    },
];

export const DESKTOP_FAQS = [
    {
        q: 'Od koje dobi dijete može sudjelovati u kampu?',
        a: 'Kamp je namijenjen djeci i mladima od 7 do 18 godina. Polaznici su podijeljeni u dobne skupine Junior (7–12 godina) i Teen (13–18 godina), s programima i aktivnostima u potpunosti prilagođenima njihovu uzrastu.',
    },
    {
        q: 'Tko vodi nastavu engleskog jezika?',
        a: 'Nastavu vode iskusni izvorni govornici i kvalificirani profesori engleskog jezika (Oxford English metodologija), u malim grupama formiranim prema uzrastu i ulaznom testu predznanja.',
    },
    {
        q: 'Mora li dijete dobro govoriti engleski?',
        a: 'Za Language Academy (Oxford English) nije potrebno predznanje — imamo grupe od potpunih početnika (A1) do naprednih (C2). Za Sport Academy, Academy X i Euroclub 16+ preporučuje se osnovna do govorna razina engleskog (B1+).',
    },
    {
        q: 'Što je uključeno u cijenu kampa?',
        a: 'Cijena je All Inclusive: smještaj u hotelu Imperial u Vodicama, puni pansion (3 obroka dnevno + pića), 20 lekcija ili vođenih aktivnosti tjedno, korištenje bazena, plaže i sportskih terena, bogat dnevni i večernji program te 24/7 nadzor.',
    },
    {
        q: 'Kako je organiziran nadzor djece?',
        a: 'Djeca su pod stalnim 24/7 nadzorom naših iskusnih voditelja i animatora u omjeru 1 voditelj na 6 do 8 djece. Voditelji borave u istom hotelu i prate polaznike tijekom svih dnevnih i večernjih aktivnosti.',
    },
];

export const MOBILE_FAQS = [
    {
        q: 'Kako izgleda dan u kampu?',
        a: 'Jutro počinje doručkom i nastavom ili akademijom (4 školska sata), slijede ručak, kupanje na moru i bazenu, popodnevni sportovi i Skills for Life radionice, večera te zabavni večernji program s cijelom međunarodnom ekipom.',
    },
    {
        q: 'Koji program odabrati?',
        a: 'Za intenzivnije učenje jezika na svim razinama tu je Language Academy (Oxford English), za zaljubljenike u sport Sport Academy, za kreativce i digitalne izazove Academy X, a za mlade 16+ programi Junior Animator i Teacher Assistant.',
    },
    {
        q: 'Trebaju li djeca znati engleski?',
        a: 'Za Language Academy ne — grupe idu od potpunih početnika (A1) do naprednih (C2). Za Sport Academy i Academy X dovoljno je osnovno do govorno znanje engleskog kako bi mogli pratiti radionice.',
    },
    {
        q: 'Mogu li doći na 1 tjedan?',
        a: 'Da! Boravak u kampu moguće je rezervirati od 1 do 6 tjedana u terminima od 20. lipnja do 1. kolovoza 2027. Za dodatni Adventure Package preporučeni minimalni boravak je 2 tjedna.',
    },
];

export const DESKTOP_BLOG_POSTS = [
    {
        title: 'Kako odabrati najbolji ljetni kamp za svoje dijete?',
        excerpt: 'Praktični savjeti za roditelje',
        image: HOME_IMAGES.blog.bestCamp,
        href: '/why-euroclub' as Pathnames,
    },
    {
        title: 'Zašto učiti engleski na moru?',
        excerpt: 'Više od učenja – pravo međunarodno iskustvo',
        image: HOME_IMAGES.blog.englishSea,
        href: '/oxford-english' as Pathnames,
    },
    {
        title: 'Skills for Life – vještine koje ostaju',
        excerpt: 'Kako kamp razvija samopouzdanje, timski rad i samostalnost',
        image: HOME_IMAGES.blog.skills,
        href: '/about' as Pathnames,
    },
];

export const MOBILE_BLOG_POSTS = [
    {
        title: 'Kako odabrati pravi ljetni kamp?',
        image: HOME_IMAGES.blog.bestCamp,
        href: '/why-euroclub' as Pathnames,
    },
    {
        title: 'Skills for Life – vještine koje ostaju za cijeli život',
        image: HOME_IMAGES.blog.skills,
        href: '/about' as Pathnames,
    },
    {
        title: 'Ideje za obiteljski odmor u Dalmaciji',
        image: HOME_IMAGES.blog.familyHoliday,
        href: '/accommodation' as Pathnames,
    },
];
