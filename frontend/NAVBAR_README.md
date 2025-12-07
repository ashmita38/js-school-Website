# Navigation Bar Documentation

## Features

### ✨ Modern Design
- **Gradient Background**: Beautiful blue gradient (from `#0b5394` to `#1a73e8`)
- **Sticky Position**: Navbar stays at the top while scrolling
- **Smooth Animations**: Hover effects and transitions
- **Box Shadow**: Subtle depth for visual appeal

### 📱 Fully Responsive
- **Desktop**: Horizontal menu with hover effects
- **Tablet**: Optimized spacing and sizing
- **Mobile**: Hamburger menu with smooth slide-down animation

### 🔗 Navigation Links
- Home
- About Us
- Gallery
- Notices & Events
- Contact Us

### 🎨 Styling Features
- Hover animations (lift effect and underline)
- Active state indicators
- Smooth transitions
- Accessible design (ARIA labels)

## File Structure

```
frontend/
├── components/
│   └── Navbar.js              # Main navbar component
├── styles/
│   ├── globals.css            # Global styles
│   └── Navbar.module.css      # Navbar-specific styles
├── app/
│   ├── layout.js              # Root layout with navbar
│   └── page.js                # Home page with sections
└── public/
    └── school/
        └── logo.svg           # School logo
```

## Usage

The navbar is automatically included in all pages through the root layout (`app/layout.js`).

### Customization

#### Change Colors
Edit `frontend/styles/Navbar.module.css`:
```css
.navbar {
  background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
}
```

#### Add/Remove Links
Edit `frontend/components/Navbar.js`:
```jsx
<Link href="#your-section" className={styles['navbar-link']} onClick={closeMenu}>
  Your Link
</Link>
```

#### Change Logo
Replace `frontend/public/school/logo.svg` with your school's logo (supports PNG, JPG, SVG).

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance
- CSS Modules for scoped styling
- Client-side state management with React hooks
- Optimized animations with CSS transitions
- Lazy-loaded components

## Accessibility
- ARIA labels for screen readers
- Keyboard navigation support
- High contrast for readability
- Mobile-friendly touch targets
