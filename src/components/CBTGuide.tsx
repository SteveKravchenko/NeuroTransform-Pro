import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Brain, ArrowRight, CheckCircle } from 'lucide-react';

const cbtSteps = [
  {
    title: "Identify the Situation",
    description: "What specific situation triggered your emotional response?",
    prompt: "Describe the situation objectively, without judgment or interpretation."
  },
  {
    title: "Notice Your Thoughts",
    description: "What thoughts went through your mind during this situation?",
    prompt: "Write down your automatic thoughts. What did you tell yourself?"
  },
  {
    title: "Recognize Emotions",
    description: "What emotions did you experience?",
    prompt: "Name the emotions and rate their intensity from 1-10."
  },
  {
    title: "Examine the Evidence",
    description: "What evidence supports or contradicts your thoughts?",
    prompt: "List facts that support your thought, then facts that contradict it."
  },
  {
    title: "Challenge Distortions",
    description: "Are there thinking errors in your automatic thoughts?",
    prompt: "Look for: all-or-nothing thinking, catastrophizing, mind reading, etc."
  },
  {
    title: "Develop Balanced Thoughts",
    description: "What would be a more balanced, realistic thought?",
    prompt: "Create a more balanced perspective based on the evidence."
  },
  {
    title: "Plan Action Steps",
    description: "What concrete actions can you take?",
    prompt: "List 2-3 specific actions you can take to address this situation."
  }
];

export default function CBTGuide() {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<string[]>(new Array(cbtSteps.length).fill(''));
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(new Array(cbtSteps.length).fill(false));

  const handleResponseChange = (value: string) => {
    const newResponses = [...responses];
    newResponses[currentStep] = value;
    setResponses(newResponses);
  };

  const completeStep = () => {
    const newCompleted = [...completedSteps];
    newCompleted[currentStep] = true;
    setCompletedSteps(newCompleted);
    
    if (currentStep < cbtSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const resetSession = () => {
    setCurrentStep(0);
    setResponses(new Array(cbtSteps.length).fill(''));
    setCompletedSteps(new Array(cbtSteps.length).fill(false));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Cognitive Behavioral Therapy (CBT) Worksheet
          </CardTitle>
          <div className="flex gap-2 flex-wrap">
            {cbtSteps.map((_, index) => (
              <Badge
                key={index}
                variant={completedSteps[index] ? "default" : currentStep === index ? "secondary" : "outline"}
                className="text-xs"
              >
                {completedSteps[index] && <CheckCircle className="h-3 w-3 mr-1" />}
                Step {index + 1}
              </Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">{cbtSteps[currentStep].title}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {cbtSteps[currentStep].description}
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
              <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                {cbtSteps[currentStep].prompt}
              </p>
            </div>

            <Textarea
              value={responses[currentStep]}
              onChange={(e) => handleResponseChange(e.target.value)}
              placeholder="Write your response here..."
              className="min-h-32"
            />

            <div className="flex gap-2">
              <Button
                onClick={completeStep}
                disabled={!responses[currentStep].trim()}
                className="flex-1"
              >
                {currentStep < cbtSteps.length - 1 ? (
                  <>
                    Complete Step <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                ) : (
                  <>
                    Complete Session <CheckCircle className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
              
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  Previous
                </Button>
              )}
            </div>
          </div>

          {completedSteps.every(step => step) && (
            <div className="text-center space-y-4 p-6 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto" />
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                CBT Session Complete!
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                You've worked through all 7 steps of cognitive restructuring.
              </p>
              <Button onClick={resetSession} variant="outline">
                Start New Session
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}