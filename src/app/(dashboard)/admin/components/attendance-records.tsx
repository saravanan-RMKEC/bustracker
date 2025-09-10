import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { allAttendanceLogs, students, routes } from "@/lib/data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

export default function AttendanceRecords() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Attendance Records</CardTitle>
        <CardDescription>A log of all student boarding and drop-off events.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Route</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allAttendanceLogs.map(log => {
              const student = students.find(s => s.id === log.studentId);
              const route = routes.find(r => r.id === student?.routeId);
              return (
                <TableRow key={log.id}>
                  <TableCell className="font-medium">{student?.name || 'Unknown'}</TableCell>
                  <TableCell>{route?.routeName || 'N/A'}</TableCell>
                  <TableCell>
                    <Badge variant={log.status === 'boarded' ? 'default' : 'secondary'} className="capitalize">{log.status}</Badge>
                  </TableCell>
                  <TableCell>{format(new Date(log.timestamp), "MMM d, yyyy")}</TableCell>
                  <TableCell>{format(new Date(log.timestamp), "h:mm a")}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
