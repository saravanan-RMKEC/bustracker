import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Zap } from "lucide-react";
import { buses } from "@/lib/data";
import AdminMap from "./admin-map";

export default function FleetOverview() {
  const overspeedingBuses = buses.filter(bus => bus.speed > 60);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
          <AdminMap />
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
