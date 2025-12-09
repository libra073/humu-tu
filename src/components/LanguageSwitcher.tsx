'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
    const pathname = usePathname();
    const router = useRouter();

    const currentLocale = pathname.split('/')[1] || 'sw';
    const otherLocale = currentLocale === 'sw' ? 'en' : 'sw';

    const switchLanguage = () => {
        const newPath = pathname.replace(`/${currentLocale}`, `/${otherLocale}`);
        router.push(newPath);
    };

    return (
        <button
            onClick={switchLanguage}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm font-medium transition-all backdrop-blur-sm border border-white/20"
        >
            <Globe size={16} />
            <span>{currentLocale === 'sw' ? 'English' : 'Kiswahili'}</span>
        </button>
    );
}
