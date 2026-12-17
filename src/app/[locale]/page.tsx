import NatasaHomePage from '@/components/home/natasa/NatasaHomePage';
import { getLocalizedMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    return await getLocalizedMetadata('home', locale);
}

export default function HomePage() {
    return <NatasaHomePage />;
}
