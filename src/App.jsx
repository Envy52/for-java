import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AiAssistant from './components/AiAssistant';
import Calendar from './components/Calendar';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import Settings from './components/Settings';

const App = () => {
    const [activeSection, setActiveSection] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [theme, setTheme] = useState('dark');

    const renderSection = () => {
        const components = {
            dashboard: <Dashboard theme={theme} />,
            'ai-assistant': <AiAssistant theme={theme} />,
            calendar: <Calendar theme={theme} />,
            profile: <Profile theme={theme} />,
            notifications: <Notifications theme={theme} />,
            settings: <Settings theme={theme} />,
        };
        return components[activeSection] || <Dashboard theme={theme} />;
    };

    const themeClasses = theme === 'dark'
        ? 'bg-[#0a0a0a] text-white'
        : 'bg-slate-50 text-slate-900';

    return (
        <div className={`relative min-h-screen font-sans overflow-hidden transition-colors duration-500 ${themeClasses}`}>
            {theme === 'dark' && (
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute -top-[20rem] -left-[20rem] w-[50rem] h-[50rem] bg-radial-gradient from-[#ff00c8] to-transparent to-70% opacity-20"></div>
                    <div className="absolute -bottom-[20rem] -right-[20rem] w-[50rem] h-[50rem] bg-radial-gradient from-[#0077ff] to-transparent to-70% opacity-20"></div>
                </div>
            )}

            <div className="relative z-10 flex">
                <Sidebar
                    activeSection={activeSection}
                    setActiveSection={setActiveSection}
                    isOpen={isSidebarOpen}
                    setIsOpen={setIsSidebarOpen}
                    theme={theme}
                    setTheme={setTheme}
                />
                <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-0 md:ml-64' : 'ml-0 md:ml-20'}`}>
                    <div className="p-4 md:p-8">
                        {renderSection()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;