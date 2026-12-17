import React from 'react';

/** Vibrant yellow sun rays positioned beside playful section headings */
export function SunRays({
    className = 'w-7 h-7',
    color = '#FFD400',
}: {
    className?: string;
    color?: string;
}) {
    return (
        <svg
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <path
                d="M17 6L22 12M7 14L15 17M4 24L13 23M10 32L17 28"
                stroke={color}
                strokeWidth="3.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

/** Curved playful yellow brush underline under section headings */
export function BrushUnderline({
    className = 'w-40 h-3',
    color = '#FFD400',
}: {
    className?: string;
    color?: string;
}) {
    return (
        <svg
            viewBox="0 0 220 16"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className={className}
        >
            <path
                d="M4 12.5C58 4.2 152 2.8 216 9.5"
                stroke={color}
                strokeWidth="6.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

/** Organic hand-painted brush stroke pill behind badges/headings */
export function BrushBadge({
    children,
    color = '#FFD400',
    className = '',
}: {
    children: React.ReactNode;
    color?: string;
    className?: string;
}) {
    return (
        <span className={`relative inline-block ${className}`}>
            <svg
                viewBox="0 0 300 72"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+1.5rem)] h-[calc(100%+0.75rem)] -z-0 pointer-events-none"
            >
                <path
                    d="M14 14C68 5 224 3 284 11C295 13 298 28 293 46C288 62 272 67 246 66C184 64 78 69 18 61C5 59 2 41 6 24C8 17 10 15 14 14Z"
                    fill={color}
                />
            </svg>
            <span className="relative z-10">{children}</span>
        </span>
    );
}

/** Hand-drawn heart accent beside hero & CTA headlines */
export function HandHeart({
    className = 'w-7 h-7',
    color = '#FFFFFF',
}: {
    className?: string;
    color?: string;
}) {
    return (
        <svg
            viewBox="0 0 36 34"
            fill="none"
            aria-hidden="true"
            className={className}
        >
            <path
                d="M18 29.5C15.8 27.6 5 19.6 5 11.4C5 7.2 8.2 4.5 11.9 4.5C14.6 4.5 16.9 6.1 18 8.4C19.1 6.1 21.4 4.5 24.1 4.5C27.8 4.5 31 7.2 31 11.4C31 19.6 20.2 27.6 18 29.5Z"
                stroke={color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/** Adventure Package playful mountain + sun-rays doodle */
export function AdventureDoodle({ className = 'w-16 h-10' }: { className?: string }) {
    return (
        <svg viewBox="0 0 90 48" fill="none" aria-hidden="true" className={className}>
            <path
                d="M6 42L24 14L38 34L50 18L68 42"
                stroke="#FFD400"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M68 8L74 14M77 18L85 18M73 28L80 31"
                stroke="#FFD400"
                strokeWidth="3.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

/** Playful Dalmatian puppy mascot illustration for mobile Skills for Life */
export function DalmatianMascot({ className = 'w-20 h-20' }: { className?: string }) {
    return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
            {/* Body */}
            <path
                d="M36 96C34 78 44 68 60 68C76 68 86 78 84 96C83 105 76 110 60 110C44 110 37 105 36 96Z"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="3.5"
            />
            {/* Red collar */}
            <path
                d="M44 70C50 75 70 75 76 70"
                stroke="#E11D48"
                strokeWidth="6"
                strokeLinecap="round"
            />
            <circle cx="60" cy="76" r="4" fill="#FFD400" stroke="#0F172A" strokeWidth="2" />
            {/* Left floppy ear */}
            <path
                d="M33 34C20 38 14 54 21 66C26 73 35 67 37 54"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="3.5"
                strokeLinejoin="round"
            />
            <circle cx="24" cy="52" r="4.5" fill="#0F172A" />
            <circle cx="28" cy="61" r="3" fill="#0F172A" />
            {/* Right floppy ear */}
            <path
                d="M87 34C100 38 106 54 99 66C94 73 85 67 83 54"
                fill="#0F172A"
                stroke="#0F172A"
                strokeWidth="3.5"
                strokeLinejoin="round"
            />
            <circle cx="94" cy="52" r="3.5" fill="#FFFFFF" />
            {/* Head */}
            <ellipse
                cx="60"
                cy="44"
                rx="28"
                ry="26"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="3.5"
            />
            {/* Spots on head & body */}
            <circle cx="44" cy="30" r="4" fill="#0F172A" />
            <circle cx="75" cy="27" r="3" fill="#0F172A" />
            <circle cx="48" cy="88" r="4" fill="#0F172A" />
            <circle cx="72" cy="92" r="5" fill="#0F172A" />
            <circle cx="58" cy="100" r="3" fill="#0F172A" />
            {/* Eyes */}
            <circle cx="49" cy="43" r="4" fill="#0F172A" />
            <circle cx="71" cy="43" r="4" fill="#0F172A" />
            <circle cx="47.8" cy="41.5" r="1.4" fill="#FFFFFF" />
            <circle cx="69.8" cy="41.5" r="1.4" fill="#FFFFFF" />
            {/* Snout & smile */}
            <ellipse cx="60" cy="52" rx="6" ry="4.2" fill="#0F172A" />
            <path
                d="M52 59C55 63 65 63 68 59"
                stroke="#0F172A"
                strokeWidth="3"
                strokeLinecap="round"
            />
            {/* Happy tongue */}
            <path
                d="M57 62C57 67 63 67 63 62"
                fill="#FB7185"
                stroke="#0F172A"
                strokeWidth="2"
            />
        </svg>
    );
}

/** Playful sun-ray Euroclub.hr brand mark matching the mockup */
export function EuroclubBrandLogo({
    dark = false,
    compact = false,
}: {
    dark?: boolean;
    compact?: boolean;
}) {
    return (
        <span className="inline-flex items-center gap-1.5 select-none">
            <svg
                viewBox="0 0 38 38"
                fill="none"
                aria-hidden="true"
                className={compact ? 'w-7 h-7' : 'w-8 h-8'}
            >
                <path
                    d="M19 3V10M6 10L12 15M3 22H10M8 33L14 27M29 9L24 14"
                    stroke="#FFD400"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                />
                <circle cx="22" cy="22" r="7" fill={dark ? '#FFD400' : '#E11D48'} />
                <circle cx="22" cy="22" r="4" fill={dark ? '#00205B' : '#FFFFFF'} />
            </svg>
            <span className="flex flex-col leading-none">
                <span
                    className={`font-black tracking-tight ${compact ? 'text-xl' : 'text-2xl'} ${
                        dark ? 'text-white' : 'text-[#DC2626]'
                    }`}
                >
                    Euroclub<span className={dark ? 'text-[#FFD400]' : 'text-[#DC2626]'}>.hr</span>
                    <sup className="text-[9px] font-bold ml-0.5">®</sup>
                </span>
                <span
                    className={`font-hand font-bold -mt-0.5 tracking-wide ${
                        compact ? 'text-[11px]' : 'text-xs'
                    } ${dark ? 'text-sky-200' : 'text-[#002B6B]'}`}
                >
                    My Summer Adventure
                </span>
            </span>
        </span>
    );
}
