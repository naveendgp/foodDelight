# Food Ordering App Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern food delivery platforms (DoorDash, Uber Eats) combined with gamification elements from fitness apps (Strava, Nike Run Club). This creates an appetizing, engaging experience that makes food browsing feel exciting while maintaining functionality.

**Core Principle**: Food-first visual hierarchy with playful gamification elements that reward user behavior without overwhelming the shopping experience.

---

## Typography System

**Font Families** (via Google Fonts CDN):
- Primary: 'Inter' (400, 500, 600, 700) - clean, modern sans-serif for UI elements
- Accent: 'Poppins' (600, 700) - friendly, rounded for headings and badges

**Hierarchy**:
- Hero/Page Titles: Poppins 700, text-4xl to text-5xl
- Section Headers: Poppins 600, text-2xl to text-3xl
- Food Item Names: Inter 600, text-lg
- Body Text: Inter 400, text-base
- Prices: Inter 700, text-xl (emphasize value)
- Badge Names: Poppins 600, text-sm
- Button Text: Inter 600, text-sm to text-base

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-16
- Card gaps: gap-6 to gap-8
- Grid gutters: gap-4 to gap-6

**Container Strategy**:
- Full-width sections: w-full with inner max-w-7xl mx-auto px-4
- Content areas: max-w-6xl for main content
- Cart sidebar: Fixed width w-96 on desktop, full-width on mobile

**Grid Systems**:
- Food Menu: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Badge Collection: grid-cols-2 md:grid-cols-4 lg:grid-cols-6
- Category Filters: Horizontal scroll on mobile, grid on desktop

---

## Component Library

### Navigation Header
- Sticky top bar with logo (left), search bar (center), cart icon with badge count (right)
- Height: h-16 to h-20
- Search bar: Rounded input with icon, w-full max-w-md
- Cart icon: Position-relative with absolute badge indicator (small circle with number)

### Food Item Card
- Aspect ratio: 4:3 or 1:1 for food image
- Image container: Rounded corners (rounded-lg to rounded-xl), overflow-hidden
- Hover state: Subtle scale transform (scale-105) with shadow elevation
- Card structure:
  - Image (top, full-width)
  - Content padding: p-4
  - Food name (truncate if needed)
  - Category badge (small pill, absolute top-2 right-2 on image)
  - Price (prominent, bottom-left)
  - Two action buttons: "View Video" (ghost/outline) + "Add to Cart" (primary, solid)
- Shadow: shadow-md, hover:shadow-xl transition

### Video Modal
- Full-screen overlay with semi-transparent backdrop
- Video player: Centered, max-w-4xl, rounded-lg
- Close button: Absolute top-4 right-4, large clickable area (w-10 h-10)
- Video aspect ratio: 16:9
- Controls: Native HTML5 video controls, autoplay on modal open

### Badge System Display
- Badge card: Circular icon container (w-20 h-20) with icon/emoji
- Achievement notification: Toast-style popup from top-right when earned
- Badge collection grid: Small cards showing locked/unlocked states
- Unlocked: Full opacity with glow/border effect
- Locked: Reduced opacity (opacity-40) with grayscale filter

### Smart Filter Panel
- Horizontal scroll chips on mobile, wrap on desktop
- Filter chips: Rounded-full pills with icon + text
- Active state: Solid background, inactive: border outline
- "Suggested for you" section above filters with special styling
- Quick category tabs: Large tap targets (h-12 minimum)

### Shopping Cart (Sidebar/Overlay)
- Desktop: Fixed right sidebar (w-96), slides in from right
- Mobile: Full-screen overlay from bottom
- Item row structure:
  - Small thumbnail (w-16 h-16, rounded)
  - Item details (name, price)
  - Quantity controls: Minus/Plus buttons with number between
  - Remove button (small, top-right of row)
- Footer: Sticky bottom with subtotal breakdown and checkout button
- Empty state: Centered icon + message

### Category Filter Bar
- Sticky below header (top-16 or top-20)
- Horizontal scroll with snap-scroll behavior
- Filter buttons: Minimum w-24, px-6 py-3
- Icon + label for each category (Spicy, Sweet, Savory, etc.)

---

## Animation Guidelines

**Use Sparingly - Only These**:
1. **Card Hover**: Transform scale-105 + shadow elevation (duration-200)
2. **Modal Entry**: Fade-in backdrop + slide-up content (duration-300)
3. **Cart Badge Pulse**: Brief scale animation when item added (duration-500, once)
4. **Badge Unlock**: Celebratory scale-bounce when earned (duration-700, once)
5. **Button States**: Standard hover/active without custom animations

**Explicitly Avoid**:
- Scroll-triggered animations
- Parallax effects
- Continuous/looping animations
- Loading spinners (use static indicators)

---

## Images

### Hero Section
**Large hero banner** showcasing food variety:
- Aspect ratio: 21:9 or 3:1 (wide cinematic)
- Content: Collage of appetizing food photos or single hero dish
- Height: 40vh to 50vh on desktop, 30vh on mobile
- Overlay: Gradient overlay (dark to transparent top-to-bottom) for text readability
- Hero content: Centered headline "Order Delicious Food" + subheading + search bar
- Buttons on hero: Blurred background backdrop (backdrop-blur-sm) with semi-transparent background

### Food Item Images
- High-quality, well-lit food photography
- Consistent styling: Similar backgrounds, angles, lighting
- Size: Square or 4:3 ratio, minimum 400x400px display
- Each card needs food image - no placeholders

### Badge Icons
- Use icon library (Heroicons or Font Awesome) for badge symbols
- Examples: Flame (Spicy Lover), Heart (Sweet Tooth), Star (Regular Customer)
- Size: w-8 h-8 to w-12 h-12 within circular containers

### Empty States
- Friendly illustrations for empty cart
- Simple icon-based graphics, not detailed images

---

## Accessibility & Interactions

- Minimum tap target: 44x44px (w-11 h-11) for all interactive elements
- Focus states: Visible ring-2 offset-2 for keyboard navigation
- Cart badge: aria-live="polite" for screen reader updates
- Video modal: Trap focus, Escape key to close
- Quantity controls: Disabled state when quantity reaches limits
- All images: Descriptive alt text

---

## Responsive Breakpoints

- Mobile-first approach
- sm (640px): 2-column food grid
- md (768px): Filters wrap instead of scroll
- lg (1024px): 3-column grid, cart sidebar appears
- xl (1280px): 4-column grid, maximum content width

---

This design creates a delicious, engaging food ordering experience with gamified elements that feel natural rather than gimmicky, maintaining focus on the core shopping experience.