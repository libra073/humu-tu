'use client';

import { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { Lock, CheckCircle, Loader2 } from 'lucide-react';
import { auth } from '@/lib/firebase';

type PaymentProvider = 'Azampesa' | 'Tigo' | 'Airtel' | 'Halopesa';

export default function Paywall() {
    const { upgradeToPremium } = useSubscription();
    const [selectedMethod, setSelectedMethod] = useState<PaymentProvider | ''>('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');

    const handlePay = async () => {
        if (!selectedMethod || !phoneNumber) {
            setError('Chagua njia ya malipo na weka namba yako');
            return;
        }

        setProcessing(true);
        setError('');

        try {
            // Call your API route that handles AzamPay
            const response = await fetch('/api/payment/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: '3000',
                    currency: 'TZS',
                    provider: selectedMethod,
                    accountNumber: phoneNumber,
                    // Format: SUB-userId-timestamp
                    // Fallback to 'guest' if no user (though they should be logged in)
                    externalId: `SUB-${auth.currentUser?.uid || 'guest'}-${Date.now()}`,
                }),
            });

            const data = await response.json();

            if (data.success) {
                // Poll for payment status or wait for webhook
                setTimeout(() => {
                    setProcessing(false);
                    alert('Malipo yamefanikiwa! Karibu tena.');
                    upgradeToPremium();
                }, 3000);
            } else {
                setError(data.message || 'Malipo hayakufanikiwa. Jaribu tena.');
                setProcessing(false);
            }
        } catch (err) {
            setError('Kuna tatizo. Jaribu tena.');
            setProcessing(false);
        }
    };

    const paymentMethods: { name: PaymentProvider; logo: string }[] = [
        { name: 'Azampesa', logo: '📱' },
        { name: 'Tigo', logo: '🔵' },
        { name: 'Airtel', logo: '🔴' },
        { name: 'Halopesa', logo: '🟢' },
    ];

    return (
        <div className="min-h-screen bg-black/95 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6 ring-4 ring-primary/20">
                <Lock size={40} className="text-primary" />
            </div>

            <h1 className="text-3xl font-bold text-white mb-2">Muda wa Bure Umeisha!</h1>
            <p className="text-gray-400 mb-8 max-w-sm">
                Trial yako ya masaa 24 imeisha. Lipia Tsh 3,000 tu kuendelea kuchat na jirani zako.
            </p>

            <div className="w-full max-w-sm bg-secondary rounded-2xl p-4 mb-6 border border-white/5">
                <h3 className="text-left text-sm font-bold text-white mb-4 ml-1">Chagua Mtandao:</h3>
                <div className="flex flex-col gap-3 mb-4">
                    {paymentMethods.map((method) => (
                        <button
                            key={method.name}
                            onClick={() => setSelectedMethod(method.name)}
                            disabled={processing}
                            className={`flex items-center justify-between p-4 rounded-xl border transition-all ${selectedMethod === method.name
                                ? 'bg-primary/20 border-primary'
                                : 'bg-black/20 border-white/10 hover:bg-white/5'
                                } disabled:opacity-50`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{method.logo}</span>
                                <span className="font-medium text-white">{method.name}</span>
                            </div>
                            {selectedMethod === method.name && <CheckCircle size={20} className="text-primary" />}
                        </button>
                    ))}
                </div>

                <div className="mb-4">
                    <label className="text-left text-sm font-bold text-white mb-2 block">Namba ya Simu:</label>
                    <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="0712345678"
                        disabled={processing}
                        className="w-full p-3 rounded-lg bg-black/40 text-white border border-white/20 focus:border-primary outline-none disabled:opacity-50"
                    />
                </div>
            </div>

            {error && (
                <div className="w-full max-w-sm mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                    {error}
                </div>
            )}

            <button
                onClick={handlePay}
                disabled={processing || !selectedMethod || !phoneNumber}
                className="w-full max-w-sm py-4 bg-primary rounded-full text-white font-bold text-lg shadow-lg shadow-primary/30 disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2"
            >
                {processing ? (
                    <>
                        <Loader2 size={20} className="animate-spin" />
                        Inatuma ombi...
                    </>
                ) : (
                    `Lipia Tsh 3,000 (${selectedMethod || 'Select'})`
                )}
            </button>

            <p className="text-xs text-gray-500 mt-6">
                Malipo yako ni salama na yanafanyika papo hapo via AzamPay.
            </p>
        </div>
    );
}
