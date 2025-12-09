'use client';

import { useEffect, useState } from 'react';
import { LiveKitRoom, VideoConference, useChat, useRoomContext } from '@livekit/components-react';
import '@livekit/components-styles';
import { Video, X, Heart, Send, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function LiveStream() {
    const searchParams = useSearchParams();
    const room = searchParams.get('room') || 'default-room';
    const user = searchParams.get('user') || 'Guest-' + Math.floor(Math.random() * 1000);

    const [token, setToken] = useState('');

    useEffect(() => {
        (async () => {
            try {
                const resp = await fetch(`/api/live/token?room=${room}&username=${user}`);
                const data = await resp.json();
                setToken(data.token);
            } catch (e) {
                console.error(e);
            }
        })();
    }, [room, user]);

    if (!token) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
                <Loader2 size={32} className="animate-spin text-primary mb-4" />
                <p>Loading Live Stream...</p>
            </div>
        );
    }

    return (
        <LiveKitRoom
            video={true}
            audio={true}
            token={token}
            serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
            data-lk-theme="default"
            style={{ height: '100dvh' }}
        >
            <VideoConference />
            <CustomControls />
        </LiveKitRoom>
    );
}

function CustomControls() {
    const { send } = useChat();
    const [msg, setMsg] = useState('');

    const handleSend = async () => {
        if (!msg.trim()) return;
        await send(msg);
        setMsg('');
    };

    return (
        <div className="absolute bottom-20 left-4 right-4 z-50 flex gap-2">
            <input
                value={msg}
                onChange={e => setMsg(e.target.value)}
                className="flex-1 bg-black/50 text-white rounded-full px-4 py-2 border border-white/20"
                placeholder="Say something..."
            />
            <button onClick={handleSend} className="p-2 bg-primary rounded-full">
                <Send size={20} className="text-white" />
            </button>
        </div>
    );
}
