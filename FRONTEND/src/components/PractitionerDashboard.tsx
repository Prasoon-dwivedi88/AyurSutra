import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Users, Calendar, Clock, Activity, AlertCircle, Star, TrendingUp, CheckCircle } from "lucide-react";

const PractitionerDashboard = () => {
  const todayStats = {
    totalPatients: 12,
    completedSessions: 8,
    upcomingSessions: 4,
    newConsultations: 2
  };

  const patients = [
    {
      id: 1,
      name: "Sarah Johnson",
      therapy: "Panchakarma Full Course",
      progress: 35,
      nextSession: "10:00 AM",
      status: "active",
      phase: "Purvakarma",
      priority: "high"
    },
    {
      id: 2,
      name: "Michael Chen",
      therapy: "Abhyangar Series",
      progress: 75,
      nextSession: "11:30 AM",
      status: "active",
      phase: "Pradhanakarma",
      priority: "normal"
    },
    {
      id: 3,
      name: "Emma Wilson",
      therapy: "Shirodhara Treatment",
      progress: 90,
      nextSession: "2:00 PM",
      status: "completing",
      phase: "Paschatkarma",
      priority: "low"
    },
    {
      id: 4,
      name: "David Kumar",
      therapy: "Initial Consultation",
      progress: 0,
      nextSession: "3:30 PM",
      status: "new",
      phase: "Assessment",
      priority: "high"
    }
  ];

  const alerts = [
    {
      id: 1,
      type: "urgent",
      message: "Sarah Johnson requires pre-session vital check",
      time: "9:45 AM"
    },
    {
      id: 2,
      type: "reminder",
      message: "Prepare Nasya medication for afternoon sessions",
      time: "1:00 PM"
    },
    {
      id: 3,
      type: "update",
      message: "New patient intake form completed - David Kumar",
      time: "Just now"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-success/10 text-success border-success/20";
      case "completing": return "bg-primary/10 text-primary border-primary/20";
      case "new": return "bg-warning/10 text-warning border-warning/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "border-l-destructive";
      case "normal": return "border-l-primary";
      case "low": return "border-l-muted";
      default: return "border-l-muted";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <Card className="gradient-card shadow-card border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Good morning, Dr. Priya!</h2>
              <p className="text-muted-foreground mb-4">Ready to continue healing journeys today</p>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  <Activity className="h-3 w-3 mr-1" />
                  {todayStats.totalPatients} Patients Today
                </Badge>
                <Badge variant="outline">{todayStats.completedSessions} Sessions Complete</Badge>
              </div>
            </div>
            <div className="float-gentle">
              <div className="h-20 w-20 rounded-full gradient-healing flex items-center justify-center">
                <Users className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card hover:shadow-glow transition-smooth">
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{todayStats.totalPatients}</div>
            <div className="text-sm text-muted-foreground">Total Patients</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-glow transition-smooth">
          <CardContent className="p-4 text-center">
            <CheckCircle className="h-8 w-8 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold">{todayStats.completedSessions}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-glow transition-smooth">
          <CardContent className="p-4 text-center">
            <Clock className="h-8 w-8 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold">{todayStats.upcomingSessions}</div>
            <div className="text-sm text-muted-foreground">Upcoming</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-card hover:shadow-glow transition-smooth">
          <CardContent className="p-4 text-center">
            <Star className="h-8 w-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold">{todayStats.newConsultations}</div>
            <div className="text-sm text-muted-foreground">New Consults</div>
          </CardContent>
        </Card>
      </div>

      {/* Patient Management */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-primary" />
                Today's Patient Schedule
              </CardTitle>
              <CardDescription>Monitor treatment progress and upcoming sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {patients.map((patient) => (
                  <Card key={patient.id} className={`border-l-4 ${getPriorityColor(patient.priority)} hover:shadow-soft transition-smooth`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div>
                            <h4 className="font-semibold">{patient.name}</h4>
                            <p className="text-sm text-muted-foreground">{patient.therapy}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(patient.status)}>
                            {patient.status}
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-1">{patient.nextSession}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Phase: {patient.phase}</span>
                          <span className="font-medium">{patient.progress}% Complete</span>
                        </div>
                        <Progress value={patient.progress} className="h-2" />
                      </div>
                      
                      <div className="flex justify-end mt-3 space-x-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        <Button size="sm">Start Session</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts & Notifications */}
        <div>
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-warning" />
                Priority Alerts
              </CardTitle>
              <CardDescription>Important notifications and reminders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                    alert.type === 'urgent' ? 'border-l-destructive bg-destructive/5' :
                    alert.type === 'reminder' ? 'border-l-warning bg-warning/5' :
                    'border-l-primary bg-primary/5'
                  }`}>
                    <p className="text-sm font-medium mb-1">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" size="sm" className="w-full mt-4">
                View All Notifications
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-card mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-accent" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule New Session
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Add New Patient
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Activity className="h-4 w-4 mr-2" />
                View Reports
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PractitionerDashboard;