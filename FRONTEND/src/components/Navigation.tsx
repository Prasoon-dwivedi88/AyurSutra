import { Bell, Calendar, Heart, Settings, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavigationProps {
  userRole: "patient" | "practitioner";
  onRoleChange: (role: "patient" | "practitioner") => void;
}

const Navigation = ({ userRole, onRoleChange }: NavigationProps) => {
  const notificationCount = 3;

  return (
    <nav className="flex items-center justify-between w-full">
      {/* Logo and Title */}
      <div className="flex items-center space-x-3">
        <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center">
          <Heart className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AyurSutra
          </h1>
          <p className="text-sm text-muted-foreground">Panchakarma Management</p>
        </div>
      </div>

      {/* Navigation Actions */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative hover:bg-primary/10">
          <Bell className="h-5 w-5" />
          {notificationCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {notificationCount}
            </Badge>
          )}
        </Button>

        {/* Quick Schedule */}
        <Button variant="ghost" size="icon" className="hover:bg-primary/10">
          <Calendar className="h-5 w-5" />
        </Button>

        {/* Role Badge */}
        <Badge variant="secondary" className="text-accent">
          {userRole === "patient" ? "Patient Portal" : "Practitioner Dashboard"}
        </Badge>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              {userRole === "patient" ? "Patient Account" : "Practitioner Account"}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onRoleChange(userRole === "patient" ? "practitioner" : "patient")}>
              <User className="mr-2 h-4 w-4" />
              <span>Switch to {userRole === "patient" ? "Practitioner" : "Patient"}</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default Navigation;