import BadgeCard from '../BadgeCard';

export default function BadgeCardExample() {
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
      unlocked: false,
      requirement: 'Try 3 desserts'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 max-w-md">
      {badges.map(badge => (
        <BadgeCard key={badge.id} badge={badge} />
      ))}
    </div>
  );
}
