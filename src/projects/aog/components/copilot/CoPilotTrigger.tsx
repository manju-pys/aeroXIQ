import { Bot, X } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

interface CoPilotTriggerProps {
  isOpen: boolean;
  onClick: () => void;
}

export function CoPilotTrigger({ isOpen, onClick }: CoPilotTriggerProps) {
  return (
    <Button
      onClick={onClick}
      size="lg"
      className={cn(
        "fixed right-4 bottom-4 h-14 w-14 rounded-full shadow-lg z-50",
        "bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70",
        "transition-all duration-300 hover:scale-105",
        isOpen && "rotate-0"
      )}
    >
      <div className="relative">
        {isOpen ? (
          <X className="h-6 w-6 text-primary-foreground" />
        ) : (
          <>
            <Bot className="h-6 w-6 text-primary-foreground" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-primary animate-pulse"></span>
          </>
        )}
      </div>
    </Button>
  );
}
