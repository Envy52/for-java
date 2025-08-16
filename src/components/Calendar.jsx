import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const WorkoutModal = ({ isOpen, onClose, onSave, date, text, setText, theme }) => {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSave();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50"
                    onMouseDown={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 50 }}
                        className={`rounded-2xl p-6 w-full max-w-md ${theme === 'dark' ? 'bg-[#1a1a1a] text-white' : 'bg-white text-slate-900'}`}
                        onMouseDown={e => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Workout for {date} August</h2>
                            <button onClick={onClose} className={`p-1 rounded-full ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}>
                                <X size={20} />
                            </button>
                        </div>
                        <textarea
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="What are we training today? e.g., Chest & Triceps"
                            className={`w-full h-32 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-black/20 text-white' : 'bg-slate-100 text-slate-900 border border-slate-300'}`}
                        />
                        <button
                            onClick={onSave}
                            className="w-full mt-4 bg-blue-500 text-white font-bold py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            Save Workout
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const Calendar = ({ theme }) => {
    const [workouts, setWorkouts] = useState({ 12: 'Leg Day' });
    const [selectedDate, setSelectedDate] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [workoutText, setWorkoutText] = useState('');

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const dates = Array.from({ length: 31 }, (_, i) => i + 1);

    const handleDateClick = (date) => {
        setSelectedDate(date);
        setWorkoutText(workouts[date] || '');
        setIsModalOpen(true);
    };

    const handleSaveWorkout = () => {
        if (!workoutText.trim()) {
            const newWorkouts = { ...workouts };
            delete newWorkouts[selectedDate];
            setWorkouts(newWorkouts);
        } else {
            setWorkouts(prev => ({ ...prev, [selectedDate]: workoutText }));
        }
        setIsModalOpen(false);
    };

    const closeModal = () => setIsModalOpen(false);

    const calendarBg = theme === 'dark' ? 'bg-white/5 border border-transparent' : 'bg-white border border-slate-200/80 shadow-sm';
    const dotColor = theme === 'dark' ? 'bg-white' : 'bg-slate-800';
    const dayHeaderColor = theme === 'dark' ? 'text-white/60' : 'text-slate-500';
    const hoverClass = 'hover:bg-rose-900/20';

    return (
        <>
            <WorkoutModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSave={handleSaveWorkout}
                date={selectedDate}
                text={workoutText}
                setText={setWorkoutText}
                theme={theme}
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
            >
                <h1 className="text-4xl font-bold mb-8">Calendar</h1>
                <div className={`${calendarBg} p-6 rounded-2xl`}>
                    <div className="flex justify-between items-center mb-6">
                        <motion.button whileTap={{scale: 0.9}} className="p-2 rounded-full hover:bg-black/10"><ChevronLeft /></motion.button>
                        <h2 className="text-xl font-semibold">August 2025</h2>
                        <motion.button whileTap={{scale: 0.9}} className="p-2 rounded-full hover:bg-black/10"><ChevronRight /></motion.button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {days.map(day => <div key={day} className={`font-semibold text-xs ${dayHeaderColor}`}>{day}</div>)}
                        {Array.from({ length: 4 }).map((_, index) => <div key={`empty-${index}`}></div>)}
                        {dates.map(date => {
                            const hasWorkout = workouts[date];
                            const dayClass = hasWorkout ? 'bg-rose-900/80 text-white font-bold' : hoverClass;

                            return (
                                <motion.div
                                    key={date}
                                    whileHover={{ scale: 1.1 }}
                                    onClick={() => handleDateClick(date)}
                                    className={`p-1 rounded-full cursor-pointer relative aspect-square flex items-center justify-center transition-colors text-xs ${dayClass}`}
                                >
                                    {date}
                                    {hasWorkout && <div className={`absolute bottom-1 w-1 h-1 ${dotColor} rounded-full`}></div>}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default Calendar;