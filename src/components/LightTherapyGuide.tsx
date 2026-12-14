import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Sun, Moon, Sunrise, Sunset, Zap, Brain } from 'lucide-react';

const LightTherapyGuide = () => {
  const [currentTherapy, setCurrentTherapy] = useState<string | null>(null);
  const [intensity, setIntensity] = useState([75]);
  const [duration, setDuration] = useState(20);
  const [isActive, setIsActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);

  const therapyTypes = [
    {
      id: 'morning-bright',
      name: 'Morning Bright Light',
      description: 'Blue-white light to regulate circadian rhythm and boost neuroplasticity',
      color: '#87CEEB',
      icon: Sunrise,
      benefits: ['Increases BDNF', 'Regulates cortisol', 'Enhances focus'],
      timing: 'First 30 minutes after waking'
    },
    {
      id: 'red-light',
      name: 'Red Light Therapy',
      description: 'Near-infrared light for cellular repair and mitochondrial function',
      color: '#FF6B6B',
      icon: Zap,
      benefits: ['Cellular regeneration', 'Reduces inflammation', 'ATP production'],
      timing: 'Evening or post-workout'
    },
    {
      id: 'gamma-flicker',
      name: 'Gamma Wave Entrainment',
      description: '40Hz light flicker to stimulate gamma brainwaves and neuroplasticity',
      color: '#9B59B6',
      icon: Brain,
      benefits: ['Gamma wave induction', 'Memory consolidation', 'Neural synchrony'],
      timing: 'Before learning sessions'
    },
    {
      id: 'sunset-amber',
      name: 'Sunset Amber Light',
      description: 'Warm amber light to prepare brain for restorative sleep',
      color: '#FFA500',
      icon: Sunset,
      benefits: ['Melatonin production', 'Sleep quality', 'Recovery optimization'],
      timing: '2 hours before bedtime'
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            setIsActive(false);
            setCurrentTherapy(null);
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeRemaining]);

  const startTherapy = (therapyId: string) => {
    setCurrentTherapy(therapyId);
    setTimeRemaining(duration * 60);
    setIsActive(true);
  };

  const stopTherapy = () => {
    setIsActive(false);
    setCurrentTherapy(null);
    setTimeRemaining(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const activeTherapy = therapyTypes.find(t => t.id === currentTherapy);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Light Therapy for Neuroplasticity</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Harness the power of specific light wavelengths to optimize brain function, 
          regulate circadian rhythms, and enhance neural plasticity for accelerated growth.
        </p>
      </div>

      {isActive && activeTherapy && (
        <Card className="border-2 border-primary">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <activeTherapy.icon className="h-6 w-6" />
              Active: {activeTherapy.name}
            </CardTitle>
            <div className="text-4xl font-mono font-bold text-primary">
              {formatTime(timeRemaining)}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div 
              className="h-32 rounded-lg flex items-center justify-center transition-all duration-1000"
              style={{ 
                backgroundColor: activeTherapy.color,
                opacity: intensity[0] / 100,
                animation: activeTherapy.id === 'gamma-flicker' ? 'flicker 0.025s infinite' : 'none'
              }}
            >
              <div className="text-white font-semibold text-xl">
                Light Therapy Active
              </div>
            </div>
            <div className="flex justify-center">
              <Button onClick={stopTherapy} variant="outline">
                Stop Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {therapyTypes.map((therapy) => {
          const Icon = therapy.icon;
          return (
            <Card key={therapy.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5" style={{ color: therapy.color }} />
                  {therapy.name}
                </CardTitle>
                <CardDescription>{therapy.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Benefits:</h4>
                  <div className="flex flex-wrap gap-1">
                    {therapy.benefits.map((benefit, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  <strong>Optimal timing:</strong> {therapy.timing}
                </div>
                <Button 
                  onClick={() => startTherapy(therapy.id)}
                  disabled={isActive}
                  className="w-full"
                >
                  Start {therapy.name}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Session Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Duration: {duration} minutes</label>
            <Slider
              value={[duration]}
              onValueChange={(value) => setDuration(value[0])}
              max={60}
              min={5}
              step={5}
              className="mt-2"
              disabled={isActive}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Intensity: {intensity[0]}%</label>
            <Slider
              value={intensity}
              onValueChange={setIntensity}
              max={100}
              min={10}
              step={5}
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        @keyframes flicker {
          0%, 50% { opacity: 1; }
          25%, 75% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default LightTherapyGuide;