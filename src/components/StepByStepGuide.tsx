import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ChevronRight, ChevronLeft, CheckCircle, Play, Clock } from 'lucide-react';

const NEUROPLASTICITY_PROTOCOL = [
  {
    step: 1,
    title: "Biometric Setup",
    duration: "5 min",
    description: "Connect your devices and establish baseline measurements",
    instructions: [
      "Connect Apple Watch or Oura Ring via Bluetooth",
      "Put on EEG headband if available",
      "Sit comfortably with spine straight",
      "Take 3 deep breaths to center yourself",
      "Allow 2 minutes for device calibration"
    ],
    component: "BiometricIntegration"
  },
  {
    step: 2,
    title: "Frequency Preparation",
    duration: "3 min",
    description: "Set up your audio environment for optimal neuroplasticity",
    instructions: [
      "Connect high-quality headphones or Bluetooth speakers",
      "Ensure stereo separation for binaural beats",
      "Start with 528 Hz (DNA repair frequency)",
      "Set volume to comfortable level (30-40%)",
      "Test left/right channel balance"
    ],
    component: "FrequencyHealer"
  },
  {
    step: 3,
    title: "Light Therapy Activation",
    duration: "2 min",
    description: "Prepare your visual cortex and pineal gland",
    instructions: [
      "Position red light therapy device 12 inches from face",
      "Set gamma wave flicker to 40 Hz",
      "Close eyes and face the light source",
      "Begin with 2-minute exposure",
      "Focus on third eye area (between eyebrows)"
    ],
    component: "LightTherapyGuide"
  },
  {
    step: 4,
    title: "Breathing & Heart Coherence",
    duration: "5 min",
    description: "Synchronize your nervous system for optimal receptivity",
    instructions: [
      "Begin 4-7-8 breathing pattern",
      "Inhale for 4 counts through nose",
      "Hold breath for 7 counts",
      "Exhale for 8 counts through mouth",
      "Monitor HRV coherence on device",
      "Achieve green coherence zone before proceeding"
    ],
    component: "MeditationGuide"
  },
  {
    step: 5,
    title: "Brainwave Entrainment",
    duration: "15 min",
    description: "Guide your brain into optimal neuroplasticity states",
    instructions: [
      "Start with Alpha waves (10 Hz) for 3 minutes",
      "Transition to Theta waves (6 Hz) for 7 minutes",
      "Finish with Gamma waves (40 Hz) for 5 minutes",
      "Use binaural beats with 369 Hz carrier frequency",
      "Monitor EEG feedback for state confirmation"
    ],
    component: "BinauralBeats"
  },
  {
    step: 6,
    title: "Subliminal Programming",
    duration: "10 min",
    description: "Reprogram subconscious patterns during receptive state",
    instructions: [
      "Select neuroplasticity affirmations",
      "Set subliminal volume just below conscious threshold",
      "Layer with OM frequency (136.1 Hz)",
      "Focus on pineal gland activation",
      "Visualize neural pathways rewiring"
    ],
    component: "SubliminalPlayer"
  },
  {
    step: 7,
    title: "Integration & Grounding",
    duration: "5 min",
    description: "Anchor the new neural patterns",
    instructions: [
      "Gradually return awareness to body",
      "Take 5 deep grounding breaths",
      "Wiggle fingers and toes",
      "Set intention for pattern integration",
      "Journal any insights or sensations"
    ],
    component: "ProgressDashboard"
  }
];

export default function StepByStepGuide() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isSessionActive, setIsSessionActive] = useState(false);

  const progress = ((currentStep + 1) / NEUROPLASTICITY_PROTOCOL.length) * 100;
  const totalDuration = NEUROPLASTICITY_PROTOCOL.reduce((acc, step) => {
    const minutes = parseInt(step.duration.split(' ')[0]);
    return acc + minutes;
  }, 0);

  const handleNext = () => {
    if (currentStep < NEUROPLASTICITY_PROTOCOL.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const markComplete = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    if (currentStep < NEUROPLASTICITY_PROTOCOL.length - 1) {
      handleNext();
    }
  };

  const currentStepData = NEUROPLASTICITY_PROTOCOL[currentStep];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Neuroplasticity Transformation Protocol</CardTitle>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {totalDuration} minutes total
            </Badge>
          </div>
          <Progress value={progress} className="w-full" />
          <p className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {NEUROPLASTICITY_PROTOCOL.length} • {Math.round(progress)}% Complete
          </p>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                {currentStepData.step}
              </div>
              <div>
                <CardTitle className="text-xl">{currentStepData.title}</CardTitle>
                <p className="text-muted-foreground">{currentStepData.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {currentStepData.duration}
              </Badge>
              {completedSteps.includes(currentStep) && (
                <CheckCircle className="w-5 h-5 text-green-500" />
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-semibold">Step-by-Step Instructions:</h3>
            <ol className="space-y-2">
              {currentStepData.instructions.map((instruction, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-muted text-muted-foreground text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex gap-2">
              <Button
                onClick={markComplete}
                className="flex items-center gap-2"
                variant={completedSteps.includes(currentStep) ? "secondary" : "default"}
              >
                {completedSteps.includes(currentStep) ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                {completedSteps.includes(currentStep) ? "Completed" : "Start Step"}
              </Button>

              <Button
                onClick={handleNext}
                disabled={currentStep === NEUROPLASTICITY_PROTOCOL.length - 1}
                className="flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Access to All Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Protocol Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {NEUROPLASTICITY_PROTOCOL.map((step, index) => (
              <Button
                key={step.step}
                variant={currentStep === index ? "default" : "outline"}
                onClick={() => setCurrentStep(index)}
                className="flex items-center justify-between p-4 h-auto"
              >
                <div className="text-left">
                  <div className="font-semibold">{step.step}. {step.title}</div>
                  <div className="text-xs opacity-70">{step.duration}</div>
                </div>
                {completedSteps.includes(index) && (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                )}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}