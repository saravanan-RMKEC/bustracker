"use client";

import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";
import { MapsApiProvider } from "@/app/maps-api-provider";
import { Card } from '@/components/ui/card';

const MapView = dynamic(() => import('./map-view'), { 
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-lg" />
});

export default function ParentMap() {
  return (
    <Card id="map" className="h-[400px] lg:h-[600px]">
      <MapsApiProvider>
        <MapView />
      </MapsApiProvider>
    </Card>
  );
}
