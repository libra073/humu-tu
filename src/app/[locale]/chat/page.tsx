'use client';

import ChatRoom from '@/components/chat/ChatRoom';
import BottomNav from '@/components/layout/BottomNav';

export default function ChatPage() {
    return (
        <div className="min-h-screen bg-background pb-20">
            <ChatRoom />
            <BottomNav />
        </div>
    );
}
