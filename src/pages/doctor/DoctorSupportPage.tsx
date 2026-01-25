import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const faqs = [
    {
        question: "How do I add a new patient record?",
        answer: "To add a new record, navigate to the Patients tab, select the patient, and click 'New Consultation' or use the Quick Add button on your dashboard."
    },
    {
        question: "How do I scan a patient's digital twin QR code?",
        answer: "Go to the 'My Patients' page and click on 'Scan Digital Twin QR'. Ensure you have camera permissions enabled on your device."
    },
    {
        question: "Is the data I enter secure?",
        answer: "Yes, Nokenko uses end-to-end encryption compliant with NDPR and HIPAA standards. All actions are also logged in the Audit Trail for accountability."
    },
    {
        question: "Can I edit a record after it's been finalized?",
        answer: "Clinical records are immutable once finalized to ensure data integrity. You can add an addendum to a record if new information comes to light."
    }
];

export const DoctorSupportPage = () => {
    const navigate = useNavigate();
    const [faqOpen, setFaqOpen] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setFaqOpen(faqOpen === index ? null : index);
    };

    return (
        <div className="flex-1 w-full overflow-y-auto bg-slate-50 text-slate-900 font-display min-h-screen relative p-4 md:p-6 pb-24 md:pb-6">
            <div className="max-w-[1000px] mx-auto flex flex-col gap-6 pb-12">
                 {/* Heading */}
                 <div className="flex flex-col gap-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Provider Support</h1>
                    <p className="text-slate-500">Technical assistance and guides for healthcare professionals.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                    {/* FAQ Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-lg md:text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                                    <button 
                                        className="w-full flex items-center justify-between p-4 md:p-5 text-left font-semibold text-slate-800 hover:bg-slate-50 transition-colors text-sm md:text-base"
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

                    {/* Contact Section */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h3 className="font-bold text-slate-900 mb-4">Contact Support</h3>
                            <div className="space-y-4">
                                <a href="mailto:doctors@nokenko.com" className="flex items-center gap-3 text-slate-600 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined bg-blue-50 p-2 rounded-lg text-primary">mail</span>
                                    <span className="text-sm font-medium">doctors@nokenko.com</span>
                                </a>
                                <a href="tel:+234800NOKENKO" className="flex items-center gap-3 text-slate-600 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined bg-green-50 p-2 rounded-lg text-green-600">call</span>
                                    <span className="text-sm font-medium">0800-NOKENKO</span>
                                </a>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-primary to-blue-800 p-6 rounded-xl shadow-lg text-white">
                            <h3 className="font-bold text-lg mb-2">Priority Support</h3>
                            <p className="text-blue-100 text-sm mb-4">Pro accounts get 24/7 dedicated technical support.</p>
                            <button className="bg-white text-primary px-4 py-2 rounded-lg text-sm font-bold w-full hover:bg-blue-50 transition-colors">
                                Chat with Agent
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
