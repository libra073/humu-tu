'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';

interface SubscriptionContextType {
    isPremium: boolean;
    timeLeft: string;
    loading: boolean;
    upgradeToPremium: () => void;
}

const SubscriptionContext = createContext<SubscriptionContextType>({
    isPremium: false,
    timeLeft: '',
    loading: true,
    upgradeToPremium: () => { },
});

export const useSubscription = () => useContext(SubscriptionContext);

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
    const [isPremium, setIsPremium] = useState(false);
    const [trialStart, setTrialStart] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();
    const locale = useLocale();

    useEffect(() => {
        // Only run on client side
        if (typeof window === 'undefined') {
            setLoading(false);
            return;
        }

        // Check local storage for trial start
        const storedStart = localStorage.getItem('trialStart');
        const storedPremium = localStorage.getItem('isPremium');

        if (storedPremium === 'true') {
            setIsPremium(true);
            setLoading(false);
            return;
        }

        if (!storedStart) {
            // Start trial now
            const now = Date.now();
            localStorage.setItem('trialStart', now.toString());
            setTrialStart(now);
        } else {
            setTrialStart(parseInt(storedStart));
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (loading) return;
        if (isPremium) return;
        if (typeof window === 'undefined') return;

        // Check if trial expired (24 hours)
        const TRIAL_DURATION = 24 * 60 * 60 * 1000;

        if (trialStart) {
            const elapsed = Date.now() - trialStart;
            if (elapsed > TRIAL_DURATION) {
                // Expired!
                if (!pathname.includes('/pay') && !pathname.includes('/login') && !pathname.includes('/setup')) {
                    router.push(`/${locale}/pay`);
                }
            }
        }
    }, [loading, isPremium, trialStart, pathname, router, locale]);

    const upgradeToPremium = () => {
        if (typeof window === 'undefined') return;
        setIsPremium(true);
        localStorage.setItem('isPremium', 'true');
        router.push(`/${locale}/feed`);
    };

    return (
        <SubscriptionContext.Provider value={{ isPremium, timeLeft: '23h 59m', loading, upgradeToPremium }}>
            {children}
        </SubscriptionContext.Provider>
    );
}
