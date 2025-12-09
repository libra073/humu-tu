'use client';

import { useState, useEffect } from 'react';

// Mock data for initial feed
const MOCK_USERS = [
    { id: 1, name: "Neema", distance: "200m", age: 24, bio: "Napenda mziki na hizi vibes zetu.", online: true, image: "/mock/neema.jpg" },
    { id: 2, name: "Baraka", distance: "500m", age: 27, bio: "Fundi wa magari, Sinza.", online: false, image: "/mock/baraka.jpg" },
    { id: 3, name: "Amani", distance: "1.2km", age: 22, bio: "Student UDSM. Let's connect.", online: true, image: "/mock/amani.jpg" },
];

export default function Feed() {
    const [permission, setPermission] = useState<PermissionState | 'prompt' | 'granted' | 'denied'>('prompt');

    useEffect(() => {
        navigator.permissions.query({ name: 'geolocation' }).then((result) => {
            setPermission(result.state);
        });
    }, []);

    const handleAllowLocation = () => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                console.log(position);
                setPermission('granted');
            },
            (error) => {
                console.error(error);
                setPermission('denied');
            }
        );
    };

    if (permission !== 'granted') {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center h-[50vh]">
                <h2 className="text-xl font-bold text-white mb-2">Jirani Yako Ni Nani?</h2>
                <p className="text-gray-400 mb-6">Ruhusu location ili kuona watu wa karibu nawe (500m - 5km).</p>
                <button
                    onClick={handleAllowLocation}
                    className="bg-primary hover:bg-primary/80 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-primary/30 transition-all"
                >
                    Ruhusu Location
                </button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 pb-24">
            {MOCK_USERS.map((user) => (
                <div key={user.id} className="relative rounded-2xl overflow-hidden aspect-[3/4] group bg-secondary">
                    {/* Placeholder for image */}
                    <div className="absolute inset-0 bg-secondary animate-pulse" />
                    <div className="absolute inset-0 bg-base-200 flex items-center justify-center text-gray-700 font-bold text-4xl opacity-20">
                        {user.name[0]}
                    </div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* Content */}
                    <div className="absolute bottom-0 w-full p-3 text-white">
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg">{user.name}, {user.age}</h3>
                            {user.online && <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-primary font-medium mb-1">
                            <span className="bg-primary/10 px-2 py-0.5 rounded-md backdrop-blur-md border border-primary/20">📍 {user.distance}</span>
                        </div>
                        <p className="text-xs text-gray-300 line-clamp-1 opacity-90">{user.bio}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
