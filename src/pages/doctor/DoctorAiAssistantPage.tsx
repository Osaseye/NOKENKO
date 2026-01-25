import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const DoctorAiAssistantPage = () => {
    const navigate = useNavigate();
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hello Dr. Okafor. I can assist you with clinical decision support, record summarization, or checking interaction risks.",
            isContext: false
        },
        {
            role: 'assistant',
            content: "What can I look up for you right now?",
            isContext: false
        }
    ]);

    const suggestedQueries = [
        "Summarize patient history for GD-992",
        "Drug interactions for Warfarin",
        "Recent vitals trends for Patient #441"
    ];

    const [inputText, setInputText] = useState('');

    const adjustTextareaHeight = () => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto'; // Reset height to calculate scrollHeight
            textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`; // Cap at 128px
        }
    };

    useEffect(() => {
        adjustTextareaHeight();
    }, [inputText]);

    const handleSendMessage = () => {
        if (!inputText.trim()) return;
        
        // Add user message
        const newMessages = [...messages, { role: 'user', content: inputText, isContext: false }];
        setMessages(newMessages);
        setInputText('');

        // Simulate AI response (mock)
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: "I'm processing that clinical query. In a live environment, I would cross-reference the patient's digital twin data with current clinical guidelines.",
                isContext: false
            }]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full bg-slate-50 relative pb-20 md:pb-0">
            {/* Header */}
            <header className="px-6 py-4 bg-white border-b border-slate-200 flex justify-between items-center sticky top-0 z-10">
                <div>
                   <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <span className="material-symbols-outlined text-purple-600">smart_toy</span>
                        Clinical Assistant
                   </h1>
                   <p className="text-xs text-slate-500">AI-Powered Decision Support</p>
                </div>
            </header>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`
                            max-w-[85%] md:max-w-[70%] rounded-2xl p-4 text-sm md:text-base shadow-sm
                            ${msg.role === 'user' 
                                ? 'bg-primary text-white rounded-br-none' 
                                : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                            }
                        `}>
                            {msg.content}
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6 bg-white border-t border-slate-200 sticky bottom-0 z-20 md:static">
                {messages.length < 3 && (
                    <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar mb-2">
                        {suggestedQueries.map((q, i) => (
                            <button 
                                key={i}
                                onClick={() => setInputText(q)}
                                className="whitespace-nowrap px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-primary transition-colors"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                )}

                <div className="relative flex items-end gap-2 bg-slate-50 p-2 rounded-3xl border border-slate-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors">
                        <span className="material-symbols-outlined">add_circle</span>
                    </button>
                    <textarea
                        ref={textareaRef}
                        rows={1}
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage();
                            }
                        }}
                        className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 placeholder:text-slate-400 resize-none py-3 max-h-32 text-sm md:text-base"
                        placeholder="Ask about a patient or condition..."
                    />
                    <button 
                        onClick={handleSendMessage}
                        disabled={!inputText.trim()}
                        className="p-2 bg-primary text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                    >
                        <span className="material-symbols-outlined text-[20px]">send</span>
                    </button>
                </div>
                <p className="text-center text-[10px] text-slate-400 mt-2">
                    AI responses should be verified. Clinical judgment required.
                </p>
            </div>
        </div>
    );
};
