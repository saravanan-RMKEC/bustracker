import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Map, Zap } from "lucide-react";
import { buses } from "@/lib/data";
import { MapsApiProvider } from "@/app/maps-api-provider";
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";

const FleetMap = dynamic(() => import('./fleet-map'), { 
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />
});

export default function FleetOverview() {
  const overspeedingBuses = buses.filter(bus => bus.speed > 60);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="h-[400px] lg:h-[600px]">
          <CardHeader className="absolute top-2 left-2 z-10 bg-background/80 p-2 rounded-lg">
            <CardTitle className="text-lg flex items-center gap-2"><Map className="w-5 h-5"/> Fleet Map</CardTitle>
          </CardHeader>
          <MapsApiProvider>
            <FleetMap />
          </MapsApiProvider>
        </Card>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><AlertTriangle className="text-destructive"/> High-Priority Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            {overspeedingBuses.length > 0 ? (
              <ul className="space-y-2">
                {overspeedingBuses.map(bus => (
                  <li key={bus.id} className="flex items-center gap-2 text-sm text-destructive font-medium">
                    <Zap className="w-4 h-4"/>
                    Bus {bus.busNumber} is overspeeding at {bus.speed} km/h.
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No high-priority alerts.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
