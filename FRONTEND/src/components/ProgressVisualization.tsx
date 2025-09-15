import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Activity, Heart, Zap, Brain, Droplets, Calendar, Star } from "lucide-react";

const ProgressVisualization = () => {
  const overallProgress = {
    completionRate: 45,
    currentPhase: "Pradhanakarma",
    daysInTreatment: 12,
    totalDays: 28,
    nextMilestone: "Phase Transition"
  };

  const wellnessMetrics = [
    { 
      name: "Energy Level", 
      current: 78, 
      baseline: 45, 
      target: 85, 
      trend: "up", 
      icon: Zap, 
      color: "text-warning",
      description: "Significant improvement in daily energy"
    },
    { 
      name: "Sleep Quality", 
      current: 72, 
      baseline: 40, 
      target: 80, 
      trend: "up", 
      icon: Brain, 
      color: "text-primary",
      description: "Better sleep duration and quality"
    },
    { 
      name: "Digestion", 
      current: 85, 
      baseline: 60, 
      target: 90, 
      trend: "up", 
      icon: Heart, 
      color: "text-success",
      description: "Improved digestive function"
    },
    { 
      name: "Stress Level", 
      current: 25, 
      baseline: 70, 
      target: 20, 
      trend: "down", 
      icon: Activity, 
      color: "text-accent",
      description: "Reduced stress and anxiety levels"
    }
  ];

  const sessionHistory = [
    { date: "Dec 15", therapy: "Abhyangar", rating: 5, notes: "Very relaxing, felt energized" },
    { date: "Dec 14", therapy: "Swedana", rating: 4, notes: "Good detox, mild fatigue after" },
    { date: "Dec 13", therapy: "Shirodhara", rating: 5, notes: "Excellent for mental clarity" },
    { date: "Dec 12", therapy: "Nasya", rating: 4, notes: "Cleared sinus congestion" },
    { date: "Dec 11", therapy: "Abhyangar", rating: 5, notes: "Deep tissue relief" }
  ];

  const phaseProgress = [
    { phase: "Purvakarma", duration: "Days 1-7", status: "completed", progress: 100 },
    { phase: "Pradhanakarma", duration: "Days 8-21", status: "active", progress: 57 },
    { phase: "Paschatkarma", duration: "Days 22-28", status: "upcoming", progress: 0 }
  ];

  const weeklyTrends = [
    { week: "Week 1", energy: 45, sleep: 40, digestion: 60, stress: 70 },
    { week: "Week 2", energy: 65, sleep: 62, digestion: 75, stress: 45 },
    { week: "Current", energy: 78, sleep: 72, digestion: 85, stress: 25 }
  ];

  return (
    <div className="space-y-6">
      {/* Overall Progress Header */}
      <Card className="gradient-card shadow-card border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Treatment Progress Overview</h2>
              <p className="text-muted-foreground mb-4">
                Day {overallProgress.daysInTreatment} of {overallProgress.totalDays} • {overallProgress.currentPhase} Phase
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Overall Completion</span>
                  <span className="font-medium">{overallProgress.completionRate}%</span>
                </div>
                <Progress value={overallProgress.completionRate} className="h-3" />
              </div>
            </div>
            <div className="float-gentle">
              <div className="h-20 w-20 rounded-full gradient-healing flex items-center justify-center">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="wellness" className="space-y-6">
        <div className="flex justify-center">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-muted/50">
            <TabsTrigger value="wellness" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Wellness
            </TabsTrigger>
            <TabsTrigger value="phases" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Phases
            </TabsTrigger>
            <TabsTrigger value="sessions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Sessions
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Wellness Metrics */}
        <TabsContent value="wellness" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {wellnessMetrics.map((metric, index) => {
              const Icon = metric.icon;
              const improvement = metric.name === "Stress Level" 
                ? metric.baseline - metric.current 
                : metric.current - metric.baseline;
              const improvementPercentage = Math.round((improvement / metric.baseline) * 100);
              
              return (
                <Card key={index} className="shadow-card hover:shadow-glow transition-smooth">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center text-lg">
                        <Icon className={`h-5 w-5 mr-2 ${metric.color}`} />
                        {metric.name}
                      </CardTitle>
                      <Badge variant="secondary" className={`${
                        metric.trend === "up" && metric.name !== "Stress Level" || 
                        metric.trend === "down" && metric.name === "Stress Level"
                          ? "bg-success/10 text-success border-success/20"
                          : "bg-warning/10 text-warning border-warning/20"
                      }`}>
                        {improvementPercentage > 0 ? "+" : ""}{improvementPercentage}%
                      </Badge>
                    </div>
                    <CardDescription>{metric.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-sm text-muted-foreground">Baseline</div>
                        <div className="text-lg font-semibold">{metric.baseline}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Current</div>
                        <div className={`text-lg font-semibold ${metric.color}`}>{metric.current}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Target</div>
                        <div className="text-lg font-semibold">{metric.target}%</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress to Target</span>
                        <span className="font-medium">
                          {Math.round((metric.current / metric.target) * 100)}%
                        </span>
                      </div>
                      <Progress value={(metric.current / metric.target) * 100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Weekly Trends Chart */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Weekly Progress Trends</CardTitle>
              <CardDescription>Track your wellness metrics over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {["Energy", "Sleep", "Digestion", "Stress"].map((metric) => (
                  <div key={metric} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{metric} Level</span>
                      <div className="flex space-x-4 text-sm">
                        {weeklyTrends.map((week, index) => {
                          const value = week[metric.toLowerCase() as keyof typeof week] as number;
                          return (
                            <div key={index} className="text-center">
                              <div className="text-muted-foreground">{week.week}</div>
                              <div className="font-semibold">{value}%</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {weeklyTrends.map((week, index) => {
                        const value = week[metric.toLowerCase() as keyof typeof week] as number;
                        return (
                          <div key={index} className="flex-1">
                            <Progress 
                              value={metric === "Stress" ? 100 - value : value} 
                              className="h-2" 
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Phase Progress */}
        <TabsContent value="phases" className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Panchakarma Phase Progression</CardTitle>
              <CardDescription>Your journey through the traditional three phases of Panchakarma</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {phaseProgress.map((phase, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{phase.phase}</h4>
                      <p className="text-sm text-muted-foreground">{phase.duration}</p>
                    </div>
                    <Badge variant={
                      phase.status === "completed" ? "default" :
                      phase.status === "active" ? "secondary" : "outline"
                    }>
                      {phase.status}
                    </Badge>
                  </div>
                  <Progress value={phase.progress} className="h-3" />
                  <p className="text-sm text-muted-foreground">
                    {phase.status === "completed" && "Preparation phase completed successfully"}
                    {phase.status === "active" && "Currently undergoing main treatment procedures"}
                    {phase.status === "upcoming" && "Recovery and rejuvenation phase"}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Milestone Timeline */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Treatment Milestones</CardTitle>
              <CardDescription>Key achievements in your healing journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-success/5 border border-success/20">
                  <div className="h-8 w-8 rounded-full bg-success flex items-center justify-center">
                    <Star className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Detoxification Complete</h4>
                    <p className="text-sm text-muted-foreground">Day 7 - Successfully completed preparation phase</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                    <Droplets className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Mid-Treatment Assessment</h4>
                    <p className="text-sm text-muted-foreground">Day 14 - Significant improvements in energy and digestion</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted/5 border border-muted/20">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-muted-foreground">Recovery Phase</h4>
                    <p className="text-sm text-muted-foreground">Day 22 - Upcoming: Transition to rejuvenation phase</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Session History */}
        <TabsContent value="sessions" className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Recent Session Feedback</CardTitle>
              <CardDescription>Your experience and ratings for completed therapy sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sessionHistory.map((session, index) => (
                  <Card key={index} className="border hover:shadow-soft transition-smooth">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{session.therapy}</h4>
                          <p className="text-sm text-muted-foreground">{session.date}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${
                                i < session.rating 
                                  ? "text-warning fill-current" 
                                  : "text-muted-foreground"
                              }`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground italic">"{session.notes}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                View All Sessions
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProgressVisualization;