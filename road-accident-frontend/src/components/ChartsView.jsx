import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function ChartsView({ accidents, theme }) {
    const trendCanvasRef = useRef(null);
    const vehicleCanvasRef = useRef(null);
    const causeCanvasRef = useRef(null);

    const trendChartRef = useRef(null);
    const vehicleChartRef = useRef(null);
    const causeChartRef = useRef(null);

    useEffect(() => {
        // Set chart default color based on theme
        const textColor = theme === 'dark' ? '#94a3b8' : '#6b7280';
        const gridColor = theme === 'dark' ? '#334155' : '#e5e7eb';
        Chart.defaults.color = textColor;

        // --- 1. Trend Chart Data Preparation ---
        const dates = {};
        accidents.forEach(a => {
            if (!a.date) return;
            const ym = a.date.substring(0, 7); // YYYY-MM
            dates[ym] = (dates[ym] || 0) + 1;
        });
        const sortedDates = Object.keys(dates).sort();
        const trendData = sortedDates.map(d => dates[d]);

        // Destroy previous instance
        if (trendChartRef.current) {
            trendChartRef.current.destroy();
        }

        if (trendCanvasRef.current && sortedDates.length > 0) {
            trendChartRef.current = new Chart(trendCanvasRef.current, {
                type: 'line',
                data: {
                    labels: sortedDates,
                    datasets: [{
                        label: 'Incidents',
                        data: trendData,
                        borderColor: '#4f46e5',
                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { grid: { color: gridColor }, ticks: { color: textColor } },
                        y: { grid: { color: gridColor }, ticks: { color: textColor, stepSize: 1 } }
                    },
                    plugins: {
                        legend: { labels: { color: textColor } }
                    }
                }
            });
        }

        // --- 2. Cause Chart Data Preparation ---
        const causes = {};
        accidents.forEach(a => {
            if (!a.cause) return;
            causes[a.cause] = (causes[a.cause] || 0) + 1;
        });

        if (causeChartRef.current) {
            causeChartRef.current.destroy();
        }

        if (causeCanvasRef.current && Object.keys(causes).length > 0) {
            causeChartRef.current = new Chart(causeCanvasRef.current, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(causes),
                    datasets: [{
                        data: Object.values(causes),
                        backgroundColor: ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#64748b'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: { color: textColor }
                        }
                    }
                }
            });
        }

        // --- 3. Vehicle Chart Data Preparation ---
        const vehicles = {};
        accidents.forEach(a => {
            if (!a.vehicleType) return;
            vehicles[a.vehicleType] = (vehicles[a.vehicleType] || 0) + 1;
        });

        if (vehicleChartRef.current) {
            vehicleChartRef.current.destroy();
        }

        if (vehicleCanvasRef.current && Object.keys(vehicles).length > 0) {
            vehicleChartRef.current = new Chart(vehicleCanvasRef.current, {
                type: 'bar',
                data: {
                    labels: Object.keys(vehicles),
                    datasets: [{
                        label: 'Incidents by Vehicle',
                        data: Object.values(vehicles),
                        backgroundColor: '#10b981',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: { grid: { display: false }, ticks: { color: textColor } },
                        y: { grid: { color: gridColor }, ticks: { color: textColor, stepSize: 1 } }
                    },
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }

        // Cleanup function
        return () => {
            if (trendChartRef.current) trendChartRef.current.destroy();
            if (causeChartRef.current) causeChartRef.current.destroy();
            if (vehicleChartRef.current) vehicleChartRef.current.destroy();
        };
    }, [accidents, theme]);

    const hasData = accidents.length > 0;

    return (
        <div className="charts-container">
            <div className="chart-card">
                <h3><i className="fa-solid fa-chart-line"></i> Incident Trends</h3>
                <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {hasData ? (
                        <canvas ref={trendCanvasRef}></canvas>
                    ) : (
                        <span style={{ color: 'var(--text-muted)' }}>No data available</span>
                    )}
                </div>
            </div>
            <div className="chart-card">
                <h3><i className="fa-solid fa-car"></i> Vehicle Types</h3>
                <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {hasData ? (
                        <canvas ref={vehicleCanvasRef}></canvas>
                    ) : (
                        <span style={{ color: 'var(--text-muted)' }}>No data available</span>
                    )}
                </div>
            </div>
            <div className="chart-card">
                <h3><i className="fa-solid fa-chart-pie"></i> Cause Breakdown</h3>
                <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {hasData ? (
                        <canvas ref={causeCanvasRef}></canvas>
                    ) : (
                        <span style={{ color: 'var(--text-muted)' }}>No data available</span>
                    )}
                </div>
            </div>
        </div>
    );
}
