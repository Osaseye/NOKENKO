import { useState, useEffect, useRef } from 'react';

export const AiDemoSection = () => {
    const [messages, setMessages] = useState<Array<{id: number, type: 'user' | 'ai', content: any}>>([]);
    const [isTyping, setIsTyping] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const fullConversation = [
        {
            id: 1, 
            type: 'ai', 
            delay: 1000,
            content: "Hello! I've analyzed your latest lab results. Would you like a simple explanation of your blood test?" 
        },
        { 
            id: 2, 
            type: 'user', 
            delay: 3500,
            content: "Yes, what does \"Elevated LDL\" mean for me?" 
        },
        { 
            id: 3, 
            type: 'ai', 
            delay: 5500,
            content: (
                <>
                   <span className="font-semibold block mb-1 text-secondary">Simplified Explanation:</span>
                   LDL is often called "bad cholesterol." Elevated levels mean there's more cholesterol in your blood than your body needs, which can slowly build up in arteries.
                </>
            )
        },
        {
            id: 4,
            type: 'ai',
            delay: 9000,
            content: "Based on your record, diet changes are recommended. Would you like a list of local Nigerian foods that help lower LDL?"
        }
    ];

    useEffect(() => {
        let timeouts: ReturnType<typeof setTimeout>[] = [];
        
        // Reset animation sequence
        const runAnimation = () => {
            setMessages([]);
            
            fullConversation.forEach((msg) => {
                const timeout = setTimeout(() => {
                    setIsTyping(true);
                    
                    // Simulate typing delay specifically for AI
                    setTimeout(() => {
                        setIsTyping(false);
                        setMessages((prev) => [...prev, { id: msg.id, type: msg.type as 'user' | 'ai', content: msg.content }]);
                    }, msg.type === 'ai' ? 800 : 0);
                    
                }, msg.delay);
                timeouts.push(timeout);
            });
        };

        runAnimation();

        // Optional: Loop the animation every 20 seconds
        const loopInterval = setInterval(runAnimation, 20000);

        return () => {
            timeouts.forEach(clearTimeout);
            clearInterval(loopInterval);
        };
    }, []);

    // Auto-scroll to bottom whenever messages change
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    return (
      <section id="ai-demo" className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Interactive Chat Demo */}
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-gradient-to-r from-secondary to-primary rounded-[2.5rem] blur-lg opacity-30 animate-pulse"></div>
              <div className="relative bg-gray-50 rounded-3xl border border-gray-200 shadow-2xl overflow-hidden max-w-md mx-auto">
                <div className="bg-white p-4 border-b border-gray-100 flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white">
                      <span className="material-symbols-outlined text-xl">smart_toy</span>
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Nokenko Medical AI</h4>
                    <p className="text-xs text-gray-500">Always online • Private</p>
                  </div>
                </div>
                
                <div 
                  ref={chatContainerRef}
                  className="p-4 space-y-4 h-[400px] overflow-hidden bg-gray-50/50 flex flex-col"
                >
                  
                  {messages.map((msg) => (
                      <div key={msg.id} className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''} animate-slide-up`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.type === 'user' ? 'bg-gray-200' : 'bg-primary/10'}`}>
                          <span className={`material-symbols-outlined text-sm ${msg.type === 'user' ? 'text-gray-500' : 'text-primary'}`}>
                              {msg.type === 'user' ? 'person' : 'smart_toy'}
                          </span>
                        </div>
                        <div className={`p-3 rounded-2xl shadow-sm max-w-[85%] ${
                            msg.type === 'user' 
                                ? 'bg-primary text-white rounded-tr-none' 
                                : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                        }`}>
                          <div className="text-sm">{msg.content}</div>
                        </div>
                      </div>
                  ))}

                  {isTyping && (
                      <div className="flex gap-3 animate-pulse">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="material-symbols-outlined text-primary text-sm">smart_toy</span>
                        </div>
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                          <div className="flex gap-1">
                              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></span>
                              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-75"></span>
                              <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce delay-150"></span>
                          </div>
                        </div>
                      </div>
                  )}
                  
                </div>
  
                <div className="p-3 bg-white border-t border-gray-100">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Ask about your health..." 
                      className="w-full pl-4 pr-10 py-2 rounded-full border border-gray-200 text-sm focus:ring-primary focus:border-primary outline-none"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-primary-700">
                      <span className="material-symbols-outlined">send</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Text Content */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-600 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                AI Powered
              </div>
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
                Understand Your Health <br />
                <span className="text-primary">Without the Jargon.</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Medical reports are confusing. Our Medical Explanation AI translates complex lab results, diagnoses, and prescriptions into plain language you can actually understand.
              </p>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">translate</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Instant Translation</h4>
                    <p className="text-sm text-gray-600">Turn "Hyperlipidemia" into "High Cholesterol" instantly.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600">
                    <span className="material-symbols-outlined">restaurant</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Contextual Advice</h4>
                    <p className="text-sm text-gray-600">Get personalized lifestyle tips relevant to your local environment.</p>
                  </div>
                </li>
              </ul>
            </div>
  
          </div>
        </div>
      </section>
    );
  };
