import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Dumbbell, Play, Pause, RotateCcw, Timer } from 'lucide-react';

const exercises = [
  { name: 'Push-ups', duration: 30, rest: 15, reps: '10-15', target: 'Chest, Arms, Core' },
  { name: 'Squats', duration: 45, rest: 15, reps: '15-20', target: 'Legs, Glutes' },
  { name: 'Plank', duration: 30, rest: 15, reps: 'Hold', target: 'Core, Shoulders' },
  { name: 'Lunges', duration: 40, rest: 15, reps: '10 each leg', target: 'Legs, Balance' },
  { name: 'Burpees', duration: 30, rest: 20, reps: '5-10', target: 'Full Body' },
  { name: 'Mountain Climbers', duration: 30, rest: 15, reps: 'Fast pace', target: 'Core, Cardio' },
  { name: 'Jumping Jacks', duration: 30, rest: 15, reps: 'Continuous', target: 'Cardio, Coordination' }
];

const workoutPrograms = {
  beginner: { rounds: 2, exercises: exercises.slice(0, 4) },
  intermediate: { rounds: 3, exercises: exercises.slice(0, 6) },
  advanced: { rounds: 4, exercises: exercises }
};

export default function CalisthenicsGuide() {
  const [level, setLevel] = useState<keyof typeof workoutPrograms>('beginner');
  const [isActive, setIsActive] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRest, setIsRest] = useState(false);
  const [workoutComplete, setWorkoutComplete] = useState(false);

  const currentProgram = workoutPrograms[level];
  const exercise = currentProgram.exercises[currentExercise];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleTimerEnd();
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleTimerEnd = () => {
    if (isRest) {
      setIsRest(false);
      if (currentExercise < currentProgram.exercises.length - 1) {
        setCurrentExercise(currentExercise + 1);
        setTimeLeft(currentProgram.exercises[currentExercise + 1].duration);
      } else if (currentRound < currentProgram.rounds) {
        setCurrentRound(currentRound + 1);
        setCurrentExercise(0);
        setTimeLeft(currentProgram.exercises[0].duration);
      } else {
        setWorkoutComplete(true);
        setIsActive(false);
      }
    } else {
      setIsRest(true);
      setTimeLeft(exercise.rest);
    }
  };

  const startWorkout = () => {
    setIsActive(true);
    setTimeLeft(exercise.duration);
    setWorkoutComplete(false);
  };

  const pauseWorkout = () => {
    setIsActive(!isActive);
  };

  const resetWorkout = () => {
    setIsActive(false);
    setCurrentExercise(0);
    setCurrentRound(1);
    setTimeLeft(0);
    setIsRest(false);
    setWorkoutComplete(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const totalProgress = ((currentRound - 1) * currentProgram.exercises.length + currentExercise + (isRest ? 0.5 : 0)) / (currentProgram.rounds * currentProgram.exercises.length) * 100;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Dumbbell className="h-5 w-5" />
            Calisthenics Workout
          </CardTitle>
          <div className="flex gap-2">
            {Object.keys(workoutPrograms).map((programLevel) => (
              <Button
                key={programLevel}
                variant={level === programLevel ? "default" : "outline"}
                size="sm"
                onClick={() => setLevel(programLevel as keyof typeof workoutPrograms)}
                disabled={isActive}
              >
                {programLevel.charAt(0).toUpperCase() + programLevel.slice(1)}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!workoutComplete ? (
            <>
              <div className="text-center space-y-2">
                <Badge variant="secondary">
                  Round {currentRound} of {currentProgram.rounds}
                </Badge>
                <Progress value={totalProgress} className="w-full" />
              </div>

              <div className="text-center space-y-4">
                <div className="text-6xl font-mono font-bold">
                  {formatTime(timeLeft)}
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold">
                    {isRest ? 'Rest' : exercise?.name}
                  </h3>
                  {!isRest && exercise && (
                    <div className="space-y-1">
                      <p className="text-muted-foreground">Target: {exercise.target}</p>
                      <p className="text-sm">Reps: {exercise.reps}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={timeLeft === 0 ? startWorkout : pauseWorkout}
                  className="flex-1"
                >
                  {timeLeft === 0 ? (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Start Workout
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
                
                <Button variant="outline" onClick={resetWorkout}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center space-y-4 p-6 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <Dumbbell className="h-12 w-12 text-green-600 mx-auto" />
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                Workout Complete!
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                Great job! You completed {currentProgram.rounds} rounds of {level} calisthenics.
              </p>
              <Button onClick={resetWorkout}>
                Start New Workout
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-medium">Today's Exercises:</h4>
            <div className="grid gap-2">
              {currentProgram.exercises.map((ex, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border ${
                    index === currentExercise && !workoutComplete
                      ? 'border-primary bg-primary/5'
                      : 'border-border'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{ex.name}</span>
                    <Badge variant="outline">{ex.duration}s</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {ex.reps} • {ex.target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}