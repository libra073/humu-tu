'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function TopBar() {
    const locale = useLocale();

    return (
        <header className="fixed top-0 w-full z-10 bg-background/80 backdrop-blur-md p-4 flex justify-between items-center border-b border-white/5">
            <h1 className="text-xl font-bold text-primary font-outfit">Humu tu</h1>
            <Link href={`/${locale}/setup`} className="w-8 h-8 rounded-full bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer" />
        </header>
    );
}
