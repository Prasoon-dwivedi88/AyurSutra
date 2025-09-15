import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, AlertCircle, Calendar, Heart, Smartphone, Mail, MessageSquare, Clock, CheckCircle, X } from "lucide-react";

const NotificationCenter = () => {
  const [notificationSettings, setNotificationSettings] = useState({
    sessionReminders: true,
    preparationAlerts: true,
    progressUpdates: true,
    appointmentChanges: true,
    wellnessCheckins: false,
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true
  });

  const activeNotifications = [
    {
      id: 1,
      type: "urgent",
      title: "Pre-Session Preparation Required",
      message: "Your Abhyangar session is in 2 hours. Please have a light breakfast and arrive 15 minutes early.",
      time: "2 hours",
      action: "View Guidelines",
      icon: AlertCircle,
      color: "border-destructive bg-destructive/5"
    },
    {
      id: 2,
      type: "reminder",
      title: "Tomorrow's Session Confirmed",
      message: "Swedana therapy scheduled with Dr. Rajesh Kumar at 11:30 AM in Steam Room A.",
      time: "1 day",
      action: "View Details",
      icon: Calendar,
      color: "border-primary bg-primary/5"
    },
    {
      id: 3,
      type: "wellness",
      title: "Weekly Progress Update",
      message: "Your energy levels have improved by 15% this week. Keep up the excellent progress!",
      time: "3 hours",
      action: "View Progress",
      icon: Heart,
      color: "border-success bg-success/5"
    },
    {
      id: 4,
      type: "info",
      title: "Dietary Guidelines Updated",
      message: "New personalized nutrition recommendations are available based on your current treatment phase.",
      time: "1 day",
      action: "Read More",
      icon: Bell,
      color: "border-warning bg-warning/5"
    }
  ];

  const recentAlerts = [
    {
      id: 1,
      title: "Session Completed",
      message: "Shirodhara therapy completed. Please provide feedback.",
      time: "2 days ago",
      status: "completed"
    },
    {
      id: 2,
      title: "Appointment Rescheduled",
      message: "Your Nasya session has been moved to 2:00 PM tomorrow.",
      time: "3 days ago",
      status: "updated"
    },
    {
      id: 3,
      title: "Progress Milestone",
      message: "Congratulations! You've completed the Purvakarma phase.",
      time: "1 week ago",
      status: "achievement"
    }
  ];

  const preSessionGuidelines = [
    {
      therapy: "Abhyangar",
      timeframe: "2-3 hours before",
      guidelines: [
        "Have a light, easily digestible meal",
        "Avoid cold drinks and foods",
        "Wear comfortable, loose clothing",
        "Arrive with a calm, relaxed mindset"
      ]
    },
    {
      therapy: "Swedana",
      timeframe: "1-2 hours before",
      guidelines: [
        "Stay well hydrated",
        "Avoid heavy meals",
        "Remove all jewelry and accessories",
        "Inform practitioner of any discomfort"
      ]
    },
    {
      therapy: "Nasya",
      timeframe: "Morning of treatment",
      guidelines: [
        "Empty stomach required",
        "No nasal congestion or cold",
        "Avoid strong fragrances",
        "Practice gentle breathing exercises"
      ]
    }
  ];

  const postSessionCare = [
    {
      title: "Rest Period",
      description: "Allow 30-60 minutes of rest after treatment",
      duration: "Immediate"
    },
    {
      title: "Hydration",
      description: "Drink warm water or herbal teas",
      duration: "2-3 hours"
    },
    {
      title: "Diet Guidelines",
      description: "Follow prescribed dietary recommendations",
      duration: "24 hours"
    },
    {
      title: "Activity Restrictions",
      description: "Avoid strenuous activities and exposure",
      duration: "24-48 hours"
    }
  ];

  const handleDismissNotification = (id: number) => {
    // Handle notification dismissal
    console.log(`Dismissing notification ${id}`);
  };

  const handleSettingChange = (setting: string, value: boolean) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Notification Overview */}
      <Card className="gradient-card shadow-card border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Notification Center</h2>
              <p className="text-muted-foreground mb-4">
                Stay informed about your treatment schedule and wellness journey
              </p>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  <Bell className="h-3 w-3 mr-1" />
                  {activeNotifications.length} Active Alerts
                </Badge>
                <Badge variant="outline">All Systems Monitoring</Badge>
              </div>
            </div>
            <div className="float-gentle">
              <div className="h-20 w-20 rounded-full gradient-healing flex items-center justify-center">
                <Bell className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="active" className="space-y-6">
        <div className="flex justify-center">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-muted/50">
            <TabsTrigger value="active" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Active
            </TabsTrigger>
            <TabsTrigger value="guidelines" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Guidelines
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Settings
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Active Notifications */}
        <TabsContent value="active" className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-primary" />
                Current Alerts
              </CardTitle>
              <CardDescription>Important notifications requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeNotifications.map((notification) => {
                  const Icon = notification.icon;
                  return (
                    <Card key={notification.id} className={`border-l-4 ${notification.color} hover:shadow-soft transition-smooth`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3 flex-1">
                            <Icon className="h-5 w-5 mt-0.5 text-current" />
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{notification.title}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                              <div className="flex items-center justify-between">
                                <p className="text-xs text-muted-foreground flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {notification.time} ago
                                </p>
                                <div className="flex space-x-2">
                                  <Button variant="outline" size="sm">
                                    {notification.action}
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    onClick={() => handleDismissNotification(notification.id)}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Alerts History */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Previously handled notifications and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <p className="text-xs text-muted-foreground">{alert.message}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Guidelines */}
        <TabsContent value="guidelines" className="space-y-6">
          {/* Pre-Session Guidelines */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-primary" />
                Pre-Session Preparation Guidelines
              </CardTitle>
              <CardDescription>Essential preparation steps for each therapy type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {preSessionGuidelines.map((guideline, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">{guideline.therapy}</h4>
                        <Badge variant="secondary">{guideline.timeframe}</Badge>
                      </div>
                      <ul className="space-y-2">
                        {guideline.guidelines.map((item, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <span className="inline-block w-1 h-1 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Post-Session Care */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-5 w-5 mr-2 text-accent" />
                Post-Session Care Instructions
              </CardTitle>
              <CardDescription>Important care steps to maximize treatment benefits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {postSessionCare.map((care, index) => (
                  <Card key={index} className="border hover:shadow-soft transition-smooth">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-primary-foreground">{index + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">{care.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{care.description}</p>
                          <Badge variant="outline" className="text-xs">{care.duration}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings */}
        <TabsContent value="settings" className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Customize how and when you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Notification Types */}
              <div className="space-y-4">
                <h4 className="font-semibold">Notification Types</h4>
                {[
                  { key: "sessionReminders", label: "Session Reminders", description: "Get notified before upcoming therapy sessions" },
                  { key: "preparationAlerts", label: "Preparation Alerts", description: "Reminders for pre and post-session care" },
                  { key: "progressUpdates", label: "Progress Updates", description: "Weekly wellness and treatment progress reports" },
                  { key: "appointmentChanges", label: "Appointment Changes", description: "Alerts for schedule modifications or cancellations" },
                  { key: "wellnessCheckins", label: "Wellness Check-ins", description: "Daily prompts to track your wellness metrics" }
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between space-x-3 p-3 rounded-lg border">
                    <div className="flex-1">
                      <Label htmlFor={setting.key} className="font-medium">{setting.label}</Label>
                      <p className="text-sm text-muted-foreground">{setting.description}</p>
                    </div>
                    <Switch
                      id={setting.key}
                      checked={notificationSettings[setting.key as keyof typeof notificationSettings]}
                      onCheckedChange={(checked) => handleSettingChange(setting.key, checked)}
                    />
                  </div>
                ))}
              </div>

              {/* Delivery Methods */}
              <div className="space-y-4">
                <h4 className="font-semibold">Delivery Methods</h4>
                {[
                  { key: "pushNotifications", label: "Push Notifications", icon: Smartphone, description: "Instant notifications on your device" },
                  { key: "emailNotifications", label: "Email Notifications", icon: Mail, description: "Receive updates in your email inbox" },
                  { key: "smsNotifications", label: "SMS Notifications", icon: MessageSquare, description: "Text message alerts to your phone" }
                ].map((method) => {
                  const Icon = method.icon;
                  return (
                    <div key={method.key} className="flex items-center justify-between space-x-3 p-3 rounded-lg border">
                      <div className="flex items-center space-x-3 flex-1">
                        <Icon className="h-5 w-5 text-primary" />
                        <div>
                          <Label htmlFor={method.key} className="font-medium">{method.label}</Label>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                      <Switch
                        id={method.key}
                        checked={notificationSettings[method.key as keyof typeof notificationSettings]}
                        onCheckedChange={(checked) => handleSettingChange(method.key, checked)}
                      />
                    </div>
                  );
                })}
              </div>

              <Button className="w-full">Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NotificationCenter;