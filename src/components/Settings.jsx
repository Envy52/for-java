import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Shield } from 'lucide-react';

const Toggle = ({ enabled, onClick }) => (
    <motion.div
        className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer ${enabled ? 'bg-blue-500 justify-end' : 'bg-gray-400 dark:bg-gray-500 justify-start'}`}
        onClick={onClick}
    >
        <motion.div
            layout
            transition={{ type: 'spring', stiffness: 700, damping: 30 }}
            className="w-6 h-6 bg-white rounded-full"
        />
    </motion.div>
);

const SettingsItem = ({ icon, label, children, theme }) => {
    const cardClass = theme === 'dark' ? 'bg-white/5 border border-transparent' : 'bg-white border border-slate-200/80 shadow-sm';
    return (
        <div className={`flex justify-between items-center p-4 rounded-2xl ${cardClass}`}>
            <div className="flex items-center gap-3">
                {icon}
                <span className="font-semibold">{label}</span>
            </div>
            {children}
        </div>
    );
};

const Settings = ({ theme }) => {
    const [notifications, setNotifications] = useState(true);
    const [twoFactor, setTwoFactor] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h1 className="text-4xl font-bold mb-8">Settings</h1>
            <div className="space-y-4 max-w-2xl mx-auto">
                <SettingsItem icon={<Bell size={20} />} label="Email Notifications" theme={theme}>
                    <Toggle enabled={notifications} onClick={() => setNotifications(!notifications)} />
                </SettingsItem>
                <SettingsItem icon={<Shield size={20} />} label="Two-Factor Authentication" theme={theme}>
                    <Toggle enabled={twoFactor} onClick={() => setTwoFactor(!twoFactor)} />
                </SettingsItem>
            </div>
        </motion.div>
    );
};

export default Settings;