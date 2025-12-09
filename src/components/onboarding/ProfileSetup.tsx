'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfileSetup() {
    const [name, setName] = useState('');
    const [photo, setPhoto] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setPhoto(e.target.files[0]);
        }
    };

    const handleSubmit = async () => {
        if (!name || !photo) {
            alert('Please provide name and selfie.');
            return;
        }

        setLoading(true);
        // TODO: Upload photo to Firebase Storage and update user profile in Firestore
        console.log('Uploading...', name, photo);

        setTimeout(() => {
            setLoading(false);
            router.push('/feed');
        }, 1000);
    };

    return (
        <div className="flex flex-col gap-6 max-w-sm mx-auto p-6 bg-secondary text-white min-h-screen">
            <h1 className="text-2xl font-bold text-primary">Malizia Profile Yako</h1>
            <p className="text-sm text-gray-300">Weka jina na selfie ili jirani wakutambue.</p>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">Jina (Name)</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="p-3 rounded-lg bg-black/40 border border-white/20 focus:border-primary outline-none"
                    placeholder="Jina lako la ukweli"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">Selfie yako (Live)</label>
                <div className="border-2 border-dashed border-white/30 rounded-lg p-6 flex flex-col items-center justify-center bg-black/20">
                    {photo ? (
                        <div className="w-32 h-32 rounded-full overflow-hidden mb-2 relative">
                            <img src={URL.createObjectURL(photo)} alt="Preview" className="object-cover w-full h-full" />
                        </div>
                    ) : (
                        <div className="w-16 h-16 bg-white/10 rounded-full mb-2" />
                    )}
                    <input type="file" accept="image/*" capture="user" onChange={handleFileChange} className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary/80" />
                </div>
                <p className="text-xs text-gray-500">*Lazima iwe picha yako ya sasa.</p>
            </div>

            <button
                onClick={handleSubmit}
                disabled={loading}
                className="mt-auto p-4 rounded-full bg-primary font-bold text-lg shadow-lg shadow-primary/40 active:scale-95 transition-all"
            >
                {loading ? 'Inahifadhi...' : 'Kamilisha'}
            </button>
        </div>
    );
}
