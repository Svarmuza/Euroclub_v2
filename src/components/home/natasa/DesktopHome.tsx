'use client';

import { useState } from 'react';
import { Link } from '@/i18n/routing';
import {
    ArrowRight,
    BookOpen,
    Building2,
    CalendarDays,
    Check,
    CheckCircle2,
    ChevronDown,
    Globe,
    GraduationCap,
    MessageSquare,
    Play,
    ShieldCheck,
    Sparkles,
    Sprout,
    Star,
    Sun,
    Trophy,
    Users,
    Utensils,
    Waves,
    Zap,
} from 'lucide-react';
import {
    ACADEMIES,
    ACTIVITY_STRIP,
    ADVENTURE_CARDS,
    DESKTOP_ALL_INCLUSIVE,
    DESKTOP_BLOG_POSTS,
    DESKTOP_FAQS,
    DESKTOP_SKILLS,
    DESKTOP_TESTIMONIALS,
    DESKTOP_TRUST_STATS,
    HOME_IMAGES,
    WHY_PARENTS_ITEMS,
} from './homeData';
import {
    AdventureDoodle,
    BrushBadge,
    BrushUnderline,
    HandHeart,
    SunRays,
} from './Decorations';

interface DesktopHomeProps {
    onOpenBooking: () => void;
    onOpenVideo: () => void;
}

const academyThemeStyles = {
    blue: {
        card: 'bg-gradient-to-b from-[#E6F4FF] via-[#F2F9FF] to-[#E6F4FF] border-[#BAE0FF]',
        iconBg: 'bg-white text-[#0077CC] ring-2 ring-[#7CC4FA]',
        title: 'text-[#004A99]',
        button: 'bg-[#0077CC] hover:bg-[#005EA3] text-white',
    },
    green: {
        card: 'bg-gradient-to-b from-[#E8FAEE] via-[#F3FCF6] to-[#E8FAEE] border-[#BBF0CC]',
        iconBg: 'bg-white text-[#EAB308] ring-2 ring-[#FDE047]',
        title: 'text-[#004A99]',
        button: 'bg-[#16A34A] hover:bg-[#15803D] text-white',
    },
    purple: {
        card: 'bg-gradient-to-b from-[#F3E8FF] via-[#FAF5FF] to-[#F3E8FF] border-[#DDD6FE]',
        iconBg: 'bg-white text-[#8B2FC9] ring-2 ring-[#C084FC]',
        title: 'text-[#004A99]',
        button: 'bg-[#8B2FC9] hover:bg-[#7322A8] text-white',
    },
    navy: {
        card: 'bg-gradient-to-b from-[#EBF2FF] via-[#F5F8FF] to-[#EBF2FF] border-[#C7D9FF]',
        iconBg: 'bg-white text-[#004A99] ring-2 ring-[#93C5FD]',
        title: 'text-[#004A99]',
        button: 'bg-[#0056B3] hover:bg-[#003F85] text-white',
    },
};

function TrustIcon({ icon }: { icon: (typeof DESKTOP_TRUST_STATS)[number]['icon'] }) {
    const cls = 'w-7 h-7 text-sky-200';
    switch (icon) {
        case 'graduation':
            return <GraduationCap className={cls} />;
        case 'users':
            return <Users className={cls} />;
        case 'globe':
            return <Globe className={cls} />;
        case 'shield':
            return <ShieldCheck className={cls} />;
        case 'group':
            return <Users className={cls} />;
        case 'hotel':
            return <Building2 className={cls} />;
    }
}

function AcademyIcon({ id }: { id: string }) {
    if (id === 'language') return <BookOpen className="w-6 h-6" />;
    if (id === 'sport') return <Trophy className="w-6 h-6" />;
    if (id === 'academy-x') return <Zap className="w-6 h-6 fill-current" />;
    return <GraduationCap className="w-6 h-6" />;
}

function WhyIcon({ icon, color }: { icon: (typeof WHY_PARENTS_ITEMS)[number]['icon']; color: string }) {
    const cls = `w-9 h-9 ${color}`;
    switch (icon) {
        case 'shield':
            return <ShieldCheck className={cls} />;
        case 'sprout':
            return <Sprout className={cls} />;
        case 'globe':
            return <Globe className={cls} />;
        case 'users':
            return <Users className={cls} />;
        case 'sun':
            return <Sun className={cls} />;
    }
}

function AllInclusiveIcon({ icon }: { icon: (typeof DESKTOP_ALL_INCLUSIVE)[number]['icon'] }) {
    const cls = 'w-7 h-7 text-[#0052A3]';
    switch (icon) {
        case 'hotel':
            return <Building2 className={cls} />;
        case 'utensils':
            return <Utensils className={cls} />;
        case 'book':
            return <BookOpen className={cls} />;
        case 'waves':
            return <Waves className={cls} />;
        case 'sparkles':
            return <Sparkles className={cls} />;
        case 'shield':
            return <ShieldCheck className={cls} />;
    }
}

export default function DesktopHome({ onOpenBooking, onOpenVideo }: DesktopHomeProps) {
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    return (
        <div className="hidden lg:block bg-white text-[#002B6B] overflow-x-hidden">
            {/* ==================== 1. HERO ==================== */}
            <section className="relative w-full min-h-[540px] flex items-center overflow-hidden bg-[#004A99]">
                {/* Full-bleed summer background video with instant poster fallback */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={HOME_IMAGES.heroDesktop}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                >
                    <source src={HOME_IMAGES.heroVideo} type="video/mp4" />
                </video>
                {/* Vibrant Adriatic blue gradient scrim for crisp readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#003A82]/75 via-[#0066B8]/25 to-[#004A99]/40" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#005EB8]/90 via-[#0074D9]/45 to-transparent" />

                <div className="relative z-10 max-w-[1220px] mx-auto w-full px-8 pt-10 pb-20">
                    <div className="grid grid-cols-12 items-center gap-6">
                        {/* Left headline + intro */}
                        <div className="col-span-5 text-white">
                            <h1 className="font-hand font-bold text-[54px] leading-[1.02] drop-shadow-md">
                                Pamti svoje
                                <br />
                                <span className="inline-flex items-center gap-2">
                                    ljeto zauvijek!
                                    <HandHeart className="w-8 h-8 inline-block -mt-1" color="#FFFFFF" />
                                </span>
                            </h1>
                            <p className="mt-4 text-[17px] leading-snug text-sky-50 font-medium max-w-md drop-shadow">
                                Međunarodni ljetni kamp engleskog jezika za djecu i tinejdžere
                                od 7 do 18 godina u Vodicama, Hrvatskoj!
                            </p>
                        </div>

                        {/* Center Play button */}
                        <div className="col-span-3 flex justify-center">
                            <button
                                type="button"
                                onClick={onOpenVideo}
                                aria-label="Pogledaj Euroclub video"
                                className="group relative w-24 h-24 rounded-full bg-white/95 hover:bg-white shadow-2xl flex items-center justify-center transition-transform duration-200 hover:scale-110 ring-8 ring-white/25"
                            >
                                <Play className="w-10 h-10 text-[#00357A] fill-[#00357A] ml-1.5" />
                            </button>
                        </div>

                        {/* Right yellow brush badge */}
                        <div className="col-span-4 flex justify-end">
                            <div className="relative -rotate-2">
                                <SunRays className="w-9 h-9 absolute -top-6 -left-7" color="#FFD400" />
                                <BrushBadge color="#FFD400" className="px-6 py-3">
                                    <span className="block font-hand font-bold text-[26px] leading-tight text-[#002B6B] text-center tracking-wide">
                                        EUROCLUB
                                        <br />
                                        SKILLS FOR LIFE
                                    </span>
                                </BrushBadge>
                            </div>
                        </div>
                    </div>

                    {/* 4 yellow checkmarks bar */}
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-white text-[15px] font-semibold drop-shadow">
                        {[
                            'Engleski s izvornim govornicima',
                            'Sport i kreativni programi',
                            'Razvoj životnih vještina',
                            'Međunarodna prijateljstva',
                        ].map((item) => (
                            <span key={item} className="inline-flex items-center gap-2">
                                <Check className="w-5 h-5 text-[#FFD400] stroke-[3.5]" />
                                {item}
                            </span>
                        ))}
                    </div>

                    {/* 2 Hero CTA pills */}
                    <div className="mt-7 flex items-center justify-center gap-5">
                        <a
                            href="#akademije"
                            className="inline-flex items-center gap-2.5 bg-[#FFD400] hover:bg-[#F5C400] text-[#00205B] font-extrabold text-[15px] tracking-wide px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                        >
                            ISTRAŽI KAMPOVE
                            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                        </a>
                        <Link
                            href="/prices"
                            className="inline-flex items-center gap-2.5 bg-white hover:bg-sky-50 text-[#00205B] font-extrabold text-[15px] tracking-wide px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                        >
                            TERMINI I CIJENE
                            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                        </Link>
                    </div>
                </div>

                {/* Soft wave bottom edge */}
                <svg
                    viewBox="0 0 1440 54"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 w-full h-10 text-white"
                >
                    <path
                        d="M0,28 C280,58 640,0 1020,26 C1220,40 1360,22 1440,12 L1440,54 L0,54 Z"
                        fill="currentColor"
                    />
                </svg>
            </section>

            {/* ==================== 2. TRUST BAR ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 -mt-4 relative z-20">
                <div className="bg-gradient-to-r from-[#002259] via-[#00337A] to-[#002259] text-white rounded-2xl shadow-xl px-4 py-5 grid grid-cols-6 divide-x divide-white/20">
                    {DESKTOP_TRUST_STATS.map((stat) => (
                        <div
                            key={stat.value}
                            className="flex flex-col items-center justify-center text-center px-3"
                        >
                            <TrustIcon icon={stat.icon} />
                            <span className="mt-1.5 text-[22px] font-black leading-tight tracking-tight">
                                {stat.value}
                            </span>
                            <span className="text-[12px] text-sky-100 font-medium leading-tight mt-0.5">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== 3. INTRO (VIŠE OD LJETNOG KAMPA) ==================== */}
            <section className="max-w-[1220px] mx-auto px-8 pt-10 pb-8">
                <div className="grid grid-cols-12 gap-8 items-center">
                    <div className="col-span-5">
                        <h2 className="font-hand font-bold text-[34px] leading-[1.1] text-[#002B6B]">
                            Više od ljetnog kampa –
                            <br />
                            međunarodno iskustvo
                            <br />
                            za cijeli život!
                        </h2>
                        <BrushUnderline className="w-52 h-3.5 mt-1" />
                    </div>
                    <div className="col-span-7 border-l-2 border-sky-100 pl-8">
                        <p className="text-[16px] leading-relaxed text-slate-700 font-medium">
                            Euroclub od 1991. organizira međunarodne ljetne kampove za djecu i tinejdžere.
                            U Vodicama, na hrvatskom Jadranu, povezujemo učenje engleskog jezika s izvornim
                            govornicima, sport, kreativnost, avanture i razvoj životnih vještina u sigurnom
                            i inspirativnom okruženju.
                        </p>
                    </div>
                </div>
            </section>

            {/* ==================== 4. CHOOSE YOUR SUMMER! (4 AKADEMIJE) ==================== */}
            <section id="akademije" className="max-w-[1220px] mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-4 items-stretch">
                    {/* Left intro column */}
                    <div className="col-span-2 flex flex-col justify-center pr-2">
                        <div className="relative">
                            <SunRays className="w-6 h-6 -ml-5 -mb-2" />
                            <h2 className="font-hand font-bold text-[34px] leading-[1.05] text-[#002B6B]">
                                Choose
                                <br />
                                your summer!
                            </h2>
                            <BrushUnderline className="w-32 h-3 mt-1" />
                        </div>
                        <p className="mt-4 text-[14px] font-semibold text-[#002B6B] leading-snug">
                            Tri akademije i posebni programi za mlade 16+.
                        </p>
                        <p className="mt-3 text-[13px] text-slate-600 leading-snug">
                            Svi glavni programi na engleskom jeziku uz izvorne govornike!
                        </p>
                    </div>

                    {/* 4 Academy cards */}
                    <div className="col-span-10 grid grid-cols-4 gap-4">
                        {ACADEMIES.map((ac) => {
                            const theme = academyThemeStyles[ac.theme];
                            return (
                                <article
                                    key={ac.id}
                                    className={`relative rounded-2xl border shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1 flex flex-col overflow-hidden ${theme.card}`}
                                >
                                    {/* Top photo */}
                                    <div className="relative h-32 w-full overflow-hidden">
                                        <img
                                            src={ac.image}
                                            alt={ac.title}
                                            className="w-full h-full object-cover object-center"
                                        />
                                        {ac.badge && (
                                            <span className="absolute top-2.5 right-2.5 bg-[#EF4444] text-white text-[12px] font-black px-3 py-0.5 rounded-full shadow-md rotate-6 tracking-wider">
                                                {ac.badge}
                                            </span>
                                        )}
                                    </div>

                                    {/* Floating circular icon */}
                                    <div className="px-4 -mt-5 relative z-10 flex items-end gap-2.5">
                                        <div
                                            className={`w-11 h-11 rounded-full shadow-md flex items-center justify-center shrink-0 ${theme.iconBg}`}
                                        >
                                            <AcademyIcon id={ac.id} />
                                        </div>
                                        <div className="pt-5">
                                            <h3 className={`font-hand font-bold text-[21px] leading-[1.05] ${theme.title}`}>
                                                {ac.title}
                                            </h3>
                                            {ac.subtitle && (
                                                <p className="text-[12px] font-bold italic text-sky-700">
                                                    {ac.subtitle}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Optional vibrant red brush highlight for Sport Academy */}
                                    {ac.id === 'sport' && ac.highlightRibbon && (
                                        <div className="px-3 mt-3">
                                            <div className="bg-[#E11D48] text-white text-[12px] font-bold italic leading-tight text-center py-2 px-2.5 rounded-xl shadow-sm -rotate-1">
                                                {ac.highlightRibbon}
                                            </div>
                                        </div>
                                    )}

                                    {/* Bullets */}
                                    <ul className="px-4 pt-3 pb-4 space-y-2 flex-1">
                                        {ac.desktopBullets.map((b) => (
                                            <li
                                                key={b}
                                                className="flex items-start gap-2 text-[13px] text-slate-800 leading-snug font-medium"
                                            >
                                                <Check className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5 stroke-[3]" />
                                                <span>{b}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Colored CTA Pill */}
                                    <div className="px-4 pb-4 mt-auto">
                                        <Link
                                            href={ac.href}
                                            className={`w-full inline-flex items-center justify-center gap-1.5 font-extrabold text-[12px] tracking-wide py-2.5 px-4 rounded-full shadow transition-all ${theme.button}`}
                                        >
                                            {ac.ctaDesktop}
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ==================== 5. SKILLS FOR LIFE ==================== */}
            <section id="skills-for-life" className="max-w-[1220px] mx-auto px-6 py-6">
                <div className="rounded-3xl bg-gradient-to-r from-[#DCEEFF] via-[#EAF5FF] to-[#F3F9FF] border border-sky-200/80 shadow-md overflow-hidden grid grid-cols-12 items-center">
                    {/* Left image */}
                    <div className="col-span-4 h-full min-h-[220px] relative">
                        <img
                            src={HOME_IMAGES.skillsForLife}
                            alt="Euroclub Skills for Life"
                            className="w-full h-full object-cover object-center"
                        />
                    </div>

                    {/* Center title & text */}
                    <div className="col-span-4 px-7 py-6">
                        <div className="flex items-center gap-1.5">
                            <SunRays className="w-6 h-6 -ml-2" />
                            <h2 className="font-hand font-bold text-[34px] text-[#002B6B] leading-none">
                                Skills for Life
                            </h2>
                        </div>
                        <BrushUnderline className="w-40 h-3 mt-1" />
                        <p className="mt-3 text-[14px] text-slate-700 leading-relaxed font-medium">
                            Kroz kreativne radionice, timske izazove i stvarne životne situacije djeca
                            razvijaju vještine koje će im koristiti u školi, na fakultetu i tijekom cijelog života.
                        </p>
                    </div>

                    {/* Right 8 green skills + yellow note pill */}
                    <div className="col-span-4 pr-7 py-6">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                            {DESKTOP_SKILLS.map((skill) => (
                                <div
                                    key={skill}
                                    className="flex items-center gap-2 text-[13.5px] font-bold text-[#002B6B]"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 fill-[#16A34A]/15" />
                                    <span>{skill}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4">
                            <span className="inline-block w-full text-center bg-[#FFD400] text-[#00205B] text-[12px] font-extrabold italic py-1.5 px-3 rounded-full shadow-sm">
                                Skills for Life aktivnosti uključene su u sve Euroclub programe.
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== 6. ADVENTURE PACKAGE ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-7">
                <div className="grid grid-cols-12 gap-5 items-center">
                    {/* Left title */}
                    <div className="col-span-3">
                        <AdventureDoodle className="w-16 h-9 -mb-2" />
                        <div className="mt-1">
                            <BrushBadge color="#FFD400" className="px-4 py-1.5">
                                <span className="block font-hand font-bold text-[26px] leading-[1.05] text-[#002B6B]">
                                    ADVENTURE
                                    <br />
                                    PACKAGE
                                </span>
                            </BrushBadge>
                        </div>
                        <p className="mt-3 text-[13.5px] text-slate-700 font-medium leading-snug">
                            Rafting, Jet Ski, Go Kart, Dalmaland i još mnogo toga!
                        </p>
                    </div>

                    {/* Center 4 vivid adventure photo cards */}
                    <div className="col-span-7 grid grid-cols-4 gap-3.5">
                        {ADVENTURE_CARDS.map((card) => (
                            <Link
                                key={card.title}
                                href="/adventure-package"
                                className="group relative h-36 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
                            >
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                                <span className="absolute bottom-2.5 inset-x-2 text-center font-hand font-bold text-[19px] text-white tracking-wide drop-shadow">
                                    {card.title}
                                </span>
                            </Link>
                        ))}
                    </div>

                    {/* Right checks + CTA */}
                    <div className="col-span-2 flex flex-col justify-center">
                        <ul className="space-y-1.5 text-[13px] font-semibold text-slate-700">
                            <li className="flex items-start gap-1.5">
                                <Check className="w-4 h-4 text-[#EAB308] shrink-0 mt-0.5 stroke-[3]" />
                                <span>Još više doživljaja i adrenalina</span>
                            </li>
                            <li className="flex items-start gap-1.5">
                                <Check className="w-4 h-4 text-[#EAB308] shrink-0 mt-0.5 stroke-[3]" />
                                <span>Dostupan uz sve programe</span>
                            </li>
                            <li className="flex items-start gap-1.5">
                                <Check className="w-4 h-4 text-[#EAB308] shrink-0 mt-0.5 stroke-[3]" />
                                <span>Minimalno 2 tjedna boravka</span>
                            </li>
                        </ul>
                        <Link
                            href="/adventure-package"
                            className="mt-4 inline-flex items-center justify-center gap-1.5 border-2 border-[#002B6B] hover:bg-[#002B6B] hover:text-white text-[#002B6B] font-extrabold text-[12px] py-2 px-4 rounded-full transition-colors"
                        >
                            SAZNAJ VIŠE
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ==================== 7. OVDJE NEMA DOSADNOG LJETA! ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-7">
                <div className="grid grid-cols-12 gap-5 items-center">
                    <div className="col-span-3">
                        <div className="relative">
                            <SunRays className="w-6 h-6 -ml-5 -mb-2" />
                            <h2 className="font-hand font-bold text-[32px] leading-[1.05] text-[#002B6B]">
                                Ovdje nema
                                <br />
                                dosadnog ljeta!
                            </h2>
                            <BrushUnderline className="w-44 h-3 mt-1" />
                        </div>
                    </div>

                    <div className="col-span-9">
                        <div className="grid grid-cols-8 gap-2.5">
                            {ACTIVITY_STRIP.map((act) => (
                                <div key={act.label} className="text-center group">
                                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all">
                                        <img
                                            src={act.image}
                                            alt={act.label}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                    <span className="mt-1.5 block text-[11px] font-black tracking-wide text-[#002B6B]">
                                        {act.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex justify-center">
                            <Link
                                href="/daily-schedule"
                                className="inline-flex items-center gap-2 bg-[#005BB5] hover:bg-[#00448A] text-white font-extrabold text-[13px] tracking-wide px-7 py-2.5 rounded-full shadow-md transition-all hover:-translate-y-0.5"
                            >
                                <Play className="w-4 h-4 fill-white" />
                                POGLEDAJ KAKO IZGLEDA JEDAN DAN U EUROCLUBU
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== 8. ZAŠTO RODITELJI BIRAJU EUROCLUB? ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-7">
                <div className="grid grid-cols-12 gap-5 items-center">
                    <div className="col-span-3">
                        <SunRays className="w-6 h-6 -ml-5 -mb-2" />
                        <h2 className="font-hand font-bold text-[30px] leading-[1.08] text-[#002B6B]">
                            Zašto roditelji
                            <br />
                            biraju Euroclub?
                        </h2>
                        <BrushUnderline className="w-44 h-3 mt-1" />
                    </div>
                    <div className="col-span-9 grid grid-cols-5 divide-x divide-sky-100">
                        {WHY_PARENTS_ITEMS.map((item) => (
                            <div
                                key={item.title}
                                className="px-3.5 flex flex-col items-center text-center"
                            >
                                <WhyIcon icon={item.icon} color={item.color} />
                                <h3 className="mt-2.5 text-[14px] font-extrabold text-[#002B6B] leading-tight">
                                    {item.title}
                                </h3>
                                <p className="mt-1.5 text-[12px] text-slate-600 leading-snug">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== 9. ALL INCLUSIVE ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-4">
                <div className="rounded-3xl bg-gradient-to-r from-[#EAF4FF] via-[#F2F8FF] to-[#EAF4FF] border border-sky-200/70 px-7 py-6 grid grid-cols-12 gap-5 items-center">
                    <div className="col-span-3">
                        <SunRays className="w-6 h-6 -ml-4 -mb-2" />
                        <h2 className="font-hand font-bold text-[28px] leading-[1.1] text-[#002B6B]">
                            All inclusive –
                            <br />
                            <span className="text-[22px]">uključeno u sve programe!</span>
                        </h2>
                        <BrushUnderline className="w-44 h-3 mt-1" />
                    </div>
                    <div className="col-span-9 grid grid-cols-6 gap-3">
                        {DESKTOP_ALL_INCLUSIVE.map((item) => (
                            <div
                                key={item.text}
                                className="bg-white/90 rounded-2xl p-3.5 shadow-sm border border-sky-100 flex flex-col items-center text-center"
                            >
                                <AllInclusiveIcon icon={item.icon} />
                                <p className="mt-2 text-[12px] font-bold text-[#002B6B] leading-snug">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== 10. TKO MOŽE SUDJELOVATI? + TERMINI I CIJENE ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-5 items-stretch">
                    {/* Left heading */}
                    <div className="col-span-3 flex flex-col justify-center">
                        <SunRays className="w-6 h-6 -ml-5 -mb-2" />
                        <h2 className="font-hand font-bold text-[34px] leading-[1.05] text-[#002B6B]">
                            Tko može
                            <br />
                            sudjelovati?
                        </h2>
                        <BrushUnderline className="w-40 h-3 mt-1" />
                        <p className="mt-4 text-[15px] font-semibold text-[#002B6B] leading-snug">
                            Euroclub je namijenjen djeci i tinejdžerima od 7 do 18 godina.
                        </p>
                    </div>

                    {/* Junior 7-12 card */}
                    <div className="col-span-3 rounded-2xl bg-[#EEF7FF] border border-sky-200 shadow-md overflow-hidden flex flex-col">
                        <div className="h-36 w-full overflow-hidden">
                            <img
                                src={HOME_IMAGES.juniorCard}
                                alt="Junior 7 - 12 godina"
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                        <div className="px-4 -mt-4 relative z-10">
                            <Link
                                href="/junior-camp"
                                className="block text-center bg-[#0077CC] hover:bg-[#005EA3] text-white font-extrabold text-[15px] py-2 px-4 rounded-full shadow transition-colors"
                            >
                                Junior 7 – 12 godina
                            </Link>
                        </div>
                        <ul className="p-4 space-y-2 text-[13.5px] font-semibold text-[#002B6B]">
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-[#16A34A] stroke-[3] shrink-0" />
                                Programi prilagođeni dobi
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-[#16A34A] stroke-[3] shrink-0" />
                                Učenje kroz igru i pokret
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-[#16A34A] stroke-[3] shrink-0" />
                                Sigurno i poticajno okruženje
                            </li>
                        </ul>
                    </div>

                    {/* Teen 13-18 card */}
                    <div className="col-span-3 rounded-2xl bg-[#EEF7FF] border border-emerald-200 shadow-md overflow-hidden flex flex-col">
                        <div className="h-36 w-full overflow-hidden">
                            <img
                                src={HOME_IMAGES.teenCard}
                                alt="Teen 13 - 18 godina"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                        <div className="px-4 -mt-4 relative z-10">
                            <Link
                                href="/teen-camp"
                                className="block text-center bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-[15px] py-2 px-4 rounded-full shadow transition-colors"
                            >
                                Teen 13 – 18 godina
                            </Link>
                        </div>
                        <ul className="p-4 space-y-2 text-[13.5px] font-semibold text-[#002B6B]">
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-[#16A34A] stroke-[3] shrink-0" />
                                Više izazova i samostalnosti
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-[#16A34A] stroke-[3] shrink-0" />
                                Projekti, sport i kreativne radionice
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-[#16A34A] stroke-[3] shrink-0" />
                                Razvoj liderskih i životnih vještina
                            </li>
                        </ul>
                    </div>

                    {/* Right warm yellow Termini i cijene box */}
                    <div className="col-span-3 rounded-2xl bg-gradient-to-b from-[#FFF9D6] to-[#FEF0A6] border-2 border-[#FFD400] shadow-md p-6 flex flex-col justify-between text-center">
                        <div>
                            <div className="inline-flex items-center justify-center gap-2 text-[#002B6B]">
                                <CalendarDays className="w-7 h-7 text-[#002B6B]" />
                                <h3 className="text-[20px] font-black">Termini i cijene</h3>
                            </div>
                            <p className="mt-5 text-[15px] font-extrabold text-[#002B6B] leading-snug">
                                Od 20. lipnja do
                                <br />
                                1. kolovoza 2027.
                            </p>
                            <p className="mt-2.5 text-[14px] font-semibold text-slate-700">
                                Boravak od 1 do 6 tjedana.
                            </p>
                        </div>
                        <Link
                            href="/prices"
                            className="mt-5 w-full inline-flex items-center justify-center gap-1.5 bg-[#FFD400] hover:bg-[#F5C400] text-[#00205B] font-extrabold text-[13px] py-3 px-4 rounded-full shadow transition-all hover:-translate-y-0.5"
                        >
                            VIDI TERMINE I CIJENE
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ==================== 11. VODICE, HRVATSKA ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-7">
                <div className="grid grid-cols-12 gap-6 items-center">
                    <div className="col-span-5">
                        <div className="h-56 rounded-3xl overflow-hidden shadow-lg">
                            <img
                                src={HOME_IMAGES.vodicePanorama}
                                alt="Vodice i Imperial Resort iz zraka"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="col-span-4 px-2">
                        <h2 className="font-hand font-bold text-[38px] leading-none text-[#002B6B]">
                            Vodice, Hrvatska
                        </h2>
                        <BrushUnderline className="w-56 h-3.5 mt-1" />
                        <p className="mt-3 font-hand font-bold text-[20px] text-[#004A99]">
                            Nezaboravno ljeto na hrvatskom Jadranu!
                        </p>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700 font-medium">
                            Euroclub se održava u Imperial Resortu u Vodicama, uz more, bazen,
                            sportske terene i prirodni hlad borova. Sigurno i međunarodno okruženje
                            za učenje, zabavu i nova prijateljstva.
                        </p>
                    </div>

                    <div className="col-span-3 relative">
                        <div className="h-44 rounded-3xl overflow-hidden shadow-lg">
                            <img
                                src={HOME_IMAGES.vodicePool}
                                alt="Hotel Imperial Vodice bazen"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="-mt-6 px-3 relative z-10">
                            <Link
                                href="/accommodation"
                                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#FFD400] hover:bg-[#F5C400] text-[#00205B] font-extrabold text-[13px] leading-tight text-center py-3 px-4 rounded-full shadow-lg transition-all hover:-translate-y-0.5"
                            >
                                ISTRAŽI LOKACIJU I SMJEŠTAJ
                                <ArrowRight className="w-4 h-4 shrink-0" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== 12. ISKUSTVA IZ EUROCLUBA ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-7">
                <div className="rounded-3xl bg-gradient-to-b from-[#DCEEFF] to-[#EAF5FF] border border-sky-200/80 px-8 py-8 shadow-sm">
                    <div className="flex items-center justify-center gap-3">
                        <h2 className="font-hand font-bold text-[38px] text-[#002B6B] leading-none">
                            Iskustva iz Eurocluba
                        </h2>
                        <div className="flex items-center gap-0.5 text-[#FACC15]">
                            {[0, 1, 2, 3, 4].map((i) => (
                                <Star key={i} className="w-6 h-6 fill-[#FFD400] text-[#EAB308]" />
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-5">
                        {DESKTOP_TESTIMONIALS.map((item) => (
                            <div
                                key={item.author}
                                className="bg-white rounded-2xl p-5 shadow-sm border border-sky-100 flex items-center gap-4"
                            >
                                <button
                                    type="button"
                                    onClick={onOpenVideo}
                                    aria-label={`Pogledaj video iskustvo: ${item.author}`}
                                    className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 ring-4 ring-sky-100 group"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.author}
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute bottom-0.5 right-0.5 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Play className="w-3.5 h-3.5 text-[#00357A] fill-[#00357A] ml-0.5" />
                                    </span>
                                </button>
                                <div>
                                    <p className="text-[13.5px] text-slate-700 leading-snug font-medium">
                                        {item.quote}
                                    </p>
                                    <p className="mt-2 text-[12px] font-black text-[#002B6B] tracking-wide">
                                        {item.author}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex justify-center">
                        <Link
                            href="/why-euroclub"
                            className="inline-flex items-center gap-2 bg-[#005BB5] hover:bg-[#00448A] text-white font-extrabold text-[13.5px] tracking-wide px-8 py-3 rounded-full shadow-md transition-all hover:-translate-y-0.5"
                        >
                            PROČITAJ I POGLEDAJ VIŠE ISKUSTAVA
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ==================== 13. ČESTA PITANJA RODITELJA (FAQ) ==================== */}
            <section className="max-w-[1220px] mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-6 items-start">
                    <div className="col-span-3 pt-2">
                        <div className="flex items-start gap-2">
                            <div>
                                <SunRays className="w-6 h-6 -ml-5 -mb-2" />
                                <h2 className="font-hand font-bold text-[34px] leading-[1.05] text-[#002B6B]">
                                    Česta
                                    <br />
                                    pitanja
                                    <br />
                                    roditelja
                                </h2>
                                <BrushUnderline className="w-40 h-3 mt-1" />
                            </div>
                            <span className="mt-4 inline-flex items-center justify-center w-12 h-10 rounded-2xl border-2 border-[#FFD400] bg-[#FFFBEB] text-[#D97706] font-black text-lg shadow-sm">
                                ?!
                            </span>
                        </div>
                    </div>

                    {/* Accordion */}
                    <div className="col-span-6 space-y-2.5">
                        {DESKTOP_FAQS.map((faq, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div
                                    key={faq.q}
                                    className="rounded-xl bg-[#EEF6FF] border border-sky-200/70 overflow-hidden transition-all"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                                        className="w-full px-5 py-3.5 flex items-center justify-between text-left font-bold text-[15px] text-[#002B6B] hover:bg-sky-100/60 transition-colors"
                                    >
                                        <span>{faq.q}</span>
                                        <ChevronDown
                                            className={`w-5 h-5 text-[#004A99] shrink-0 transition-transform duration-200 ${
                                                isOpen ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>
                                    {isOpen && (
                                        <div className="px-5 pb-4 text-[14px] text-slate-700 leading-relaxed border-t border-sky-200/50 pt-3 bg-white/70">
                                            {faq.a}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Right "Imate još pitanja?" box */}
                    <div className="col-span-3 rounded-2xl bg-[#EEF6FF] border border-sky-200/80 p-6 text-center flex flex-col items-center">
                        <MessageSquare className="w-8 h-8 text-[#002B6B]" />
                        <h3 className="mt-2 text-[17px] font-black text-[#002B6B]">
                            Imate još pitanja?
                        </h3>
                        <p className="mt-2 text-[13.5px] text-slate-700 leading-snug">
                            Pogledajte sva česta pitanja ili nam se obratite izravno.
                        </p>
                        <Link
                            href="/faq"
                            className="mt-4 w-full inline-flex items-center justify-center gap-1.5 border-2 border-[#002B6B] hover:bg-[#002B6B] hover:text-white text-[#002B6B] font-extrabold text-[12px] py-2.5 px-4 rounded-full transition-colors"
                        >
                            POGLEDAJ SVA PITANJA
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ==================== 14. KORISNI ČLANCI IZ NAŠEG BLOGA ==================== */}
            <section id="blog" className="max-w-[1220px] mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-6 items-center">
                    <div className="col-span-3">
                        <SunRays className="w-6 h-6 -ml-5 -mb-2" />
                        <h2 className="font-hand font-bold text-[32px] leading-[1.08] text-[#002B6B]">
                            Korisni
                            <br />
                            članci iz
                            <br />
                            našeg bloga
                        </h2>
                        <BrushUnderline className="w-44 h-3 mt-1" />
                    </div>

                    <div className="col-span-9 grid grid-cols-3 gap-5">
                        {DESKTOP_BLOG_POSTS.map((post) => (
                            <Link
                                key={post.title}
                                href={post.href}
                                className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden flex flex-col"
                            >
                                <div className="h-36 w-full overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-4 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-[15.5px] font-black text-[#002B6B] leading-snug group-hover:text-[#0077CC] transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="mt-1.5 text-[13px] text-slate-600 leading-snug">
                                            {post.excerpt}
                                        </p>
                                    </div>
                                    <div className="mt-3 flex justify-end">
                                        <span className="w-8 h-8 rounded-full border border-[#002B6B] flex items-center justify-center text-[#002B6B] group-hover:bg-[#002B6B] group-hover:text-white transition-colors">
                                            <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================== 15. FINAL CTA BANNER ==================== */}
            <section className="relative w-full h-48 mt-4 overflow-hidden flex items-center">
                <img
                    src={HOME_IMAGES.finalCtaDesktop}
                    alt="Your summer starts here - Vodice"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                {/* Warm sunset + sea overlay matching mockup */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#9B3B6B]/75 via-[#1B3A6B]/55 to-[#002B6B]/75" />

                <div className="relative z-10 max-w-[1220px] mx-auto w-full px-8 flex items-center justify-between">
                    <div className="text-white">
                        <p className="font-hand font-bold text-[44px] leading-[1.02] drop-shadow-md">
                            Your summer
                            <br />
                            <span className="inline-flex items-center gap-2">
                                starts here!
                                <HandHeart className="w-8 h-8 inline-block" color="#FFFFFF" />
                            </span>
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onOpenBooking}
                        className="inline-flex items-center gap-3 bg-[#FFD400] hover:bg-[#F5C400] text-[#00205B] font-black text-[20px] leading-tight text-center px-10 py-4 rounded-full shadow-2xl transition-all hover:scale-105"
                    >
                        <span>
                            PRIJAVI SE
                            <br />U EUROCLUB
                        </span>
                        <ArrowRight className="w-6 h-6 stroke-[3]" />
                    </button>
                </div>
            </section>
        </div>
    );
}
