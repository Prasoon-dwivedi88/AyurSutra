import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar, Heart, Users, Activity, Bell, Star, Leaf, Timer } from "lucide-react";
import Navigation from "@/components/Navigation";
import PatientDashboard from "@/components/PatientDashboard";
import PractitionerDashboard from "@/components/PractitionerDashboard";
import TherapyScheduler from "@/components/TherapyScheduler";
import ProgressVisualization from "@/components/ProgressVisualization";
import NotificationCenter from "@/components/NotificationCenter";

const Index = () => {
  const [activeTab, setActiveTab] = useState("patient");
  const [userRole, setUserRole] = useState<"patient" | "practitioner">("patient");

  return (
    <div className="min-h-screen bg-gradient-earth">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center">
                <Leaf className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  AyurSutra
                </h1>
                <p className="text-sm text-muted-foreground">Panchakarma Management System</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="text-accent">
                <Activity className="h-3 w-3 mr-1" />
                {userRole === "patient" ? "Patient Portal" : "Practitioner Dashboard"}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setUserRole(userRole === "patient" ? "practitioner" : "patient")}
              >
                Switch to {userRole === "patient" ? "Practitioner" : "Patient"} View
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Welcome Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">
              Welcome to Your Healing Journey
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Experience the ancient wisdom of Panchakarma with modern technology. 
              Track your progress, schedule therapies, and stay connected with your wellness journey.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="gradient-card shadow-card border-0 hover:shadow-glow transition-smooth">
                <CardContent className="p-6 text-center">
                  <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Smart Scheduling</h3>
                  <p className="text-sm text-muted-foreground">Automated therapy planning with personalized recommendations</p>
                </CardContent>
              </Card>
              
              <Card className="gradient-card shadow-card border-0 hover:shadow-glow transition-smooth">
                <CardContent className="p-6 text-center">
                  <Heart className="h-8 w-8 text-accent mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Progress Tracking</h3>
                  <p className="text-sm text-muted-foreground">Real-time monitoring of your healing journey</p>
                </CardContent>
              </Card>
              
              <Card className="gradient-card shadow-card border-0 hover:shadow-glow transition-smooth">
                <CardContent className="p-6 text-center">
                  <Bell className="h-8 w-8 text-warning mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Smart Notifications</h3>
                  <p className="text-sm text-muted-foreground">Timely reminders for pre & post-therapy care</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="pb-12 px-4">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-md grid-cols-4 bg-muted/50">
                <TabsTrigger value="patient" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Dashboard
                </TabsTrigger>
                <TabsTrigger value="schedule" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Schedule
                </TabsTrigger>
                <TabsTrigger value="progress" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Progress
                </TabsTrigger>
                <TabsTrigger value="notifications" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Alerts
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="patient" className="space-y-6">
              {userRole === "patient" ? <PatientDashboard /> : <PractitionerDashboard />}
            </TabsContent>
            
            <TabsContent value="schedule" className="space-y-6">
              <TherapyScheduler userRole={userRole} />
            </TabsContent>
            
            <TabsContent value="progress" className="space-y-6">
              <ProgressVisualization />
            </TabsContent>
            
            <TabsContent value="notifications" className="space-y-6">
              <NotificationCenter />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Leaf className="h-5 w-5 text-primary" />
            <span className="font-semibold text-primary">AyurSutra</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Bridging ancient Ayurvedic wisdom with modern healthcare technology
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;