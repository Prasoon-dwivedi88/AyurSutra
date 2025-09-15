import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Droplets, Leaf, Heart, Star, Activity, ArrowRight } from "lucide-react";

const PatientDashboard = () => {
  const upcomingSessions = [
    {
      id: 1,
      therapy: "Abhyangar",
      date: "Today",
      time: "10:00 AM",
      practitioner: "Dr. Priya Sharma",
      preparation: ["Light breakfast before 8 AM", "Wear comfortable clothing", "Arrive 15 minutes early"],
      type: "Therapeutic Massage"
    },
    {
      id: 2,
      therapy: "Swedana",
      date: "Tomorrow",
      time: "11:30 AM",
      practitioner: "Dr. Rajesh Kumar",
      preparation: ["Avoid heavy meals 2 hours prior", "Stay hydrated", "Inform of any discomfort"],
      type: "Steam Therapy"
    },
    {
      id: 3,
      therapy: "Nasya",
      date: "Dec 18",
      time: "9:00 AM",
      practitioner: "Dr. Priya Sharma",
      preparation: ["Empty stomach required", "No nasal congestion", "Comfortable position"],
      type: "Nasal Administration"
    }
  ];

  const treatmentProgress = {
    currentPhase: "Purvakarma (Preparation)",
    overallProgress: 35,
    sessionsCompleted: 7,
    totalSessions: 20,
    daysRemaining: 13
  };

  const vitalStats = [
    { label: "Energy Level", value: 78, color: "text-success" },
    { label: "Sleep Quality", value: 65, color: "text-primary" },
    { label: "Digestion", value: 82, color: "text-accent" },
    { label: "Stress Level", value: 35, color: "text-warning", inverted: true }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <Card className="gradient-card shadow-card border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Welcome back, Sarah!</h2>
              <p className="text-muted-foreground mb-4">Your healing journey continues today with renewed energy.</p>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  <Leaf className="h-3 w-3 mr-1" />
                  Active Treatment
                </Badge>
                <Badge variant="outline">Day 7 of 20</Badge>
              </div>
            </div>
            <div className="float-gentle">
              <div className="h-20 w-20 rounded-full gradient-healing flex items-center justify-center">
                <Heart className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Treatment Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-primary" />
              Treatment Progress
            </CardTitle>
            <CardDescription>Current phase: {treatmentProgress.currentPhase}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Progress</span>
                <span className="font-medium">{treatmentProgress.overallProgress}%</span>
              </div>
              <Progress value={treatmentProgress.overallProgress} className="h-2" />
            </div>
            
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{treatmentProgress.sessionsCompleted}</div>
                <div className="text-xs text-muted-foreground">Sessions Done</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{treatmentProgress.totalSessions}</div>
                <div className="text-xs text-muted-foreground">Total Sessions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">{treatmentProgress.daysRemaining}</div>
                <div className="text-xs text-muted-foreground">Days Left</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="h-5 w-5 mr-2 text-warning" />
              Wellness Metrics
            </CardTitle>
            <CardDescription>Track your daily wellness indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {vitalStats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{stat.label}</span>
                  <span className={`font-medium ${stat.color}`}>
                    {stat.value}%
                  </span>
                </div>
                <Progress 
                  value={stat.inverted ? 100 - stat.value : stat.value} 
                  className="h-2"
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Sessions */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-primary" />
            Upcoming Therapy Sessions
          </CardTitle>
          <CardDescription>Your scheduled treatments and preparation guidelines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingSessions.map((session, index) => (
              <Card key={session.id} className={`${index === 0 ? 'border-primary shadow-glow' : 'border-border'} transition-smooth hover:shadow-soft`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center">
                          <Droplets className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{session.therapy}</h4>
                          <p className="text-sm text-muted-foreground">{session.type}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {session.date}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {session.time}
                        </div>
                        <div>with {session.practitioner}</div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm font-medium">Preparation Guidelines:</p>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {session.preparation.map((item, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="inline-block w-1 h-1 rounded-full bg-primary mt-2 mr-2 flex-shrink-0"></span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="ml-4">
                      <Button variant={index === 0 ? "default" : "outline"} size="sm">
                        {index === 0 ? "View Details" : "Schedule"}
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientDashboard;