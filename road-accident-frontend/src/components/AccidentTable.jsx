import React, { useState, useMemo } from 'react';

export default function AccidentTable({ accidents, onEdit, onDelete, onNewRecord, onShowToast, offlineMode }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [severityFilter, setSeverityFilter] = useState('');

    // Filter list of accidents based on search term and severity
    const filteredAccidents = useMemo(() => {
        return accidents.filter(acc => {
            const matchesSeverity = !severityFilter || acc.severity === severityFilter;
            const searchString = `${acc.location || ''} ${acc.cause || ''} ${acc.vehicleType || ''}`.toLowerCase();
            const matchesSearch = !searchTerm || searchString.includes(searchTerm.toLowerCase());
            return matchesSeverity && matchesSearch;
        });
    }, [accidents, searchTerm, severityFilter]);

    // CSV Export functionality
    const handleExportCSV = () => {
        if (filteredAccidents.length === 0) {
            alert("No data to export.");
            return;
        }

        const headers = ['ID', 'Date', 'Time', 'Location', 'Vehicle', 'Cause', 'Severity', 'Injuries', 'Deaths'];
        const rows = filteredAccidents.map(a => [
            a.id, 
            a.date, 
            a.time, 
            `"${a.location ? a.location.replace(/"/g, '""') : ''}"`, 
            a.vehicleType, 
            a.cause, 
            a.severity, 
            a.injuries, 
            a.deaths
        ]);

        let csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n";
        rows.forEach(row => { 
            csvContent += row.join(",") + "\n"; 
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `road_accidents_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        onShowToast("Export successful!");
    };

    return (
        <div className="data-section" id="data-table-section">
            <div className="data-header" style={{ flexWrap: 'wrap', gap: '16px' }}>
                <h3 style={{ margin: 0 }}><i className="fa-solid fa-database"></i> Accident Registry</h3>
                <div className="filters" style={{ flexWrap: 'wrap', gap: '12px' }}>
                    <div className="search-wrapper" style={{ margin: 0, width: '250px' }}>
                        <i className="fa-solid fa-magnifying-glass text-muted"></i>
                        <input 
                            type="text" 
                            placeholder="Search locations, causes..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select 
                        value={severityFilter} 
                        onChange={(e) => setSeverityFilter(e.target.value)}
                    >
                        <option value="">All Severities</option>
                        <option value="Fatal">Fatal</option>
                        <option value="Severe">Severe</option>
                        <option value="Minor">Minor</option>
                    </select>
                    <button className="btn btn-outline" onClick={handleExportCSV}>
                        <i className="fa-solid fa-file-csv"></i> Export
                    </button>
                    <button className="btn" onClick={onNewRecord}>
                        <i className="fa-solid fa-plus"></i> New Record
                    </button>
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table id="accidents-table">
                    <thead>
                        <tr>
                            <th>Date & Time</th>
                            <th>Location</th>
                            <th>Vehicle</th>
                            <th>Cause</th>
                            <th>Severity</th>
                            <th>Casualties</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {offlineMode && (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }}>
                                    <strong>⚠️ Note:</strong> Connected to offline DEMO DATA. To save new records or view real database metrics, please start your Spring Boot server.
                                </td>
                            </tr>
                        )}
                        {filteredAccidents.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                                    No records found matching current criteria.
                                </td>
                            </tr>
                        ) : (
                            filteredAccidents.map(acc => {
                                let badgeClass = 'minor';
                                if (acc.severity === 'Fatal') badgeClass = 'fatal';
                                if (acc.severity === 'Severe') badgeClass = 'severe';

                                return (
                                    <tr key={acc.id}>
                                        <td>
                                            <div style={{ fontWeight: 500 }}>{acc.date}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                {acc.time ? acc.time.substring(0, 5) : ''}
                                            </div>
                                        </td>
                                        <td style={{ fontWeight: 500 }}>{acc.location}</td>
                                        <td>
                                            <i className="fa-solid fa-car text-muted" style={{ marginRight: '6px' }}></i> 
                                            {acc.vehicleType}
                                        </td>
                                        <td>{acc.cause}</td>
                                        <td><span className={`badge ${badgeClass}`}>{acc.severity}</span></td>
                                        <td>
                                            <span style={{ color: 'var(--danger)' }} title="Fatalities">
                                                <i className="fa-solid fa-skull"></i> {acc.deaths || 0}
                                            </span>
                                            <span style={{ color: 'var(--warning)', marginLeft: '12px' }} title="Injuries">
                                                <i className="fa-solid fa-crutch"></i> {acc.injuries || 0}
                                            </span>
                                        </td>
                                        <td className="action-btns">
                                            <button 
                                                className="edit-btn" 
                                                onClick={() => onEdit(acc)} 
                                                title="Edit"
                                            >
                                                <i className="fa-solid fa-pen"></i>
                                            </button>
                                            <button 
                                                className="del-btn" 
                                                onClick={() => onDelete(acc.id)} 
                                                title="Delete"
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
