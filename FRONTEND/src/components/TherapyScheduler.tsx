import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, User, MapPin, Plus, Filter, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TherapySchedulerProps {
  userRole: "patient" | "practitioner";
}

const TherapyScheduler = ({ userRole }: TherapySchedulerProps) => {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedTherapy, setSelectedTherapy] = useState<string>("");

  const therapies = [
    { id: "abhyangar", name: "Abhyangar", duration: "60 min", description: "Full body oil massage" },
    { id: "swedana", name: "Swedana", duration: "30 min", description: "Herbal steam therapy" },
    { id: "shirodhara", name: "Shirodhara", duration: "45 min", description: "Oil pouring therapy" },
    { id: "nasya", name: "Nasya", duration: "20 min", description: "Nasal administration" },
    { id: "basti", name: "Basti", duration: "40 min", description: "Medicated enema" },
    { id: "virechana", name: "Virechana", duration: "3 hours", description: "Therapeutic purgation" }
  ];

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
  ];

  const practitioners = [
    { id: "priya", name: "Dr. Priya Sharma", speciality: "Panchakarma Specialist", experience: "15 years" },
    { id: "rajesh", name: "Dr. Rajesh Kumar", speciality: "Ayurvedic Physician", experience: "12 years" },
    { id: "anita", name: "Dr. Anita Patel", speciality: "Wellness Consultant", experience: "8 years" }
  ];

  const upcomingSchedule = [
    {
      id: 1,
      patient: "Sarah Johnson",
      therapy: "Abhyangar",
      date: "Dec 16",
      time: "10:00 AM",
      practitioner: "Dr. Priya Sharma",
      room: "Treatment Room 1",
      status: "confirmed"
    },
    {
      id: 2,
      patient: "Michael Chen",
      therapy: "Swedana",
      date: "Dec 16",
      time: "11:30 AM",
      practitioner: "Dr. Rajesh Kumar",
      room: "Steam Room A",
      status: "confirmed"
    },
    {
      id: 3,
      patient: "Emma Wilson",
      therapy: "Shirodhara",
      date: "Dec 16",
      time: "2:00 PM",
      practitioner: "Dr. Priya Sharma",
      room: "Treatment Room 2",
      status: "pending"
    }
  ];

  const handleScheduleSession = () => {
    if (!selectedDate || !selectedTime || !selectedTherapy) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to schedule your session.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Session Scheduled!",
      description: `Your ${therapies.find(t => t.id === selectedTherapy)?.name} session has been scheduled for ${selectedDate} at ${selectedTime}.`,
    });

    // Reset form
    setSelectedDate("");
    setSelectedTime("");
    setSelectedTherapy("");
  };

  return (
    <div className="space-y-6">
      {/* Scheduling Form */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-primary" />
            {userRole === "patient" ? "Schedule Your Therapy" : "Schedule Patient Session"}
          </CardTitle>
          <CardDescription>
            {userRole === "patient" 
              ? "Book your next Panchakarma therapy session with ease"
              : "Manage and schedule therapy sessions for your patients"
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Date Selection */}
            <div className="space-y-2">
              <Label htmlFor="date">Select Date</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full"
              />
            </div>

            {/* Time Selection */}
            <div className="space-y-2">
              <Label>Select Time</Label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose time slot" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>{time}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Therapy Selection */}
            <div className="space-y-2">
              <Label>Select Therapy</Label>
              <Select value={selectedTherapy} onValueChange={setSelectedTherapy}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose therapy" />
                </SelectTrigger>
                <SelectContent>
                  {therapies.map((therapy) => (
                    <SelectItem key={therapy.id} value={therapy.id}>
                      {therapy.name} ({therapy.duration})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Practitioner Selection (for patients) */}
          {userRole === "patient" && (
            <div className="space-y-2">
              <Label>Preferred Practitioner (Optional)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose practitioner or leave for auto-assignment" />
                </SelectTrigger>
                <SelectContent>
                  {practitioners.map((practitioner) => (
                    <SelectItem key={practitioner.id} value={practitioner.id}>
                      {practitioner.name} - {practitioner.speciality}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Patient Selection (for practitioners) */}
          {userRole === "practitioner" && (
            <div className="space-y-2">
              <Label>Select Patient</Label>
              <div className="flex space-x-2">
                <Input placeholder="Search patient name..." className="flex-1" />
                <Button variant="outline" size="icon">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          <Button onClick={handleScheduleSession} className="w-full md:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Schedule Session
          </Button>
        </CardContent>
      </Card>

      {/* Available Therapies */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Available Therapies</CardTitle>
          <CardDescription>Learn about our Panchakarma treatment options</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {therapies.map((therapy) => (
              <Card key={therapy.id} className="border hover:shadow-soft transition-smooth cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{therapy.name}</h4>
                    <Badge variant="secondary">{therapy.duration}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{therapy.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Schedule Overview */}
      <Card className="shadow-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2 text-primary" />
              {userRole === "patient" ? "Your Upcoming Sessions" : "Today's Schedule"}
            </CardTitle>
            <CardDescription>
              {userRole === "patient" 
                ? "Review your scheduled therapy sessions"
                : "Manage today's patient appointments"
              }
            </CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-1" />
              Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingSchedule.map((session) => (
              <Card key={session.id} className="border hover:shadow-soft transition-smooth">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center">
                        <User className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{userRole === "patient" ? session.therapy : session.patient}</h4>
                        <p className="text-sm text-muted-foreground">
                          {userRole === "patient" ? `with ${session.practitioner}` : session.therapy}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-1">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {session.date}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {session.time}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {session.room}
                        </div>
                      </div>
                      <Badge variant={session.status === "confirmed" ? "default" : "secondary"}>
                        {session.status}
                      </Badge>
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

export default TherapyScheduler;