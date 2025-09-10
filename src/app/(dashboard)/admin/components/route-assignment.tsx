"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { buses, routes } from "@/lib/data";
import { generateRouteRecommendations } from "../actions";
import { RouteAssignmentRecommendationsOutput } from "@/ai/flows/route-assignment-recommendations";
import { Loader2, Wand2, ChevronsRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function RouteAssignment() {
  const [isPending, startTransition] = useTransition();
  const [recommendations, setRecommendations] = useState<RouteAssignmentRecommendationsOutput | null>(null);
  const { toast } = useToast();

  const handleGenerate = () => {
    startTransition(async () => {
      const result = await generateRouteRecommendations();
      if (result.success) {
        setRecommendations(result.data);
        toast({
          title: "Recommendations Generated",
          description: "AI has suggested optimal bus-to-route assignments.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      }
    });
  };

  const totalStudents = (routeId: string) => routes.find(r => r.id === routeId)?.stops.reduce((sum, stop) => sum + stop.studentCount, 0) || 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Route Assignment</CardTitle>
        <CardDescription>
          Use AI to get efficient bus to route assignments based on capacity, location, and student load.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Available Buses</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Current Route</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buses.map(bus => (
                  <TableRow key={bus.id}>
                    <TableCell>{bus.busNumber}</TableCell>
                    <TableCell>{bus.capacity}</TableCell>
                    <TableCell>
                      <Badge variant={bus.routeId === 'unassigned' ? 'destructive' : 'outline'}>
                        {routes.find(r => r.id === bus.routeId)?.routeName || 'Unassigned'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Routes</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route</TableHead>
                  <TableHead>Stops</TableHead>
                  <TableHead>Students</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map(route => (
                  <TableRow key={route.id}>
                    <TableCell>{route.routeName}</TableCell>
                    <TableCell>{route.stops.length}</TableCell>
                    <TableCell>{totalStudents(route.id)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
        
        <div className="text-center">
          <Button onClick={handleGenerate} disabled={isPending}>
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Recommendations
          </Button>
        </div>

        {recommendations && (
          <div>
            <h3 className="text-lg font-semibold mb-2 text-center">AI Recommendations</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead className="text-center">Assignment</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Justification</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recommendations.map((rec, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{rec.busId}</TableCell>
                    <TableCell className="text-center"><ChevronsRight className="w-5 h-5 text-muted-foreground mx-auto" /></TableCell>
                    <TableCell className="font-medium">{rec.routeId}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{rec.justification}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
