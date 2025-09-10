
import type { Driver, Bus, Route, Student, Attendance } from './types';

export const drivers: Driver[] = [
  { id: 'driver-1', name: 'John Doe', contact: '+1-202-555-0101', licenseNumber: 'DL12345678', imageUrl: 'https://picsum.photos/seed/driver1/100/100' },
  { id: 'driver-2', name: 'Jane Smith', contact: '+1-202-555-0102', licenseNumber: 'DL23456789', imageUrl: 'https://picsum.photos/seed/driver2/100/100' },
  { id: 'driver-3', name: 'Mike Johnson', contact: '+1-202-555-0103', licenseNumber: 'DL34567890', imageUrl: 'https://picsum.photos/seed/driver3/100/100' },
  { id: 'driver-4', name: 'Emily Davis', contact: '+1-202-555-0104', licenseNumber: 'DL45678901', imageUrl: 'https://picsum.photos/seed/driver4/100/100' },
];

export const routes: Route[] = [
  {
    id: 'route-A',
    routeName: 'Route A - North City',
    stops: [
      { id: 'stop-A1', name: 'Oak Street & 1st Ave', location: { lat: 34.06, lng: -118.24 }, studentCount: 5 },
      { id: 'stop-A2', name: 'Pine Street & 3rd Ave', location: { lat: 34.07, lng: -118.25 }, studentCount: 8 },
      { id: 'stop-A3', name: 'Maple Street & 5th Ave', location: { lat: 34.08, lng: -118.26 }, studentCount: 12 },
    ],
  },
  {
    id: 'route-B',
    routeName: 'Route B - South City',
    stops: [
      { id: 'stop-B1', name: 'Elm Street & 2nd Ave', location: { lat: 34.04, lng: -118.23 }, studentCount: 10 },
      { id: 'stop-B2', name: 'Birch Street & 4th Ave', location: { lat: 34.03, lng: -118.22 }, studentCount: 7 },
    ],
  },
  {
    id: 'route-C',
    routeName: 'Route C - East Suburbs',
    stops: [
      { id: 'stop-C1', name: 'Cedar Rd & 10th St', location: { lat: 34.055, lng: -118.20 }, studentCount: 15 },
      { id: 'stop-C2', name: 'Willow Ln & 12th St', location: { lat: 34.065, lng: -118.19 }, studentCount: 9 },
      { id: 'stop-C3', name: 'Spruce Dr & 14th St', location: { lat: 34.075, lng: -118.18 }, studentCount: 6 },
    ],
  },
];

export const buses: Bus[] = [
  { id: 'bus-101', busNumber: '101', capacity: 40, currentLocation: { lat: 34.0522, lng: -118.2437 }, speed: 45, driverId: 'driver-1', routeId: 'route-A' },
  { id: 'bus-102', busNumber: '102', capacity: 30, currentLocation: { lat: 34.035, lng: -118.225 }, speed: 65, driverId: 'driver-2', routeId: 'route-B' },
  { id: 'bus-103', busNumber: '103', capacity: 50, currentLocation: { lat: 34.07, lng: -118.185 }, speed: 50, driverId: 'driver-3', routeId: 'route-C' },
  { id: 'bus-104', busNumber: '104', capacity: 40, currentLocation: { lat: 34.00, lng: -118.20 }, speed: 0, driverId: 'driver-4', routeId: 'unassigned' },
];

export const students: Student[] = [
  { id: 'student-001', name: 'Alice', parentId: 'parent-1', routeId: 'route-A', stopId: 'stop-A1' },
  { id: 'student-002', name: 'Bob', parentId: 'parent-1', routeId: 'route-A', stopId: 'stop-A1' },
  { id: 'student-007', name: 'Charlie (Parent-1 Child)', parentId: 'parent-1', routeId: 'route-A', stopId: 'stop-A3' },
];

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);

export const attendanceLogs: Attendance[] = [
    { id: 'att-1', studentId: 'student-007', timestamp: new Date(new Date().setHours(15, 30, 0, 0)).toISOString(), status: 'dropped', location: { lat: 34.08, lng: -118.26 } },
    { id: 'att-2', studentId: 'student-007', timestamp: new Date(new Date().setHours(8, 0, 0, 0)).toISOString(), status: 'boarded', location: { lat: 34.08, lng: -118.26 } },
    { id: 'att-3', studentId: 'student-007', timestamp: new Date(yesterday.setHours(15, 30, 0, 0)).toISOString(), status: 'dropped', location: { lat: 34.08, lng: -118.26 } },
    { id: 'att-4', studentId: 'student-007', timestamp: new Date(yesterday.setHours(8, 0, 0, 0)).toISOString(), status: 'boarded', location: { lat: 34.08, lng: -118.26 } },
];

export const allAttendanceLogs: Attendance[] = [
    ...attendanceLogs,
    { id: 'att-5', studentId: 'student-001', timestamp: new Date(new Date().setHours(8, 5, 0, 0)).toISOString(), status: 'boarded', location: { lat: 34.06, lng: -118.24 } },
    { id: 'att-6', studentId: 'student-002', timestamp: new Date(new Date().setHours(8, 5, 0, 0)).toISOString(), status: 'boarded', location: { lat: 34.06, lng: -118.24 } },
];
