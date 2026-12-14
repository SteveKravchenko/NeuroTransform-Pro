import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from './ui/dialog';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { LoginForm } from './auth/LoginForm';
import { SignupForm } from './auth/SignupForm';
import { ResetPasswordForm } from './auth/ResetPasswordForm';
import { UpdatePasswordForm } from './auth/UpdatePasswordForm';
import { ProfileStats } from './profile/ProfileStats';
import { ProfileSettings } from './profile/ProfileSettings';
import { AICompanion } from './chat/AICompanion';
import { Brain, Waves, Lightbulb, Heart, Eye, Zap, Target, Users, Calendar, BarChart3, Activity, Sparkles, Navigation, User, LogOut, Settings, MessageCircle } from 'lucide-react';

import MeditationGuide from './MeditationGuide';
import BinauralBeats from './BinauralBeats';
import LightTherapyGuide from './LightTherapyGuide';
import SubliminalPlayer from './SubliminalPlayer';
import EFTGuide from './EFTGuide';
import CBTGuide from './CBTGuide';
import ShadowWorkGuide from './ShadowWorkGuide';
import CalisthenicsGuide from './CalisthenicsGuide';
import TaiChiGuide from './TaiChiGuide';
import CommunityHub from './CommunityHub';
import WeeklyScheduler from './WeeklyScheduler';
import ProgressDashboard from './ProgressDashboard';
import BiometricIntegration from './BiometricIntegration';
import NeurofeedbackInterface from './NeurofeedbackInterface';
import AIProtocolOptimizer from './AIProtocolOptimizer';
import FrequencyHealer from './FrequencyHealer';
import StepByStepGuide from './StepByStepGuide';

const MODALITIES = [
  { id: 'guide', name: 'Step-by-Step Guide', icon: Navigation, component: StepByStepGuide },
  { id: 'meditation', name: 'Meditation', icon: Brain, component: MeditationGuide },
  { id: 'binaural', name: 'Binaural Beats', icon: Waves, component: BinauralBeats },
  { id: 'frequency', name: 'Frequency Healing', icon: Sparkles, component: FrequencyHealer },
  { id: 'light', name: 'Light Therapy', icon: Lightbulb, component: LightTherapyGuide },
  { id: 'subliminal', name: 'Subliminal', icon: Eye, component: SubliminalPlayer },
  { id: 'eft', name: 'EFT Tapping', icon: Heart, component: EFTGuide },
  { id: 'cbt', name: 'CBT', icon: Target, component: CBTGuide },
  { id: 'shadow', name: 'Shadow Work', icon: Zap, component: ShadowWorkGuide },
  { id: 'calisthenics', name: 'Calisthenics', icon: Activity, component: CalisthenicsGuide },
  { id: 'taichi', name: 'Tai Chi', icon: Heart, component: TaiChiGuide },
  { id: 'biometric', name: 'Biometric Integration', icon: Activity, component: BiometricIntegration },
  { id: 'neurofeedback', name: 'Neurofeedback', icon: Brain, component: NeurofeedbackInterface },
  { id: 'ai-optimizer', name: 'AI Protocol Optimizer', icon: Sparkles, component: AIProtocolOptimizer },
  { id: 'community', name: 'Community', icon: Users, component: CommunityHub },
  { id: 'scheduler', name: 'Weekly Scheduler', icon: Calendar, component: WeeklyScheduler },
  { id: 'progress', name: 'Progress Dashboard', icon: BarChart3, component: ProgressDashboard }
];

export default function AppLayout() {
  const { user, profile, progress, signOut, loading, isPasswordRecovery, clearPasswordRecovery } = useAuth();
  const [activeModality, setActiveModality] = useState('guide');
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'reset'>('login');
  const [authOpen, setAuthOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [showUpdatePassword, setShowUpdatePassword] = useState(false);

  // Handle password recovery redirect
  useEffect(() => {
    if (isPasswordRecovery) {
      setShowUpdatePassword(true);
    }
  }, [isPasswordRecovery]);

  const handlePasswordUpdateSuccess = () => {
    setShowUpdatePassword(false);
    clearPasswordRecovery();
  };

  const activeComponent = MODALITIES.find(m => m.id === activeModality);
  const ActiveComponent = activeComponent?.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Password Update Modal */}
      <Dialog open={showUpdatePassword} onOpenChange={setShowUpdatePassword}>
        <DialogContent className="bg-transparent border-none shadow-none">
          <DialogTitle className="sr-only">Update Password</DialogTitle>
          <UpdatePasswordForm onSuccess={handlePasswordUpdateSuccess} />
        </DialogContent>
      </Dialog>

      <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Brain className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">NeuroTransform Pro</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button onClick={() => user ? setChatOpen(true) : setAuthOpen(true)} className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 gap-2">
                <MessageCircle className="w-4 h-4" />
                Chat with Shannon
              </Button>
              {!loading && (user ? (
                <>
                  <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" className="text-white/80 hover:text-white gap-2">
                        <User className="w-4 h-4" />
                        {profile?.display_name || 'Profile'}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-slate-900 border-purple-500/30 max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogTitle className="text-white text-lg font-semibold mb-2">Your Profile</DialogTitle>
                      <Tabs defaultValue="stats" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 bg-slate-800">
                          <TabsTrigger value="stats">Journey Stats</TabsTrigger>
                          <TabsTrigger value="settings">Settings</TabsTrigger>
                        </TabsList>
                        <TabsContent value="stats" className="mt-4">
                          <ProfileStats progress={progress} />
                        </TabsContent>
                        <TabsContent value="settings" className="mt-4">
                          <ProfileSettings />
                        </TabsContent>
                      </Tabs>
                    </DialogContent>
                  </Dialog>
                  <Button variant="ghost" onClick={signOut} className="text-white/60 hover:text-white">
                    <LogOut className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <Dialog open={authOpen} onOpenChange={setAuthOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-purple-600 hover:bg-purple-700">Sign In</Button>
                  </DialogTrigger>
                  <DialogContent className="bg-transparent border-none shadow-none">
                    <DialogTitle className="sr-only">Authentication</DialogTitle>
                    {authMode === 'login' && <LoginForm onSwitchToSignup={() => setAuthMode('signup')} onSwitchToReset={() => setAuthMode('reset')} onSuccess={() => setAuthOpen(false)} />}
                    {authMode === 'signup' && <SignupForm onSwitchToLogin={() => setAuthMode('login')} onSuccess={() => setAuthMode('login')} />}
                    {authMode === 'reset' && <ResetPasswordForm onSwitchToLogin={() => setAuthMode('login')} />}
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <div className="flex gap-6">
          <div className="w-80 space-y-2">
            <Card className="bg-black/40 border-white/10 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-white/90 text-sm font-medium">Transformation Modalities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 max-h-[60vh] overflow-y-auto">
                {MODALITIES.map((modality) => {
                  const Icon = modality.icon;
                  return (
                    <Button key={modality.id} variant={activeModality === modality.id ? 'default' : 'ghost'} className={`w-full justify-start gap-3 text-left ${activeModality === modality.id ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`} onClick={() => setActiveModality(modality.id)}>
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{modality.name}</span>
                    </Button>
                  );
                })}
              </CardContent>
            </Card>
          </div>
          <div className="flex-1">
            <div className="bg-black/20 backdrop-blur-sm rounded-lg border border-white/10 p-6">
              {ActiveComponent && <ActiveComponent />}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Chat Button for Mobile */}
      {user && !chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 shadow-lg shadow-purple-500/30 flex items-center justify-center hover:scale-110 transition-transform md:hidden z-40"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      )}

      {/* AI Companion Chat */}
      {chatOpen && <AICompanion onClose={() => setChatOpen(false)} />}
    </div>
  );
}
