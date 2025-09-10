import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, User, Route } from "lucide-react";
import InfoCards from "./components/info-cards";
import AttendanceLog from "./components/attendance-log";
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";
import { MapsApiProvider } from "@/app/maps-api-provider";

const MapView = dynamic(() => import('./components/map-view'), { 
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />
});

export default function ParentDashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card id="map" className="h-[400px] lg:h-[600px]">
          <MapsApiProvider>
            <MapView />
          </MapsApiProvider>
        </Card>
        <InfoCards />
      </div>
      <div className="lg:col-span-1">
        <AttendanceLog />
      </div>
    </div>
  );
}
