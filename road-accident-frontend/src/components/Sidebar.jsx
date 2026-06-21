import React from 'react';

export default function Sidebar({ activeView, onViewChange }) {
    const handleRecordsClick = (e) => {
        e.preventDefault();
        onViewChange('dashboard');
        // Wait for state change and render, then scroll to table
        setTimeout(() => {
            const tableSection = document.getElementById('data-table-section');
            if (tableSection) {
                tableSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    return (
        <aside className="sidebar">
            <div className="logo">
                <i className="fa-solid fa-car-burst"></i> RoadSense
            </div>
            <div className="nav-links">
                <div 
                    className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
                    onClick={() => onViewChange('dashboard')}
                >
                    <i className="fa-solid fa-chart-pie"></i> Dashboard
                </div>
                <a 
                    href="#data-table-section"
                    className="nav-item"
                    onClick={handleRecordsClick}
                    style={{ textDecoration: 'none' }}
                >
                    <i className="fa-solid fa-table"></i> Records
                </a>
                <div 
                    className={`nav-item ${activeView === 'maps' ? 'active' : ''}`}
                    onClick={() => onViewChange('maps')}
                >
                    <i className="fa-solid fa-map-location-dot"></i> Maps
                </div>
                <div 
                    className={`nav-item ${activeView === 'settings' ? 'active' : ''}`}
                    onClick={() => onViewChange('settings')}
                >
                    <i className="fa-solid fa-gear"></i> Settings
                </div>
            </div>
        </aside>
    );
}
