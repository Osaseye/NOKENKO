import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/services/firebase';
import toast from 'react-hot-toast';

export const SupportPage = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();
    const [faqOpen, setFaqOpen] = useState<number | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [messageForm, setMessageForm] = useState({
        topic: 'Access Issues',
        message: ''
    });

    const toggleFaq = (index: number) => {
        setFaqOpen(faqOpen === index ? null : index);
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!messageForm.message.trim()) {
            toast.error('Please enter a message');
            return;
        }

        setSubmitting(true);
        try {
            await addDoc(collection(db, 'support_messages'), {
                userId: currentUser?.uid || 'anonymous',
                email: currentUser?.email || 'unknown',
                topic: messageForm.topic,
                message: messageForm.message,
                status: 'pending',
                createdAt: serverTimestamp()
            });
            
            toast.success('Message sent! We will contact you shortly.');
            setMessageForm(prev => ({ ...prev, message: '' }));
        } catch (error) {
            console.error('Error sending support message:', error);
            toast.error('Failed to send message. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="flex-1 w-full overflow-y-auto bg-slate-50 text-slate-900 font-display min-h-screen relative p-6 md:p-10">
            <div className="max-w-[1000px] mx-auto flex flex-col gap-8 pb-12">
                 {/* Breadcrumbs & Heading */}
                 <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-sm">
                        <button onClick={() => navigate('/dashboard')} className="text-slate-500 hover:text-primary transition-colors">Home</button>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-900 font-medium">Help & Support</span>
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Help Center Settings</h1>
                        <p className="text-slate-500 mt-2">Find answers to common questions or reach out to our support team.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* FAQ Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                                    <button 
                                        className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                                        onClick={() => toggleFaq(index)}
                                    >
                                        {faq.question}
                                        <span className={`material-symbols-outlined text-slate-400 transition-transform ${faqOpen === index ? 'rotate-180' : ''}`}>
                                            expand_more
                                        </span>
                                    </button>
                                    {faqOpen === index && (
                                        <div className="px-5 pb-5 text-slate-600 border-t border-slate-100 pt-3 text-sm leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact Form Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sticky top-6">
                            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">support_agent</span>
                                Contact Support
                            </h2>
                            <p className="text-sm text-slate-500 mb-6">Can't find what you're looking for? Send us a message and we'll get back to you within 24 hours.</p>
                            
                            <form className="space-y-4" onSubmit={handleSendMessage}>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Topic</label>
                                    <select 
                                        value={messageForm.topic}
                                        onChange={(e) => setMessageForm({...messageForm, topic: e.target.value})}
                                        className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                                    >
                                        <option>Access Issues</option>
                                        <option>Data Correction</option>
                                        <option>Account Security</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Message</label>
                                    <textarea 
                                        value={messageForm.message}
                                        onChange={(e) => setMessageForm({...messageForm, message: e.target.value})}
                                        className="w-full h-32 p-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none"
                                        placeholder="Describe your issue..."
                                        required
                                    ></textarea>
                                </div>
                                <button 
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full h-10 rounded-lg bg-primary text-white font-medium hover:bg-blue-700 transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {submitting ? (
                                        <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
                                    ) : (
                                        <span className="material-symbols-outlined text-[18px]">send</span>
                                    )}
                                    {submitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                            
                            <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-3">
                                <span className="material-symbols-outlined text-slate-400">mail</span>
                                <div>
                                    <p className="text-xs font-semibold text-slate-900">Email us directly</p>
                                    <a href="mailto:support@nokenko.health" className="text-sm text-primary hover:underline">support@nokenko.health</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const faqs = [
    {
        question: "How do I grant access to a new doctor?",
        answer: "Go to the Settings & Privacy page and navigate to the 'Data Access Permissions' section. Click on 'Grant Access to New Provider' to search for your doctor or hospital and authorize them."
    },
    {
        question: "Is my health data secure?",
        answer: "Yes. Nokenko uses enterprise-grade encryption for all data at rest and in transit. Our audit trail provides an immutable record of everyone who has accessed your information."
    },
    {
        question: "How can I update my personal information?",
        answer: "You can update basic profile details in the Settings page under 'Profile Identity'. For medical record corrections, please contact the healthcare provider who created the record."
    },
    {
        question: "What happens if I lose my device?",
        answer: "You should immediately log in from a secure device, go to Settings > Active Sessions, and click 'Log out of all other devices'. We also recommend changing your password immediately."
    },
    {
        question: "Can I export my medical history?",
        answer: "Absolutely. In the Settings page, use the 'Export All My Data' button in the top right corner to download a comprehensive PDF or CSV of your health records."
    }
];