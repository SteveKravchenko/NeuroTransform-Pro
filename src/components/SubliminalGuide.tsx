import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Brain, Headphones, Zap, Heart, Target, Volume2, Play } from 'lucide-react';
import SubliminalPlayer from './SubliminalPlayer';

const SubliminalGuide = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const neuroplasticityFacts = [
    {
      title: 'Subconscious Processing Power',
      description: 'Your subconscious mind processes 11 million bits of information per second, while conscious mind only handles 40 bits.',
      icon: Brain
    },
    {
      title: 'Repetition Creates Pathways',
      description: 'Repeated subliminal messages strengthen neural pathways through Hebbian plasticity - "neurons that fire together, wire together."',
      icon: Zap
    },
    {
      title: 'Theta State Receptivity',
      description: 'Brain waves in theta state (4-8Hz) are most receptive to subliminal programming and new belief formation.',
      icon: Headphones
    },
    {
      title: 'Emotional Integration',
      description: 'Subliminals work best when combined with positive emotions, activating the limbic system for deeper integration.',
      icon: Heart
    }
  ];

  const bestPractices = [
    {
      category: 'Timing',
      tips: [
        'Listen during theta states: just before sleep or upon waking',
        'Consistency is key - daily exposure for 21-66 days minimum',
        'Combine with meditation or relaxation for enhanced receptivity'
      ]
    },
    {
      category: 'Volume & Environment',
      tips: [
        'Keep volume barely audible to conscious mind',
        'Use headphones for better stereo separation',
        'Create a distraction-free, comfortable environment'
      ]
    },
    {
      category: 'Mindset',
      tips: [
        'Approach with openness and positive expectation',
        'Avoid resistance or analytical thinking during sessions',
        'Combine with visualization of desired outcomes'
      ]
    },
    {
      category: 'Integration',
      tips: [
        'Journal insights and changes you notice',
        'Take action aligned with new beliefs',
        'Be patient - subconscious change takes time'
      ]
    }
  ];

  const scienceBehind = [
    {
      concept: 'Priming Effect',
      explanation: 'Subliminal stimuli prime the brain to respond in specific ways, influencing behavior and decision-making below conscious awareness.',
      research: 'Studies show subliminal priming can influence choices, emotions, and performance for minutes to hours after exposure.'
    },
    {
      concept: 'Neuroplasticity',
      explanation: 'The brain\'s ability to reorganize and form new neural connections throughout life, enhanced by repetitive subliminal input.',
      research: 'Repeated exposure to specific messages creates structural changes in neural networks, particularly in areas like the prefrontal cortex.'
    },
    {
      concept: 'Frequency Following Response',
      explanation: 'The brain naturally synchronizes its electrical activity to external rhythmic stimuli, including embedded frequencies.',
      research: 'EEG studies demonstrate that specific frequencies can entrain brainwaves, optimizing states for learning and change.'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Subliminal Programming for Neuroplasticity</h1>
        <p className="text-muted-foreground max-w-3xl mx-auto">
          Harness the power of your subconscious mind to accelerate personal transformation 
          through scientifically-designed subliminal programs that rewire neural pathways.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="player">Subliminal Player</TabsTrigger>
          <TabsTrigger value="science">The Science</TabsTrigger>
          <TabsTrigger value="guide">Best Practices</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-500" />
                  How Subliminals Work
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Subliminal messages bypass conscious resistance by operating below the 
                  threshold of conscious perception, directly accessing the subconscious 
                  mind where beliefs and automatic behaviors are stored.
                </p>
                <div className="space-y-2">
                  {neuroplasticityFacts.map((fact, index) => {
                    const Icon = fact.icon;
                    return (
                      <div key={index} className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                        <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-sm">{fact.title}</h4>
                          <p className="text-xs text-muted-foreground">{fact.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-orange-500" />
                  Transformation Areas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Confidence Building',
                    'Anxiety Reduction', 
                    'Focus Enhancement',
                    'Habit Formation',
                    'Self-Worth',
                    'Motivation',
                    'Creativity',
                    'Learning Speed',
                    'Emotional Healing',
                    'Success Mindset',
                    'Relationships',
                    'Health & Vitality'
                  ].map((area, index) => (
                    <Badge key={index} variant="secondary" className="justify-center py-2">
                      {area}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="player">
          <SubliminalPlayer />
        </TabsContent>

        <TabsContent value="science" className="space-y-6">
          <div className="space-y-4">
            {scienceBehind.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{item.concept}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">{item.explanation}</p>
                  <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
                    <p className="text-sm"><strong>Research:</strong> {item.research}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="guide" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {bestPractices.map((section, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{section.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {section.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Creating Your Subliminal Routine</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">21-66</div>
                  <div className="text-sm text-muted-foreground">Days for habit formation</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">15-30</div>
                  <div className="text-sm text-muted-foreground">Minutes per session</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-primary">2x</div>
                  <div className="text-sm text-muted-foreground">Daily (morning & evening)</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SubliminalGuide;