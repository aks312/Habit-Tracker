import React from 'react';
import { startOfMonth, endOfMonth, eachWeekOfInterval, endOfWeek, isSameMonth, format, startOfWeek } from 'date-fns';
import { useHabits } from '../context/HabitContext';

const WeeklyOverview = () => {
    const { habits, logs } = useHabits();
    const today = new Date();
    const monthStart = startOfMonth(today);
    const monthEnd = endOfMonth(today);

    // Get weeks in the month
    const weeks = eachWeekOfInterval({ start: monthStart, end: monthEnd }, { weekStartsOn: 1 });

    const calculateWeeklyStats = (weekStart) => {
        const weekEnd = endOfWeek(weekStart, { weekStartsOn: 1 });
        let totalPossible = 0;
        let totalCompleted = 0;

        // Iterate through each day of the week
        const current = new Date(weekStart);
        while (current <= weekEnd) {
            if (isSameMonth(current, today)) {
                const dateKey = format(current, 'yyyy-MM-dd');
                habits.forEach(habit => {
                    totalPossible++;
                    if (logs[habit.id]?.[dateKey]) {
                        totalCompleted++;
                    }
                });
            }
            current.setDate(current.getDate() + 1);
        }

        return { totalPossible, totalCompleted };
    };

    return (
        <div style={{
            backgroundColor: 'var(--card-bg)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '2rem'
        }}>
            <h3 style={{
                fontSize: '0.9rem',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '1.5rem',
                color: 'var(--text-secondary)'
            }}>
                Weekly Overview
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${weeks.length}, 1fr)`, gap: '1rem' }}>
                {weeks.map((weekStart, index) => {
                    const { totalPossible, totalCompleted } = calculateWeeklyStats(weekStart);
                    const percentage = totalPossible > 0 ? Math.round((totalCompleted / totalPossible) * 100) : 0;

                    return (
                        <div key={weekStart.toString()} style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                W{index + 1} <span style={{ fontWeight: 'normal', opacity: 0.7 }}>{format(weekStart, 'MMM dd')}</span>
                            </div>

                            <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 0.5rem' }}>
                                {/* Simple Circle using conic-gradient */}
                                <div style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: '50%',
                                    background: `conic-gradient(var(--accent-primary) ${percentage}%, #F3F4F6 0)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <div style={{
                                        width: '85%',
                                        height: '85%',
                                        backgroundColor: 'var(--card-bg)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 'bold',
                                        fontSize: '1.1rem'
                                    }}>
                                        {percentage}%
                                    </div>
                                </div>
                            </div>

                            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
                                {totalCompleted}/{totalPossible}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default WeeklyOverview;
