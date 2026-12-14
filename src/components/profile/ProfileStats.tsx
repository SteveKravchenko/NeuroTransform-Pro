import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Flame, Clock, Zap, Trophy, Target, Brain } from 'lucide-react';

interface ProfileStatsProps {
  progress: {
    total_sessions: number;
    total_minutes: number;
    current_streak: number;
    longest_streak: number;
    level: number;
    experience_points: number;
  } | null;
}

export const ProfileStats: React.FC<ProfileStatsProps> = ({ progress }) => {
  if (!progress) return null;

  const xpForNextLevel = progress.level * 500;
  const xpProgress = (progress.experience_points % 500) / 5;

  const stats = [
    { icon: Brain, label: 'Total Sessions', value: progress.total_sessions, color: 'text-purple-400' },
    { icon: Clock, label: 'Total Minutes', value: progress.total_minutes, color: 'text-cyan-400' },
    { icon: Flame, label: 'Current Streak', value: `${progress.current_streak} days`, color: 'text-orange-400' },
    { icon: Trophy, label: 'Longest Streak', value: `${progress.longest_streak} days`, color: 'text-yellow-400' },
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-purple-900/50 to-cyan-900/50 border-purple-500/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Zap className="h-5 w-5 text-yellow-400" />
            Level {progress.level}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{progress.experience_points} XP</span>
              <span className="text-slate-400">{xpForNextLevel} XP</span>
            </div>
            <Progress value={xpProgress} className="h-3 bg-slate-700" />
            <p className="text-xs text-slate-500 text-center">
              {xpForNextLevel - (progress.experience_points % 500)} XP to next level
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-4 text-center">
              <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-slate-400">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
