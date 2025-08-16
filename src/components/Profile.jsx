import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, BarChart, Heart } from 'lucide-react';

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
};

const Profile = ({ theme }) => {
    const cardClass = theme === 'dark' ? 'bg-white/5 border border-transparent' : 'bg-white border border-slate-200/80 shadow-sm';
    const textColor = theme === 'dark' ? 'text-white/70' : 'text-slate-600';
    const subTextColor = theme === 'dark' ? 'text-white/60' : 'text-slate-500';

    return (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl font-bold mb-8">Profile</h1>
            <div className={`${cardClass} p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8`}>
                <motion.div whileHover={{ scale: 1.05 }}>
                    <img src={`https://i.pravatar.cc/150?u=a042581f4e29026704d`} alt="User Avatar" className="w-32 h-32 rounded-full border-4 border-blue-500/50" />
                </motion.div>
                <div className="text-center md:text-left">
                    <h2 className="text-3xl font-bold">John Doe</h2>
                    <p className={`${subTextColor} flex items-center justify-center md:justify-start gap-2 mt-2`}>
                        <Mail size={18} /> johndoe@fitness.app
                    </p>
                </div>
            </div>

            <motion.div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }} initial="hidden" animate="visible">
                <motion.div variants={itemVariants} className={`${cardClass} p-6 rounded-2xl`}>
                    <h3 className="text-xl font-semibold flex items-center gap-2"><User size={20} /> About</h3>
                    <p className={`${textColor} mt-2`}>Weight: 85 kg</p>
                    <p className={`${textColor} mt-1`}>Height: 188 cm</p>
                </motion.div>
                <motion.div variants={itemVariants} className={`${cardClass} p-6 rounded-2xl`}>
                    <h3 className="text-xl font-semibold flex items-center gap-2"><BarChart size={20} /> Statistics</h3>
                    <p className={`${textColor} mt-2`}>Workouts this month: 15</p>
                    <p className={`${textColor} mt-1`}>Total hours trained: 22.5</p>
                </motion.div>
                <motion.div variants={itemVariants} className={`${cardClass} p-6 rounded-2xl`}>
                    <h3 className="text-xl font-semibold flex items-center gap-2"><Heart size={20} /> Health</h3>
                    <p className={`${textColor} mt-2`}>Resting Heart Rate: 60 bpm</p>
                    <p className={`${textColor} mt-1`}>VO2 Max: 45</p>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default Profile;