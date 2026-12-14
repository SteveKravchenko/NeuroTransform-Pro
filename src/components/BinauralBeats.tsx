import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Play, Pause, Volume2, Headphones, Waves } from 'lucide-react';

const BINAURAL_PRESETS = {
  'Deep Meditation': { leftFreq: 200, rightFreq: 206, description: 'Theta waves for deep meditative states' },
  'Focus Enhancement': { leftFreq: 200, rightFreq: 220, description: 'Beta waves for concentration' },
  'Creativity Boost': { leftFreq: 200, rightFreq: 208, description: 'Alpha waves for creative flow' },
  'Sleep Induction': { leftFreq: 200, rightFreq: 202, description: 'Delta waves for deep sleep' },
  'Pineal Activation': { leftFreq: 200, rightFreq: 240, description: 'Gamma waves for consciousness expansion' },
  'OM Frequency': { leftFreq: 136.1, rightFreq: 136.1, description: 'Earth resonance frequency' },
  '369 Hz Healing': { leftFreq: 369, rightFreq: 369, description: 'Tesla\'s sacred frequency' },
  'DNA Repair 528': { leftFreq: 528, rightFreq: 528, description: 'Love frequency for cellular healing' }
};

const EARTH_TONES = {
  'Schumann 7.83': { freq: 7.83, name: 'Earth Resonance' },
  'OM 136.1': { freq: 136.1, name: 'Cosmic OM' },
  'Pineal 963': { freq: 963, name: 'God Frequency' }
};
export default function BinauralBeats() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState('Deep Meditation');
  const [volume, setVolume] = useState([0.3]);
  const [duration, setDuration] = useState([15]);
  const [bluetoothSynced, setBluetoothSynced] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodesRef = useRef<GainNode[]>([]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const initAudio = async () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    
    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }
  };

  const startAudio = async () => {
    await initAudio();
    
    const ctx = audioContextRef.current!;
    const preset = BINAURAL_PRESETS[selectedPreset as keyof typeof BINAURAL_PRESETS];
    
    // Create stereo oscillators for binaural effect
    const leftOsc = ctx.createOscillator();
    const rightOsc = ctx.createOscillator();
    const leftGain = ctx.createGain();
    const rightGain = ctx.createGain();
    const merger = ctx.createChannelMerger(2);

    // Set frequencies
    leftOsc.frequency.setValueAtTime(preset.leftFreq, ctx.currentTime);
    rightOsc.frequency.setValueAtTime(preset.rightFreq, ctx.currentTime);
    
    // Set volume
    leftGain.gain.setValueAtTime(volume[0], ctx.currentTime);
    rightGain.gain.setValueAtTime(volume[0], ctx.currentTime);

    // Connect left channel
    leftOsc.connect(leftGain);
    leftGain.connect(merger, 0, 0);
    
    // Connect right channel
    rightOsc.connect(rightGain);
    rightGain.connect(merger, 0, 1);
    
    // Connect to destination
    merger.connect(ctx.destination);

    leftOsc.start();
    rightOsc.start();

    oscillatorsRef.current = [leftOsc, rightOsc];
    gainNodesRef.current = [leftGain, rightGain];
    setIsPlaying(true);

    // Auto-stop after duration
    setTimeout(() => {
      stopAudio();
    }, duration[0] * 60 * 1000);
  };

  const stopAudio = () => {
    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop();
      } catch (e) {
        // Oscillator already stopped
      }
    });
    oscillatorsRef.current = [];
    gainNodesRef.current = [];
    setIsPlaying(false);
  };

  const syncBluetooth = async () => {
    try {
      if ('bluetooth' in navigator) {
        const device = await (navigator as any).bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ['battery_service']
        });
        setBluetoothSynced(true);
      }
    } catch (error) {
      console.log('Bluetooth sync failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Waves className="h-5 w-5" />
            Advanced Binaural Beats & Sacred Frequencies
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Device Sync */}
          <div className="flex gap-4">
            <Button
              variant={bluetoothSynced ? "default" : "outline"}
              onClick={syncBluetooth}
              size="sm"
            >
              Sync Bluetooth Speakers
            </Button>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Headphones className="w-3 h-3" />
              Stereo Required
            </Badge>
          </div>

          {/* Preset Selection */}
          <div>
            <h3 className="text-sm font-medium mb-3">Sacred Frequency Presets</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(BINAURAL_PRESETS).map(([key, preset]) => (
                <Button
                  key={key}
                  variant={selectedPreset === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedPreset(key)}
                  className="h-auto p-3 flex-col items-start text-left"
                >
                  <span className="font-medium">{key}</span>
                  <span className="text-xs opacity-70">{preset.description}</span>
                  <span className="text-xs font-mono">
                    {preset.leftFreq}Hz / {preset.rightFreq}Hz
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {/* Earth Tones */}
          <div>
            <h3 className="text-sm font-medium mb-3">Earth Resonance Tones</h3>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(EARTH_TONES).map(([key, tone]) => (
                <Button
                  key={key}
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedPreset(key)}
                  className="h-auto p-2 flex-col"
                >
                  <span className="font-medium text-xs">{tone.name}</span>
                  <span className="text-xs font-mono">{tone.freq}Hz</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Volume: {Math.round(volume[0] * 100)}%</label>
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={1}
                min={0}
                step={0.1}
                className="mt-2"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium">Duration: {duration[0]} minutes</label>
              <Slider
                value={duration}
                onValueChange={setDuration}
                min={5}
                max={60}
                step={5}
                className="mt-2"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={isPlaying ? stopAudio : startAudio}
              className="flex-1 flex items-center gap-2"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? 'Stop' : 'Start'} Session
            </Button>
          </div>

          {isPlaying && (
            <div className="text-center space-y-2">
              <Badge variant="secondary" className="text-sm">
                Playing: {selectedPreset}
              </Badge>
              <p className="text-xs text-muted-foreground">
                {BINAURAL_PRESETS[selectedPreset as keyof typeof BINAURAL_PRESETS]?.description}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}