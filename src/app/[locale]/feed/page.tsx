'use client';

import Feed from '@/components/feed/Feed';
import BottomNav from '@/components/layout/BottomNav';
import TopBar from '@/components/layout/TopBar';

export default function FeedPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            <TopBar />

            <main className="pt-20 px-4">
                <Feed />
            </main>

            <BottomNav />
        </div>
    );
}
