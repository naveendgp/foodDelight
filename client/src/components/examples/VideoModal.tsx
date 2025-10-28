import { useState } from 'react';
import VideoModal from '../VideoModal';
import { Button } from '@/components/ui/button';

export default function VideoModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>
        Open Video Modal
      </Button>
      <VideoModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
        title="Sample Food Preparation Video"
      />
    </div>
  );
}
