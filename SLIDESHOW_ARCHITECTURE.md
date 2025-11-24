# Slideshow Architecture

## 🏗️ Project Structure

```
app/
├── components/
│   ├── DotGridBackground.tsx    # Dot grid pattern background
│   ├── ContentCard.tsx           # Reusable card with bg_image
│   └── slides/
│       ├── WelcomeSlide.tsx      # Slide 1: Landing page
│       ├── SecondSlide.tsx       # Slide 2: Placeholder
│       ├── ThirdSlide.tsx        # Slide 3: Placeholder
│       ├── FourthSlide.tsx       # Slide 4: Placeholder
│       └── InteractiveSlide.tsx  # Slide 5: Interactive final page
├── hooks/
│   └── useSlideshow.ts           # Custom hook for slideshow logic
└── page.tsx                      # Main page orchestrator
```

## 📦 Components

### ContentCard
**Purpose**: Reusable container that displays the `bg_image.png` background and handles fade transitions.

**Props**:
- `children`: React.ReactNode - The slide content to display
- `isVisible`: boolean - Controls fade in/out opacity

**Usage**:
```tsx
<ContentCard isVisible={isVisible}>
  <YourSlideContent />
</ContentCard>
```

### Slide Components
Each slide is a self-contained component with its own content and styling.

- **WelcomeSlide**: Original landing page with logo and text
- **SecondSlide**: Placeholder for your second slide content
- **ThirdSlide**: Placeholder for your third slide content
- **FourthSlide**: Placeholder for your fourth slide content
- **InteractiveSlide**: Final slide with interactive elements (buttons, etc.)

## 🎣 Hooks

### useSlideshow
**Purpose**: Manages slideshow state, transitions, and timing.

**Parameters**:
```typescript
{
  totalSlides: number;        // Total number of slides
  slideDelay?: number;        // Time between slides (default: 5000ms)
  fadeDuration?: number;      // Fade transition duration (default: 1000ms)
  autoStart?: boolean;        // Start auto-advance immediately (default: true)
}
```

**Returns**:
```typescript
{
  currentSlide: number;              // Current slide index (0-based)
  isVisible: boolean;                // Current visibility state for fade
  goToSlide: (index) => void;        // Jump to specific slide
  nextSlide: () => void;             // Go to next slide
  previousSlide: () => void;         // Go to previous slide
  pauseAutoAdvance: () => void;      // Stop auto-advancing
  resumeAutoAdvance: () => void;     // Resume auto-advancing
}
```

## 🎬 How It Works

1. **Initial Load**: Page loads with first slide (WelcomeSlide) faded in
2. **Auto-Advance**: After 5 seconds, slide fades out → next slide fades in
3. **Transitions**: Each transition takes 1 second (configurable)
4. **Final Slide**: Auto-advance pauses on InteractiveSlide for user interaction

## 🎨 Customization

### Adding New Slides
1. Create a new component in `app/components/slides/`
2. Add it to the `slides` array in `page.tsx`
3. Update `totalSlides` count in useSlideshow

### Changing Timing
Edit `page.tsx`:
```tsx
const { currentSlide, isVisible } = useSlideshow({
  totalSlides: 5,
  slideDelay: 7000,    // 7 seconds per slide
  fadeDuration: 1500   // 1.5 second transitions
});
```

### Customizing Individual Slides
Edit any slide component in `app/components/slides/` - they're completely independent!

### Manual Navigation
Use the hook's navigation functions:
```tsx
const { goToSlide, nextSlide, previousSlide } = useSlideshow({...});

// Jump to specific slide
<button onClick={() => goToSlide(2)}>Go to Slide 3</button>

// Navigate
<button onClick={nextSlide}>Next</button>
<button onClick={previousSlide}>Previous</button>
```

## 🎯 Design Principles

- **DRY (Don't Repeat Yourself)**: Shared logic in hooks and reusable components
- **KISS (Keep It Simple, Stupid)**: Simple, clear component structure
- **Separation of Concerns**: Logic (hook), presentation (components), and orchestration (page) are separated
- **Reusability**: ContentCard and slides can be reused or modified independently
- **Extensibility**: Easy to add more slides or change behavior

## 🚀 Benefits

1. **Easy Content Updates**: Just edit slide components
2. **Flexible Timing**: Adjust delays in one place
3. **Reusable Logic**: Hook can be used in other parts of the app
4. **Type Safety**: Full TypeScript support
5. **No External Dependencies**: Pure React implementation

