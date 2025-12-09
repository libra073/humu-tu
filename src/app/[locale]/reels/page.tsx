'use client';

import ReelPlayer from '@/components/reels/ReelPlayer';
import BottomNav from '@/components/layout/BottomNav';

export default function ReelsPage() {
    return (
        <div className="min-h-screen bg-background">
            <ReelPlayer />
            <BottomNav />
        </div>
    );
}
