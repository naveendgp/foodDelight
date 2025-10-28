import { useState } from 'react';
import BadgesModal from '../BadgesModal';
import { Button } from '@/components/ui/button';

export default function BadgesModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const badges = [
    {
      id: '1',
      name: 'Spicy Lover',
      icon: '🌶️',
      description: 'Ordered 5 spicy dishes',
      unlocked: true,
      requirement: 'Order 5 spicy dishes'
    },
    {
      id: '2',
      name: 'Sweet Tooth',
      icon: '🍰',
      description: 'Tried 3 desserts',
      unlocked: true,
      requirement: 'Try 3 desserts'
    },
    {
      id: '3',
      name: 'Healthy Eater',
      icon: '🥗',
      description: 'Ordered 5 healthy meals',
      unlocked: false,
      requirement: 'Order 5 healthy meals'
    },
    {
      id: '4',
      name: 'Regular Customer',
      icon: '⭐',
      description: 'Made 10 orders',
      unlocked: false,
      requirement: 'Make 10 orders'
    }
  ];

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>
        View Badges
      </Button>
      <BadgesModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        badges={badges}
      />
    </div>
  );
}
