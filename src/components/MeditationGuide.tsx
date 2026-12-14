import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const MeditationGuide: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Preparation",
      content: "Find a quiet space where you won't be disturbed. Sit comfortably with your back straight but not rigid. Close your eyes or soften your gaze downward.",
      duration: "2-3 minutes"
    },
    {
      title: "Breath Awareness",
      content: "Begin by noticing your natural breath. Don't try to change it, just observe. Feel the air entering and leaving your nostrils.",
      duration: "3-5 minutes"
    },
    {
      title: "Body Scan",
      content: "Starting from the top of your head, slowly scan down through your body. Notice any tension or sensations without judgment.",
      duration: "5-7 minutes"
    },
    {
      title: "Mindful Observation",
      content: "When thoughts arise, acknowledge them gently and return focus to your breath. Think of thoughts as clouds passing in the sky.",
      duration: "5-10 minutes"
    },
    {
      title: "Integration",
      content: "Slowly bring awareness back to your surroundings. Wiggle fingers and toes. Take three deep breaths before opening your eyes.",
      duration: "2-3 minutes"
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-black bg-opacity-20 border-white border-opacity-10">
        <CardHeader>
          <CardTitle className="text-white text-2xl">Meditation Training Guide</CardTitle>
          <p className="text-gray-300">Step-by-step instructions for mindful meditation</p>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white">Step {currentStep + 1} of {steps.length}</span>
              <span className="text-purple-300">{steps[currentStep].duration}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          <Card className="bg-purple-900 bg-opacity-30 border-purple-500 border-opacity-30 mb-6">
            <CardHeader>
              <CardTitle className="text-purple-200">{steps[currentStep].title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-white text-lg leading-relaxed">{steps[currentStep].content}</p>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button 
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              variant="outline"
              className="border-white border-opacity-20 text-white hover:bg-white hover:bg-opacity-10"
            >
              Previous
            </Button>
            <Button 
              onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
              disabled={currentStep === steps.length - 1}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MeditationGuide;