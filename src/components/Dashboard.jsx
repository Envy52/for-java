import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Target, TrendingUp } from 'lucide-react';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } } };

const StatCard = ({ icon, title, value, color, cardClass, theme }) => (
    <motion.div variants={itemVariants} className={`${cardClass} p-6 rounded-2xl flex items-center space-x-4`}>
        <div className={`p-3 rounded-full ${color}`}>{icon}</div>
        <div>
            <p className={theme === 'dark' ? 'text-white/60' : 'text-slate-600'}>{title}</p>
            <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{value}</h3>
        </div>
    </motion.div>
);

const Dashboard = ({ theme }) => {
    const cardClass = theme === 'dark' ? 'bg-white/5 border border-transparent' : 'bg-white border border-slate-200/80 shadow-sm';
    const placeholderClass = theme === 'dark' ? 'bg-white/5' : 'bg-slate-100';
    const textColor = theme === 'dark' ? 'text-white' : 'text-slate-900';
    const secondaryTextColor = theme === 'dark' ? 'text-white/60' : 'text-slate-600';
    const itemTextColor = theme === 'dark' ? 'text-white/90' : 'text-slate-800';

    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
            <h1 className={`text-4xl font-bold mb-8 ${textColor}`}>Dashboard</h1>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard icon={<Activity size={24} />} title="Active Calories" value="1,200" color="bg-red-500/30" cardClass={cardClass} theme={theme} />
                <StatCard icon={<Target size={24} />} title="Steps" value="10,543" color="bg-blue-500/30" cardClass={cardClass} theme={theme} />
                <StatCard icon={<TrendingUp size={24} />} title="Workout Streak" value="12 Days" color="bg-green-500/30" cardClass={cardClass} theme={theme} />
            </motion.div>

            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div variants={itemVariants} className={`${cardClass} p-6 rounded-2xl`}>
                    <h2 className={`text-xl font-semibold mb-4 ${textColor}`}>Weekly Progress</h2>
                    <div className={`${placeholderClass} h-64 rounded-lg flex items-center justify-center`}>
                        <p className={theme === 'dark' ? 'text-white/40' : 'text-slate-500'}>Chart Placeholder</p>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className={`${cardClass} p-6 rounded-2xl`}>
                    <h2 className={`text-xl font-semibold mb-4 ${textColor}`}>Recent Workouts</h2>
                    <ul className="space-y-4">
                        <li className={`flex justify-between items-center p-3 ${placeholderClass} rounded-lg`}>
                            <span className={`font-medium ${itemTextColor}`}>Full Body Strength</span>
                            <span className={secondaryTextColor}>Yesterday</span>
                        </li>
                        <li className={`flex justify-between items-center p-3 ${placeholderClass} rounded-lg`}>
                            <span className={`font-medium ${itemTextColor}`}>Morning Run</span>
                            <span className={secondaryTextColor}>2 days ago</span>
                        </li>
                    </ul>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default Dashboard;