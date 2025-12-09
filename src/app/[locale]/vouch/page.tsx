'use client';

import { useState } from 'react';

export default function VouchPage() {
    const [vouchCode, setVouchCode] = useState('');
    const [loading, setLoading] = useState(false);

    const handleVouch = async () => {
        setLoading(true);
        // TODO: Verify code in Firestore
        console.log('Verifying code:', vouchCode);
        setTimeout(() => {
            setLoading(false);
            alert('Verified! Welcome to the mtaa.');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background text-foreground">
            <h1 className="text-2xl font-bold text-primary mb-4">Local Vouch</h1>
            <p className="text-center mb-8 text-gray-300">
                Ask a verified neighbor (Duka owner, Mama ntilie) for their code to confirm you are real.
            </p>

            <div className="w-full max-w-sm flex flex-col gap-4">
                <input
                    type="text"
                    placeholder="Enter Vouch Code"
                    className="p-4 rounded-xl bg-secondary border border-white/10 text-center text-2xl tracking-widest uppercase focus:border-primary outline-none"
                    value={vouchCode}
                    onChange={(e) => setVouchCode(e.target.value)}
                />

                <button
                    onClick={handleVouch}
                    disabled={loading || !vouchCode}
                    className="p-4 rounded-xl bg-primary text-white font-bold disabled:opacity-50"
                >
                    {loading ? 'Verifying...' : 'Confirm Code'}
                </button>
            </div>

            <div className="mt-12 p-4 bg-white/5 rounded-lg text-sm text-center">
                <p>Or verify with:</p>
                <div className="flex justify-center gap-4 mt-2">
                    <span className="px-3 py-1 bg-white/10 rounded-full">NIDA ID</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full">Voter ID</span>
                </div>
            </div>
        </div>
    );
}
