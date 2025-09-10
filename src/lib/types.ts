
export type Location = {
  lat: number;
  lng: number;
};

export interface Driver {
  id: string;
  name: string;
  contact: string;
  licenseNumber: string;
  imageUrl: string;
}

export interface Bus {
  id: string;
  busNumber: string;
  capacity: number;
  currentLocation: Location;
  speed: number; // in km/h
  driverId: string;
  routeId: string;
}

export interface Stop {
  id: string;
  name: string;
  location: Location;
  studentCount: number;
}

export interface Route {
  id: string;
  routeName: string;
  stops: Stop[];
}

export interface Student {
  id: string;
  name: string;
  parentId: string;
  routeId: string;
  stopId: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  timestamp: string;
  status: 'boarded' | 'dropped';
  location: Location;
}
