import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Hand, Heart, Brain, Zap, CheckCircle, Play, Pause } from 'lucide-react';

const EFTGuide = () => {
  const [currentSession, setCurrentSession] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [intensity, setIntensity] = useState(0);

  const tappingPoints = [
    { name: 'Karate Chop', location: 'Side of hand', description: 'Setup point for initial statement' },
    { name: 'Top of Head', location: 'Crown chakra', description: 'Governing vessel meridian' },
    { name: 'Eyebrow', location: 'Inner edge', description: 'Bladder meridian' },
    { name: 'Side of Eye', location: 'Temple area', description: 'Gallbladder meridian' },
    { name: 'Under Eye', location: 'Cheekbone', description: 'Stomach meridian' },
    { name: 'Under Nose', location: 'Above upper lip', description: 'Governing vessel' },
    { name: 'Chin', location: 'Below lower lip', description: 'Central vessel' },
    { name: 'Collarbone', location: 'Below throat', description: 'Kidney meridian' },
    { name: 'Under Arm', location: '4 inches below armpit', description: 'Spleen meridian' }
  ];

  const eftSessions = [
    {
      id: 'anxiety-release',
      name: 'Anxiety & Stress Release',
      description: 'Release anxiety and create calm confidence',
      icon: Heart,
      color: '#10B981',
      duration: 15,
      setupStatement: 'Even though I feel this anxiety, I deeply and completely accept myself',
      reminderPhrase: 'This anxiety',
      positiveAffirmation: 'I am calm, confident, and at peace',
      benefits: ['Reduced anxiety', 'Increased calm', 'Better emotional regulation']
    },
    {
      id: 'limiting-beliefs',
      name: 'Limiting Beliefs Clearing',
      description: 'Clear subconscious blocks to success and growth',
      icon: Brain,
      color: '#8B5CF6',
      duration: 20,
      setupStatement: 'Even though I have these limiting beliefs, I choose to release them now',
      reminderPhrase: 'These old beliefs',
      positiveAffirmation: 'I am capable of unlimited growth and success',
      benefits: ['Cleared mental blocks', 'Enhanced self-belief', 'Increased potential']
    },
    {
      id: 'trauma-healing',
      name: 'Trauma & Emotional Healing',
      description: 'Gentle healing of past emotional wounds',
      icon: Zap,
      color: '#F59E0B',
      duration: 25,
      setupStatement: 'Even though I carry this pain, I am ready to heal and let go',
      reminderPhrase: 'This old pain',
      positiveAffirmation: 'I am healed, whole, and free from the past',
      benefits: ['Emotional healing', 'Trauma release', 'Inner peace']
    },
    {
      id: 'confidence-boost',
      name: 'Confidence & Self-Worth',
      description: 'Build unshakeable confidence and self-love',
      icon: Hand,
      color: '#EF4444',
      duration: 18,
      setupStatement: 'Even though I doubt myself sometimes, I deeply love and accept who I am',
      reminderPhrase: 'These doubts',
      positiveAffirmation: 'I am confident, worthy, and deserving of all good things',
      benefits: ['Increased confidence', 'Better self-image', 'Self-love']
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            nextStep();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeRemaining]);

  const startSession = (sessionId: string) => {
    const session = eftSessions.find(s => s.id === sessionId);
    if (!session) return;
    
    setCurrentSession(sessionId);
    setCurrentStep(0);
    setIsActive(true);
    setTimeRemaining(45); // 45 seconds per point
    setIntensity(8); // Start with high intensity
  };

  const nextStep = () => {
    if (currentStep < tappingPoints.length - 1) {
      setCurrentStep(prev => prev + 1);
      setTimeRemaining(30); // 30 seconds for subsequent points
    } else {
      // Session complete
      setIsActive(false);
      setCurrentSession(null);
      setCurrentStep(0);
      setIntensity(Math.max(0, intensity - 2)); // Reduce intensity
    }
  };

  const stopSession = () => {
    setIsActive(false);
    setCurrentSession(null);
    setCurrentStep(0);
    setTimeRemaining(0);
  };

  const formatTime = (seconds: number) => {
    return `${seconds}s`;
  };

  const activeSession = eftSessions.find(s => s.id === currentSession);
  const currentPoint = tappingPoints[currentStep];
  const progress = ((currentStep + 1) / tappingPoints.length) * 100;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">EFT Tapping Therapy</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Emotional Freedom Technique combines acupressure with psychology to release 
          emotional blocks, reduce stress, and rewire neural pathways for healing.
        </p>
      </div>

      {isActive && activeSession && (
        <Card className="border-2 border-primary">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <activeSession.icon className="h-6 w-6" />
              {activeSession.name}
            </CardTitle>
            <Progress value={progress} className="w-full" />
            <div className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {tappingPoints.length}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold">{currentPoint.name}</h3>
              <p className="text-muted-foreground">{currentPoint.location}</p>
              <div className="text-4xl font-mono font-bold text-primary">
                {formatTime(timeRemaining)}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-4 rounded-lg text-center">
              <h4 className="font-semibold mb-2">
                {currentStep === 0 ? 'Setup Statement:' : 'Reminder Phrase:'}
              </h4>
              <p className="text-lg">
                {currentStep === 0 
                  ? activeSession.setupStatement 
                  : activeSession.reminderPhrase
                }
              </p>
            </div>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Intensity Level: {intensity}/10
              </p>
              <div className="flex justify-center gap-2">
                <Button onClick={nextStep} variant="outline">
                  Next Point
                </Button>
                <Button onClick={stopSession} variant="outline">
                  <Pause className="h-4 w-4 mr-2" />
                  Stop
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {eftSessions.map((session) => {
          const Icon = session.icon;
          return (
            <Card key={session.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5" style={{ color: session.color }} />
                  {session.name}
                </CardTitle>
                <CardDescription>{session.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Benefits:</h4>
                  <div className="flex flex-wrap gap-1">
                    {session.benefits.map((benefit, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  <strong>Duration:</strong> ~{session.duration} minutes
                </div>
                <Button 
                  onClick={() => startSession(session.id)}
                  disabled={isActive}
                  className="w-full"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Tapping Session
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tapping Points Reference</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-2">
            {tappingPoints.map((point, index) => (
              <div 
                key={index} 
                className={`p-2 rounded border text-sm ${
                  currentStep === index && isActive 
                    ? 'border-primary bg-primary/10' 
                    : 'border-border'
                }`}
              >
                <div className="font-semibold">{point.name}</div>
                <div className="text-xs text-muted-foreground">{point.location}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EFTGuide;