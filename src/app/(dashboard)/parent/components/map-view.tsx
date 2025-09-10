"use client";

import { Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import { useState, useEffect, useMemo } from "react";
import { buses, routes } from "@/lib/data";
import type { Location } from "@/lib/types";

// A custom SVG for the bus icon
const BusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6v6" />
    <path d="M16 6v6" />
    <path d="M2 12h19.6" />
    <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
    <circle cx="7" cy="18" r="2" />
    <path d="M9 18h5" />
    <circle cx="16" cy="18" r="2" />
  </svg>
);


export default function MapView() {
  // Simulating parent's child's bus
  const parentBus = useMemo(() => buses.find(b => b.routeId === 'route-A'), []);
  const parentRoute = useMemo(() => routes.find(r => r.id === 'route-A'), []);
  
  const [busPosition, setBusPosition] = useState<Location | undefined>(parentBus?.currentLocation);

  useEffect(() => {
    if (!parentRoute || !busPosition) return;
    
    // Simulate bus movement along the route
    const allStops = [parentBus?.currentLocation, ...parentRoute.stops.map(s => s.location)];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % allStops.length;
      const nextPosition = allStops[currentIndex];
      
      if(nextPosition) {
        setBusPosition({
          lat: nextPosition.lat + (Math.random() - 0.5) * 0.001,
          lng: nextPosition.lng + (Math.random() - 0.5) * 0.001,
        });
      }

    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [parentBus, parentRoute, busPosition]);

  if (!busPosition || !parentRoute) return <div>Loading map data...</div>;

  return (
    <Map
      style={{ width: "100%", height: "100%", borderRadius: 'var(--radius)' }}
      defaultCenter={busPosition}
      defaultZoom={13}
      gestureHandling={"greedy"}
      disableDefaultUI={true}
      mapId="college-bus-tracker-map"
    >
      {/* Bus Marker */}
      <AdvancedMarker position={busPosition}>
        <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg transform -translate-x-1/2 -translate-y-1/2">
          <BusIcon />
        </div>
      </AdvancedMarker>

      {/* Stop Markers */}
      {parentRoute.stops.map(stop => (
        <AdvancedMarker key={stop.id} position={stop.location} title={stop.name}>
          <Pin 
            background={"hsl(var(--accent))"}
            borderColor={"hsl(var(--accent))"}
            glyphColor={"hsl(var(--accent-foreground))"}
          />
        </AdvancedMarker>
      ))}

    </Map>
  );
}
