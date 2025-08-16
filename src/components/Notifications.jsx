import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, CheckCircle } from 'lucide-react';

const notifications = [
    { icon: <Award className="text-yellow-400" />, text: 'New achievement unlocked: "Morning Runner"!', time: '2 hours ago' },
    { icon: <Zap className="text-blue-400" />, text: 'Your AI workout plan for tomorrow is ready.', time: '8 hours ago' },
    { icon: <CheckCircle className="text-green-400" />, text: 'You completed your weekly goal!', time: '1 day ago' },
];

const Notifications = ({ theme }) => {
    const cardClass = theme === 'dark' ? 'bg-white/5 border border-transparent' : 'bg-white border border-slate-200/80 shadow-sm';
    const timeColor = theme === 'dark' ? 'text-white/50' : 'text-slate-400';
    const dismissColor = theme === 'dark' ? 'text-white/50 hover:text-white' : 'text-slate-400 hover:text-slate-600';

    return(
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl font-bold mb-8">Notifications</h1>
            <div className="space-y-4">
                {notifications.map((notif, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, type: 'spring', stiffness: 100 }}
                        className={`${cardClass} p-4 rounded-lg flex items-center gap-4`}
                    >
                        {notif.icon}
                        <div className="flex-1">
                            <p>{notif.text}</p>
                            <p className={`text-xs ${timeColor}`}>{notif.time}</p>
                        </div>
                        <button className={`text-xs transition-colors ${dismissColor}`}>Dismiss</button>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default Notifications;