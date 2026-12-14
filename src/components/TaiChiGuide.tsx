import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Waves, Play, Pause, RotateCcw } from 'lucide-react';

const forms = [
  {
    name: 'Opening Form',
    duration: 60,
    description: 'Stand with feet shoulder-width apart, arms at sides. Slowly raise arms to shoulder height, then lower while bending knees slightly.',
    breathing: 'Inhale while raising arms, exhale while lowering'
  },
  {
    name: 'Wave Hands Like Clouds',
    duration: 90,
    description: 'Shift weight from left to right foot while moving arms in horizontal circles, like parting clouds.',
    breathing: 'Breathe naturally, coordinating with weight shifts'
  },
  {
    name: 'Single Whip',
    duration: 75,
    description: 'From center, extend right arm forward while left hand forms a hook. Turn waist and shift weight.',
    breathing: 'Inhale on preparation, exhale on extension'
  },
  {
    name: 'Raise Hands',
    duration: 45,
    description: 'Slowly raise both hands to chest level, palms facing down, then gently press down.',
    breathing: 'Inhale while raising, exhale while pressing down'
  },
  {
    name: 'Golden Rooster Stands on One Leg',
    duration: 60,
    description: 'Shift weight to right leg, slowly raise left knee while lifting left hand. Hold balance.',
    breathing: 'Breathe deeply and maintain steady rhythm'
  },
  {
    name: 'Closing Form',
    duration: 45,
    description: 'Return to starting position. Bring hands to chest, then lower to sides while straightening legs.',
    breathing: 'Deep, calming breaths to center energy'
  }
];

const sessions = {
  morning: { name: 'Morning Flow', forms: forms.slice(0, 4), focus: 'Energy Awakening' },
  afternoon: { name: 'Midday Balance', forms: [forms[1], forms[2], forms[4], forms[5]], focus: 'Stress Relief' },
  evening: { name: 'Evening Calm', forms: [forms[0], forms[3], forms[5]], focus: 'Relaxation' }
};

export default function TaiChiGuide() {
  const [selectedSession, setSelectedSession] = useState<keyof typeof sessions>('morning');
  const [isActive, setIsActive] = useState(false);
  const [currentForm, setCurrentForm] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [sessionComplete, setSessionComplete] = useState(false);

  const session = sessions[selectedSession];
  const form = session.forms[currentForm];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      if (currentForm < session.forms.length - 1) {
        setCurrentForm(currentForm + 1);
        setTimeLeft(session.forms[currentForm + 1].duration);
      } else {
        setSessionComplete(true);
        setIsActive(false);
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, currentForm, session.forms]);

  const startSession = () => {
    setIsActive(true);
    setTimeLeft(form.duration);
    setSessionComplete(false);
  };

  const pauseSession = () => {
    setIsActive(!isActive);
  };

  const resetSession = () => {
    setIsActive(false);
    setCurrentForm(0);
    setTimeLeft(0);
    setSessionComplete(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentForm / session.forms.length) * 100;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Waves className="h-5 w-5" />
            Tai Chi Practice
          </CardTitle>
          <div className="flex gap-2 flex-wrap">
            {Object.entries(sessions).map(([key, sess]) => (
              <Button
                key={key}
                variant={selectedSession === key ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSession(key as keyof typeof sessions)}
                disabled={isActive}
                className="flex-col h-auto p-3"
              >
                <span className="font-medium">{sess.name}</span>
                <span className="text-xs opacity-70">{sess.focus}</span>
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!sessionComplete ? (
            <>
              <div className="text-center space-y-2">
                <Badge variant="secondary">
                  Form {currentForm + 1} of {session.forms.length}
                </Badge>
                <Progress value={progress} className="w-full" />
              </div>

              <div className="text-center space-y-4">
                <div className="text-4xl font-mono font-bold">
                  {formatTime(timeLeft)}
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">{form?.name}</h3>
                  
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg text-left">
                    <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Movement:</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                      {form?.description}
                    </p>
                    <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Breathing:</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      {form?.breathing}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={timeLeft === 0 ? startSession : pauseSession}
                  className="flex-1"
                >
                  {timeLeft === 0 ? (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Start Session
                    </>
                  ) : isActive ? (
                    <>
                      <Pause className="h-4 w-4 mr-2" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Resume
                    </>
                  )}
                </Button>
                
                <Button variant="outline" onClick={resetSession}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center space-y-4 p-6 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <Waves className="h-12 w-12 text-green-600 mx-auto" />
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                Session Complete!
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                You've completed the {session.name} practice. Feel the energy flow and inner balance.
              </p>
              <Button onClick={resetSession}>
                Start New Session
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-medium">Session Overview:</h4>
            <div className="grid gap-2">
              {session.forms.map((formItem, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border ${
                    index === currentForm && !sessionComplete
                      ? 'border-primary bg-primary/5'
                      : 'border-border'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{formItem.name}</span>
                    <Badge variant="outline">{formItem.duration}s</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}