import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Play, Pause, Volume2, Brain, Zap, Heart, Target } from 'lucide-react';

const SubliminalPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentProgram, setCurrentProgram] = useState<string | null>(null);
  const [volume, setVolume] = useState([30]);
  const [duration, setDuration] = useState(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const subliminalPrograms = [
    {
      id: 'neuroplasticity',
      name: 'Neuroplasticity Enhancement',
      description: 'Subconscious programming for brain adaptability and learning',
      icon: Brain,
      color: '#8B5CF6',
      frequency: 40, // Gamma wave
      affirmations: [
        'My brain easily forms new neural pathways',
        'I adapt and learn with incredible speed',
        'My mind is flexible and constantly growing',
        'New connections form effortlessly in my brain'
      ],
      benefits: ['Enhanced learning', 'Faster adaptation', 'Cognitive flexibility']
    },
    {
      id: 'confidence',
      name: 'Confidence & Self-Worth',
      description: 'Build unshakeable confidence and self-belief',
      icon: Target,
      color: '#F59E0B',
      frequency: 10, // Alpha wave
      affirmations: [
        'I am confident in all situations',
        'I trust my abilities completely',
        'I deserve success and happiness',
        'My self-worth is unshakeable'
      ],
      benefits: ['Increased confidence', 'Better self-image', 'Reduced anxiety']
    },
    {
      id: 'focus',
      name: 'Laser Focus & Concentration',
      description: 'Develop unwavering focus and mental clarity',
      icon: Zap,
      color: '#10B981',
      frequency: 15, // Beta wave
      affirmations: [
        'My focus is laser-sharp and unwavering',
        'I concentrate effortlessly for hours',
        'Distractions bounce off my focused mind',
        'Mental clarity flows through me naturally'
      ],
      benefits: ['Enhanced focus', 'Better concentration', 'Mental clarity']
    },
    {
      id: 'healing',
      name: 'Cellular Healing & Recovery',
      description: 'Accelerate physical and emotional healing processes',
      icon: Heart,
      color: '#EF4444',
      frequency: 528, // Love frequency
      affirmations: [
        'Every cell in my body heals perfectly',
        'My body regenerates with incredible speed',
        'Healing energy flows through me constantly',
        'I am vibrant, healthy, and strong'
      ],
      benefits: ['Faster healing', 'Better recovery', 'Increased vitality']
    }
  ];

  useEffect(() => {
    return () => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const startSubliminal = async (programId: string) => {
    const program = subliminalPrograms.find(p => p.id === programId);
    if (!program) return;

    try {
      audioContextRef.current = new AudioContext();
      oscillatorRef.current = audioContextRef.current.createOscillator();
      gainNodeRef.current = audioContextRef.current.createGain();

      oscillatorRef.current.frequency.setValueAtTime(program.frequency, audioContextRef.current.currentTime);
      gainNodeRef.current.gain.setValueAtTime(volume[0] / 1000, audioContextRef.current.currentTime); // Very low volume

      oscillatorRef.current.connect(gainNodeRef.current);
      gainNodeRef.current.connect(audioContextRef.current.destination);

      oscillatorRef.current.start();
      setCurrentProgram(programId);
      setIsPlaying(true);
      setDuration(0);
    } catch (error) {
      console.error('Error starting subliminal:', error);
    }
  };

  const stopSubliminal = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsPlaying(false);
    setCurrentProgram(null);
    setDuration(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const activeProgram = subliminalPrograms.find(p => p.id === currentProgram);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Subliminal Programming</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Reprogram your subconscious mind with targeted affirmations and specific frequencies 
          to accelerate neuroplasticity and personal transformation.
        </p>
      </div>

      {isPlaying && activeProgram && (
        <Card className="border-2 border-primary">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <activeProgram.icon className="h-6 w-6" />
              Active: {activeProgram.name}
            </CardTitle>
            <div className="text-2xl font-mono font-bold text-primary">
              {formatTime(duration)}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Current Affirmations:</h4>
              <div className="space-y-1 text-sm">
                {activeProgram.affirmations.map((affirmation, index) => (
                  <div key={index} className="opacity-70">
                    • {affirmation}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center gap-2">
              <Button onClick={stopSubliminal} variant="outline">
                <Pause className="h-4 w-4 mr-2" />
                Stop Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {subliminalPrograms.map((program) => {
          const Icon = program.icon;
          return (
            <Card key={program.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5" style={{ color: program.color }} />
                  {program.name}
                </CardTitle>
                <CardDescription>{program.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Benefits:</h4>
                  <div className="flex flex-wrap gap-1">
                    {program.benefits.map((benefit, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  <strong>Frequency:</strong> {program.frequency}Hz
                </div>
                <Button 
                  onClick={() => startSubliminal(program.id)}
                  disabled={isPlaying}
                  className="w-full"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Program
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Volume2 className="h-5 w-5" />
            Audio Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">
              Subliminal Volume: {volume[0]}% (Keep very low for subconscious processing)
            </label>
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              min={1}
              step={1}
              className="mt-2"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Note: Subliminal messages work best at barely audible levels. 
            The conscious mind should not clearly hear the affirmations.
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SubliminalPlayer;