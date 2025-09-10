"use client";

import { Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { buses } from "@/lib/data";

const BusMarker = ({ busNumber }: { busNumber: string }) => (
    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold shadow-lg transform -translate-x-1/2 -translate-y-1/2">
        {busNumber}
    </div>
);

export default function FleetMap() {
    const mapCenter = { lat: 34.0522, lng: -118.2437 };

    return (
        <Map
            style={{ width: "100%", height: "100%", borderRadius: 'var(--radius)' }}
            defaultCenter={mapCenter}
            defaultZoom={12}
            gestureHandling={"greedy"}
            disableDefaultUI={true}
            mapId="college-bus-tracker-admin-map"
        >
            {buses.map(bus => (
                <AdvancedMarker key={bus.id} position={bus.currentLocation} title={`Bus ${bus.busNumber}`}>
                    <BusMarker busNumber={bus.busNumber} />
                </AdvancedMarker>
            ))}
        </Map>
    );
}
