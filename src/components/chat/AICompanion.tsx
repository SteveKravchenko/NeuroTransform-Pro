import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { Button } from '@/components/ui/button';
import { X, Sparkles, MessageCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  message: string;
  is_ai: boolean;
  created_at: string;
}

interface AICompanionProps {
  onClose: () => void;
}

export function AICompanion({ onClose }: AICompanionProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) loadChatHistory();
    else setIsLoadingHistory(false);
  }, [user]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadChatHistory = async () => {
    if (!user) return;
    setIsLoadingHistory(true);
    const { data } = await supabase
      .from('companion_chat_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
      .limit(100);
    setMessages(data || []);
    setIsLoadingHistory(false);
  };

  const sendMessage = async (message: string) => {
    if (!user) return;
    setIsLoading(true);
    const tempUserMsg: Message = { id: `temp-${Date.now()}`, message, is_ai: false, created_at: new Date().toISOString() };
    setMessages(prev => [...prev, tempUserMsg]);
    try {
      const { data, error } = await supabase.functions.invoke('ai-companion', { body: { message, userId: user.id } });
      if (error) throw error;
      const aiMsg: Message = { id: `ai-${Date.now()}`, message: data.message, is_ai: true, created_at: new Date().toISOString() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-950 flex flex-col">
      <header className="flex items-center justify-between p-4 border-b border-gray-800 bg-gray-900/80 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-white">Shannon</h2>
            <p className="text-xs text-gray-400">Your AI Companion</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}><X className="w-5 h-5" /></Button>
      </header>
      <ScrollArea className="flex-1">
        <div className="min-h-full">
          {isLoadingHistory ? (
            <div className="flex items-center justify-center h-64"><div className="animate-pulse text-gray-400">Loading...</div></div>
          ) : messages.length === 0 ? (
            <WelcomeMessage />
          ) : (
            messages.map((msg) => <ChatMessage key={msg.id} message={msg.message} isAi={msg.is_ai} timestamp={new Date(msg.created_at)} />)
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>
      <ChatInput onSend={sendMessage} isLoading={isLoading} disabled={!user} />
    </div>
  );
}

function WelcomeMessage() {
  return (
    <div className="p-6 text-center space-y-4">
      <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
        <MessageCircle className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-semibold text-white">Welcome!</h3>
      <p className="text-gray-400 max-w-md mx-auto">I'm Shannon, your AI companion. I'm here to support your transformation journey. Share your thoughts, ask questions, or just check in!</p>
    </div>
  );
}
