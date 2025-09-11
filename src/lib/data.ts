
import type { Driver, Bus, Route, Student, Attendance } from './types';

export const drivers: Driver[] = [
  { id: 'driver-1', name: 'Kumar Selvan', contact: '+919876543210', licenseNumber: 'DL12345678', imageUrl: 'https://picsum.photos/seed/driver1/100/100' },
  { id: 'driver-2', name: 'Priya Murugan', contact: '+919876543211', licenseNumber: 'DL23456789', imageUrl: 'https://picsum.photos/seed/driver2/100/100' },
  { id: 'driver-3', name: 'Arun Karthik', contact: '+919876543212', licenseNumber: 'DL34567890', imageUrl: 'https://picsum.photos/seed/driver3/100/100' },
  { id: 'driver-4', name: 'Meena Suresh', contact: '+919876543213', licenseNumber: 'DL45678901', imageUrl: 'https://picsum.photos/seed/driver4/100/100' },
];

export const routes: Route[] = [
  {
    id: 'route-A',
    routeName: 'Route A - T. Nagar to Velachery',
    stops: [
      { id: 'stop-A1', name: 'Panagal Park', location: { lat: 13.038, lng: 80.231 }, studentCount: 5 },
      { id: 'stop-A2', name: 'Saidapet', location: { lat: 13.021, lng: 80.223 }, studentCount: 8 },
      { id: 'stop-A3', name: 'Guindy', location: { lat: 13.006, lng: 80.215 }, studentCount: 12 },
    ],
  },
  {
    id: 'route-B',
    routeName: 'Route B - Adyar to Marina Beach',
    stops: [
      { id: 'stop-B1', name: 'Besant Nagar', location: { lat: 13.000, lng: 80.269 }, studentCount: 10 },
      { id: 'stop-B2', name: 'Mylapore', location: { lat: 13.033, lng: 80.270 }, studentCount: 7 },
    ],
  },
  {
    id: 'route-C',
    routeName: 'Route C - Anna Nagar to Koyambedu',
    stops: [
      { id: 'stop-C1', name: 'Thirumangalam', location: { lat: 13.084, lng: 80.203 }, studentCount: 15 },
      { id: 'stop-C2', name: 'CMBT', location: { lat: 13.067, lng: 80.194 }, studentCount: 9 },
      { id: 'stop-C3', name: 'Vadapalani', location: { lat: 13.051, lng: 80.213 }, studentCount: 6 },
    ],
  },
];

export const buses: Bus[] = [
  { id: 'bus-101', busNumber: '101', capacity: 40, currentLocation: { lat: 13.04, lng: 80.23 }, speed: 45, driverId: 'driver-1', routeId: 'route-A' },
  { id: 'bus-102', busNumber: '102', capacity: 30, currentLocation: { lat: 13.01, lng: 80.27 }, speed: 65, driverId: 'driver-2', routeId: 'route-B' },
  { id: 'bus-103', busNumber: '103', capacity: 50, currentLocation: { lat: 13.08, lng: 80.20 }, speed: 50, driverId: 'driver-3', routeId: 'route-C' },
  { id: 'bus-104', busNumber: '104', capacity: 40, currentLocation: { lat: 13.00, lng: 80.20 }, speed: 0, driverId: 'driver-4', routeId: 'unassigned' },
];

export const students: Student[] = [
  { id: 'student-001', name: 'Ananya', parentId: 'parent-1', routeId: 'route-A', stopId: 'stop-A1' },
  { id: 'student-002', name: 'Bala', parentId: 'parent-1', routeId: 'route-A', stopId: 'stop-A1' },
  { id: 'student-007', name: 'Sanjay (Parent-1 Child)', parentId: 'parent-1', routeId: 'route-A', stopId: 'stop-A3' },
];

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);

export const attendanceLogs: Attendance[] = [
    { id: 'att-1', studentId: 'student-007', timestamp: new Date(new Date().setHours(15, 30, 0, 0)).toISOString(), status: 'dropped', location: { lat: 13.006, lng: 80.215 } },
    { id: 'att-2', studentId: 'student-007', timestamp: new Date(new Date().setHours(8, 0, 0, 0)).toISOString(), status: 'boarded', location: { lat: 13.006, lng: 80.215 } },
    { id: 'att-3', studentId: 'student-007', timestamp: new Date(yesterday.setHours(15, 30, 0, 0)).toISOString(), status: 'dropped', location: { lat: 13.006, lng: 80.215 } },
    { id: 'att-4', studentId: 'student-007', timestamp: new Date(yesterday.setHours(8, 0, 0, 0)).toISOString(), status: 'boarded', location: { lat: 13.006, lng: 80.215 } },
];

export const allAttendanceLogs: Attendance[] = [
    ...attendanceLogs,
    { id: 'att-5', studentId: 'student-001', timestamp: new Date(new Date().setHours(8, 5, 0, 0)).toISOString(), status: 'boarded', location: { lat: 13.038, lng: 80.231 } },
    { id: 'att-6', studentId: 'student-002', timestamp: new Date(new Date().setHours(8, 5, 0, 0)).toISOString(), status: 'boarded', location: { lat: 13.038, lng: 80.231 } },
];
