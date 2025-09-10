"use server";

import { getRouteAssignmentRecommendations, RouteAssignmentRecommendationsInput } from "@/ai/flows/route-assignment-recommendations";
import { buses, routes } from "@/lib/data";

function toDataURI(text: string): string {
  const base64 = Buffer.from(text).toString('base64');
  return `data:text/plain;base64,${base64}`;
}

export async function generateRouteRecommendations() {
  try {
    const input: RouteAssignmentRecommendationsInput = {
      availableBuses: buses.map(bus => ({
        busId: bus.busNumber,
        capacity: bus.capacity,
        currentLocation: toDataURI(`lat: ${bus.currentLocation.lat}, lng: ${bus.currentLocation.lng}`),
      })),
      routes: routes.map(route => ({
        routeId: route.routeName,
        stops: route.stops.map(stop => ({
          stopId: stop.id,
          location: toDataURI(`lat: ${stop.location.lat}, lng: ${stop.location.lng}`),
          studentCount: stop.studentCount,
        })),
      })),
    };

    const recommendations = await getRouteAssignmentRecommendations(input);
    return { success: true, data: recommendations };
  } catch (error) {
    console.error("Error getting route recommendations:", error);
    return { success: false, error: "Failed to generate recommendations." };
  }
}
