import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Trophy, Target, Zap, Heart, Brain, Award } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

interface SessionData {
  date: string;
  meditation: number;
  shadowwork: number;
  eft: number;
  calisthenics: number;
  taichi: number;
}

interface BiometricData {
  heartRate?: number;
  hrv?: number;
  stress?: number;
  recovery?: number;
}

export default function ProgressDashboard() {
  const { user, progress: userProgress, refreshProfile } = useAuth();
  const [sessionData, setSessionData] = useState<SessionData[]>([]);
  const [stats, setStats] = useState({
    totalSessions: 0,
    streakDays: 0,
    level: 1,
    badges: [] as string[]
  });
  const [biometrics, setBiometrics] = useState<BiometricData>({});
  const [sessionHistory, setSessionHistory] = useState<any[]>([]);

  useEffect(() => {
    loadProgressData();
    connectWearableDevices();
    if (user) {
      loadSessionHistory();
    }
  }, [user]);

  const loadSessionHistory = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('session_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50);
    if (data) setSessionHistory(data);
  };

  const loadProgressData = async () => {
    if (userProgress) {
      setStats({
        totalSessions: userProgress.total_sessions,
        streakDays: userProgress.current_streak,
        level: userProgress.level,
        badges: userProgress.achievements || []
      });
    } else {
      // Fallback mock data
      setStats({ totalSessions: 0, streakDays: 0, level: 1, badges: [] });
    }
    
    const mockData: SessionData[] = [
      { date: '2024-01-01', meditation: 20, shadowwork: 0, eft: 15, calisthenics: 30, taichi: 25 },
      { date: '2024-01-02', meditation: 25, shadowwork: 45, eft: 10, calisthenics: 35, taichi: 20 },
      { date: '2024-01-03', meditation: 30, shadowwork: 30, eft: 20, calisthenics: 40, taichi: 30 },
      { date: '2024-01-04', meditation: 15, shadowwork: 0, eft: 25, calisthenics: 25, taichi: 35 },
      { date: '2024-01-05', meditation: 35, shadowwork: 60, eft: 15, calisthenics: 45, taichi: 25 },
    ];
    setSessionData(mockData);
  };


  const connectWearableDevices = async () => {
    // Web Bluetooth API for smartwatch/ring integration
    if ('bluetooth' in navigator) {
      try {
        // Mock biometric data - in real app, connect to actual devices
        setBiometrics({
          heartRate: 72,
          hrv: 45,
          stress: 25,
          recovery: 85
        });
      } catch (error) {
        console.log('Bluetooth not available or permission denied');
      }
    }
  };

  const certificationProgress = [
    { name: 'Meditation', current: 85, required: 100, level: 'Advanced' },
    { name: 'Shadow Work', current: 60, required: 100, level: 'Intermediate' },
    { name: 'EFT', current: 75, required: 100, level: 'Advanced' },
    { name: 'Calisthenics', current: 45, required: 100, level: 'Beginner' },
    { name: 'Tai Chi', current: 55, required: 100, level: 'Intermediate' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Progress Dashboard</h1>
        <div className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-purple-500" />
          <span className="text-sm text-muted-foreground">Neuroplasticity Score: 87%</span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSessions}</div>
            <p className="text-xs text-muted-foreground">+12 from last week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.streakDays} days</div>
            <p className="text-xs text-muted-foreground">Personal best: 21 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Level</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Level {stats.level}</div>
            <Progress value={75} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Heart Rate</CardTitle>
            <Heart className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{biometrics.heartRate} BPM</div>
            <p className="text-xs text-muted-foreground">HRV: {biometrics.hrv}ms</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="analytics" className="space-y-4">
        <TabsList>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
          <TabsTrigger value="biometrics">Biometrics</TabsTrigger>
          <TabsTrigger value="badges">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Session Trends</CardTitle>
              <CardDescription>Your practice patterns over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sessionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="meditation" stroke="#8884d8" strokeWidth={2} />
                  <Line type="monotone" dataKey="shadowwork" stroke="#82ca9d" strokeWidth={2} />
                  <Line type="monotone" dataKey="eft" stroke="#ffc658" strokeWidth={2} />
                  <Line type="monotone" dataKey="calisthenics" stroke="#ff7300" strokeWidth={2} />
                  <Line type="monotone" dataKey="taichi" stroke="#8dd1e1" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certifications" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificationProgress.map((cert) => (
              <Card key={cert.name}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {cert.name}
                    <Badge variant={cert.level === 'Advanced' ? 'default' : cert.level === 'Intermediate' ? 'secondary' : 'outline'}>
                      {cert.level}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{cert.current}/{cert.required}</span>
                    </div>
                    <Progress value={cert.current} className="h-2" />
                    {cert.current >= cert.required && (
                      <div className="flex items-center text-green-600 text-sm">
                        <Award className="h-4 w-4 mr-1" />
                        Certification Ready!
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="biometrics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Recovery Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Recovery Score</span>
                  <span className="font-bold text-green-600">{biometrics.recovery}%</span>
                </div>
                <Progress value={biometrics.recovery} className="h-2" />
                
                <div className="flex justify-between items-center">
                  <span>Stress Level</span>
                  <span className="font-bold text-orange-600">{biometrics.stress}%</span>
                </div>
                <Progress value={biometrics.stress} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Device Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Smart Ring</span>
                  <Badge variant="outline">Connected</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Smartwatch</span>
                  <Badge variant="secondary">Syncing...</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Heart Rate Monitor</span>
                  <Badge>Active</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="badges" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.badges.map((badge) => (
              <Card key={badge} className="text-center">
                <CardContent className="pt-6">
                  <Trophy className="h-12 w-12 mx-auto text-yellow-500 mb-2" />
                  <h3 className="font-semibold">{badge}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}