# Apt en Almibar

A modern Next.js project with a beautiful dot grid background pattern, custom color scheme, and Bricolage Grotesque typography.

## Tech Stack

- **Next.js 16** with App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (beta)
- **Bricolage Grotesque** font from Google Fonts

## Design System

### Colors

- **Brand Green** (`text-brand-green`): `#435451` - Used for text
- **Brand Beige** (`bg-brand-beige`): `#F5F0E8` - Used for backgrounds

### Dot Grid Background Configuration

The dot grid pattern can be customized by modifying CSS variables in `app/globals.css`:

```css
:root {
  --dot-grid-spacing: 128px;    /* Controls spacing between dots */
  --dot-grid-size: 4px;          /* Controls dot size (radius) */
  --dot-grid-color: #e8e4db;     /* Controls dot color */
  --dot-grid-opacity: 0.5;       /* Controls dot opacity */
}
```

## Project Structure

```
apt_en_almibar/
├── app/
│   ├── components/          # React components
│   │   └── DotGridBackground.tsx
│   ├── layout.tsx           # Root layout with font config
│   ├── page.tsx             # Landing page
│   └── globals.css          # Global styles and CSS variables
├── public/
│   └── images/              # Image assets (50-100 images)
└── package.json
```

## Getting Started

### Development

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### Build

Build the production-ready application:

```bash
npm run build
npm start
```

## Deploy on Vercel

This project is ready for deployment on Vercel:

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and configure the build settings
6. Click "Deploy"

The deployment will be automatic - no additional configuration needed!

## Components

### DotGridBackground

A reusable component that creates a full-screen dot grid pattern background. It accepts children components that will be layered on top of the background.

Usage:
```tsx
import DotGridBackground from "./components/DotGridBackground";

<DotGridBackground>
  {/* Your content here */}
</DotGridBackground>
```

## License

Private project.
