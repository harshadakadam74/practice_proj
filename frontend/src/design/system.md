Design System — MyStore

Purpose
- Centralize colors, typography, spacing, and UI component guidelines so implementation is consistent across the app.

Color Palette
- Primary: Purple 700 (#6D28D9) — used for CTAs and accents
- Primary-600: #7C3AED
- Accent: Indigo 500 (#6366F1)
- Surface / Background: White (#FFFFFF)
- Muted: Gray 200 (#E5E7EB) / Gray 700 (#374151)
- Success: Green 500 (#10B981)
- Danger: Red 500 (#EF4444)

Typography
- Primary font: Inter (or Poppins) — use Google Fonts
- Base sizes: 16px (body), scale: 14 (sm), 16 (base), 20 (lg), 24 (xl), 32 (2xl)
- Headings: font-weight 600–700, body weight 400

Spacing & Radius
- Spacing scale: 4px base (use Tailwind spacing tokens)
- Border radius: sm (4px), md (8px), lg (12px) — prefer rounded-md as default

Components (short guidelines)
- Header: sticky, shadow, left-aligned brand, right-aligned nav, search input, CTA (cart)
- Card: subtle border, shadow on hover, image crop with object-cover, tags as chips, consistent padding
- Buttons: primary (filled purple), secondary (outline/gray), small/medium/large sizes
- ProductDetails: two-column on desktop (image gallery + details), stacked on mobile

Accessibility
- Ensure color contrast >= 4.5:1 for body text on background
- Add descriptive `alt` attributes for images and `aria-*` where appropriate

Tailwind tokens (example)
- Extend `tailwind.config.js` with primary colors and custom spacing if desired.

Implementation steps
1. Add these tokens to `tailwind.config.js` and import a Google Font in `index.html` or `App.css`.
2. Apply base styles in `src/index.css` / `App.css` (body font, background).
3. Update components (`Header`, `Card`, `Products`, `ProductDetails`, `Button`) to match the guidelines.

Questions
- Preferred primary color (current purple OK?)
- Preferred font (Inter, Poppins, or other?)
- Want Dark mode toggle? (yes/no)

Notes
- I can implement the Tailwind config and update components once you confirm the choices above.