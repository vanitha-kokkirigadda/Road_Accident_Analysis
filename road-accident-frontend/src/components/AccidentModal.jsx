import React, { useState, useEffect } from 'react';

export default function AccidentModal({ isOpen, onClose, onSave, accident }) {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [location, setLocation] = useState('');
    const [vehicleType, setVehicleType] = useState('Car');
    const [severity, setSeverity] = useState('Minor');
    const [cause, setCause] = useState('Speeding');
    const [injuries, setInjuries] = useState(0);
    const [deaths, setDeaths] = useState(0);

    useEffect(() => {
        if (isOpen) {
            if (accident) {
                // Populate form for Editing
                setDate(accident.date || '');
                setTime(accident.time ? accident.time.substring(0, 5) : '');
                setLocation(accident.location || '');
                setVehicleType(accident.vehicleType || 'Car');
                setSeverity(accident.severity || 'Minor');
                setCause(accident.cause || 'Speeding');
                setInjuries(accident.injuries || 0);
                setDeaths(accident.deaths || 0);
            } else {
                // Populate defaults for New Record
                const now = new Date();
                setDate(now.toISOString().split('T')[0]);
                setTime(now.toTimeString().substring(0, 5));
                setLocation('');
                setVehicleType('Car');
                setSeverity('Minor');
                setCause('Speeding');
                setInjuries(0);
                setDeaths(0);
            }
        }
    }, [isOpen, accident]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validation check
        if (!date || !time || !location.trim()) {
            alert("Please fill in all required fields.");
            return;
        }

        // Format time to HH:MM:SS for Spring Boot's LocalTime
        let formattedTime = time;
        if (time.length === 5) {
            formattedTime = time + ":00";
        }

        const payload = {
            id: accident ? accident.id : undefined,
            date,
            time: formattedTime,
            location: location.trim(),
            vehicleType,
            severity,
            cause,
            injuries: parseInt(injuries, 10) || 0,
            deaths: parseInt(deaths, 10) || 0
        };

        onSave(payload);
    };

    return (
        <div className="modal" style={{ display: 'flex' }}>
            <div className="modal-content">
                <div className="modal-header">
                    <h3>{accident ? `Update Record #${accident.id}` : 'Record New Accident'}</h3>
                    <button className="icon-btn" onClick={onClose}>
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label>Date</label>
                                <input 
                                    type="date" 
                                    value={date} 
                                    onChange={(e) => setDate(e.target.value)} 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Time</label>
                                <input 
                                    type="time" 
                                    value={time} 
                                    onChange={(e) => setTime(e.target.value)} 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Location</label>
                            <input 
                                type="text" 
                                value={location} 
                                onChange={(e) => setLocation(e.target.value)} 
                                placeholder="Street Name, City" 
                                required 
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label>Vehicle Type</label>
                                <select 
                                    value={vehicleType} 
                                    onChange={(e) => setVehicleType(e.target.value)} 
                                    required
                                >
                                    <option value="Car">Car</option>
                                    <option value="Motorcycle">Motorcycle</option>
                                    <option value="Truck">Truck</option>
                                    <option value="Bus">Bus</option>
                                    <option value="Bicycle">Bicycle</option>
                                    <option value="Pedestrian">Pedestrian Involved</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Severity</label>
                                <select 
                                    value={severity} 
                                    onChange={(e) => setSeverity(e.target.value)} 
                                    required
                                >
                                    <option value="Minor">Minor</option>
                                    <option value="Severe">Severe</option>
                                    <option value="Fatal">Fatal</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Cause of Accident</label>
                            <select 
                                value={cause} 
                                onChange={(e) => setCause(e.target.value)} 
                                required
                            >
                                <option value="Speeding">Speeding</option>
                                <option value="Distracted Driving">Distracted Driving</option>
                                <option value="Drunk Driving">Drunk Driving</option>
                                <option value="Weather Conditions">Weather Conditions</option>
                                <option value="Reckless Driving">Reckless Driving</option>
                                <option value="Mechanical Failure">Mechanical Failure</option>
                                <option value="Unknown">Unknown/Other</option>
                            </select>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label>Injuries</label>
                                <input 
                                    type="number" 
                                    value={injuries} 
                                    onChange={(e) => setInjuries(Math.max(0, parseInt(e.target.value, 10) || 0))} 
                                    min="0" 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Fatalities</label>
                                <input 
                                    type="number" 
                                    value={deaths} 
                                    onChange={(e) => setDeaths(Math.max(0, parseInt(e.target.value, 10) || 0))} 
                                    min="0" 
                                    required 
                                />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn">Save Record</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
