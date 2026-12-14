import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Brain, MessageCircle, Lightbulb, Target, Zap, Heart } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface CoachMessage {
  id: string;
  type: 'coach' | 'user';
  content: string;
  timestamp: Date;
  modality?: string;
}

export default function AICoach() {
  const [messages, setMessages] = useState<CoachMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentModality, setCurrentModality] = useState<string>('general');

  useEffect(() => {
    // Initialize with welcome message
    const welcomeMessage: CoachMessage = {
      id: '1',
      type: 'coach',
      content: "Hello! I'm your AI wellness coach, specializing in neuroplasticity and holistic transformation. I'm here to guide you through meditation, shadow work, EFT, movement practices, and more. What would you like to explore today?",
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: CoachMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('ai-coach', {
        body: {
          message: input,
          userContext: { currentModality },
          modality: currentModality
        }
      });

      if (error) throw error;

      const coachResponse: CoachMessage = {
        id: (Date.now() + 1).toString(),
        type: 'coach',
        content: data.message,
        timestamp: new Date(),
        modality: currentModality
      };

      setMessages(prev => [...prev, coachResponse]);

      // Add encouragement message if provided
      if (data.encouragement) {
        setTimeout(() => {
          const encouragementMessage: CoachMessage = {
            id: (Date.now() + 2).toString(),
            type: 'coach',
            content: data.encouragement,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, encouragementMessage]);
        }, 2000);
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage: CoachMessage = {
        id: (Date.now() + 1).toString(),
        type: 'coach',
        content: "I'm here to support you! Let's focus on your practice. What specific area would you like guidance on today?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { label: 'Meditation Guidance', modality: 'meditation', icon: Brain },
    { label: 'Shadow Work Support', modality: 'shadowwork', icon: Target },
    { label: 'EFT Techniques', modality: 'eft', icon: Zap },
    { label: 'Movement Motivation', modality: 'calisthenics', icon: Heart },
    { label: 'Tai Chi Flow', modality: 'taichi', icon: Lightbulb },
  ];

  const handleQuickAction = (modality: string, label: string) => {
    setCurrentModality(modality);
    setInput(`I need guidance with ${label.toLowerCase()}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-6 w-6 text-purple-500" />
            <span>AI Wellness Coach</span>
            <Badge variant="outline">Neuroplasticity Expert</Badge>
          </CardTitle>
          <CardDescription>
            Your personal guide for holistic transformation and brain rewiring
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Guidance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.modality}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction(action.modality, action.label)}
                  className="flex flex-col items-center p-3 h-auto"
                >
                  <Icon className="h-4 w-4 mb-1" />
                  <span className="text-xs text-center">{action.label}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Chat Messages */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-[80%]`}>
                  {message.type === 'coach' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-purple-100 text-purple-600">
                        <Brain className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`rounded-lg p-3 ${
                      message.type === 'user'
                        ? 'bg-blue-500 text-white ml-auto'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    {message.modality && (
                      <Badge variant="secondary" className="mt-2 text-xs">
                        {message.modality}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-purple-100 text-purple-600">
                      <Brain className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="flex space-x-2 mt-4">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about meditation, shadow work, EFT, movement, or neuroplasticity..."
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              disabled={isLoading}
            />
            <Button onClick={sendMessage} disabled={isLoading || !input.trim()}>
              <MessageCircle className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Neuroplasticity Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-yellow-500" />
            <span>Daily Neuroplasticity Insight</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            "Your brain remains plastic throughout your entire life. Every new experience, 
            every moment of mindfulness, and every deliberate practice literally reshapes 
            your neural networks. Consistency in small practices creates profound transformation."
          </p>
        </CardContent>
      </Card>
    </div>
  );
}