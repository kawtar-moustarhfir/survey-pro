# SurveyPro Design System

## Overview
The SurveyPro application uses a modern, feminine color palette with harmonious gradients and semantic button colors for an intuitive and professional user experience.

## Color Palette

### Primary Colors
- **Rose/Pink (Primary)**: `#ec4899`
  - Used for main CTAs, active states, and primary branding
  - Conveys energy, creativity, and approachability

- **Purple (Secondary)**: `#8b5cf6`
  - Used in gradients and accent elements
  - Creates harmonious combinations with pink
  - Represents innovation and elegance

- **Cyan/Teal (Accent)**: `#06b6d4`
  - Used for highlights and secondary actions
  - Creates great contrast with pink tones
  - Modern and fresh feel

### Semantic Colors

#### Action Buttons
- **Delete Button**: `#ef4444` (Red)
  - Danger state, destructive actions
  - Hover shadow: `rgba(239, 68, 68, 0.25)`

- **Edit Button**: `#f97316` (Orange)
  - Modify/Update actions
  - Hover shadow: `rgba(249, 115, 22, 0.25)`

- **Save Button**: `#10b981` (Emerald Green)
  - Confirm/Submit actions
  - Hover shadow: `rgba(16, 185, 129, 0.25)`

- **Cancel Button**: `#6b7280` (Gray)
  - Neutral/Secondary actions
  - Hover shadow: `rgba(107, 114, 128, 0.25)`

#### Status Colors
- **Active**: `#d1fae5` (Light green) text `#047857`
- **Draft**: `#fed7aa` (Light orange) text `#b45309`
- **Closed/Finished**: `#e9d5ff` (Light purple) text `#6d28d9`

### Background Gradients

#### Page Background
```css
background: linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #f5f3ff 100%);
```
Soft pink → soft pink → soft purple gradient creates a cohesive, feminine feel

#### Primary Button Gradient
```css
background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
```
Rose to purple gradient for main CTAs

#### Soft Backgrounds
- Chart panels: `#fce7f3` (Soft pink)
- Input fields: `#fdf2f8` (Lighter pink)
- Feature cards: Gradient from white to `#fce7f3`

### Neutral Colors
- Text: `#0f172a` (Near black for readability)
- Secondary text: `#5f6478` (Warm gray)
- Borders: `rgba(236, 72, 153, 0.08-0.18)` (Pink with transparency)
- Shadows: `rgba(236, 72, 153, 0.05-0.25)` (Pink tinted shadows)

## Button Classes

### Admin Panel Buttons

```css
.admin-button
  /* Primary action button with pink-purple gradient */
  background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
  color: #ffffff;
  /* Applies to: Create, Apply, Submit, Main CTAs */

.admin-button--secondary
  /* Secondary button, outline style */
  background: #ffffff;
  color: #ec4899;
  border: 1px solid rgba(236, 72, 153, 0.18);
  /* Applies to: View, Cancel options */

.admin-button--accent
  /* Alternative accent button */
  background: #06b6d4;
  color: #ffffff;
  /* Applies to: Results, Stats views */

.admin-button--delete
  /* Danger action - red */
  background: #ef4444;
  color: #ffffff;
  /* Applies to: Delete survey, Delete question */

.admin-button--edit
  /* Edit/Modify action - orange */
  background: #f97316;
  color: #ffffff;
  /* Applies to: Edit survey, Edit question */

.admin-button--save
  /* Save/Submit action - green */
  background: #10b981;
  color: #ffffff;
  /* Applies to: Save survey, Submit form */

.admin-button--cancel
  /* Cancel action - gray */
  background: #6b7280;
  color: #ffffff;
  /* Applies to: Cancel form, Go back */
```

### Participant Buttons

```css
.submit-button
  /* Main submit button for forms */
  background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);
  color: #ffffff;

.back-button
  /* Navigation/Back button */
  border: 1px solid rgba(236, 72, 153, 0.24);
  background: #ffffff;
  color: #be185d;
```

## Typography

- **Font Family**: System fonts stack for optimal performance
  ```
  -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue'
  ```

- **Headings**: 
  - `h1`: `clamp(2rem, 2.3vw, 2.4rem)` - Responsive scaling
  - `h2`: 1.5rem - Section headers
  - `h3`: 1.1rem - Subsection headers

- **Base Font Size**: 1rem (16px)

## Spacing System

- **Base Unit**: 8px grid
- **Page Padding**: 36px-40px
- **Component Gap**: 18px-28px
- **Card Padding**: 24px-32px

## Border Radius

- **Cards/Panels**: 24px-28px
- **Buttons**: 16px-18px
- **Buttons (Round)**: 999px (pills/status badges)
- **Inputs**: 16px
- **Smaller elements**: 12px-14px

## Shadows

### Soft Shadows
```css
box-shadow: 0 18px 32px rgba(236, 72, 153, 0.06);
box-shadow: 0 26px 50px rgba(236, 72, 153, 0.08);
```

### Hover/Active Shadows
```css
box-shadow: 0 14px 26px rgba(236, 72, 153, 0.25);
box-shadow: 0 32px 64px rgba(236, 72, 153, 0.14);
```

### Focus Shadows (inputs)
```css
box-shadow: 0 0 0 6px rgba(236, 72, 153, 0.12);
```

## Component Patterns

### Form Inputs
- Border: `1px solid rgba(236, 72, 153, 0.3-0.35)`
- Background: `#fdf2f8`
- Focus border: `#ec4899`
- Focus shadow: `rgba(236, 72, 153, 0.12)` 
- Focus background: `#ffffff`

### Cards
- Background: `#ffffff`
- Border: `1px solid rgba(236, 72, 153, 0.08)`
- Shadow: `0 26px 50px rgba(236, 72, 153, 0.05)`

### Status Pills
- Padding: 10px 14px
- Border-radius: 999px (fully rounded)
- Font-weight: 700 (bold)
- Font-size: 0.86rem

## Accessibility

### Color Contrast
- All text on backgrounds meets WCAG AA standards
- Error text (#dc2626) on light backgrounds has sufficient contrast
- Buttons have clear visual distinction

### Interactive Elements
- Buttons scale with `transform: translateY(-1px)` on hover
- Focus states use color + shadow for visibility
- Disabled states use `opacity: 0.7`

### Touch Targets
- Minimum touch target: 44px (button padding provides this)
- Spacing between interactive elements: at least 8px

## Responsive Design

### Breakpoints
- **Desktop**: > 1024px - Full layout
- **Tablet**: 680px - 1024px - 2-column grid → 1-column
- **Mobile**: < 680px - Single column, full-width buttons

### Mobile Optimizations
- Form buttons expand to full width
- Sidebar collapses to horizontal
- Card grids become single column
- Padding reduces by 20% on very small screens

## Files Modified

### CSS Files
- `AdminLayout.css` - Admin panel styling, button classes
- `login.css` - Login page styling with new palette
- `ParticipantLayout.css` - Participant pages styling
- `style.css` - Global utility classes

### JSX Files with Semantic Buttons
- `Surveys.jsx` - Edit (orange), Delete (red)
- `Questions.jsx` - Edit (orange), Delete (red)
- `CreateSurvey.jsx` - Save (green), Cancel (gray)
- `EditSurvey.jsx` - Save (green), Cancel (gray)

## Implementation Notes

### For Developers

1. **Always use semantic button classes**:
   - Use `admin-button--delete` for destructive actions
   - Use `admin-button--edit` for modify actions
   - Use `admin-button--save` for form submissions
   - Use `admin-button--cancel` for cancellations

2. **Maintain color consistency**:
   - Don't hardcode colors in components
   - Use CSS classes for styling
   - Reference this design system for color values

3. **Testing**:
   - Test all buttons on both admin and participant pages
   - Verify color contrast meets accessibility standards
   - Test responsive behavior on mobile devices

## Future Enhancements

- Potential for dark mode variant
- Animation library integration (Framer Motion)
- Component storybook for design documentation
- Gradient animation effects on hover
- Micro-interactions for user feedback
