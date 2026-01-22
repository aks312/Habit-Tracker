import React, { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import { Plus } from 'lucide-react';
import HabitGrid from './HabitGrid';
import TrendChart from './Charts/TrendChart';
import AddHabitModal from './AddHabitModal';
import WeeklyOverview from './WeeklyOverview';

const Dashboard = () => {
    const { habits, logs, addHabit } = useHabits();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="dashboard">
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.025em' }}>Habit Tracker</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Welcome back</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <Plus size={18} /> Add Habit
                </button>
            </header>

            {habits.length === 0 ? (
                <div style={{
                    padding: '4rem',
                    textAlign: 'center',
                    backgroundColor: 'var(--card-bg)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    <p style={{ color: 'var(--text-secondary)' }}>No habits tracked yet. Start by adding one!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Top Section: Charts & Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: '70% 28%', gap: '2%', minHeight: '350px' }}>
                        <div style={{
                            backgroundColor: 'var(--card-bg)',
                            padding: '1.5rem',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-sm)',
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Monthly Trends</h3>
                            </div>
                            <TrendChart habit={habits[0]} logs={logs} />
                        </div>

                        <div style={{
                            backgroundColor: 'var(--card-bg)',
                            padding: '1.5rem',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            <h3 style={{ fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>Month Mastery</h3>
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', flexDirection: 'column', color: 'var(--text-secondary)' }}>
                                <p style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                                    {Object.values(logs[habits[0]?.id] || {}).length}
                                </p>
                                <p>days completed</p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section: Grid */}
                    <WeeklyOverview />
                    <HabitGrid />
                </div>
            )}

            <AddHabitModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={addHabit}
            />
        </div>
    );
};

export default Dashboard;
