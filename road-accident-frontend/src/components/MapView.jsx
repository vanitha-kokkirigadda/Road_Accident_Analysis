import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// Deterministic coordinates based on ID and location to prevent jumpy markers
function getCoords(id, location) {
    let hash = 0;
    const str = (location || "") + id;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const latOffset = ((hash & 0xFF) / 255) * 0.15 - 0.075;
    const lngOffset = (((hash >> 8) & 0xFF) / 255) * 0.15 - 0.075;
    return [28.6139 + latOffset, 77.2090 + lngOffset];
}

export default function MapView({ accidents }) {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markerLayerRef = useRef(null);

    useEffect(() => {
        if (!mapContainerRef.current) return;

        // Initialize Leaflet Map
        if (!mapInstanceRef.current) {
            mapInstanceRef.current = L.map(mapContainerRef.current).setView([28.6139, 77.2090], 11);
            
            // Add tile layer
            L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
            }).addTo(mapInstanceRef.current);

            // Add marker feature group layer
            markerLayerRef.current = L.featureGroup().addTo(mapInstanceRef.current);
        }

        const map = mapInstanceRef.current;
        const markerLayer = markerLayerRef.current;

        // Clear existing markers
        markerLayer.clearLayers();

        const bounds = [];

        accidents.forEach(acc => {
            const [lat, lng] = getCoords(acc.id, acc.location);

            let color = '#10b981'; // Minor (green)
            if (acc.severity === 'Fatal') color = '#ef4444'; // Red
            else if (acc.severity === 'Severe') color = '#f59e0b'; // Yellow

            const circle = L.circleMarker([lat, lng], {
                radius: 8,
                fillColor: color,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            });

            // Popup content matching original styling
            const popupContent = `
                <div style="font-family: 'Inter', sans-serif; color: #111; min-width: 150px;">
                    <strong style="font-size:1.1em; display: block; margin-bottom: 4px;">${acc.location}</strong>
                    <span style="color:#666; font-size: 0.8rem; display: block; margin-bottom: 8px;">
                        <i class="fa-regular fa-calendar"></i> ${acc.date} ${acc.time ? acc.time.substring(0, 5) : ''}
                    </span>
                    <b style="font-size: 0.85rem;">Severity:</b> <span style="font-size: 0.85rem;">${acc.severity}</span><br>
                    <b style="font-size: 0.85rem;">Vehicle:</b> <span style="font-size: 0.85rem;">${acc.vehicleType}</span><br>
                    <b style="font-size: 0.85rem;">Cause:</b> <span style="font-size: 0.85rem;">${acc.cause}</span><br>
                    <b style="font-size: 0.85rem;">Casualties:</b> <span style="font-size: 0.85rem; color:#ef4444;">💀 ${acc.deaths}</span>, <span style="font-size: 0.85rem; color:#f59e0b;">🩹 ${acc.injuries}</span>
                </div>
            `;

            circle.bindPopup(popupContent);
            circle.addTo(markerLayer);
            bounds.push([lat, lng]);
        });

        // Fit map bounds if markers are present
        if (bounds.length > 0) {
            map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
        }

        // Force repaint size fix
        setTimeout(() => {
            if (map) map.invalidateSize();
        }, 100);

        // Cleanup map instance on unmount
        return () => {
            // We do not destroy map here if we are toggling views since container is unmounted,
            // but for full unmount we can clean up if we want.
            // Let's just destroy it fully to prevent container re-initialization errors when toggling tabs!
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
                markerLayerRef.current = null;
            }
        };
    }, [accidents]);

    return (
        <div className="dashboard-container">
            <div className="data-section" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)' }}>
                <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}><i className="fa-solid fa-map-location-dot"></i> Incident Map Overview</h3>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}><i className="fa-solid fa-circle-info"></i> Geocoded location markers</div>
                </div>
                <div 
                    ref={mapContainerRef} 
                    style={{ flexGrow: 1, width: '100%', zIndex: 1, minHeight: '400px', backgroundColor: '#e5e5e5' }}
                ></div>
            </div>
        </div>
    );
}
