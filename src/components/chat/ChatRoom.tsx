'use client';

import { useState } from 'react';
import { Send, Mic, MoreVertical, Phone, Video } from 'lucide-react';

const MOCK_MESSAGES = [
    { id: 1, text: "Mambo vipi jirani?", sender: "other", time: "10:00" },
    { id: 2, text: "Poa kabisa, habari ya kwako?", sender: "me", time: "10:02" },
    { id: 3, text: "Leo niko free, tunaweza kuonana?", sender: "other", time: "10:05" },
];

export default function ChatRoom() {
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [inputText, setInputText] = useState('');

    const handleSend = () => {
        if (!inputText.trim()) return;
        setMessages([...messages, { id: Date.now(), text: inputText, sender: "me", time: "Now" }]);
        setInputText('');
    };

    return (
        <div className="flex flex-col h-[calc(100vh-80px)] bg-black/95">
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-secondary border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                        <div className="w-full h-full bg-primary/20" />
                    </div>
                    <div>
                        <h3 className="font-bold text-white">Neema Jirani</h3>
                        <p className="text-xs text-primary">Online</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-white/70">
                    <Phone size={20} />
                    <Video size={20} />
                    <MoreVertical size={20} />
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] p-3 rounded-2xl ${msg.sender === 'me' ? 'bg-primary text-white rounded-tr-none' : 'bg-secondary text-gray-200 rounded-tl-none'}`}>
                            <p>{msg.text}</p>
                            <p className="text-[10px] opacity-70 text-right mt-1">{msg.time}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-secondary border-t border-white/5 flex items-center gap-3">
                <button className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
                    <Mic size={20} />
                </button>
                <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="flex-1 bg-black/50 text-white rounded-full px-4 py-2 border border-white/10 focus:border-primary outline-none"
                    placeholder="Andika ujumbe..."
                />
                <button
                    onClick={handleSend}
                    className="p-2 rounded-full bg-primary text-white shadow-lg shadow-primary/20 active:scale-95 transition-all"
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
}
