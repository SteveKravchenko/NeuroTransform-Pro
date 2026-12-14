import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Brain, Zap, Target, TrendingUp, Waves } from 'lucide-react';

interface BrainwaveData {
  alpha: number;
  beta: number;
  theta: number;
  delta: number;
  gamma: number;
  focus: number;
  relaxation: number;
  coherence: number;
}

export default function NeurofeedbackInterface() {
  const [isActive, setIsActive] = useState(false);
  const [brainwaves, setBrainwaves] = useState<BrainwaveData>({
    alpha: 45,
    beta: 30,
    theta: 15,
    delta: 5,
    gamma: 5,
    focus: 72,
    relaxation: 68,
    coherence: 75
  });

  const [targetState, setTargetState] = useState<'focus' | 'relaxation' | 'creativity' | 'flow'>('focus');

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setBrainwaves(prev => ({
          ...prev,
          alpha: Math.max(0, Math.min(100, prev.alpha + (Math.random() - 0.5) * 10)),
          beta: Math.max(0, Math.min(100, prev.beta + (Math.random() - 0.5) * 8)),
          theta: Math.max(0, Math.min(100, prev.theta + (Math.random() - 0.5) * 6)),
          delta: Math.max(0, Math.min(100, prev.delta + (Math.random() - 0.5) * 4)),
          gamma: Math.max(0, Math.min(100, prev.gamma + (Math.random() - 0.5) * 12)),
          focus: Math.max(0, Math.min(100, prev.focus + (Math.random() - 0.5) * 5)),
          relaxation: Math.max(0, Math.min(100, prev.relaxation + (Math.random() - 0.5) * 5)),
          coherence: Math.max(0, Math.min(100, prev.coherence + (Math.random() - 0.5) * 3))
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isActive]);

  const getOptimalRange = (wave: keyof BrainwaveData) => {
    const ranges = {
      alpha: { min: 40, max: 60, name: 'Relaxed Focus' },
      beta: { min: 20, max: 40, name: 'Alert Awareness' },
      theta: { min: 10, max: 25, name: 'Creative Flow' },
      delta: { min: 0, max: 15, name: 'Deep Recovery' },
      gamma: { min: 5, max: 15, name: 'Peak Performance' },
      focus: { min: 70, max: 90, name: 'Optimal Focus' },
      relaxation: { min: 60, max: 80, name: 'Calm State' },
      coherence: { min: 70, max: 90, name: 'Brain Coherence' }
    };
    return ranges[wave];
  };

  const isInOptimalRange = (wave: keyof BrainwaveData, value: number) => {
    const range = getOptimalRange(wave);
    return value >= range.min && value <= range.max;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Real-Time Neurofeedback
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <Button 
              onClick={() => setIsActive(!isActive)}
              variant={isActive ? 'destructive' : 'default'}
              className="flex items-center gap-2"
            >
              {isActive ? 'Stop Session' : 'Start Neurofeedback'}
              <Zap className="w-4 h-4" />
            </Button>
            
            <div className="flex gap-2">
              {(['focus', 'relaxation', 'creativity', 'flow'] as const).map((state) => (
                <Badge 
                  key={state}
                  variant={targetState === state ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => setTargetState(state)}
                >
                  {state}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(brainwaves).map(([key, value]) => {
              const wave = key as keyof BrainwaveData;
              const range = getOptimalRange(wave);
              const inRange = isInOptimalRange(wave, value);
              
              return (
                <Card key={key} className={inRange ? 'border-green-500' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium capitalize">{key}</span>
                      <Badge variant={inRange ? 'default' : 'secondary'}>
                        {Math.round(value)}{key.includes('focus') || key.includes('relaxation') || key.includes('coherence') ? '%' : 'Hz'}
                      </Badge>
                    </div>
                    <Progress 
                      value={value} 
                      className={`h-2 ${inRange ? 'bg-green-100' : ''}`}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: {range.min}-{range.max}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Pineal & Pituitary Activation Protocol
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold">Pineal Gland Optimization</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Gamma Waves (40Hz)</span>
                  <Badge variant={brainwaves.gamma > 8 ? 'default' : 'secondary'}>
                    {brainwaves.gamma > 8 ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Theta Coherence</span>
                  <Badge variant={brainwaves.theta > 15 ? 'default' : 'secondary'}>
                    {brainwaves.theta > 15 ? 'Synchronized' : 'Building'}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold">Pituitary Gland Activation</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Alpha-Theta Bridge</span>
                  <Badge variant={Math.abs(brainwaves.alpha - brainwaves.theta) < 10 ? 'default' : 'secondary'}>
                    {Math.abs(brainwaves.alpha - brainwaves.theta) < 10 ? 'Bridged' : 'Aligning'}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Coherence Level</span>
                  <Badge variant={brainwaves.coherence > 70 ? 'default' : 'secondary'}>
                    {brainwaves.coherence > 70 ? 'Optimal' : 'Developing'}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}