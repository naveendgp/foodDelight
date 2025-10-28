import { Card } from "@/components/ui/card";
import { Lock } from "lucide-react";

export interface BadgeData {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
  requirement: string;
}

interface BadgeCardProps {
  badge: BadgeData;
}

export default function BadgeCard({ badge }: BadgeCardProps) {
  return (
    <Card 
      className={`p-4 flex flex-col items-center text-center transition-all ${
        badge.unlocked 
          ? 'hover:shadow-md' 
          : 'opacity-50 grayscale'
      }`}
      data-testid={`card-badge-${badge.id}`}
    >
      <div 
        className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-2 ${
          badge.unlocked 
            ? 'bg-primary/10 ring-2 ring-primary/20' 
            : 'bg-muted'
        }`}
        data-testid={`icon-badge-${badge.id}`}
      >
        {badge.unlocked ? badge.icon : <Lock className="w-6 h-6 text-muted-foreground" />}
      </div>
      
      <h3 
        className="font-accent font-semibold text-sm mb-1" 
        data-testid={`text-badge-name-${badge.id}`}
      >
        {badge.name}
      </h3>
      
      <p 
        className="text-xs text-muted-foreground" 
        data-testid={`text-badge-desc-${badge.id}`}
      >
        {badge.unlocked ? badge.description : badge.requirement}
      </p>
    </Card>
  );
}
