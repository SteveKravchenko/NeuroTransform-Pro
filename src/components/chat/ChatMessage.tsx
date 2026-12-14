import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
  message: string;
  isAi: boolean;
  timestamp?: Date;
}

export function ChatMessage({ message, isAi, timestamp }: ChatMessageProps) {
  return (
    <div className={cn(
      "flex gap-3 p-4",
      isAi ? "bg-gradient-to-r from-violet-500/5 to-purple-500/5" : ""
    )}>
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
        isAi 
          ? "bg-gradient-to-br from-violet-500 to-purple-600 text-white" 
          : "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
      )}>
        {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span className={cn(
            "font-medium text-sm",
            isAi ? "text-violet-400" : "text-cyan-400"
          )}>
            {isAi ? "Shannon" : "You"}

          </span>
          {timestamp && (
            <span className="text-xs text-gray-500">
              {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>
        <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">
          {message}
        </p>
      </div>
    </div>
  );
}