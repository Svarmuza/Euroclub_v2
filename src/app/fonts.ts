import { Rubik, Kalam } from 'next/font/google';

export const rubik = Rubik({
    subsets: ['latin', 'latin-ext'],
    weight: ['400', '500', '600', '700', '800', '900'],
    variable: '--font-rubik',
    display: 'swap',
});

export const kalam = Kalam({
    subsets: ['latin', 'latin-ext'],
    weight: ['400', '700'],
    variable: '--font-kalam',
    display: 'swap',
});
