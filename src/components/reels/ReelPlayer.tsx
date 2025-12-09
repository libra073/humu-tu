'use client';

import { useState } from 'react';
import { Heart, MessageCircle, Share2, MapPin } from 'lucide-react';

const MOCK_REELS = [
    { id: 1, user: "Juma_Comedy", video: "/mock/video1.mp4", caption: "Hii ndio Bongo, hamna kulala 😂", likes: "1.2k", comments: 34 },
    { id: 2, user: "Mbeya_Boy", video: "/mock/video2.mp4", caption: "Green City vibes 🌿", likes: "856", comments: 12 },
];

export default function ReelPlayer() {
    const [currentReel, setCurrentReel] = useState(0);

    const handleSwipe = () => {
        // Simple toggle for mock
        setCurrentReel((prev) => (prev + 1) % MOCK_REELS.length);
    };

    const reel = MOCK_REELS[currentReel];

    return (
        <div className="relative w-full h-full bg-black overflow-hidden" onClick={handleSwipe}>
            {/* Video Placeholder */}
            <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
                <p className="text-white/30 text-2xl font-bold">VIDEO PLAYER PLACEHOLDER</p>
                <p className="text-white/20 text-sm mt-2">{reel.video}</p>
            </div>

            {/* Overlay controls */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 pb-20">
                <div className="flex justify-between items-end">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary" />
                            <span className="text-white font-bold">{reel.user}</span>
                            <span className="text-xs bg-white/20 px-2 py-0.5 rounded text-white backdrop-blur-sm">Jirani</span>
                        </div>
                        <p className="text-white text-sm mb-4">{reel.caption}</p>
                        <div className="flex items-center text-xs text-white/70 gap-1 bg-black/30 w-fit px-2 py-1 rounded-full backdrop-blur-md">
                            <MapPin size={12} />
                            <span>Mwananyamala, DSM</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6 items-center text-white pb-4">
                        <div className="flex flex-col items-center">
                            <div className="p-3 bg-white/10 rounded-full backdrop-blur-md mb-1 active:scale-90 transition-transform">
                                <Heart size={28} className="text-white" />
                            </div>
                            <span className="text-xs font-bold">{reel.likes}</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="p-3 bg-white/10 rounded-full backdrop-blur-md mb-1 active:scale-90 transition-transform">
                                <MessageCircle size={28} />
                            </div>
                            <span className="text-xs font-bold">{reel.comments}</span>
                        </div>
                        <div className="p-3 bg-white/10 rounded-full backdrop-blur-md active:scale-90 transition-transform">
                            <Share2 size={28} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
