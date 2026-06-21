import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import StatsGrid from './components/StatsGrid';
import ChartsView from './components/ChartsView';
import MapView from './components/MapView';
import AccidentTable from './components/AccidentTable';
import AccidentModal from './components/AccidentModal';
import Toast from './components/Toast';
import SettingsView from './components/SettingsView';

const API_URL = 'http://localhost:8080/accidents';

export default function App() {
    // Tab and Theme State
    const [activeView, setActiveView] = useState('dashboard');
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
    
    // Dataset and Service Status
    const [accidents, setAccidents] = useState([]);
    const [offlineMode, setOfflineMode] = useState(false);
    
    // Modal & Toast States
    const [modalOpen, setModalOpen] = useState(false);
    const [currentEditAccident, setCurrentEditAccident] = useState(null);
    const [toasts, setToasts] = useState([]);

    // Set document body theme class/attribute on change
    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Toast triggers
    const showToast = (message) => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message }]);
    };

    const dismissToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    // Load initial accident list
    const fetchAccidents = async () => {
        try {
            const res = await fetch(API_URL);
            if (!res.ok) throw new Error('Database response was not OK');
            const data = await res.json();
            
            // Sort by date descending
            data.sort((a, b) => new Date(b.date) - new Date(a.date));
            setAccidents(data);
            setOfflineMode(false);
        } catch (err) {
            console.warn("Backend unavailable. Loading offline demo data...", err);
            setOfflineMode(true);
            
            const now = new Date();
            const thisMonth = now.toISOString().substring(0, 7);
            
            const lastMonthDate = new Date();
            lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
            const lastMonth = lastMonthDate.toISOString().substring(0, 7);

            const demoData = [
                { id: 1, date: `${thisMonth}-12`, time: "14:30:00", location: "Main St & 5th Ave", vehicleType: "Car", cause: "Speeding", severity: "Severe", injuries: 2, deaths: 0 },
                { id: 2, date: `${thisMonth}-05`, time: "08:15:00", location: "Highway 42", vehicleType: "Truck", cause: "Weather Conditions", severity: "Fatal", injuries: 1, deaths: 1 },
                { id: 3, date: `${lastMonth}-22`, time: "19:00:00", location: "Downtown Square", vehicleType: "Pedestrian", cause: "Distracted Driving", severity: "Minor", injuries: 1, deaths: 0 },
                { id: 4, date: `${lastMonth}-10`, time: "22:45:00", location: "River Road Bridge", vehicleType: "Motorcycle", cause: "Drunk Driving", severity: "Severe", injuries: 3, deaths: 0 },
                { id: 5, date: "2026-05-05", time: "11:20:00", location: "Oak Lane", vehicleType: "Bicycle", cause: "Reckless Driving", severity: "Minor", injuries: 1, deaths: 0 }
            ];
            
            demoData.sort((a, b) => new Date(b.date) - new Date(a.date));
            setAccidents(demoData);
        }
    };

    useEffect(() => {
        fetchAccidents();
    }, []);

    // AI Insight banner computation
    const aiInsight = useMemo(() => {
        if (accidents.length === 0) {
            return "No data available yet. Start adding records to get insights.";
        }
        
        // Find most common cause
        const causes = {};
        accidents.forEach(a => {
            if (a.cause) causes[a.cause] = (causes[a.cause] || 0) + 1;
        });
        const topCause = Object.keys(causes).reduce((a, b) => causes[a] > causes[b] ? a : b, 'Unknown');
        
        // Find most dangerous location (weighted by casualties)
        const locs = {};
        accidents.forEach(a => {
            if (a.location) {
                locs[a.location] = (locs[a.location] || 0) + (a.deaths || 0) + (a.injuries || 0);
            }
        });
        const topLoc = Object.keys(locs).reduce((a, b) => locs[a] > locs[b] ? a : b, 'None');
        
        return (
            <>
                <strong>{topCause}</strong> is leading factor in incidents. Ensure targeted precautions around <strong>{topLoc}</strong> due to high casualty density.
            </>
        );
    }, [accidents]);

    // Add and Edit logic
    const handleSaveRecord = async (payload) => {
        if (offlineMode) {
            // Offline fallback implementation
            if (payload.id) {
                // Update
                setAccidents(prev => prev.map(a => a.id === payload.id ? payload : a));
                showToast("Record Updated (Demo Mode)");
            } else {
                // Create
                const newRecord = {
                    ...payload,
                    id: Date.now()
                };
                setAccidents(prev => [newRecord, ...prev]);
                showToast("New Record Logged (Demo Mode)");
            }
            setModalOpen(false);
            setCurrentEditAccident(null);
        } else {
            // Online API implementation
            const method = payload.id ? 'PUT' : 'POST';
            const url = payload.id ? `${API_URL}/${payload.id}` : API_URL;

            try {
                const res = await fetch(url, {
                    method: method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                if (!res.ok) throw new Error("Failed to save accident record");
                
                setModalOpen(false);
                setCurrentEditAccident(null);
                showToast(payload.id ? "Record Updated" : "New Record Logged");
                fetchAccidents();
            } catch (err) {
                console.error("Save failed", err);
                alert("Error saving data to the server. Please check connection.");
            }
        }
    };

    // Delete record logic
    const handleDeleteRecord = async (id) => {
        if (!confirm("Are you sure you want to permanently delete this record?")) return;

        if (offlineMode) {
            setAccidents(prev => prev.filter(a => a.id !== id));
            showToast("Record Deleted (Demo Mode)");
        } else {
            try {
                const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                if (!res.ok) throw new Error("Delete operation failed");
                showToast("Record Deleted");
                fetchAccidents();
            } catch (err) {
                console.error("Delete failed", err);
                alert("Error deleting record from server.");
            }
        }
    };

    // Modal helpers
    const handleOpenEditModal = (accident) => {
        setCurrentEditAccident(accident);
        setModalOpen(true);
    };

    const handleOpenNewModal = () => {
        setCurrentEditAccident(null);
        setModalOpen(true);
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <>
            {/* Sidebar Left Navigation */}
            <Sidebar activeView={activeView} onViewChange={setActiveView} />

            {/* Main Application Interface */}
            <main className="main-content">
                {/* Global Header */}
                <header className="topbar">
                    <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        {activeView === 'dashboard' && 'Dashboard Overview'}
                        {activeView === 'maps' && 'Incident Maps'}
                        {activeView === 'settings' && 'System Preferences'}
                    </div>
                    <div className="top-actions">
                        <button className="btn btn-outline" onClick={() => window.print()} style={{ padding: '6px 12px' }}>
                            <i className="fa-solid fa-print"></i> Report
                        </button>
                        <button className="icon-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
                            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
                        </button>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'grid', placeItems: 'center', color: 'white', fontWeight: 'bold' }}>
                            RA
                        </div>
                    </div>
                </header>

                {/* Dashboard View */}
                {activeView === 'dashboard' && (
                    <div className="dashboard-container">
                        {/* Auto Analytics AI Banner */}
                        <div className="insights-banner">
                            <i className="fa-solid fa-lightbulb"></i>
                            <div>
                                <h4 style={{ marginBottom: '4px', color: 'var(--text-main)' }}>AI Insight</h4>
                                <span id="ai-insight-text" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    {aiInsight}
                                </span>
                            </div>
                        </div>

                        {/* Top Metrics Grid */}
                        <StatsGrid accidents={accidents} />

                        {/* Analytical Charts */}
                        <ChartsView accidents={accidents} theme={theme} />

                        {/* Record Registry Table */}
                        <AccidentTable 
                            accidents={accidents} 
                            onEdit={handleOpenEditModal}
                            onDelete={handleDeleteRecord}
                            onNewRecord={handleOpenNewModal}
                            onShowToast={showToast}
                            offlineMode={offlineMode}
                        />
                    </div>
                )}

                {/* Leaflet Maps View */}
                {activeView === 'maps' && (
                    <MapView accidents={accidents} />
                )}

                {/* System Settings View */}
                {activeView === 'settings' && (
                    <SettingsView 
                        theme={theme} 
                        onThemeChange={setTheme} 
                        onShowToast={showToast} 
                    />
                )}
            </main>

            {/* Creation/Editing Modal Form */}
            <AccidentModal 
                isOpen={modalOpen} 
                onClose={() => setModalOpen(false)} 
                onSave={handleSaveRecord}
                accident={currentEditAccident}
            />

            {/* Notification Toasts Alert */}
            <Toast toasts={toasts} onDismiss={dismissToast} />
        </>
    );
}
