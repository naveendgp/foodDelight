import FoodCard from '../FoodCard';
import spicyWingsImg from '@assets/generated_images/Spicy_chicken_wings_dish_dbed1b6b.png';

export default function FoodCardExample() {
  const sampleItem = {
    id: '1',
    name: 'Spicy Chicken Wings',
    price: 12.99,
    category: 'Spicy',
    image: spicyWingsImg,
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  };

  return (
    <div className="w-full max-w-sm">
      <FoodCard
        item={sampleItem}
        onViewVideo={(item) => console.log('View video:', item.name)}
        onAddToCart={(item) => console.log('Add to cart:', item.name)}
      />
    </div>
  );
}
