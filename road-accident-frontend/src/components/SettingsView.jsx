import React, { useState } from 'react';

export default function SettingsView({ theme, onThemeChange, onShowToast }) {
    const [language, setLanguage] = useState('English');
    const [dailyNotif, setDailyNotif] = useState(true);
    const [criticalNotif, setCriticalNotif] = useState(true);

    const handleSave = (e) => {
        e.preventDefault();
        onShowToast('Settings saved successfully');
    };

    return (
        <div className="dashboard-container">
            <div className="data-section" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h3><i className="fa-solid fa-gear"></i> System Settings</h3>
                <form onSubmit={handleSave} style={{ marginTop: '24px' }}>
                    <div className="form-group">
                        <label>System Language</label>
                        <select 
                            value={language} 
                            onChange={(e) => setLanguage(e.target.value)}
                        >
                            <option value="English">English</option>
                            <option value="Spanish">Spanish</option>
                            <option value="French">French</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginTop: '16px' }}>
                        <label>Theme Preference</label>
                        <select 
                            value={theme} 
                            onChange={(e) => onThemeChange(e.target.value)}
                        >
                            <option value="light">Light Mode</option>
                            <option value="dark">Dark Mode</option>
                        </select>
                    </div>
                    <div className="form-group" style={{ marginTop: '24px' }}>
                        <label>Email Notifications</label>
                        <div style={{ marginTop: '8px' }}>
                            <input 
                                type="checkbox" 
                                id="notif-1" 
                                checked={dailyNotif}
                                onChange={(e) => setDailyNotif(e.target.checked)}
                            /> 
                            <label htmlFor="notif-1" style={{ display: 'inline', fontWeight: 'normal', cursor: 'pointer', marginLeft: '8px' }}>
                                Daily Summary Reports
                            </label>
                        </div>
                        <div style={{ marginTop: '8px' }}>
                            <input 
                                type="checkbox" 
                                id="notif-2" 
                                checked={criticalNotif}
                                onChange={(e) => setCriticalNotif(e.target.checked)}
                            /> 
                            <label htmlFor="notif-2" style={{ display: 'inline', fontWeight: 'normal', cursor: 'pointer', marginLeft: '8px' }}>
                                Critical Incident Alerts
                            </label>
                        </div>
                    </div>
                    <button 
                        type="submit" 
                        className="btn" 
                        style={{ marginTop: '32px', width: '100%', justifyContent: 'center' }}
                    >
                        Save Preferences
                    </button>
                </form>
            </div>
        </div>
    );
}
