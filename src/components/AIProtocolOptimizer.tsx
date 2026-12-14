import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/lib/supabase';
import { Brain, Zap, Target, Sparkles, Loader2 } from 'lucide-react';

export default function AIProtocolOptimizer() {
  const [protocol, setProtocol] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>(['neuroplasticity']);

  const goals = [
    { id: 'neuroplasticity', label: 'Brain Growth', icon: Brain },
    { id: 'stress_reduction', label: 'Stress Relief', icon: Zap },
    { id: 'pineal_activation', label: 'Pineal Activation', icon: Sparkles },
    { id: 'deep_meditation', label: 'Deep Meditation', icon: Target },
  ];

  const toggleGoal = (goalId: string) => {
    setSelectedGoals(prev => 
      prev.includes(goalId) ? prev.filter(g => g !== goalId) : [...prev, goalId]
    );
  };

  const generateProtocol = async () => {
    setIsLoading(true);
    setError('');
    try {
      const { data, error: fnError } = await supabase.functions.invoke('ai-protocol-optimizer', {
        body: {
          biometricData: { heartRate: 72, hrv: 45, stressLevel: 35 },
          goals: selectedGoals,
          userProfile: { experience: 'intermediate' },
          currentPhase: 'optimization'
        }
      });

      if (fnError) throw fnError;
      setProtocol(data?.protocol || 'No protocol generated');
    } catch (err: any) {
      setError(err.message || 'Failed to generate protocol');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-violet-900/50 to-indigo-900/50 border-violet-500/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-violet-100">
            <Brain className="w-6 h-6 text-violet-400" />
            Claude AI Protocol Optimizer
          </CardTitle>
          <p className="text-violet-300/80 text-sm">
            Powered by Claude 4.5 Sonnet - Advanced neuroplasticity coaching
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm text-violet-200 mb-2 block">Select Your Goals:</label>
            <div className="flex flex-wrap gap-2">
              {goals.map(goal => (
                <Badge
                  key={goal.id}
                  variant={selectedGoals.includes(goal.id) ? 'default' : 'outline'}
                  className={`cursor-pointer transition-all ${
                    selectedGoals.includes(goal.id) 
                      ? 'bg-violet-600 hover:bg-violet-700' 
                      : 'border-violet-500/50 hover:bg-violet-800/50'
                  }`}
                  onClick={() => toggleGoal(goal.id)}
                >
                  <goal.icon className="w-3 h-3 mr-1" />
                  {goal.label}
                </Badge>
              ))}
            </div>
          </div>

          <Button 
            onClick={generateProtocol} 
            disabled={isLoading || selectedGoals.length === 0}
            className="w-full bg-violet-600 hover:bg-violet-700"
          >
            {isLoading ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Generating with Claude AI...</>
            ) : (
              <><Sparkles className="w-4 h-4 mr-2" />Generate Personalized Protocol</>
            )}
          </Button>

          {error && (
            <div className="p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-red-200 text-sm">
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      {protocol && (
        <Card className="bg-slate-900/80 border-violet-500/30">
          <CardHeader>
            <CardTitle className="text-violet-100">Your AI-Generated Protocol</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert prose-violet max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-slate-300 bg-slate-800/50 p-4 rounded-lg overflow-auto max-h-96">
                {protocol}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
