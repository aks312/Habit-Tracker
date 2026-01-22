import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, getDate } from 'date-fns';
import { useHabits } from '../context/HabitContext';
import { Check } from 'lucide-react';

const HabitGrid = () => {
    const { habits, logs, toggleHabit, logHabitValue } = useHabits();
    const [editingCell, setEditingCell] = useState(null); // { habitId: string, date: string }

    const today = new Date();
    const currentMonthStart = startOfMonth(today);
    const currentMonthEnd = endOfMonth(today);
    const daysInMonth = eachDayOfInterval({ start: currentMonthStart, end: currentMonthEnd });

    const getDayLabel = (date) => format(date, 'EEEEE'); // 'T', 'W', etc.

    return (
        <div className="habit-grid" style={{
            backgroundColor: 'var(--card-bg)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
            overflowX: 'auto'
        }}>
            {/* Header Row */}
            <div style={{ display: 'grid', gridTemplateColumns: `200px repeat(${daysInMonth.length}, 32px)`, gap: '4px', marginBottom: '1rem', alignItems: 'center' }}>
                <div style={{ fontWeight: '600', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>HABITS</div>
                {daysInMonth.map(date => {
                    const isToday = isSameDay(date, today);
                    return (
                        <div key={date.toString()} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '4px'
                        }}>
                            <span style={{
                                fontSize: '0.7rem',
                                color: isToday ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                fontWeight: isToday ? 'bold' : 'normal'
                            }}>
                                {getDayLabel(date)}
                            </span>
                            <span style={{
                                fontSize: '0.75rem',
                                fontWeight: isToday ? 'bold' : 'normal',
                                color: isToday ? 'white' : 'var(--text-primary)',
                                backgroundColor: isToday ? 'var(--accent-primary)' : 'transparent',
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {getDate(date)}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Habit Rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {habits.map(habit => (
                    <div key={habit.id} style={{ display: 'grid', gridTemplateColumns: `200px repeat(${daysInMonth.length}, 32px)`, gap: '4px', alignItems: 'center' }}>
                        <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>{habit.name}</div>

                        {daysInMonth.map(date => {
                            const dateKey = format(date, 'yyyy-MM-dd');
                            const logValue = logs[habit.id]?.[dateKey];
                            const isCompleted = logValue !== undefined && logValue !== null;

                            const isEditing = editingCell?.habitId === habit.id && editingCell?.date === dateKey;

                            const handleSave = (val) => {
                                const numVal = parseFloat(val);
                                if (!isNaN(numVal)) {
                                    logHabitValue(habit.id, dateKey, numVal);
                                }
                                setEditingCell(null);
                            };

                            const handleKeyDown = (e) => {
                                if (e.key === 'Enter') {
                                    handleSave(e.target.value);
                                } else if (e.key === 'Escape') {
                                    setEditingCell(null);
                                }
                            };

                            if (isEditing) {
                                return (
                                    <input
                                        key={dateKey}
                                        autoFocus
                                        type="number"
                                        defaultValue={logValue || ''}
                                        onBlur={(e) => handleSave(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        style={{
                                            width: '32px',
                                            height: '32px',
                                            borderRadius: '6px',
                                            border: '1px solid var(--accent-primary)',
                                            textAlign: 'center',
                                            fontSize: '0.7rem',
                                            padding: 0,
                                            outline: 'none'
                                        }}
                                    />
                                );
                            }

                            return (
                                <button
                                    key={dateKey}
                                    onClick={() => {
                                        if (habit.type === 'value') {
                                            setEditingCell({ habitId: habit.id, date: dateKey });
                                        } else {
                                            toggleHabit(habit.id, dateKey);
                                        }
                                    }}
                                    style={{
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '6px',
                                        border: '1px solid',
                                        borderColor: isCompleted ? 'transparent' : 'var(--border-color)',
                                        backgroundColor: isCompleted ? (habit.color || 'var(--accent-purple)') : 'transparent',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: isCompleted ? 'white' : 'var(--text-secondary)',
                                        transition: 'all 0.2s',
                                        fontSize: '0.7rem',
                                        fontWeight: 'bold',
                                        opacity: isCompleted ? 1 : 0.7
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!isCompleted) e.currentTarget.style.backgroundColor = 'var(--accent-green-light)';
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isCompleted) e.currentTarget.style.backgroundColor = 'transparent';
                                    }}
                                >
                                    {habit.type === 'value' && isCompleted ? logValue : (isCompleted && <Check size={16} strokeWidth={3} />)}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HabitGrid;
