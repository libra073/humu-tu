'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageCircle, PlusSquare, Video, User } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming this exists, or I will use template literals if not

export default function BottomNav() {
    const t = useTranslations('Navigation');
    const locale = useLocale();
    const pathname = usePathname();

    const isActive = (path: string) => pathname === `/${locale}${path}`;

    return (
        <nav className="fixed bottom-0 w-full bg-background/90 backdrop-blur-lg border-t border-white/10 p-4 pb-6 flex justify-around items-center z-50">
            <Link
                href={`/${locale}/feed`}
                className={`flex flex-col items-center gap-1 transition-colors ${isActive('/feed') ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
            >
                <Home size={24} />
                <span className="text-[10px]">{t('home')}</span>
            </Link>

            <Link
                href={`/${locale}/reels`}
                className={`flex flex-col items-center gap-1 transition-colors ${isActive('/reels') ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
            >
                <Video size={24} />
                <span className="text-[10px]">{t('reels')}</span>
            </Link>

            <Link
                href={`/${locale}/setup`}
                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center -mt-6 border-4 border-background shadow-lg shadow-primary/30 hover:scale-110 transition-transform"
            >
                <PlusSquare size={24} className="text-white" />
            </Link>

            <Link
                href={`/${locale}/chat`}
                className={`flex flex-col items-center gap-1 transition-colors ${isActive('/chat') ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
            >
                <MessageCircle size={24} />
                <span className="text-[10px]">{t('chat')}</span>
            </Link>

            <Link
                href={`/${locale}/live`}
                className={`flex flex-col items-center gap-1 transition-colors ${isActive('/live') ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
            >
                <User size={24} />
                <span className="text-[10px]">{t('live')}</span>
            </Link>
        </nav>
    );
}
