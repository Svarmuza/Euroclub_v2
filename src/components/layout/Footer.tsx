'use client';

import { Link } from '@/i18n/routing';
import { Mail, MapPin, Phone } from 'lucide-react';
import { EUROCLUB_CONTACT } from '@/components/home/natasa/homeData';
import { EuroclubBrandLogo } from '@/components/home/natasa/Decorations';

const TikTokIcon = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
);

const FacebookIcon = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

const YouTubeIcon = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

export default function Footer() {
    return (
        <footer className="bg-[#00205B] text-white pt-10 pb-24 md:pb-8">
            <div className="max-w-[1220px] mx-auto px-5 lg:px-8">
                {/* Desktop 5-column footer matching mockup */}
                <div className="hidden lg:grid grid-cols-5 gap-8 items-start">
                    <div>
                        <EuroclubBrandLogo dark />
                    </div>

                    <div>
                        <h4 className="text-[14px] font-black text-white mb-3">Programi</h4>
                        <ul className="space-y-1.5 text-[13px] text-sky-100/85">
                            <li><Link href="/oxford-english" className="hover:text-[#FFD400] transition-colors">Language Academy</Link></li>
                            <li><Link href="/sports" className="hover:text-[#FFD400] transition-colors">Sport Academy</Link></li>
                            <li><Link href="/digital-academy" className="hover:text-[#FFD400] transition-colors">Academy X</Link></li>
                            <li><Link href="/junior-animator" className="hover:text-[#FFD400] transition-colors">Euroclub 16+</Link></li>
                            <li><Link href="/adventure-package" className="hover:text-[#FFD400] transition-colors">Adventure Package</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[14px] font-black text-white mb-3">Za roditelje</h4>
                        <ul className="space-y-1.5 text-[13px] text-sky-100/85">
                            <li><Link href="/why-euroclub" className="hover:text-[#FFD400] transition-colors">Sigurnost djece</Link></li>
                            <li><Link href="/accommodation" className="hover:text-[#FFD400] transition-colors">Smještaj i prehrana</Link></li>
                            <li><Link href="/prices" className="hover:text-[#FFD400] transition-colors">Termini i cijene</Link></li>
                            <li><Link href="/faq" className="hover:text-[#FFD400] transition-colors">Česta pitanja</Link></li>
                            <li><Link href="/reservation" className="hover:text-[#FFD400] transition-colors">Prijava u kamp</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[14px] font-black text-white mb-3">O Euroclubu</h4>
                        <ul className="space-y-1.5 text-[13px] text-sky-100/85">
                            <li><Link href="/about" className="hover:text-[#FFD400] transition-colors">Naša priča</Link></li>
                            <li><Link href="/about" className="hover:text-[#FFD400] transition-colors">Naš tim</Link></li>
                            <li><Link href="/why-euroclub" className="hover:text-[#FFD400] transition-colors">Skills for Life</Link></li>
                            <li><Link href="/why-euroclub" className="hover:text-[#FFD400] transition-colors">Iskustva iz Eurocluba</Link></li>
                            <li><Link href="/daily-schedule" className="hover:text-[#FFD400] transition-colors">Jedan dan u kampu</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-3">
                        <div>
                            <h4 className="text-[14px] font-black text-white mb-2.5">Kontakt</h4>
                            <ul className="space-y-1.5 text-[13px] text-sky-100/90">
                                <li className="font-semibold">{EUROCLUB_CONTACT.company}</li>
                                <li>
                                    <a href={EUROCLUB_CONTACT.phoneHref} className="inline-flex items-center gap-2 hover:text-[#FFD400]">
                                        <Phone className="w-3.5 h-3.5 text-[#FFD400]" />
                                        {EUROCLUB_CONTACT.phoneDisplay}
                                    </a>
                                </li>
                                <li>
                                    <a href={`mailto:${EUROCLUB_CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-[#FFD400]">
                                        <Mail className="w-3.5 h-3.5 text-[#FFD400]" />
                                        {EUROCLUB_CONTACT.email}
                                    </a>
                                </li>
                                <li className="inline-flex items-center gap-2">
                                    <MapPin className="w-3.5 h-3.5 text-[#FFD400]" />
                                    {EUROCLUB_CONTACT.location}
                                </li>
                            </ul>
                        </div>

                        <div className="flex items-center gap-2.5 pt-1">
                            <a href={EUROCLUB_CONTACT.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFD400] hover:text-[#00205B] flex items-center justify-center transition-colors">
                                <FacebookIcon size={15} />
                            </a>
                            <a href={EUROCLUB_CONTACT.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFD400] hover:text-[#00205B] flex items-center justify-center transition-colors">
                                <InstagramIcon size={15} />
                            </a>
                            <a href={EUROCLUB_CONTACT.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFD400] hover:text-[#00205B] flex items-center justify-center transition-colors">
                                <YouTubeIcon size={15} />
                            </a>
                            <a href={EUROCLUB_CONTACT.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFD400] hover:text-[#00205B] flex items-center justify-center transition-colors">
                                <TikTokIcon size={15} />
                            </a>
                        </div>

                        <p className="text-[11px] text-sky-200/70 pt-1">
                            Od 1991. · Uvjeti poslovanja · Politika privatnosti · Kolačići
                        </p>
                    </div>
                </div>

                {/* Mobile compact footer matching mockup 3 */}
                <div className="lg:hidden space-y-5">
                    <div className="flex items-center justify-between gap-3">
                        <EuroclubBrandLogo dark compact />
                        <div className="flex items-center gap-2">
                            <a href={EUROCLUB_CONTACT.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <FacebookIcon size={15} />
                            </a>
                            <a href={EUROCLUB_CONTACT.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <InstagramIcon size={15} />
                            </a>
                            <a href={EUROCLUB_CONTACT.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <TikTokIcon size={15} />
                            </a>
                            <a href={EUROCLUB_CONTACT.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <YouTubeIcon size={15} />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-[13.5px] text-sky-100 border-t border-white/15 pt-4">
                        <a href={EUROCLUB_CONTACT.phoneHref} className="inline-flex items-center gap-2 font-semibold">
                            <Phone className="w-4 h-4 text-[#FFD400]" />
                            {EUROCLUB_CONTACT.phoneDisplay}
                        </a>
                        <a href={`mailto:${EUROCLUB_CONTACT.email}`} className="inline-flex items-center gap-2 font-semibold">
                            <Mail className="w-4 h-4 text-[#FFD400]" />
                            {EUROCLUB_CONTACT.email}
                        </a>
                        <span className="inline-flex items-center gap-2 font-semibold">
                            <MapPin className="w-4 h-4 text-[#FFD400]" />
                            {EUROCLUB_CONTACT.location}
                        </span>
                    </div>

                    <p className="text-[11px] text-sky-200/70">
                        © {new Date().getFullYear()} {EUROCLUB_CONTACT.company} · Od 1991. · Sva prava pridržana
                    </p>
                </div>
            </div>
        </footer>
    );
}
