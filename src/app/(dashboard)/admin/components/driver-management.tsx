"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, Trash2 } from "lucide-react";
import { drivers as initialDrivers, buses as initialBuses } from "@/lib/data";
import type { Driver, Bus } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import AddDriverForm from "./add-driver-form";
import type { AddDriverFormData } from "./add-driver-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export default function DriverManagement() {
  const [drivers, setDrivers] = useState<Driver[]>(initialDrivers);
  const [buses, setBuses] = useState<Bus[]>(initialBuses);
  const [isAddDriverOpen, setIsAddDriverOpen] = useState(false);
  const { toast } = useToast();

  const handleRemoveDriver = (driverId: string) => {
    // Also unassign the bus if the driver was assigned to one
    setBuses(prevBuses => prevBuses.map(bus => bus.driverId === driverId ? { ...bus, driverId: 'unassigned' } : bus));
    setDrivers(prevDrivers => prevDrivers.filter(driver => driver.id !== driverId));
    
    toast({
      title: "Driver Removed",
      description: "The driver has been removed from the list.",
    });
  };

  const handleAddDriver = (data: AddDriverFormData) => {
    const newDriverId = `driver-${Date.now()}`;
    const newDriver: Driver = {
      id: newDriverId,
      name: data.name,
      contact: data.contact,
      licenseNumber: data.licenseNumber,
      imageUrl: `https://picsum.photos/seed/${Math.random()}/100/100`,
    };

    setDrivers(prevDrivers => [newDriver, ...prevDrivers]);

    if (data.busId) {
      setBuses(prevBuses => 
        prevBuses.map(bus => 
          bus.id === data.busId ? { ...bus, driverId: newDriverId } : bus
        )
      );
    }
    
    setIsAddDriverOpen(false);
    toast({
      title: "Driver Added",
      description: `${data.name} has been added to the list.`,
    });
  };

  const unassignedBuses = buses.filter(bus => !drivers.some(d => d.id === bus.driverId) || bus.driverId === 'unassigned');

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Driver Management</CardTitle>
                <CardDescription>Add, view, and manage driver profiles.</CardDescription>
            </div>
             <Dialog open={isAddDriverOpen} onOpenChange={setIsAddDriverOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Add Driver
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Driver</DialogTitle>
                  <DialogDescription>
                    Enter the details for the new driver. Click save when you're done.
                  </DialogDescription>
                </DialogHeader>
                <AddDriverForm onDriverAdded={handleAddDriver} availableBuses={unassignedBuses} />
              </DialogContent>
            </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Driver</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>License No.</TableHead>
              <TableHead>Assigned Bus</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {drivers.map(driver => {
              const assignedBus = buses.find(bus => bus.driverId === driver.id);
              return (
                <TableRow key={driver.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={driver.imageUrl} alt={driver.name} data-ai-hint="person portrait" />
                        <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{driver.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{driver.contact}</TableCell>
                  <TableCell>{driver.licenseNumber}</TableCell>
                  <TableCell>
                    {assignedBus ? (
                      <Badge variant="secondary">Bus {assignedBus.busNumber}</Badge>
                    ) : (
                      <Badge variant="outline">Unassigned</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <AlertDialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit Profile</DropdownMenuItem>
                          <DropdownMenuItem>Re-assign Bus</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Remove Driver
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently remove the
                            driver from the list and unassign their bus.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleRemoveDriver(driver.id)}
                            className="bg-destructive hover:bg-destructive/90"
                          >
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
