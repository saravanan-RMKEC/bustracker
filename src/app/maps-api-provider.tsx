'use client';
import { APIProvider } from '@vis.gl/react-google-maps';
import type { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';

export function MapsApiProvider({ children }: { children: ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <Card className="h-full w-full">
        <CardContent className="flex h-full flex-col items-center justify-center p-6">
          <p className="text-center text-muted-foreground">
            Google Maps API key is missing.
          </p>
          <p className="text-center text-xs text-muted-foreground/80 mt-2">
            Please add <code className="font-mono bg-muted px-1 py-0.5 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to your environment variables.
          </p>
        </CardContent>
      </Card>
    );
  }

  return <APIProvider apiKey={apiKey}>{children}</APIProvider>;
}
