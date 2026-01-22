import React, { useState } from 'react';
import { X } from 'lucide-react';

const AddHabitModal = ({ isOpen, onClose, onAdd }) => {
    const [name, setName] = useState('');
    const [color, setColor] = useState('#8B5CF6');
    const [type, setType] = useState('boolean'); // 'boolean' or 'value'

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({ name, color, type });
        setName('');
        onClose();
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div style={{
                backgroundColor: 'var(--card-bg)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                width: '100%',
                maxWidth: '400px',
                boxShadow: 'var(--shadow-lg)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>New Habit</h2>
                    <button onClick={onClose}><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Name</label>
                        <input
                            required
                            value={name}
                            onChange={e => setName(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--border-color)'
                            }}
                            placeholder="e.g. Morning Run"
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Type</label>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    name="habitType"
                                    value="boolean"
                                    checked={type === 'boolean'}
                                    onChange={() => setType('boolean')}
                                />
                                <span style={{ fontSize: '0.9rem' }}>Yes/No</span>
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    name="habitType"
                                    value="value"
                                    checked={type === 'value'}
                                    onChange={() => setType('value')}
                                />
                                <span style={{ fontSize: '0.9rem' }}>Numeric Value</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Color</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {['#8B5CF6', '#10B981', '#3B82F6', '#EF4444', '#F59E0B', '#EC4899'].map(c => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setColor(c)}
                                    style={{
                                        width: '24px',
                                        height: '24px',
                                        borderRadius: '50%',
                                        backgroundColor: c,
                                        border: color === c ? '2px solid black' : 'none',
                                        cursor: 'pointer'
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        style={{
                            backgroundColor: 'var(--accent-primary)',
                            color: 'white',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            marginTop: '1rem',
                            fontWeight: '600'
                        }}
                    >
                        Create Habit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddHabitModal;
