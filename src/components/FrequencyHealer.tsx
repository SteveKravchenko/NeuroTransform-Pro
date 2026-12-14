import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Play, Pause, Volume2, Bluetooth, Headphones } from 'lucide-react';

const HEALING_FREQUENCIES = {
  '174 Hz': { freq: 174, name: 'Pain Relief', color: 'bg-red-500' },
  '285 Hz': { freq: 285, name: 'Tissue Healing', color: 'bg-orange-500' },
  '396 Hz': { freq: 396, name: 'Fear Release', color: 'bg-yellow-500' },
  '417 Hz': { freq: 417, name: 'Change & Transformation', color: 'bg-green-500' },
  '528 Hz': { freq: 528, name: 'DNA Repair & Love', color: 'bg-emerald-500' },
  '639 Hz': { freq: 639, name: 'Relationships', color: 'bg-blue-500' },
  '741 Hz': { freq: 741, name: 'Detox & Expression', color: 'bg-indigo-500' },
  '852 Hz': { freq: 852, name: 'Third Eye Activation', color: 'bg-purple-500' },
  '963 Hz': { freq: 963, name: 'Pineal Activation', color: 'bg-pink-500' }
};

const BRAINWAVE_FREQUENCIES = {
  'Delta (0.5-4 Hz)': { freq: 2, name: 'Deep Sleep & Healing' },
  'Theta (4-8 Hz)': { freq: 6, name: 'Meditation & Creativity' },
  'Alpha (8-13 Hz)': { freq: 10, name: 'Relaxation & Learning' },
  'Beta (13-30 Hz)': { freq: 20, name: 'Focus & Alertness' },
  'Gamma (30-100 Hz)': { freq: 40, name: 'Higher Consciousness' }
};

export default function FrequencyHealer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeFreq, setActiveFreq] = useState<string>('528 Hz');
  const [volume, setVolume] = useState([0.3]);
  const [bluetoothConnected, setBluetooth] = useState(false);
  const [headphonesConnected, setHeadphones] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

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

  const initAudio = async () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    
    if (audioContextRef.current.state === 'suspended') {
      await audioContextRef.current.resume();
    }
  };

  const playFrequency = async (frequency: number) => {
    await initAudio();
    
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
    }

    const audioContext = audioContextRef.current!;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(volume[0], audioContext.currentTime);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.start();
    
    oscillatorRef.current = oscillator;
    gainNodeRef.current = gainNode;
  };

  const stopFrequency = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
  };

  const handlePlay = async () => {
    if (isPlaying) {
      stopFrequency();
      setIsPlaying(false);
    } else {
      const freq = HEALING_FREQUENCIES[activeFreq]?.freq || 528;
      await playFrequency(freq);
      setIsPlaying(true);
    }
  };

  const connectBluetooth = async () => {
    try {
      if ('bluetooth' in navigator) {
        const device = await (navigator as any).bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ['battery_service']
        });
        setBluetooth(true);
      }
    } catch (error) {
      console.log('Bluetooth connection failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Volume2 className="w-5 h-5" />
            Frequency Healing System
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Device Connections */}
          <div className="flex gap-4">
            <Button
              variant={bluetoothConnected ? "default" : "outline"}
              onClick={connectBluetooth}
              className="flex items-center gap-2"
            >
              <Bluetooth className="w-4 h-4" />
              {bluetoothConnected ? 'Connected' : 'Connect Bluetooth'}
            </Button>
            <Button
              variant={headphonesConnected ? "default" : "outline"}
              onClick={() => setHeadphones(!headphonesConnected)}
              className="flex items-center gap-2"
            >
              <Headphones className="w-4 h-4" />
              {headphonesConnected ? 'Headphones On' : 'Use Headphones'}
            </Button>
          </div>

          {/* Healing Frequencies */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Solfeggio Healing Frequencies</h3>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(HEALING_FREQUENCIES).map(([freq, data]) => (
                <Button
                  key={freq}
                  variant={activeFreq === freq ? "default" : "outline"}
                  onClick={() => setActiveFreq(freq)}
                  className="flex flex-col p-3 h-auto"
                >
                  <span className="font-bold">{freq}</span>
                  <span className="text-xs">{data.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Brainwave Frequencies */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Brainwave Entrainment</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(BRAINWAVE_FREQUENCIES).map(([wave, data]) => (
                <Button
                  key={wave}
                  variant="outline"
                  onClick={() => setActiveFreq(`${data.freq} Hz`)}
                  className="flex flex-col p-3 h-auto"
                >
                  <span className="font-bold">{wave}</span>
                  <span className="text-xs">{data.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Playing: {activeFreq}
              </Badge>
              <Button onClick={handlePlay} size="lg">
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                {isPlaying ? 'Stop' : 'Play'}
              </Button>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Volume</label>
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={1}
                min={0}
                step={0.1}
                className="w-full"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}