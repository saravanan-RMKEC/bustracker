
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { attendanceLogs, students } from "@/lib/data";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

export default function AttendanceLog() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const child = students.find(s => s.id === 'student-007');
  const childLogs = attendanceLogs.filter(log => log.studentId === child?.id);

  return (
    <Card id="attendance" className="h-full">
      <CardHeader>
        <CardTitle>Attendance for {child?.name}</CardTitle>
        <CardDescription>Recent boarding and drop-off history.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {childLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>
                  <Badge variant={log.status === 'boarded' ? 'default' : 'secondary'} className="capitalize">
                    {log.status === 'boarded' ? 
                      <ArrowUpRight className="mr-1 h-3 w-3" /> :
                      <ArrowDownRight className="mr-1 h-3 w-3" />
                    }
                    {log.status}
                  </Badge>
                </TableCell>
                <TableCell>{isClient ? format(new Date(log.timestamp), "MMM d, yyyy") : ''}</TableCell>
                <TableCell>{isClient ? format(new Date(log.timestamp), "h:mm a") : ''}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
