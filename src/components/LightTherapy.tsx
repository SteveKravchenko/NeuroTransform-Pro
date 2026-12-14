import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Sun, Moon, Brain, Zap, Clock, Lightbulb } from 'lucide-react';
import LightTherapyGuide from './LightTherapyGuide';

const LightTherapy = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const circadianBenefits = [
    {
      time: 'Morning (6-8 AM)',
      light: 'Bright Blue-White Light',
      benefits: ['Cortisol regulation', 'Alertness boost', 'Circadian reset'],
      icon: Sun,
      color: '#3B82F6'
    },
    {
      time: 'Midday (12-2 PM)',
      light: 'Full Spectrum Light',
      benefits: ['Vitamin D synthesis', 'Mood enhancement', 'Energy maintenance'],
      icon: Lightbulb,
      color: '#F59E0B'
    },
    {
      time: 'Evening (6-8 PM)',
      light: 'Red Light Therapy',
      benefits: ['Cellular repair', 'Inflammation reduction', 'Recovery boost'],
      icon: Zap,
      color: '#EF4444'
    },
    {
      time: 'Night (8-10 PM)',
      light: 'Amber/Red Light',
      benefits: ['Melatonin production', 'Sleep preparation', 'Blue light blocking'],
      icon: Moon,
      color: '#F97316'
    }
  ];

  const neuroplasticityMechanisms = [
    {
      mechanism: 'BDNF Production',
      description: 'Light therapy increases Brain-Derived Neurotrophic Factor, promoting new neural connections',
      lightType: 'Blue light (480nm)',
      timing: 'Morning exposure'
    },
    {
      mechanism: 'Mitochondrial Function',
      description: 'Red and near-infrared light enhance cellular energy production in brain cells',
      lightType: 'Red light (660nm) & NIR (850nm)',
      timing: 'Evening sessions'
    },
    {
      mechanism: 'Gamma Wave Entrainment',
      description: '40Hz light flicker stimulates gamma brainwaves associated with learning and memory',
      lightType: '40Hz flickering light',
      timing: 'Pre-learning sessions'
    },
    {
      mechanism: 'Circadian Optimization',
      description: 'Proper light timing optimizes sleep-wake cycles crucial for memory consolidation',
      lightType: 'Full spectrum timing',
      timing: 'Throughout day'
    }
  ];

  const therapeuticProtocols = [
    {
      condition: 'Depression & SAD',
      protocol: '10,000 lux bright light for 30 minutes',
      timing: 'Morning within 1 hour of waking',
      duration: '2-4 weeks for effects'
    },
    {
      condition: 'Sleep Disorders',
      protocol: 'Blue light morning, amber light evening',
      timing: 'Morning: 30 min, Evening: 2 hours before bed',
      duration: '1-2 weeks for circadian reset'
    },
    {
      condition: 'Cognitive Enhancement',
      protocol: '40Hz gamma entrainment + red light',
      timing: '20 minutes before learning sessions',
      duration: 'Immediate and cumulative effects'
    },
    {
      condition: 'Recovery & Healing',
      protocol: 'Red light therapy 660nm + 850nm',
      timing: 'Post-workout or evening',
      duration: '15-20 minutes daily'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Light Therapy for Neuroplasticity</h1>
        <p className="text-muted-foreground max-w-3xl mx-auto">
          Optimize brain function and accelerate neuroplasticity through scientifically-designed 
          light therapy protocols that regulate circadian rhythms and enhance cellular function.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="therapy">Light Therapy</TabsTrigger>
          <TabsTrigger value="science">Mechanisms</TabsTrigger>
          <TabsTrigger value="protocols">Protocols</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                Circadian Light Optimization
              </CardTitle>
              <CardDescription>
                Strategic light exposure throughout the day to maximize neuroplasticity and well-being
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {circadianBenefits.map((phase, index) => {
                  const Icon = phase.icon;
                  return (
                    <div key={index} className="flex gap-3 p-4 border rounded-lg">
                      <Icon className="h-6 w-6 mt-1" style={{ color: phase.color }} />
                      <div className="space-y-2">
                        <div>
                          <h4 className="font-semibold">{phase.time}</h4>
                          <p className="text-sm text-muted-foreground">{phase.light}</p>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {phase.benefits.map((benefit, bIndex) => (
                            <Badge key={bIndex} variant="secondary" className="text-xs">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-4">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Brain className="h-12 w-12 mx-auto mb-4 text-purple-500" />
                <h3 className="font-semibold mb-2">Neuroplasticity</h3>
                <p className="text-sm text-muted-foreground">
                  Light therapy enhances BDNF production and neural growth factors
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Zap className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
                <h3 className="font-semibold mb-2">Cellular Energy</h3>
                <p className="text-sm text-muted-foreground">
                  Red light boosts mitochondrial function and ATP production
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Clock className="h-12 w-12 mx-auto mb-4 text-blue-500" />
                <h3 className="font-semibold mb-2">Circadian Health</h3>
                <p className="text-sm text-muted-foreground">
                  Proper timing optimizes sleep, recovery, and cognitive function
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="therapy">
          <LightTherapyGuide />
        </TabsContent>

        <TabsContent value="science" className="space-y-6">
          <div className="space-y-4">
            {neuroplasticityMechanisms.map((mechanism, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{mechanism.mechanism}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">{mechanism.description}</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
                      <p className="text-sm"><strong>Light Type:</strong> {mechanism.lightType}</p>
                    </div>
                    <div className="bg-green-50 dark:bg-green-950/20 p-3 rounded-lg">
                      <p className="text-sm"><strong>Optimal Timing:</strong> {mechanism.timing}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="protocols" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {therapeuticProtocols.map((protocol, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{protocol.condition}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div>
                      <strong className="text-sm">Protocol:</strong>
                      <p className="text-sm text-muted-foreground">{protocol.protocol}</p>
                    </div>
                    <div>
                      <strong className="text-sm">Timing:</strong>
                      <p className="text-sm text-muted-foreground">{protocol.timing}</p>
                    </div>
                    <div>
                      <strong className="text-sm">Duration:</strong>
                      <p className="text-sm text-muted-foreground">{protocol.duration}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Safety Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Start with shorter durations and lower intensities
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Avoid looking directly at bright lights
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Consult healthcare provider if taking light-sensitive medications
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  Use UV protection for high-intensity treatments
                </li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LightTherapy;