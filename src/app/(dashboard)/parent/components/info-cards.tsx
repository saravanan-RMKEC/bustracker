import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, User, Route } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { drivers, routes } from "@/lib/data";

export default function InfoCards() {
  const driver = drivers.find(d => d.id === 'driver-1');
  const route = routes.find(r => r.id === 'route-A');
  
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Alerts</CardTitle>
          <Bell className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-lg font-bold">Bus is 5 minutes away</div>
          <p className="text-xs text-muted-foreground">Next Stop: Oak Street & 1st Ave</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Driver & Route</CardTitle>
          <User className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src={driver?.imageUrl} alt={driver?.name} data-ai-hint="man portrait"/>
              <AvatarFallback>{driver?.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-md font-semibold">{driver?.name}</p>
              <p className="text-xs text-muted-foreground">{route?.routeName}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
