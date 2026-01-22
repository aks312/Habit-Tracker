import React, { createContext, useContext, useState, useEffect } from 'react';
import { format } from 'date-fns';

const HabitContext = createContext();

export const useHabits = () => {
    const context = useContext(HabitContext);
    if (!context) {
        throw new Error('useHabits must be used within a HabitProvider');
    }
    return context;
};

const STORAGE_KEY_HABITS = 'habit-tracker-habits';
const STORAGE_KEY_LOGS = 'habit-tracker-logs';

export const HabitProvider = ({ children }) => {
    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY_HABITS);
        return saved ? JSON.parse(saved) : [];
    });

    const [logs, setLogs] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY_LOGS);
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_HABITS, JSON.stringify(habits));
    }, [habits]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
    }, [logs]);

    const addHabit = (habit) => {
        setHabits(prev => [...prev, { ...habit, id: crypto.randomUUID(), createdAt: new Date().toISOString() }]);
    };

    const deleteHabit = (id) => {
        setHabits(prev => prev.filter(h => h.id !== id));
        setLogs(prev => {
            const newLogs = { ...prev };
            delete newLogs[id];
            return newLogs;
        });
    };

    const toggleHabit = (habitId, date) => {
        // date should be YYYY-MM-DD
        setLogs(prev => {
            const habitLogs = prev[habitId] || {};
            const currentValue = habitLogs[date];

            // If it's a boolean habit, we toggle. If it's value-based, this might need different logic, 
            // but provided 'toggle' implies boolean. We'll handle 'logValue' separately or logic check here.
            // For now, assuming boolean or simple toggle for completion.

            const newHabitLogs = { ...habitLogs };

            if (currentValue) {
                delete newHabitLogs[date];
            } else {
                newHabitLogs[date] = 1; // Mark as done (1)
            }

            return {
                ...prev,
                [habitId]: newHabitLogs
            };
        });
    };

    const logHabitValue = (habitId, date, value) => {
        setLogs(prev => ({
            ...prev,
            [habitId]: {
                ...(prev[habitId] || {}),
                [date]: value
            }
        }));
    };

    const getHabitLogs = (habitId) => logs[habitId] || {};

    return (
        <HabitContext.Provider value={{ habits, logs, addHabit, deleteHabit, toggleHabit, logHabitValue, getHabitLogs }}>
            {children}
        </HabitContext.Provider>
    );
};
