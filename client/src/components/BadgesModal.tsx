import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BadgeCard, { BadgeData } from './BadgeCard';

interface BadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: BadgeData[];
}

export default function BadgesModal({ isOpen, onClose, badges }: BadgesModalProps) {
  if (!isOpen) return null;

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
      data-testid="modal-badges"
    >
      <div 
        className="relative w-full max-w-3xl bg-background rounded-lg shadow-2xl max-h-[80vh] overflow-hidden animate-in slide-in-from-bottom-4 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-background border-b p-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-accent font-bold">Your Badges</h2>
            <p className="text-sm text-muted-foreground">
              {unlockedCount} of {badges.length} unlocked
            </p>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
            data-testid="button-close-badges"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-80px)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
