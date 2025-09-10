import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FleetOverview from "./components/fleet-overview";
import RouteAssignment from "./components/route-assignment";
import DriverManagement from "./components/driver-management";
import AttendanceRecords from "./components/attendance-records";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboardPage({ searchParams }: { searchParams: { tab: string } }) {
  const tab = searchParams.tab || 'fleet';

  return (
    <Tabs defaultValue={tab} className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
        <TabsTrigger value="fleet">Fleet Overview</TabsTrigger>
        <TabsTrigger value="assignment">Route Assignment</TabsTrigger>
        <TabsTrigger value="drivers">Driver Management</TabsTrigger>
        <TabsTrigger value="attendance">Attendance</TabsTrigger>
      </TabsList>
      <TabsContent value="fleet" className="mt-4">
        <Suspense fallback={<Skeleton className="h-[500px] w-full" />}>
          <FleetOverview />
        </Suspense>
      </TabsContent>
      <TabsContent value="assignment" className="mt-4">
        <Suspense fallback={<Skeleton className="h-[500px] w-full" />}>
          <RouteAssignment />
        </Suspense>
      </TabsContent>
      <TabsContent value="drivers" className="mt-4">
        <Suspense fallback={<Skeleton className="h-[500px] w-full" />}>
          <DriverManagement />
        </Suspense>
      </TabsContent>
      <TabsContent value="attendance" className="mt-4">
        <Suspense fallback={<Skeleton className="h-[500px] w-full" />}>
          <AttendanceRecords />
        </Suspense>
      </TabsContent>
    </Tabs>
  );
}
