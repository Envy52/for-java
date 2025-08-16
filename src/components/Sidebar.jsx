import React from 'react';
import { motion } from 'framer-motion';
import {
    LayoutGrid, Bot, Calendar, User, Bell, Settings,
    ChevronLeft, ChevronRight, Sun, Moon
} from 'lucide-react';

const navItems = [
    { name: 'dashboard', icon: LayoutGrid, label: 'Dashboard' },
    { name: 'ai-assistant', icon: Bot, label: 'AI Assistant' },
    { name: 'calendar', icon: Calendar, label: 'Calendar' },
];

const bottomNavItems = [
    { name: 'profile', icon: User, label: 'Profile' },
    { name: 'notifications', icon: Bell, label: 'Notifications' },
    { name: 'settings', icon: Settings, label: 'Settings' },
];

const Sidebar = ({ activeSection, setActiveSection, isOpen, setIsOpen, theme, setTheme }) => {
    const NavItem = ({ item }) => {
        const activeClass = theme === 'dark' ? 'bg-white/10' : 'bg-black/10';
        const hoverClass = theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5';

        return (
            <li className="relative group" onClick={() => setActiveSection(item.name)}>
                <div className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${activeSection === item.name ? activeClass : hoverClass} ${!isOpen && 'justify-center'}`}>
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    <span className={`overflow-hidden transition-all duration-200 ${isOpen ? 'w-40 ml-4' : 'w-0'}`}>{item.label}</span>
                </div>
                {!isOpen && (
                    <div className="absolute top-1/2 -translate-y-1/2 left-full rounded-md px-2 py-1 ml-6 bg-indigo-100 text-indigo-800 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
                        {item.label}
                    </div>
                )}
            </li>
        );
    };

    const sidebarBg = theme === 'dark' ? 'bg-black/30 backdrop-blur-lg' : 'bg-slate-100/90 border-r border-slate-200';
    const h1Color = theme === 'dark' ? 'text-white' : 'text-slate-900';
    const buttonHover = theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10';
    const borderColor = theme === 'dark' ? 'border-white/10' : 'border-black/10';

    return (
        <motion.div
            animate={{ width: isOpen ? '16rem' : '5rem' }}
            className={`fixed top-0 left-0 h-full z-20 flex flex-col ${sidebarBg} transition-colors duration-300`}
        >
            <div className={`flex items-center p-4 border-b ${borderColor} ${isOpen ? 'justify-between' : 'justify-center'}`}>
                {isOpen && <motion.h1 initial={{opacity: 0}} animate={{opacity: 1}} className={`text-xl font-bold ${h1Color}`}>FitnessApp</motion.h1>}
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} className={`p-2 rounded-full ${buttonHover}`}>
                    {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </motion.button>
            </div>

            <nav className="flex-1 px-2 py-4">
                <ul>{navItems.map(item => <NavItem key={item.name} item={item} />)}</ul>
            </nav>

            <div className={`px-2 py-4 border-t ${borderColor}`}>
                <ul>{bottomNavItems.map(item => <NavItem key={item.name} item={item} />)}</ul>

                <div className="relative group mt-2">
                    <div onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${buttonHover} ${!isOpen && 'justify-center'}`}>
                        <motion.div key={theme} initial={{y: -20, opacity: 0}} animate={{y: 0, opacity: 1}} exit={{y: 20, opacity: 0}} transition={{duration: 0.2}}>
                            {theme === 'dark' ? <Sun className="w-5 h-5 flex-shrink-0" /> : <Moon className="w-5 h-5 flex-shrink-0" />}
                        </motion.div>
                        {isOpen && (
                            <span className={`overflow-hidden transition-all duration-200 w-40 ml-4`}>
                        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </span>
                        )}
                    </div>
                    {!isOpen && (
                        <div className="absolute top-1/2 -translate-y-1/2 left-full rounded-md px-2 py-1 ml-6 bg-indigo-100 text-indigo-800 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
                            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Sidebar;