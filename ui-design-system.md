# 🎨 Playlog UI Design System

## 🎯 Design Philosophy

### Casual & Fun-First
- **Low-pressure interactions**: Easy to start, easy to engage
- **Gamified elements**: Progress bars, unlockables, achievements
- **Meme-friendly**: Emoji reactions, funny tags, casual language
- **Visual hierarchy**: Clear but playful typography and spacing

### Gaming Aesthetic
- **Dark mode primary**: Easy on the eyes for long gaming sessions
- **Neon accents**: Bright colors for highlights and achievements
- **Pixel art elements**: Subtle gaming references in icons and decorations
- **Smooth animations**: Satisfying micro-interactions

## 🎨 Color Palette

### Primary Colors
```css
/* Dark Gaming Theme */
--bg-primary: #0a0a0a;        /* Deep black background */
--bg-secondary: #1a1a1a;      /* Slightly lighter panels */
--bg-tertiary: #2a2a2a;       /* Cards and elevated elements */

/* Neon Accents */
--accent-blue: #00d4ff;       /* Primary accent */
--accent-purple: #8b5cf6;     /* Secondary accent */
--accent-green: #10b981;      /* Success/achievement */
--accent-orange: #f59e0b;     /* Warning/attention */
--accent-red: #ef4444;        /* Error/danger */

/* Text Colors */
--text-primary: #ffffff;      /* Main text */
--text-secondary: #a1a1aa;    /* Secondary text */
--text-muted: #71717a;        /* Muted text */
```

### Status Colors
```css
/* Game Status Colors */
--status-playing: #3b82f6;    /* Blue for "Now Playing" */
--status-finished: #10b981;   /* Green for "Finished" */
--status-backlog: #f59e0b;    /* Orange for "Backlog" */
--status-abandoned: #ef4444;  /* Red for "Abandoned" */

/* Achievement Rarity */
--rarity-common: #6b7280;     /* Gray */
--rarity-uncommon: #10b981;   /* Green */
--rarity-rare: #3b82f6;       /* Blue */
--rarity-epic: #8b5cf6;       /* Purple */
--rarity-legendary: #f59e0b;  /* Orange */
```

## 📝 Typography

### Font Stack
```css
/* Primary Font - Gaming-friendly */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Display Font - For headings and special elements */
font-family: 'Orbitron', 'Courier New', monospace;
```

### Type Scale
```css
/* Headings */
--text-4xl: 2.25rem;    /* 36px - Hero titles */
--text-3xl: 1.875rem;   /* 30px - Page titles */
--text-2xl: 1.5rem;     /* 24px - Section headers */
--text-xl: 1.25rem;     /* 20px - Card titles */
--text-lg: 1.125rem;    /* 18px - Subheadings */

/* Body Text */
--text-base: 1rem;      /* 16px - Default body */
--text-sm: 0.875rem;    /* 14px - Small text */
--text-xs: 0.75rem;     /* 12px - Captions */
```

## 🧩 Component Library

### Buttons

#### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 212, 255, 0.4);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: transparent;
  color: var(--text-primary);
  border: 2px solid var(--accent-blue);
  padding: 10px 22px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: var(--accent-blue);
  color: white;
}
```

#### Icon Button
```css
.btn-icon {
  background: var(--bg-secondary);
  color: var(--text-secondary);
  border: 1px solid var(--bg-tertiary);
  padding: 8px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.btn-icon:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  border-color: var(--accent-blue);
}
```

### Cards

#### Game Card
```css
.game-card {
  background: var(--bg-secondary);
  border: 1px solid var(--bg-tertiary);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.game-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-blue);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.game-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.game-card:hover::before {
  opacity: 1;
}
```

#### Achievement Card
```css
.achievement-card {
  background: var(--bg-secondary);
  border: 2px solid transparent;
  border-radius: 12px;
  padding: 16px;
  position: relative;
  overflow: hidden;
}

.achievement-card.unlocked {
  border-color: var(--accent-green);
  background: linear-gradient(135deg, var(--bg-secondary), rgba(16, 185, 129, 0.1));
}

.achievement-card.rare {
  border-color: var(--accent-purple);
  background: linear-gradient(135deg, var(--bg-secondary), rgba(139, 92, 246, 0.1));
}
```

### Forms

#### Input Fields
```css
.input-field {
  background: var(--bg-tertiary);
  border: 2px solid var(--bg-secondary);
  border-radius: 8px;
  padding: 12px 16px;
  color: var(--text-primary);
  font-size: 16px;
  transition: all 0.2s ease;
}

.input-field:focus {
  outline: none;
  border-color: var(--accent-blue);
  box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
}

.input-field::placeholder {
  color: var(--text-muted);
}
```

#### Rating Stars
```css
.rating-stars {
  display: flex;
  gap: 4px;
}

.star {
  color: var(--text-muted);
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.star.filled {
  color: #fbbf24;
}

.star:hover {
  transform: scale(1.1);
}
```

## 📱 Layout Components

### Navigation Bar
```css
.navbar {
  background: rgba(10, 10, 10, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--bg-tertiary);
  padding: 16px 24px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-logo {
  font-family: 'Orbitron', monospace;
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Sidebar
```css
.sidebar {
  background: var(--bg-secondary);
  border-right: 1px solid var(--bg-tertiary);
  width: 280px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  padding: 24px 16px;
  overflow-y: auto;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s ease;
}

.sidebar-item:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.sidebar-item.active {
  background: var(--accent-blue);
  color: white;
}
```

### Feed Layout
```css
.feed-container {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

.feed-main {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feed-sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}
```

## 🎮 Special Gaming Components

### Avatar System
```css
.avatar-container {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--accent-blue);
}

.avatar-base {
  width: 100%;
  height: 100%;
  background: var(--bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
}

.avatar-cosmetic {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.avatar-aura {
  position: absolute;
  top: -10px;
  left: -10px;
  right: -10px;
  bottom: -10px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent-purple), transparent);
  opacity: 0.3;
  animation: pulse 2s infinite;
}
```

### Achievement Badge
```css
.achievement-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  background: var(--bg-tertiary);
  border: 1px solid var(--bg-secondary);
}

.achievement-badge.verified {
  background: linear-gradient(135deg, var(--accent-green), rgba(16, 185, 129, 0.2));
  border-color: var(--accent-green);
}

.achievement-badge.self-logged {
  background: linear-gradient(135deg, var(--accent-orange), rgba(245, 158, 11, 0.2));
  border-color: var(--accent-orange);
}
```

### Progress Bar
```css
.progress-bar {
  width: 100%;
  height: 8px;
  background: var(--bg-tertiary);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple));
  border-radius: 4px;
  transition: width 0.3s ease;
  position: relative;
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}
```

## 🎭 Animations

### Keyframe Animations
```css
@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.05); opacity: 0.5; }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes bounce {
  0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0); }
  40%, 43% { transform: translate3d(0, -30px, 0); }
  70% { transform: translate3d(0, -15px, 0); }
  90% { transform: translate3d(0, -4px, 0); }
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 5px var(--accent-blue); }
  50% { box-shadow: 0 0 20px var(--accent-blue), 0 0 30px var(--accent-blue); }
}
```

### Transition Classes
```css
.transition-fast { transition: all 0.15s ease; }
.transition-normal { transition: all 0.3s ease; }
.transition-slow { transition: all 0.5s ease; }

.hover-lift:hover { transform: translateY(-2px); }
.hover-glow:hover { animation: glow 1s infinite; }
.hover-bounce:hover { animation: bounce 0.6s ease; }
```

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### Mobile Adaptations
```css
/* Mobile Navigation */
.mobile-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--bg-secondary);
  border-top: 1px solid var(--bg-tertiary);
  padding: 12px;
  z-index: 100;
}

/* Mobile Cards */
.mobile-card {
  margin: 0 -16px;
  border-radius: 0;
  border-left: none;
  border-right: none;
}

/* Mobile Feed */
.mobile-feed {
  padding: 16px;
  padding-bottom: 80px; /* Account for mobile nav */
}
```

## 🎨 Icon System

### Icon Categories
- **Navigation**: Home, Profile, Games, Achievements, Clips, Speedruns
- **Actions**: Like, Comment, Share, Upload, Edit, Delete
- **Status**: Playing, Finished, Backlog, Abandoned
- **Achievements**: Trophy, Star, Badge, Lock, Unlock
- **Gaming**: Controller, Gamepad, Headset, Monitor

### Icon Guidelines
- **Size**: 16px, 20px, 24px, 32px variants
- **Style**: Outlined with filled states for active/selected
- **Color**: Inherit text color with accent colors for special states
- **Animation**: Subtle hover effects and loading states

## 🎯 Accessibility

### Color Contrast
- Minimum 4.5:1 contrast ratio for normal text
- Minimum 3:1 contrast ratio for large text
- Color is never the only indicator of information

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Focus indicators are clearly visible
- Logical tab order throughout the application

### Screen Reader Support
- Semantic HTML structure
- ARIA labels for complex interactions
- Alt text for all images and icons
- Live regions for dynamic content updates 