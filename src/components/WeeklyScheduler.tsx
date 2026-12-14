import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const defaultSchedule = {
  Monday: [
    { time: '6:00 AM', activity: 'Tai Chi', type: 'movement', duration: 15 },
    { time: '12:00 PM', activity: 'CBT Session', type: 'therapy', duration: 20 },
    { time: '8:00 PM', activity: 'Meditation', type: 'mindfulness', duration: 10 }
  ],
  Tuesday: [
    { time: '6:30 AM', activity: 'Calisthenics', type: 'movement', duration: 20 },
    { time: '2:00 PM', activity: 'EFT Tapping', type: 'therapy', duration: 15 },
    { time: '9:00 PM', activity: 'Binaural Beats', type: 'audio', duration: 30 }
  ],
  Wednesday: [
    { time: '6:00 AM', activity: 'Meditation', type: 'mindfulness', duration: 15 },
    { time: '1:00 PM', activity: 'Shadow Work', type: 'therapy', duration: 25 },
    { time: '8:30 PM', activity: 'Light Therapy', type: 'therapy', duration: 20 }
  ],
  Thursday: [
    { time: '6:30 AM', activity: 'Tai Chi', type: 'movement', duration: 15 },
    { time: '12:30 PM', activity: 'Calisthenics', type: 'movement', duration: 25 },
    { time: '9:00 PM', activity: 'Subliminal Audio', type: 'audio', duration: 45 }
  ],
  Friday: [
    { time: '7:00 AM', activity: 'Meditation', type: 'mindfulness', duration: 20 },
    { time: '3:00 PM', activity: 'CBT Session', type: 'therapy', duration: 30 },
    { time: '8:00 PM', activity: 'EFT + Shadow Work', type: 'therapy', duration: 35 }
  ],
  Saturday: [
    { time: '8:00 AM', activity: 'Calisthenics', type: 'movement', duration: 30 },
    { time: '2:00 PM', activity: 'Light Therapy', type: 'therapy', duration: 25 },
    { time: '7:00 PM', activity: 'Binaural Beats', type: 'audio', duration: 40 }
  ],
  Sunday: [
    { time: '8:30 AM', activity: 'Tai Chi', type: 'movement', duration: 20 },
    { time: '11:00 AM', activity: 'Meditation', type: 'mindfulness', duration: 25 },
    { time: '6:00 PM', activity: 'Reflection & Planning', type: 'mindfulness', duration: 15 }
  ]
};

const typeColors = {
  movement: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  therapy: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  mindfulness: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  audio: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
};

export default function WeeklyScheduler() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [completedSessions, setCompletedSessions] = useState<{[key: string]: boolean}>({});

  const toggleSession = (day: string, index: number) => {
    const key = `${day}-${index}`;
    setCompletedSessions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getDayProgress = (day: string) => {
    const daySchedule = defaultSchedule[day as keyof typeof defaultSchedule];
    const completed = daySchedule.filter((_, index) => 
      completedSessions[`${day}-${index}`]
    ).length;
    return Math.round((completed / daySchedule.length) * 100);
  };

  const getWeeklyStats = () => {
    const totalSessions = Object.values(defaultSchedule).flat().length;
    const completedCount = Object.values(completedSessions).filter(Boolean).length;
    return {
      total: totalSessions,
      completed: completedCount,
      percentage: Math.round((completedCount / totalSessions) * 100)
    };
  };

  const stats = getWeeklyStats();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            7-Day Wellness Schedule
          </CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Weekly Progress: {stats.completed}/{stats.total} sessions</span>
            <Badge variant="secondary">{stats.percentage}% Complete</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-7 gap-1">
            {days.map(day => {
              const progress = getDayProgress(day);
              return (
                <Button
                  key={day}
                  variant={selectedDay === day ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDay(day)}
                  className="h-auto p-2 flex-col"
                >
                  <span className="text-xs font-medium">{day.slice(0, 3)}</span>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-1">
                    <div 
                      className="bg-primary h-1 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </Button>
              );
            })}
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{selectedDay} Schedule</h3>
            
            <div className="space-y-3">
              {defaultSchedule[selectedDay as keyof typeof defaultSchedule].map((session, index) => {
                const isCompleted = completedSessions[`${selectedDay}-${index}`];
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border transition-all cursor-pointer ${
                      isCompleted 
                        ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' 
                        : 'border-border hover:bg-muted/50'
                    }`}
                    onClick={() => toggleSession(selectedDay, index)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{session.time}</span>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={typeColors[session.type as keyof typeof typeColors]}
                        >
                          {session.type}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          {session.duration}min
                        </span>
                        {isCompleted && (
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <h4 className="font-medium">{session.activity}</h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {Object.values(defaultSchedule).flat().filter(s => s.type === 'movement').length}
              </div>
              <div className="text-xs text-muted-foreground">Movement</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Object.values(defaultSchedule).flat().filter(s => s.type === 'therapy').length}
              </div>
              <div className="text-xs text-muted-foreground">Therapy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {Object.values(defaultSchedule).flat().filter(s => s.type === 'mindfulness').length}
              </div>
              <div className="text-xs text-muted-foreground">Mindfulness</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Object.values(defaultSchedule).flat().filter(s => s.type === 'audio').length}
              </div>
              <div className="text-xs text-muted-foreground">Audio</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}