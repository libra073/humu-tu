'use client';

import LiveStream from '@/components/live/LiveStream';
import BottomNav from '@/components/layout/BottomNav';

export default function LivePage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            <LiveStream />
            <BottomNav />
        </div>
    );
}
