'use client';

import { useState } from 'react';
import { Link } from '@/i18n/routing';
import {
    ArrowRight,
    BookOpen,
    Building2,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Globe,
    GraduationCap,
    Heart,
    HelpCircle,
    Lightbulb,
    MessageCircle,
    Mountain,
    Play,
    Settings,
    ShieldCheck,
    Sprout,
    Star,
    Sun,
    Trophy,
    Users,
    Utensils,
    Waves,
    X,
    Zap,
} from 'lucide-react';
import {
    ACADEMIES,
    ACTIVITY_STRIP,
    COMPARISON_ROWS,
    HOME_IMAGES,
    MOBILE_ALL_INCLUSIVE,
    MOBILE_BLOG_POSTS,
    MOBILE_FAQS,
    MOBILE_SKILLS,
    MOBILE_TESTIMONIALS,
    MOBILE_TRUST_STATS,
    WHY_PARENTS_ITEMS,
} from './homeData';
import {
    AdventureDoodle,
    BrushBadge,
    BrushUnderline,
    DalmatianMascot,
    HandHeart,
} from './Decorations';

interface MobileHomeProps {
    onOpenBooking: () => void;
    onOpenVideo: () => void;
}

function SkillIcon({ icon }: { icon: (typeof MOBILE_SKILLS)[number]['icon'] }) {
    const cls = 'w-6 h-6 text-[#002B6B]';
    switch (icon) {
        case 'trophy':
            return <Trophy className={cls} />;
        case 'message':
            return <MessageCircle className={cls} />;
        case 'users':
            return <Users className={cls} />;
        case 'lightbulb':
            return <Lightbulb className={cls} />;
        case 'settings':
            return <Settings className={cls} />;
        case 'heart':
            return <Heart className={cls} />;
        case 'shield':
            return <ShieldCheck className={cls} />;
        case 'mountain':
            return <Mountain className={cls} />;
    }
}

function AllIncIcon({ icon }: { icon: (typeof MOBILE_ALL_INCLUSIVE)[number]['icon'] }) {
    const cls = 'w-6 h-6 text-[#002B6B] shrink-0';
    switch (icon) {
        case 'hotel':
            return <Building2 className={cls} />;
        case 'utensils':
            return <Utensils className={cls} />;
        case 'graduation':
            return <GraduationCap className={cls} />;
        case 'users':
            return <Users className={cls} />;
        case 'waves':
            return <Waves className={cls} />;
        case 'shield':
            return <ShieldCheck className={cls} />;
        case 'star':
            return <Star className={cls} />;
        case 'globe':
            return <Globe className={cls} />;
    }
}

function WhyMobileIcon({ icon, color }: { icon: (typeof WHY_PARENTS_ITEMS)[number]['icon']; color: string }) {
    const cls = `w-7 h-7 shrink-0 ${color}`;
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

export default function MobileHome({ onOpenBooking, onOpenVideo }: MobileHomeProps) {
    const [testimonialIdx, setTestimonialIdx] = useState(0);
    const [activityIdx, setActivityIdx] = useState(0);
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const activeTestimonial = MOBILE_TESTIMONIALS[testimonialIdx];
    const gallerySlides = [
        HOME_IMAGES.activities.beach,
        HOME_IMAGES.activities.pool,
        HOME_IMAGES.activities.trips,
        HOME_IMAGES.activities.parties,
    ];

    return (
        <div className="block lg:hidden bg-white text-[#002B6B] overflow-x-hidden">
            {/* ==================== 1. MOBILE HERO ==================== */}
            <section className="relative bg-gradient-to-b from-[#0055A6] via-[#003175] to-[#001F54] text-white overflow-hidden">
                {/* Top vibrant summer video fading into deep Euroclub blue */}
                <div className="relative h-64 w-full">
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={HOME_IMAGES.heroMobile}
                        className="w-full h-full object-cover object-center"
                    >
                        <source src={HOME_IMAGES.heroVideo} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#003175]/35 to-[#003175]" />
                </div>

                {/* Headline & intro */}
                <div className="px-5 -mt-12 relative z-10 text-center">
                    <h1 className="font-hand font-bold text-[42px] leading-[1.02] text-white drop-shadow-md">
                        Pamti svoje
                        <br />
                        ljeto
                        <br />
                        <span className="inline-flex items-center gap-1.5">
                            zauvijek!
                            <HandHeart className="w-7 h-7" color="#FFD400" />
                        </span>
                    </h1>

                    <p className="mt-3 text-[15px] leading-snug text-sky-100 font-medium max-w-xs mx-auto">
                        Međunarodni ljetni kamp za djecu i mlade od 7 do 18 godina u Vodicama, Hrvatska.
                    </p>

                    {/* 5 colored icon items */}
                    <ul className="mt-5 space-y-2.5 max-w-[260px] mx-auto text-left text-[16px] font-bold">
                        <li className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-lg bg-[#DC2626] flex items-center justify-center text-white text-xs font-black">
                                EN
                            </span>
                            <span>Engleski</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Trophy className="w-6 h-6 text-[#FFD400] shrink-0" />
                            <span>Sport</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Zap className="w-6 h-6 text-[#FFD400] fill-[#FFD400] shrink-0" />
                            <span>Academy X</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Waves className="w-6 h-6 text-sky-300 shrink-0" />
                            <span>More</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Users className="w-6 h-6 text-white shrink-0" />
                            <span>Prijatelji iz cijelog svijeta</span>
                        </li>
                    </ul>

                    {/* 2 Big Hero CTA buttons */}
                    <div className="mt-6 space-y-3">
                        <a
                            href="#akademije-mob"
                            className="w-full inline-flex items-center justify-center gap-2 bg-[#FFD400] active:bg-[#F5C400] text-[#00205B] font-black text-[15px] tracking-wide py-3.5 rounded-full shadow-lg"
                        >
                            ISTRAŽI PROGRAME
                            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                        </a>
                        <Link
                            href="/prices"
                            className="w-full inline-flex items-center justify-center gap-2 bg-white active:bg-sky-50 text-[#00205B] font-black text-[15px] tracking-wide py-3.5 rounded-full shadow-lg"
                        >
                            TERMINI I CIJENE
                            <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                        </Link>
                    </div>
                </div>

                {/* 4-column Trust strip inside hero bottom */}
                <div className="mt-7 bg-[#001845]/90 border-t border-white/15 px-3 py-4 grid grid-cols-4 gap-1 text-center">
                    {MOBILE_TRUST_STATS.map((stat) => (
                        <div key={stat.value} className="flex flex-col items-center">
                            {stat.icon === 'star' && <Star className="w-5 h-5 text-white fill-white" />}
                            {stat.icon === 'users' && <Users className="w-5 h-5 text-white" />}
                            {stat.icon === 'globe' && <Globe className="w-5 h-5 text-white" />}
                            {stat.icon === 'shield' && <ShieldCheck className="w-5 h-5 text-white" />}
                            <span className="mt-1 text-[16px] font-black leading-tight">
                                {stat.value}
                            </span>
                            <span className="text-[10.5px] text-sky-200 leading-tight mt-0.5">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== 2. TRI AKADEMIJE – ODABERI SVOJ PROGRAM! ==================== */}
            <section id="akademije-mob" className="px-4 py-8 space-y-6 bg-white">
                <div className="text-center">
                    <BrushBadge color="#FFD400" className="px-5 py-1.5">
                        <h2 className="font-hand font-bold text-[28px] leading-tight text-[#002B6B]">
                            Tri akademije – odaberi svoj program!
                        </h2>
                    </BrushBadge>
                </div>

                {ACADEMIES.map((ac) => {
                    const isSport = ac.id === 'sport';
                    const isAcademyX = ac.id === 'academy-x';
                    const is16Plus = ac.id === 'euroclub-16';

                    const btnColor =
                        ac.theme === 'blue'
                            ? 'bg-[#0077CC]'
                            : ac.theme === 'green'
                              ? 'bg-[#16A34A]'
                              : ac.theme === 'purple'
                                ? 'bg-[#8B2FC9]'
                                : 'bg-[#0056B3]';

                    const cardBg =
                        ac.theme === 'blue'
                            ? 'bg-gradient-to-b from-[#EDF7FF] to-white border-sky-200'
                            : ac.theme === 'green'
                              ? 'bg-gradient-to-b from-[#EDFCF2] to-white border-emerald-200'
                              : ac.theme === 'purple'
                                ? 'bg-gradient-to-b from-[#F5EEFF] to-white border-purple-200'
                                : 'bg-gradient-to-b from-[#FFF9D6] to-[#EEF5FF] border-[#FFD400]';

                    return (
                        <article
                            key={ac.id}
                            className={`rounded-3xl border shadow-md overflow-hidden ${cardBg}`}
                        >
                            {is16Plus ? (
                                <div className="bg-[#FFD400] px-4 py-2.5 flex items-center justify-center gap-2">
                                    <GraduationCap className="w-6 h-6 text-[#002B6B]" />
                                    <h3 className="font-hand font-bold text-[24px] text-[#002B6B] leading-none">
                                        {ac.title}
                                    </h3>
                                    <span className="bg-[#EF4444] text-white text-[11px] font-black px-2 py-0.5 rounded-full">
                                        NEW
                                    </span>
                                </div>
                            ) : null}

                            <div className="h-44 w-full overflow-hidden relative">
                                <img
                                    src={ac.image}
                                    alt={ac.title}
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>

                            <div className="p-5 text-center">
                                {!is16Plus && (
                                    <div className="flex items-center justify-center gap-2.5">
                                        {ac.id === 'language' && (
                                            <BookOpen className="w-7 h-7 text-[#0077CC]" />
                                        )}
                                        {ac.id === 'sport' && (
                                            <Trophy className="w-7 h-7 text-[#EAB308]" />
                                        )}
                                        {ac.id === 'academy-x' && (
                                            <Zap className="w-7 h-7 text-[#8B2FC9] fill-[#8B2FC9]" />
                                        )}
                                        <div className="text-left">
                                            <h3 className="font-hand font-bold text-[24px] leading-none text-[#002B6B]">
                                                {ac.title}
                                            </h3>
                                            {ac.subtitle && (
                                                <p className="text-[13px] font-bold italic text-[#0077CC]">
                                                    {ac.subtitle}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {isSport && (
                                    <div className="mt-3">
                                        <span className="inline-block bg-[#E11D48] text-white font-hand font-bold text-[19px] px-5 py-1 rounded-xl -rotate-1 shadow-sm">
                                            Play. Compete. Achieve.
                                        </span>
                                    </div>
                                )}

                                {isAcademyX && (
                                    <div className="mt-3">
                                        <span className="inline-block bg-[#3B82F6] text-white font-hand font-bold text-[19px] px-5 py-1 rounded-xl -rotate-1 shadow-sm">
                                            Think, Create, Challenge.
                                        </span>
                                    </div>
                                )}

                                <p className="mt-3 text-[14.5px] leading-relaxed text-slate-800 font-medium">
                                    {ac.mobileDescription}
                                </p>

                                <div className="mt-4">
                                    <Link
                                        href={ac.href}
                                        className={`inline-flex items-center justify-center gap-2 ${btnColor} text-white font-extrabold text-[13.5px] tracking-wide px-8 py-2.5 rounded-full shadow`}
                                    >
                                        {ac.ctaMobile}
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </section>

            {/* ==================== 3. SKILLS FOR LIFE + DALMATIAN MASCOT ==================== */}
            <section id="skills-for-life-mob" className="px-5 py-8 bg-gradient-to-b from-[#F4FAFF] to-white border-t border-sky-100">
                <div className="flex items-start justify-between gap-2">
                    <div className="pt-1">
                        <BrushBadge color="#FFD400" className="px-4 py-1">
                            <h2 className="font-hand font-bold text-[30px] text-[#002B6B] leading-none">
                                Skills for Life
                            </h2>
                        </BrushBadge>
                        <p className="mt-3 font-hand font-bold text-[19px] leading-tight text-[#004A99]">
                            Razvijamo ključne životne vještine za uspjeh u školi i životu!
                        </p>
                    </div>
                    <DalmatianMascot className="w-24 h-24 shrink-0 -mr-1" />
                </div>

                <ul className="mt-5 space-y-3 pl-2">
                    {MOBILE_SKILLS.map((skill) => (
                        <li
                            key={skill.label}
                            className="flex items-center gap-4 text-[17px] font-extrabold text-[#002B6B]"
                        >
                            <SkillIcon icon={skill.icon} />
                            <span>{skill.label}</span>
                        </li>
                    ))}
                </ul>

                <div className="mt-6 text-center">
                    <BrushBadge color="#FFD400" className="px-6 py-2">
                        <span className="inline-flex items-center gap-1.5 font-hand font-bold text-[23px] leading-tight text-[#002B6B]">
                            Come for fun – grow for life!
                            <HandHeart className="w-6 h-6" color="#002B6B" />
                        </span>
                    </BrushBadge>
                </div>
            </section>

            {/* ==================== 4. ADVENTURE PACKAGE ==================== */}
            <section className="px-5 py-8 bg-white">
                <div className="flex items-center justify-center gap-2">
                    <AdventureDoodle className="w-14 h-9" />
                    <BrushBadge color="#FFD400" className="px-4 py-1">
                        <h2 className="font-hand font-bold text-[28px] leading-tight text-[#002B6B]">
                            Adventure Package
                        </h2>
                    </BrushBadge>
                </div>

                <div className="mt-4 h-48 rounded-2xl overflow-hidden shadow-md">
                    <img
                        src={HOME_IMAGES.adventure.rafting}
                        alt="Adventure Package Rafting"
                        className="w-full h-full object-cover"
                    />
                </div>

                <p className="mt-4 text-center text-[15px] font-semibold text-slate-800 leading-snug">
                    Dodatne adrenalinske i morske aktivnosti za još više doživljaja!
                    Dostupan uz minimalni boravak od 2 tjedna.
                </p>

                <ul className="mt-4 space-y-2 max-w-[220px] mx-auto text-[16px] font-bold text-[#002B6B]">
                    {['Rafting', 'Go-kart', 'Jet ski', 'Dalmaland', 'i još mnogo više!'].map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                            <Check className="w-5 h-5 text-[#EAB308] stroke-[3.5] shrink-0" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>

                <div className="mt-5 text-center">
                    <Link
                        href="/adventure-package"
                        className="inline-flex items-center justify-center gap-2 bg-[#FFD400] text-[#00205B] font-black text-[14px] tracking-wide px-9 py-3 rounded-full shadow"
                    >
                        SAZNAJ VIŠE
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </Link>
                </div>
            </section>

            {/* ==================== 5. ALL INCLUSIVE (8 STAVKI) ==================== */}
            <section className="px-5 py-8 bg-gradient-to-b from-[#F4FAFF] to-white border-t border-sky-100">
                <div className="text-center">
                    <BrushBadge color="#FFD400" className="px-5 py-1.5">
                        <h2 className="font-hand font-bold text-[26px] leading-tight text-[#002B6B]">
                            All inclusive – uključeno u sve programe
                        </h2>
                    </BrushBadge>
                </div>

                <ul className="mt-6 space-y-3.5">
                    {MOBILE_ALL_INCLUSIVE.map((item) => (
                        <li
                            key={item.text}
                            className="flex items-center gap-3.5 text-[15px] font-bold text-[#002B6B]"
                        >
                            <AllIncIcon icon={item.icon} />
                            <span>{item.text}</span>
                        </li>
                    ))}
                </ul>

                <p className="mt-4 text-[12px] text-slate-600 text-center font-medium">
                    * Programi 16+ imaju prilagođen raspored i praksu u kampu.
                </p>
            </section>

            {/* ==================== 6. OVDJE NEMA DOSADNOG LJETA! ==================== */}
            <section className="px-5 py-8 bg-white">
                <div className="text-center">
                    <h2 className="font-hand font-bold text-[32px] leading-tight text-[#002B6B]">
                        Ovdje nema
                        <br />
                        dosadnog ljeta!
                    </h2>
                    <BrushUnderline className="w-48 h-3 mx-auto mt-1" />
                </div>

                {/* Video / Gallery card */}
                <div className="mt-4 relative h-48 rounded-2xl overflow-hidden shadow-lg">
                    <img
                        src={gallerySlides[activityIdx]}
                        alt="Euroclub aktivnosti"
                        className="w-full h-full object-cover"
                    />
                    <button
                        type="button"
                        onClick={onOpenVideo}
                        aria-label="Pokreni video o danu u Euroclubu"
                        className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#FFD400] hover:bg-[#F5C400] shadow-xl flex items-center justify-center ring-4 ring-white/50"
                    >
                        <Play className="w-7 h-7 text-[#00205B] fill-[#00205B] ml-1" />
                    </button>
                </div>

                <ul className="mt-5 space-y-2 max-w-[280px] mx-auto text-[15.5px] font-bold text-[#002B6B]">
                    {[
                        'Nove aktivnosti svaki dan',
                        'Sport, more i bazen',
                        'Kreativne radionice',
                        'Večernji program i zabave',
                        'Međunarodno okruženje',
                    ].map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                            <Check className="w-5 h-5 text-[#EAB308] stroke-[3.5] shrink-0" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>

                {/* Interactive slide dots */}
                <div className="mt-4 flex items-center justify-center gap-2">
                    {gallerySlides.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActivityIdx(idx)}
                            aria-label={`Slika aktivnosti ${idx + 1}`}
                            className={`h-2.5 rounded-full transition-all ${
                                activityIdx === idx
                                    ? 'w-6 bg-[#005BB5]'
                                    : 'w-2.5 bg-sky-200'
                            }`}
                        />
                    ))}
                </div>
            </section>

            {/* ==================== 7. ZAŠTO RODITELJI BIRAJU EUROCLUB? ==================== */}
            <section className="px-5 py-8 bg-gradient-to-b from-[#F4FAFF] to-white border-t border-sky-100">
                <h2 className="font-hand font-bold text-[32px] leading-tight text-center text-[#002B6B]">
                    Zašto roditelji
                    <br />
                    biraju Euroclub?
                </h2>

                <ul className="mt-5 space-y-4">
                    {WHY_PARENTS_ITEMS.map((item) => (
                        <li
                            key={item.title}
                            className="flex items-center gap-3.5 text-[15px] font-bold text-[#002B6B]"
                        >
                            <WhyMobileIcon icon={item.icon} color={item.color} />
                            <span>{item.mobileText}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ==================== 8. SMJEŠTAJ U HOTELU U VODICAMA ==================== */}
            <section className="px-5 py-7 bg-white">
                <div className="h-44 rounded-2xl overflow-hidden shadow-md">
                    <img
                        src={HOME_IMAGES.vodicePool}
                        alt="Smještaj u hotelu Imperial u Vodicama"
                        className="w-full h-full object-cover"
                    />
                </div>
                <h2 className="mt-4 font-hand font-bold text-[28px] leading-tight text-center text-[#002B6B]">
                    Smještaj u hotelu
                    <br />u Vodicama
                </h2>
                <ul className="mt-4 space-y-2.5 text-[15px] font-bold text-[#002B6B]">
                    {[
                        'Četverokrevetne sobe',
                        'Možeš odabrati s kime želiš biti u sobi',
                        'Puni pansion (3 obroka dnevno)',
                        'Udoban i siguran smještaj uz more',
                    ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                            <Check className="w-5 h-5 text-[#004A99] stroke-[3] shrink-0 mt-0.5" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ==================== 9. PO ČEMU JE EUROCLUB DRUGAČIJI? ==================== */}
            <section className="px-3 py-8 bg-gradient-to-b from-[#F4FAFF] to-white border-t border-sky-100">
                <h2 className="font-hand font-bold text-[29px] leading-tight text-center text-[#002B6B] mb-4">
                    Po čemu je Euroclub
                    <br />
                    drugačiji?
                </h2>

                <div className="rounded-2xl overflow-hidden border border-sky-200 shadow-sm bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-[12.5px] font-black text-[#002B6B]">
                                <th className="py-2.5 px-2.5 bg-sky-50 w-[30%]">Prednost</th>
                                <th className="py-2.5 px-2.5 bg-[#FFD400] text-center w-[40%]">
                                    Euroclub
                                </th>
                                <th className="py-2.5 px-2.5 bg-slate-100 text-center w-[30%]">
                                    Drugi kampovi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-[11.5px]">
                            {COMPARISON_ROWS.map((row) => (
                                <tr key={row.feature}>
                                    <td className="py-2.5 px-2.5 font-extrabold text-[#002B6B] leading-tight">
                                        {row.feature}
                                    </td>
                                    <td className="py-2.5 px-2 bg-[#FFFDF0] font-bold text-[#002B6B] leading-tight">
                                        <span className="inline-flex items-start gap-1">
                                            <Check className="w-3.5 h-3.5 text-[#16A34A] stroke-[3.5] shrink-0 mt-0.5" />
                                            <span>{row.euroclub}</span>
                                        </span>
                                    </td>
                                    <td className="py-2.5 px-2 text-slate-600 leading-tight">
                                        <span className="inline-flex items-start gap-1">
                                            <X className="w-3.5 h-3.5 text-slate-400 stroke-[3] shrink-0 mt-0.5" />
                                            <span>{row.others}</span>
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* ==================== 10. ISKUSTVA IZ EUROCLUBA (SLIDER) ==================== */}
            <section className="px-4 py-8 bg-white">
                <div className="flex items-center justify-center gap-2">
                    <MessageCircle className="w-6 h-6 text-[#002B6B]" />
                    <h2 className="font-hand font-bold text-[28px] text-[#002B6B]">
                        Iskustva iz Eurocluba
                    </h2>
                </div>

                <div className="mt-4 flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() =>
                            setTestimonialIdx((prev) =>
                                prev === 0 ? MOBILE_TESTIMONIALS.length - 1 : prev - 1
                            )
                        }
                        aria-label="Prethodno iskustvo"
                        className="p-1.5 rounded-full text-[#002B6B] hover:bg-sky-50"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>

                    <div className="flex-1 bg-[#F4F9FF] border border-sky-100 rounded-2xl p-4 shadow-sm flex items-center gap-3.5">
                        <img
                            src={activeTestimonial.image}
                            alt={activeTestimonial.author}
                            className="w-16 h-16 rounded-full object-cover shrink-0 ring-2 ring-[#FFD400]"
                        />
                        <div>
                            <p className="text-[13px] text-slate-800 leading-snug font-medium">
                                {activeTestimonial.quote}
                            </p>
                            <p className="mt-1.5 text-[12.5px] font-black text-[#002B6B]">
                                {activeTestimonial.author}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            setTestimonialIdx((prev) => (prev + 1) % MOBILE_TESTIMONIALS.length)
                        }
                        aria-label="Sljedeće iskustvo"
                        className="p-1.5 rounded-full text-[#002B6B] hover:bg-sky-50"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>

                <div className="mt-3 flex justify-center gap-1.5">
                    {MOBILE_TESTIMONIALS.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setTestimonialIdx(idx)}
                            aria-label={`Iskustvo ${idx + 1}`}
                            className={`h-2 rounded-full transition-all ${
                                testimonialIdx === idx ? 'w-5 bg-[#005BB5]' : 'w-2 bg-sky-200'
                            }`}
                        />
                    ))}
                </div>
            </section>

            {/* ==================== 11. KORISNI ČLANCI IZ BLOGA ==================== */}
            <section id="blog-mob" className="px-4 py-7 bg-gradient-to-b from-[#F4FAFF] to-white border-t border-sky-100">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <BookOpen className="w-6 h-6 text-[#002B6B]" />
                    <h2 className="font-hand font-bold text-[27px] text-[#002B6B]">
                        Korisni članci iz bloga
                    </h2>
                </div>

                <div className="space-y-3">
                    {MOBILE_BLOG_POSTS.map((post) => (
                        <Link
                            key={post.title}
                            href={post.href}
                            className="flex items-center gap-3 bg-white rounded-2xl p-2.5 border border-sky-100 shadow-sm"
                        >
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-20 h-14 rounded-xl object-cover shrink-0"
                            />
                            <span className="flex-1 text-[13.5px] font-extrabold text-[#002B6B] leading-snug">
                                {post.title}
                            </span>
                            <ArrowRight className="w-5 h-5 text-[#002B6B] shrink-0 mr-1" />
                        </Link>
                    ))}
                </div>

                <div className="mt-4">
                    <Link
                        href="/about"
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#0077CC] text-white font-extrabold text-[13px] tracking-wide py-3 rounded-full shadow"
                    >
                        POGLEDAJ SVE BLOG ČLANKE
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            {/* ==================== 12. ČESTA PITANJA (FAQ) ==================== */}
            <section className="px-4 py-8 bg-white">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <HelpCircle className="w-6 h-6 text-[#002B6B]" />
                    <h2 className="font-hand font-bold text-[27px] text-[#002B6B]">
                        Česta pitanja (FAQ)
                    </h2>
                </div>

                <div className="divide-y divide-sky-100 border-y border-sky-100">
                    {MOBILE_FAQS.map((faq, idx) => {
                        const isOpen = openFaq === idx;
                        return (
                            <div key={faq.q}>
                                <button
                                    type="button"
                                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                                    className="w-full py-3.5 px-2 flex items-center justify-between text-left font-extrabold text-[15px] text-[#002B6B]"
                                >
                                    <span>{faq.q}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-[#004A99] shrink-0 transition-transform ${
                                            isOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                                {isOpen && (
                                    <div className="px-2 pb-4 text-[13.5px] text-slate-700 leading-relaxed">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ==================== 13. PRIJAVI SE VEĆ DANAS! ==================== */}
            <section className="relative bg-gradient-to-b from-[#005BB5] to-[#002B6B] text-white overflow-hidden">
                <svg
                    viewBox="0 0 400 28"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="w-full h-6 text-white block"
                >
                    <path d="M0,0 L400,0 L400,8 Q200,32 0,8 Z" fill="currentColor" />
                </svg>

                <div className="px-6 pt-4 pb-6 text-center">
                    <h2 className="font-hand font-bold text-[34px] leading-tight">
                        Prijavi se već danas!
                    </h2>
                    <p className="mt-2 text-[15px] text-sky-100 font-medium leading-snug">
                        Osiguraj mjesto i pokloni svom djetetu nezaboravno ljeto u Dalmaciji!
                    </p>
                    <button
                        type="button"
                        onClick={onOpenBooking}
                        className="mt-5 inline-flex items-center justify-center gap-2 bg-[#FFD400] active:bg-[#F5C400] text-[#00205B] font-black text-[18px] tracking-wide px-10 py-3.5 rounded-full shadow-xl"
                    >
                        PRIJAVI SE
                        <ArrowRight className="w-5 h-5 stroke-[3]" />
                    </button>
                </div>

                {/* Sunny Adriatic coast photo bottom strip */}
                <div className="h-36 w-full relative overflow-hidden">
                    <img
                        src={HOME_IMAGES.finalCtaMobile}
                        alt="Jadransko more Vodice"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#002B6B]/70 via-transparent to-transparent" />
                </div>
            </section>
        </div>
    );
}
