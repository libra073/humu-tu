'use client';

import { useState } from 'react';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Phone, ArrowRight, Shield, Loader2 } from 'lucide-react';

export default function OTPLogin() {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const setupRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
                'size': 'invisible',
            });
        }
    };

    const formatPhoneNumber = (value: string) => {
        const digits = value.replace(/\D/g, '');

        if (digits.startsWith('255')) {
            return '+' + digits;
        } else if (digits.startsWith('0')) {
            return '+255' + digits.substring(1);
        } else if (digits.length > 0) {
            return '+255' + digits;
        }
        return '';
    };

    const handleSendOtp = async () => {
        setError('');
        const formattedPhone = formatPhoneNumber(phoneNumber);

        if (formattedPhone.length < 13) {
            setError('Weka namba sahihi ya simu');
            return;
        }

        try {
            setLoading(true);
            setupRecaptcha();
            const appVerifier = window.recaptchaVerifier;
            const result = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
            setConfirmationResult(result);
        } catch (error: any) {
            console.error(error);
            setError(error.message || 'Kuna tatizo. Jaribu tena.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (!confirmationResult) return;
        setError('');

        if (otp.length !== 6) {
            setError('Weka OTP ya namba 6');
            return;
        }

        try {
            setLoading(true);
            await confirmationResult.confirm(otp);
            router.push('/sw/setup');
        } catch (error: any) {
            console.error(error);
            setError('OTP si sahihi. Jaribu tena.');
        } finally {
            setLoading(false);
        }
    };

    const handleSkipLogin = () => {
        // For testing purposes - skip directly to feed
        router.push('/sw/feed');
    };

    const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
        if (e.key === 'Enter') {
            action();
        }
    };

    return (
        <div className="w-full">
            {!confirmationResult ? (
                <div className="space-y-6">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Phone size={32} className="text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Ingia kwa Simu</h2>
                        <p className="text-gray-400 text-sm">
                            Tutakutumia OTP ili kuthibitisha namba yako
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Namba ya Simu
                            </label>
                            <div className="relative">
                                <input
                                    type="tel"
                                    placeholder="0712 345 678"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    onKeyPress={(e) => handleKeyPress(e, handleSendOtp)}
                                    disabled={loading}
                                    className="w-full p-4 pl-12 rounded-xl bg-secondary/50 text-white border border-white/10 focus:border-primary outline-none transition-colors disabled:opacity-50"
                                />
                                <Phone size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                Mfano: 0712345678 au +255712345678
                            </p>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-start gap-2">
                                <span className="text-lg">⚠️</span>
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            onClick={handleSendOtp}
                            disabled={loading || !phoneNumber}
                            className="w-full py-4 bg-primary rounded-xl text-white font-bold text-lg shadow-lg shadow-primary/20 disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2 hover:bg-primary/90"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Inatuma...
                                </>
                            ) : (
                                <>
                                    Tuma OTP
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>

                        {/* Skip Login Button for Testing */}
                        <button
                            onClick={handleSkipLogin}
                            className="w-full py-3 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 font-medium transition-all border border-white/10"
                        >
                            ⚡ Ruka (Testing Mode)
                        </button>
                    </div>

                    <div id="recaptcha-container"></div>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Shield size={32} className="text-green-500" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Weka OTP</h2>
                        <p className="text-gray-400 text-sm">
                            Tumekutumia namba ya siri kwenye{' '}
                            <span className="text-primary font-medium">{formatPhoneNumber(phoneNumber)}</span>
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Namba ya Siri (OTP)
                            </label>
                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength={6}
                                placeholder="000000"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                onKeyPress={(e) => handleKeyPress(e, handleVerifyOtp)}
                                disabled={loading}
                                className="w-full p-4 rounded-xl bg-secondary/50 text-white text-center text-2xl tracking-widest border border-white/10 focus:border-primary outline-none transition-colors disabled:opacity-50 font-mono"
                            />
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-start gap-2">
                                <span className="text-lg">⚠️</span>
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            onClick={handleVerifyOtp}
                            disabled={loading || otp.length !== 6}
                            className="w-full py-4 bg-primary rounded-xl text-white font-bold text-lg shadow-lg shadow-primary/20 disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2 hover:bg-primary/90"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Inathibitisha...
                                </>
                            ) : (
                                <>
                                    Thibitisha
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>

                        <button
                            onClick={() => {
                                setConfirmationResult(null);
                                setOtp('');
                                setError('');
                            }}
                            disabled={loading}
                            className="w-full py-3 text-gray-400 hover:text-white transition-colors text-sm disabled:opacity-50"
                        >
                            ← Rudi kubadilisha namba
                        </button>
                    </div>
                </div>
            )}

            <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/5">
                <p className="text-xs text-gray-500 text-center">
                    🔒 Taarifa zako ni salama. Tunatumia Firebase Authentication.
                </p>
            </div>
        </div>
    );
}

declare global {
    interface Window {
        recaptchaVerifier: RecaptchaVerifier;
    }
}
