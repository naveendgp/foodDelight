import { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Trophy } from 'lucide-react';

interface BadgeNotificationProps {
  badgeName: string;
  badgeIcon: string;
  onClose: () => void;
}

export default function BadgeNotification({ badgeName, badgeIcon, onClose }: BadgeNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div 
      className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 duration-700"
      data-testid="notification-badge"
    >
      <Card className="p-4 shadow-xl border-primary/20 bg-card">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl ring-2 ring-primary/30 animate-in zoom-in duration-500">
            {badgeIcon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-primary" />
              <p className="text-xs font-semibold text-primary">Badge Unlocked!</p>
            </div>
            <p className="font-accent font-bold" data-testid="text-badge-unlocked">
              {badgeName}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
