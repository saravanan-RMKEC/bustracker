"use client";

import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";
import { MapsApiProvider } from "@/app/maps-api-provider";
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Map } from 'lucide-react';

const FleetMap = dynamic(() => import('./fleet-map'), { 
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />
});

export default function AdminMap() {
  return (
    <Card className="h-[400px] lg:h-[600px]">
       <CardHeader className="absolute top-2 left-2 z-10 bg-background/80 p-2 rounded-lg">
            <CardTitle className="text-lg flex items-center gap-2"><Map className="w-5 h-5"/> Fleet Map</CardTitle>
        </CardHeader>
      <MapsApiProvider>
        <FleetMap />
      </MapsApiProvider>
    </Card>
  );
}
