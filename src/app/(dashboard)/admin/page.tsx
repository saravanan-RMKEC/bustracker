
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FleetOverview from "./components/fleet-overview";
import RouteAssignment from "./components/route-assignment";
import DriverManagement from "./components/driver-management";
import AttendanceRecords from "./components/attendance-records";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchParams, useRouter, usePathname } from "next/navigation";


export default function AdminDashboardPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'fleet';

  const handleTabChange = (newTab: string) => {
    router.push(`${pathname}?tab=${newTab}`);
  };

  return (
    <Tabs value={tab} onValueChange={handleTabChange} className="w-full">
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
