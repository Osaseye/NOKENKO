import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const AiAssistantPage = () => {
    const navigate = useNavigate();
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hello! I'm your Nokenko Health Assistant. I can help you understand your recent lab results, explain medical terms in your records, or summarize your visit history.",
            isContext: false
        },
        {
            role: 'assistant',
            content: "How can I support you today?",
            isContext: false
        }
    ]);

    const suggestedQueries = [
        "Explain my last blood test",
        'What is "Hypertension"?',
        "Summarize my vaccination history"
    ];

    const [inputText, setInputText] = useState('');

    const adjustTextareaHeight = () => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto'; // Reset height to calculate scrollHeight
            textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`; // Cap at 128px (approx 5-6 lines)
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
            if (inputText.toLowerCase().includes('hba1c')) {
                setMessages(prev => [
                    ...prev,
                    {
                        role: 'assistant',
                        content: `**HbA1c** (Hemoglobin A1c) is a common blood test that measures your average blood sugar levels over the past 3 months.
                        \n• Think of it as a "long-term memory" of your sugar levels, unlike a daily finger-prick test which is just a snapshot.
                        \n• It helps doctors understand if you are at risk for diabetes or how well you are managing it.
                        `,
                        isContext: false,
                        contextData: {
                            source: "Lagos General Hospital (Oct 12)",
                            value: "5.7%",
                            analysis: "This is generally considered within the normal range, but very close to the pre-diabetes range."
                        }
                    }
                ]);
            } else {
                 setMessages(prev => [
                    ...prev,
                     {
                        role: 'assistant',
                        content: "I'm processing your request using your unified health record. (This is a demo response).",
                        isContext: false
                    }
                 ]);
            }
        }, 1000);
    };

    return (
        <div className="flex-1 w-full bg-slate-50 text-slate-900 font-display flex flex-col h-[calc(100vh-theme(spacing.20))]">
            
            <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:px-6 lg:px-8 flex flex-col h-full">
                {/* Disclaimer */}
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mb-6 flex items-start gap-3 shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-blue-500 mt-0.5">info</span>
                    <div>
                        <h3 className="font-semibold text-blue-800 text-sm">Important Medical Disclaimer</h3>
                        <p className="text-blue-700 text-sm mt-1">
                            This AI assistant helps explain your medical records but <strong>does not provide medical diagnoses or treatment plans.</strong> Always consult with a qualified healthcare professional for medical advice.
                        </p>
                    </div>
                </div>

                {/* Chat Container */}
                <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 backdrop-blur-sm">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                <span className="material-symbols-outlined text-green-500">auto_awesome</span>
                                AI Health Assistant
                            </h2>
                            <p className="text-xs text-slate-500">Powered by your Unified Health Record</p>
                        </div>
                        <button 
                            onClick={() => setMessages([messages[0], messages[1]])}
                            className="text-xs font-medium text-slate-500 hover:text-primary flex items-center gap-1 transition-colors"
                        >
                            <span className="material-symbols-outlined text-sm">restart_alt</span>
                            New Context
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                {/* Avatar */}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border 
                                    ${msg.role === 'user' 
                                        ? 'bg-slate-200 text-slate-500' 
                                        : 'bg-gradient-to-br from-blue-100 to-green-100 border-blue-200'
                                    }`}>
                                    {msg.role === 'user' ? (
                                        <span className="font-semibold text-sm">JD</span>
                                    ) : (
                                        <span className="material-symbols-outlined text-primary text-xl">smart_toy</span>
                                    )}
                                </div>

                                {/* Message Bubble */}
                                <div className={`max-w-[85%] space-y-2`}>
                                    <div className={`p-4 rounded-2xl shadow-sm border 
                                        ${msg.role === 'user' 
                                            ? 'bg-primary text-white rounded-tr-none border-transparent' 
                                            : 'bg-slate-50 text-slate-700 rounded-tl-none border-slate-100'
                                        }`}>
                                        <div className="text-sm leading-relaxed whitespace-pre-line">
                                            {msg.content}
                                        </div>
                                        
                                        {/* Context Box for AI messages */}
                                        {msg.role === 'assistant' && (msg as any).contextData && (
                                            <p className="text-sm border-t border-slate-200 mt-3 pt-3">
                                                <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                                                    <span className="material-symbols-outlined text-sm">source</span> Context from your record
                                                </span>
                                                Your report from <i>{(msg as any).contextData.source}</i> shows a value of <strong>{(msg as any).contextData.value}</strong>. {(msg as any).contextData.analysis}
                                            </p>
                                        )}
                                    </div>
                                    
                                    {/* Footer / Time */}
                                    {msg.role === 'user' && (
                                        <span className="text-[10px] text-slate-400 mt-1 block text-right">Just now</span>
                                    )}
                                    
                                    {/* Feedback for AI */}
                                    {msg.role === 'assistant' && idx === messages.length - 1 && (
                                        <div className="flex gap-2 items-center pl-1">
                                            <button className="text-xs text-slate-400 hover:text-primary flex items-center gap-1">
                                                <span className="material-symbols-outlined text-sm">thumb_up</span> Helpful
                                            </button>
                                            <button className="text-xs text-slate-400 hover:text-red-500 flex items-center gap-1">
                                                <span className="material-symbols-outlined text-sm">thumb_down</span> Not helpful
                                            </button>
                                        </div>
                                    )}

                                    {/* Initial Suggested Queries */}
                                    {msg.role === 'assistant' && idx === 1 && messages.length === 2 && (
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {suggestedQueries.map((q, i) => (
                                                <button 
                                                    key={i}
                                                    onClick={() => setInputText(q)}
                                                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:border-primary hover:text-primary transition-all shadow-sm"
                                                >
                                                    {q}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-slate-100">
                        <div className="relative flex items-end gap-2 bg-slate-50 rounded-xl border border-slate-200 p-2 focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all shadow-sm">
                            <button className="p-2 text-slate-400 hover:text-primary transition-colors h-10 w-10 flex items-center justify-center">
                                <span className="material-symbols-outlined">add_circle_outline</span>
                            </button>
                            <textarea 
                                ref={textareaRef}
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMessage();
                                    }
                                }}
                                className="w-full bg-transparent border-none focus:ring-0 py-2.5 px-2 text-slate-700 placeholder-slate-400 text-sm resize-none focus:outline-none" 
                                placeholder="Ask a question about your health records..." 
                                rows={1} 
                                style={{ minHeight: '44px', maxHeight: '128px' }}
                            ></textarea>
                            <button 
                                onClick={handleSendMessage}
                                className="p-2 bg-primary hover:bg-blue-600 text-white rounded-lg shadow-sm transition-colors flex items-center justify-center h-10 w-10 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed mb-[1px]"
                                disabled={!inputText.trim()}
                            >
                                <span className="material-symbols-outlined">send</span>
                            </button>
                        </div>
                        <p className="text-center text-[10px] text-slate-400 mt-2">
                            AI may make mistakes. Please verify important medical information.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
