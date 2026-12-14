import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Heart, Brain, Zap, Watch, Activity, Wifi } from 'lucide-react';

interface BiometricData {
  heartRate: number;
  hrv: number;
  temperature: number;
  oxygenSaturation: number;
  sleepScore: number;
  stressLevel: number;
  recoveryScore: number;
  readinessScore: number;
}

export default function BiometricIntegration() {
  const [isConnected, setIsConnected] = useState(false);
  const [deviceType, setDeviceType] = useState<'apple' | 'oura' | 'eeg' | null>(null);
  const [biometricData, setBiometricData] = useState<BiometricData>({
    heartRate: 72,
    hrv: 45,
    temperature: 98.6,
    oxygenSaturation: 98,
    sleepScore: 85,
    stressLevel: 25,
    recoveryScore: 78,
    readinessScore: 82
  });

  const connectAppleWatch = async () => {
    try {
      // Simulate Apple HealthKit integration
      setIsConnected(true);
      setDeviceType('apple');
      // Real implementation would use HealthKit API
      console.log('Connecting to Apple Watch...');
    } catch (error) {
      console.error('Apple Watch connection failed:', error);
    }
  };

  const connectOuraRing = async () => {
    try {
      // Simulate Oura API integration
      setIsConnected(true);
      setDeviceType('oura');
      console.log('Connecting to Oura Ring...');
    } catch (error) {
      console.error('Oura Ring connection failed:', error);
    }
  };

  const connectEEG = async () => {
    try {
      if ('bluetooth' in navigator) {
        const device = await navigator.bluetooth.requestDevice({
          filters: [{ services: ['battery_service'] }],
          optionalServices: ['device_information']
        });
        setIsConnected(true);
        setDeviceType('eeg');
        console.log('EEG device connected:', device.name);
      }
    } catch (error) {
      console.error('EEG connection failed:', error);
    }
  };

  useEffect(() => {
    if (isConnected) {
      const interval = setInterval(() => {
        setBiometricData(prev => ({
          ...prev,
          heartRate: 65 + Math.random() * 20,
          hrv: 35 + Math.random() * 30,
          stressLevel: Math.random() * 100
        }));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isConnected]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Wearable Device Integration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              onClick={connectAppleWatch}
              variant={deviceType === 'apple' ? 'default' : 'outline'}
              className="flex items-center gap-2"
            >
              <Watch className="w-4 h-4" />
              Apple Watch
              {deviceType === 'apple' && <Wifi className="w-3 h-3 text-green-500" />}
            </Button>
            <Button 
              onClick={connectOuraRing}
              variant={deviceType === 'oura' ? 'default' : 'outline'}
              className="flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Oura Ring
              {deviceType === 'oura' && <Wifi className="w-3 h-3 text-green-500" />}
            </Button>
            <Button 
              onClick={connectEEG}
              variant={deviceType === 'eeg' ? 'default' : 'outline'}
              className="flex items-center gap-2"
            >
              <Brain className="w-4 h-4" />
              EEG Headset
              {deviceType === 'eeg' && <Wifi className="w-3 h-3 text-green-500" />}
            </Button>
          </div>
        </CardContent>
      </Card>

      {isConnected && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Heart Rate</p>
                  <p className="text-2xl font-bold">{Math.round(biometricData.heartRate)}</p>
                </div>
                <Heart className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">HRV</p>
                  <p className="text-2xl font-bold">{Math.round(biometricData.hrv)}ms</p>
                </div>
                <Activity className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Recovery</p>
                  <p className="text-2xl font-bold">{biometricData.recoveryScore}%</p>
                </div>
                <Zap className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Stress Level</p>
                  <Progress value={biometricData.stressLevel} className="w-16 h-2 mt-1" />
                </div>
                <Brain className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}