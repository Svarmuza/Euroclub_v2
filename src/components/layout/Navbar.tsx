'use client';

import { useState, useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import BookingModal from '@/components/BookingModal';
import ContactFormModal from '@/components/ContactFormModal';
import { EuroclubBrandLogo } from '@/components/home/natasa/Decorations';

export default function Navbar() {
    const locale = useLocale();
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [bookingModalOpen, setBookingModalOpen] = useState(false);
    const [contactModalOpen, setContactModalOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleDropdown = (name: string) => {
        setOpenDropdown((prev) => (prev === name ? null : name));
    };

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-[100] h-[72px] flex items-center transition-all duration-200 ${
                    scrolled
                        ? 'bg-white/98 backdrop-blur-md shadow-md border-b border-sky-100'
                        : 'bg-white/95 backdrop-blur-md border-b border-slate-100'
                }`}
            >
                <nav
                    className="max-w-[1220px] mx-auto w-full px-4 lg:px-6 flex items-center justify-between gap-3"
                    ref={dropdownRef}
                >
                    {/* Logo */}
                    <Link
                        href="/"
                        onClick={() => {
                            setOpenDropdown(null);
                            setMobileMenuOpen(false);
                        }}
                        className="shrink-0"
                    >
                        <EuroclubBrandLogo compact />
                    </Link>

                    {/* Desktop Navigation matching Natasa's mockup */}
                    <div className="hidden lg:flex items-center gap-1 xl:gap-2">
                        {/* Programi dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => toggleDropdown('programi')}
                                className="flex items-center gap-1 px-2.5 py-2 text-[14px] font-bold text-[#002B6B] hover:text-[#0077CC] transition-colors"
                            >
                                Programi
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform ${
                                        openDropdown === 'programi' ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {openDropdown === 'programi' && (
                                <div className="absolute left-0 top-full mt-2 w-60 bg-white shadow-xl rounded-2xl border border-sky-100 p-2 z-50">
                                    <Link
                                        href="/oxford-english"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-bold text-[#002B6B] hover:bg-sky-50 hover:text-[#0077CC]"
                                    >
                                        Language Academy (Oxford)
                                    </Link>
                                    <Link
                                        href="/sports"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-bold text-[#002B6B] hover:bg-emerald-50 hover:text-[#16A34A]"
                                    >
                                        Sport Academy
                                    </Link>
                                    <Link
                                        href="/digital-academy"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-bold text-[#002B6B] hover:bg-purple-50 hover:text-[#8B2FC9]"
                                    >
                                        Academy X
                                    </Link>
                                    <Link
                                        href="/junior-animator"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-bold text-[#002B6B] hover:bg-sky-50 hover:text-[#0056B3]"
                                    >
                                        Euroclub 16+ <span className="ml-1 text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full">NEW</span>
                                    </Link>
                                    <div className="my-1.5 border-t border-slate-100" />
                                    <Link
                                        href="/junior-camp"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2 rounded-xl text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#002B6B]"
                                    >
                                        Junior (7 – 12 god.)
                                    </Link>
                                    <Link
                                        href="/teen-camp"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2 rounded-xl text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#002B6B]"
                                    >
                                        Teen (13 – 18 god.)
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link
                            href="/adventure-package"
                            className="px-2.5 py-2 text-[14px] font-bold text-[#002B6B] hover:text-[#0077CC] transition-colors whitespace-nowrap"
                        >
                            Adventure Package
                        </Link>

                        <a
                            href={`/${locale}#skills-for-life`}
                            className="px-2.5 py-2 text-[14px] font-bold text-[#002B6B] hover:text-[#0077CC] transition-colors whitespace-nowrap"
                        >
                            Skills for Life
                        </a>

                        {/* O kampu dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => toggleDropdown('okampu')}
                                className="flex items-center gap-1 px-2.5 py-2 text-[14px] font-bold text-[#002B6B] hover:text-[#0077CC] transition-colors whitespace-nowrap"
                            >
                                O kampu
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform ${
                                        openDropdown === 'okampu' ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {openDropdown === 'okampu' && (
                                <div className="absolute left-0 top-full mt-2 w-56 bg-white shadow-xl rounded-2xl border border-sky-100 p-2 z-50">
                                    <Link
                                        href="/about"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#002B6B] hover:bg-sky-50"
                                    >
                                        Naša priča (od 1991.)
                                    </Link>
                                    <Link
                                        href="/why-euroclub"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#002B6B] hover:bg-sky-50"
                                    >
                                        Zašto Euroclub
                                    </Link>
                                    <Link
                                        href="/accommodation"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#002B6B] hover:bg-sky-50"
                                    >
                                        Vodice i smještaj
                                    </Link>
                                    <Link
                                        href="/daily-schedule"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#002B6B] hover:bg-sky-50"
                                    >
                                        Jedan dan u kampu
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Za roditelje dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => toggleDropdown('roditelji')}
                                className="flex items-center gap-1 px-2.5 py-2 text-[14px] font-bold text-[#002B6B] hover:text-[#0077CC] transition-colors whitespace-nowrap"
                            >
                                Za roditelje
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform ${
                                        openDropdown === 'roditelji' ? 'rotate-180' : ''
                                    }`}
                                />
                            </button>
                            {openDropdown === 'roditelji' && (
                                <div className="absolute left-0 top-full mt-2 w-56 bg-white shadow-xl rounded-2xl border border-sky-100 p-2 z-50">
                                    <Link
                                        href="/prices"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#002B6B] hover:bg-sky-50"
                                    >
                                        Termini i cijene 2027.
                                    </Link>
                                    <Link
                                        href="/faq"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#002B6B] hover:bg-sky-50"
                                    >
                                        Česta pitanja (FAQ)
                                    </Link>
                                    <Link
                                        href="/transfer"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#002B6B] hover:bg-sky-50"
                                    >
                                        Prijevoz do kampa
                                    </Link>
                                </div>
                            )}
                        </div>

                        <a
                            href={`/${locale}#blog`}
                            className="px-2.5 py-2 text-[14px] font-bold text-[#002B6B] hover:text-[#0077CC] transition-colors"
                        >
                            Blog
                        </a>

                        <button
                            type="button"
                            onClick={() => setContactModalOpen(true)}
                            className="px-2.5 py-2 text-[14px] font-bold text-[#002B6B] hover:text-[#0077CC] transition-colors"
                        >
                            Kontakt
                        </button>
                    </div>

                    {/* Right HR | EN + Yellow PRIJAVI SE */}
                    <div className="hidden lg:flex items-center gap-3 shrink-0">
                        <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-[#002B6B]">
                            <Link
                                href={pathname || '/'}
                                locale="hr"
                                className={locale === 'hr' ? 'text-[#002B6B] underline decoration-[#FFD400] decoration-2 underline-offset-4' : 'text-slate-400 hover:text-[#002B6B]'}
                            >
                                HR
                            </Link>
                            <span className="text-slate-300">|</span>
                            <Link
                                href={pathname || '/'}
                                locale="en"
                                className={locale === 'en' ? 'text-[#002B6B] underline decoration-[#FFD400] decoration-2 underline-offset-4' : 'text-slate-400 hover:text-[#002B6B]'}
                            >
                                EN
                            </Link>
                        </div>

                        <button
                            type="button"
                            onClick={() => setBookingModalOpen(true)}
                            className="inline-flex items-center gap-1.5 bg-[#FFD400] hover:bg-[#F5C400] text-[#00205B] font-black text-[13.5px] tracking-wide px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
                        >
                            PRIJAVI SE
                            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                        </button>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((v) => !v)}
                        aria-label="Otvori izbornik"
                        className="lg:hidden p-2 rounded-xl text-[#002B6B] hover:bg-sky-50"
                    >
                        {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                    </button>
                </nav>

                {/* Mobile slide-down menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden fixed inset-x-0 top-[72px] bg-white border-b border-sky-100 shadow-2xl p-5 space-y-3 max-h-[calc(100vh-72px)] overflow-y-auto">
                        <div className="grid grid-cols-1 gap-1.5">
                            <Link
                                href="/oxford-english"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] bg-sky-50"
                            >
                                Language Academy (Oxford English)
                            </Link>
                            <Link
                                href="/sports"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] bg-emerald-50"
                            >
                                Sport Academy
                            </Link>
                            <Link
                                href="/digital-academy"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] bg-purple-50"
                            >
                                Academy X
                            </Link>
                            <Link
                                href="/junior-animator"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] bg-amber-50"
                            >
                                Euroclub 16+ (NEW)
                            </Link>
                            <Link
                                href="/adventure-package"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] hover:bg-slate-50"
                            >
                                Adventure Package
                            </Link>
                            <Link
                                href="/prices"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] hover:bg-slate-50"
                            >
                                Termini i cijene 2027.
                            </Link>
                            <Link
                                href="/accommodation"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] hover:bg-slate-50"
                            >
                                Vodice i smještaj
                            </Link>
                            <Link
                                href="/faq"
                                onClick={() => setMobileMenuOpen(false)}
                                className="px-4 py-2.5 rounded-xl font-bold text-[#002B6B] hover:bg-slate-50"
                            >
                                Česta pitanja (FAQ)
                            </Link>
                        </div>

                        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                            <div className="flex items-center gap-2 text-sm font-black">
                                <Link href={pathname || '/'} locale="hr" onClick={() => setMobileMenuOpen(false)} className={locale === 'hr' ? 'text-[#002B6B] underline decoration-[#FFD400] decoration-2' : 'text-slate-400'}>
                                    HR
                                </Link>
                                <span className="text-slate-300">|</span>
                                <Link href={pathname || '/'} locale="en" onClick={() => setMobileMenuOpen(false)} className={locale === 'en' ? 'text-[#002B6B] underline decoration-[#FFD400] decoration-2' : 'text-slate-400'}>
                                    EN
                                </Link>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    setBookingModalOpen(true);
                                }}
                                className="inline-flex items-center gap-2 bg-[#FFD400] text-[#00205B] font-black text-sm px-6 py-2.5 rounded-full shadow"
                            >
                                PRIJAVI SE
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </header>

            <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
            <ContactFormModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
        </>
    );
}
