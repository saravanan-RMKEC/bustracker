"use client";

import InfoCards from "./components/info-cards";
import AttendanceLog from "./components/attendance-log";
import ParentMap from "./components/parent-map";

export default function ParentDashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <ParentMap />
        <InfoCards />
      </div>
      <div className="lg:col-span-1">
        <AttendanceLog />
      </div>
    </div>
  );
}
