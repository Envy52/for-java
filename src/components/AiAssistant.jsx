import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const AiAssistant = ({ theme }) => {
    const cardClass = theme === 'dark' ? 'bg-white/5 border border-transparent' : 'bg-white border border-slate-200/80 shadow-sm';
    const inputClass = theme === 'dark'
        ? 'bg-black/20 border border-transparent focus:ring-blue-500 text-white placeholder:text-white/60'
        : 'bg-slate-100 border border-slate-300 focus:ring-blue-500 focus:border-blue-500 text-slate-900 placeholder:text-slate-500';
    const userBubbleClass = theme === 'dark' ? 'bg-white/10 text-white/90' : 'bg-slate-200 text-slate-800';
    const aiBubbleClass = theme === 'dark' ? 'bg-blue-500/30 text-white' : 'bg-blue-500/20 text-slate-900';
    const textColor = theme === 'dark' ? 'text-white' : 'text-slate-900';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col h-[calc(100vh-8rem)]"
        >
            <h1 className={`text-4xl font-bold mb-8 ${textColor}`}>AI Assistant</h1>
            <div className={`flex-1 ${cardClass} rounded-2xl p-6 flex flex-col`}>
                <div className="flex-1 space-y-4 overflow-y-auto pr-2">
                    {/* AI Message */}
                    <div className="flex justify-start">
                        <div className={`${aiBubbleClass} p-3 rounded-lg max-w-xs`}>
                            <p>Hello! How can I help you plan your workout today?</p>
                        </div>
                    </div>
                    {/* User Message */}
                    <div className="flex justify-end">
                        <div className={`${userBubbleClass} p-3 rounded-lg max-w-xs`}>
                            <p>I want to do a 30-minute cardio session.</p>
                        </div>
                    </div>
                </div>
                <div className="mt-6 flex items-center">
                    <input
                        type="text"
                        placeholder="Ask something..."
                        className={`flex-1 p-3 rounded-lg focus:outline-none focus:ring-2 ${inputClass}`}
                    />
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="ml-4 p-3 bg-blue-500 rounded-lg text-white"
                    >
                        <Send size={20} />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default AiAssistant;