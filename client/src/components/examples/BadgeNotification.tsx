import { useState } from 'react';
import BadgeNotification from '../BadgeNotification';
import { Button } from '@/components/ui/button';

export default function BadgeNotificationExample() {
  const [show, setShow] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setShow(true)}>
        Show Badge Notification
      </Button>
      {show && (
        <BadgeNotification
          badgeName="Spicy Lover"
          badgeIcon="🌶️"
          onClose={() => setShow(false)}
        />
      )}
    </div>
  );
}
