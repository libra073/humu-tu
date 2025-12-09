import OTPLogin from '@/components/auth/OTPLogin';
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <header className="p-6 flex justify-between items-center">
                <Link href="/sw" className="inline-block">
                    <h1 className="text-2xl font-bold text-primary">Humu tu</h1>
                </Link>
                <LanguageSwitcher />
            </header>

            {/* Main Content */}
            <div className="flex-1 flex items-center justify-center p-4 pb-20">
                <div className="w-full max-w-md">
                    <OTPLogin />
                </div>
            </div>

            {/* Footer */}
            <footer className="p-6 text-center">
                <p className="text-xs text-gray-500">
                    Kwa kuingia, unakubali{' '}
                    <Link href="/terms" className="text-primary hover:underline">
                        Masharti
                    </Link>{' '}
                    na{' '}
                    <Link href="/privacy" className="text-primary hover:underline">
                        Sera ya Faragha
                    </Link>
                </p>
            </footer>
        </div>
    );
}
