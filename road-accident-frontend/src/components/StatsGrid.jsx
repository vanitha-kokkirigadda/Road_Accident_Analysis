import React, { useMemo } from 'react';

export default function StatsGrid({ accidents }) {
    const stats = useMemo(() => {
        const total = accidents.length;
        const deaths = accidents.reduce((sum, a) => sum + (a.deaths || 0), 0);
        const injuries = accidents.reduce((sum, a) => sum + (a.injuries || 0), 0);
        
        // This Month calculation
        const now = new Date();
        const currMonth = now.getMonth();
        const currYear = now.getFullYear();
        const recent = accidents.filter(a => {
            if (!a.date) return false;
            const d = new Date(a.date);
            return d.getMonth() === currMonth && d.getFullYear() === currYear;
        }).length;

        // Peak Crash Time calculation
        let peakTime = '--';
        if (total > 0) {
            const times = { 
                "Night (12A-6A)": 0, 
                "Morning (6A-12P)": 0, 
                "Afternoon (12P-6P)": 0, 
                "Evening (6P-12A)": 0 
            };
            accidents.forEach(a => {
                if (!a.time) return;
                const hour = parseInt(a.time.split(':')[0], 10);
                if (hour >= 0 && hour < 6) times["Night (12A-6A)"]++;
                else if (hour >= 6 && hour < 12) times["Morning (6A-12P)"]++;
                else if (hour >= 12 && hour < 18) times["Afternoon (12P-6P)"]++;
                else times["Evening (6P-12A)"]++;
            });
            peakTime = Object.keys(times).reduce((a, b) => times[a] > times[b] ? a : b);
        }

        return { total, deaths, injuries, recent, peakTime };
    }, [accidents]);

    return (
        <div className="stats-grid">
            <div className="stat-card total">
                <div className="stat-header">
                    <span>Total Incidents</span> 
                    <i className="fa-solid fa-car-burst"></i>
                </div>
                <div className="stat-value">{stats.total}</div>
            </div>
            <div className="stat-card deaths">
                <div className="stat-header">
                    <span>Fatalities</span> 
                    <i className="fa-solid fa-skull"></i>
                </div>
                <div className="stat-value">{stats.deaths}</div>
            </div>
            <div className="stat-card injuries">
                <div className="stat-header">
                    <span>Total Injuries</span> 
                    <i className="fa-solid fa-crutch"></i>
                </div>
                <div className="stat-value">{stats.injuries}</div>
            </div>
            <div className="stat-card today">
                <div className="stat-header">
                    <span>This Month</span> 
                    <i className="fa-regular fa-calendar-check"></i>
                </div>
                <div className="stat-value">{stats.recent}</div>
            </div>
            <div className="stat-card" style={{ borderLeft: '4px solid var(--accent-secondary)' }}>
                <div className="stat-header">
                    <span>Peak Crash Time</span> 
                    <i className="fa-regular fa-clock"></i>
                </div>
                <div className="stat-value" style={{ fontSize: '1.7rem', marginTop: '18px' }}>{stats.peakTime}</div>
            </div>
        </div>
    );
}
