# Frontend Layout System

A simplified header, footer, and layout system for public-facing pages (marketing, landing pages, documentation) with a dark theme, purple accents, and glassmorphic effects.

## Naming Convention

- **FrontendHeader / FrontendFooter / FrontendLayout**: For public-facing pages (marketing, landing pages, documentation)
- **BackendHeader / BackendLayout**: For admin/dashboard pages (authenticated users, management console)

This ensures the entire app maintains consistent styling while clearly separating frontend (public) and backend (admin) sections.

## Components

### 1. FrontendLayout (Wrapper Component)

The main layout wrapper that includes both header and footer. This is the easiest way to create a frontend page.

**Usage:**

```tsx
import { FrontendLayout } from "./components/frontend/FrontendLayout";

export function YourPage() {
  return (
    <FrontendLayout>
      {/* Your page content goes here */}
      <section className="pt-32 pb-20 px-4">
        <h1>Your Page Title</h1>
        <p>Your content...</p>
      </section>
    </FrontendLayout>
  );
}
```

**Props:**

- `children` (ReactNode) - Your page content
- `className` (string, optional) - Additional classes for the main element

**Example:**

```tsx
<FrontendLayout className="overflow-hidden">
  <section className="pt-32">
    <h1>Landing Page</h1>
  </section>
</FrontendLayout>
```

---

### 2. FrontendHeader

Simplified header component with:
- Logo and branding
- Navigation links
- Mobile responsive menu
- CTA button

**Usage:**

```tsx
import { FrontendHeader } from "./components/frontend/FrontendHeader";

export function YourPage() {
  return (
    <div>
      <FrontendHeader />
      {/* Your content */}
    </div>
  );
}
```

**Features:**

- **Navigation Links:** Features, Pricing, Design System
- **Auth Links:** Sign In, Get Started (CTA)
- **Mobile Menu:** Collapsible hamburger menu
- **Gradient Branding:** Purple-to-blue gradient logo and text

**Customization:**

To modify navigation items, edit the `navLinks` array in `FrontendHeader.tsx`:

```tsx
const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Your Link", href: "/your-page" },
  // Add more items...
];
```

---

### 3. FrontendFooter

Clean footer component with:
- Brand information
- Product links
- Company links
- Legal links
- Social media icons

**Usage:**

```tsx
import { FrontendFooter } from "./components/frontend/FrontendFooter";

export function YourPage() {
  return (
    <div>
      {/* Your content */}
      <FrontendFooter />
    </div>
  );
}
```

---

## Quick Start Guide

### Creating a New Frontend Page

**Step 1:** Create your page component

```tsx
// /src/app/components/LandingPage.tsx
import { FrontendLayout } from "./frontend/FrontendLayout";

export function LandingPage() {
  return (
    <FrontendLayout>
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Our Platform
            </span>
          </h1>
          <p className="text-xl text-gray-400">Your awesome content here</p>
        </div>
      </section>
    </FrontendLayout>
  );
}
```

**Step 2:** Add the route to `routes.ts`

```tsx
import { LandingPage } from "./components/LandingPage";

export const router = createBrowserRouter([
  // ... existing routes
  {
    path: "/landing",
    Component: LandingPage,
  },
]);
```

**Step 3:** Done! Your page now has:
- ✅ Simplified navigation header
- ✅ Mobile responsive menu
- ✅ Professional footer
- ✅ Consistent branding

---

## Design System

### Colors

The frontend layout uses the same design system:

- **Background:** Gradient from `gray-900` to `black`
- **Accent:** Purple-to-blue gradients
- **Borders:** `border-purple-500/20` (purple with opacity)
- **Glass Effect:** `backdrop-blur-xl` with semi-transparent backgrounds

### Common Patterns

#### Hero Section

```tsx
<section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
      Your Title
      <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        Gradient Text
      </span>
    </h1>
  </div>
</section>
```

#### Feature Card

```tsx
<div className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/10 hover:border-purple-500/30 transition-all">
  {/* Card content */}
</div>
```

#### CTA Button

```tsx
<Link 
  to="/create-account"
  className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 transition-all font-semibold"
>
  Get Started
</Link>
```

---

## Responsive Behavior

- **Desktop:** Full navigation visible
- **Mobile:** Hamburger menu with dropdown
- **All Breakpoints:** Consistent dark theme and gradient accents

---

## Example Pages

### HomePageV2.tsx

A complete conversion-optimized landing page showing:
- Hero section with trust badges
- Logo cloud
- Feature highlights
- Testimonials
- Pricing teaser
- FAQ accordion
- Final CTA

Check `/src/app/components/HomePageV2.tsx` for the full implementation.

---

## Tips & Best Practices

1. **Use `FrontendLayout`** for all public-facing pages
2. **Maintain consistent spacing** with Tailwind's spacing scale
3. **Use gradient text** for emphasis: `bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent`
4. **Add hover effects** to make the UI feel interactive
5. **Test mobile views** - the layout is fully responsive

---

## Differences from Backend Layout

| Feature | Frontend | Backend |
|---------|----------|---------|
| Navigation | Simple links (Features, Pricing) | Admin menu (Dashboard, Users, etc.) |
| Search | No search bar | Built-in search |
| User Menu | Sign In + Get Started | Profile dropdown with settings |
| Notifications | None | Notification bell with badge |
| Branding | "DesignKit" | "Admin Panel" |
| Use Case | Marketing, public pages | Authenticated admin pages |

---

## Support

For questions or customization help, refer to:
- `/src/app/components/HomePageV2.tsx` - Full example
- `/src/app/components/frontend/` - Component source files
- `/src/styles/theme.css` - Theme tokens
- `/src/styles/tailwind.css` - Global utilities
