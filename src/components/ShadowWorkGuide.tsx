import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const ShadowWorkGuide: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState(0);

  const phases = [
    {
      title: "Recognition Phase",
      steps: [
        "Notice strong emotional reactions to others - these often reflect our shadow",
        "Identify patterns of projection - what you dislike in others may be in you",
        "Journal about recurring relationship conflicts and triggers",
        "Ask: 'What am I not seeing about myself?'"
      ],
      warning: "This phase can bring up difficult emotions. Go slowly and be gentle with yourself."
    },
    {
      title: "Exploration Phase", 
      steps: [
        "Dialogue with your shadow through journaling - write as both yourself and your shadow",
        "Use active imagination to visualize meeting your shadow self",
        "Explore childhood wounds and rejected aspects of personality",
        "Practice dream work - shadows often appear in dreams"
      ],
      warning: "Consider working with a therapist during this intensive phase."
    },
    {
      title: "Integration Phase",
      steps: [
        "Accept shadow aspects without judgment - they're part of being human",
        "Find healthy ways to express previously rejected traits",
        "Practice self-compassion for all parts of yourself",
        "Transform shadow energy into creative or healing work"
      ],
      warning: "Integration is ongoing - be patient with the process."
    },
    {
      title: "Embodiment Phase",
      steps: [
        "Live authentically, embracing your full spectrum of humanity",
        "Use shadow work insights to improve relationships",
        "Help others with their shadow work journey",
        "Continue regular shadow maintenance through reflection"
      ],
      warning: "Shadow work is lifelong - new layers will continue to emerge."
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-black bg-opacity-20 border-white border-opacity-10">
        <CardHeader>
          <CardTitle className="text-white text-2xl">Shadow Work Training Guide</CardTitle>
          <p className="text-gray-300">Deep psychological healing and integration</p>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white">Phase {currentPhase + 1} of {phases.length}</span>
              <span className="text-red-300">⚠️ Advanced Practice</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-red-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentPhase + 1) / phases.length) * 100}%` }}
              />
            </div>
          </div>

          <Card className="bg-red-900 bg-opacity-30 border-red-500 border-opacity-30 mb-6">
            <CardHeader>
              <CardTitle className="text-red-200">{phases[currentPhase].title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {phases[currentPhase].steps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <span className="text-red-400 font-bold">{index + 1}.</span>
                    <p className="text-white">{step}</p>
                  </div>
                ))}
                <div className="bg-yellow-900 bg-opacity-50 border border-yellow-600 rounded-lg p-4 mt-4">
                  <p className="text-yellow-200 font-semibold">⚠️ Important:</p>
                  <p className="text-yellow-100">{phases[currentPhase].warning}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button 
              onClick={() => setCurrentPhase(Math.max(0, currentPhase - 1))}
              disabled={currentPhase === 0}
              variant="outline"
              className="border-white border-opacity-20 text-white hover:bg-white hover:bg-opacity-10"
            >
              Previous Phase
            </Button>
            <Button 
              onClick={() => setCurrentPhase(Math.min(phases.length - 1, currentPhase + 1))}
              disabled={currentPhase === phases.length - 1}
              className="bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700"
            >
              Next Phase
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShadowWorkGuide;