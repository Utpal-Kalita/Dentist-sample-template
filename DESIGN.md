# Design System: Dentocare Website
**Project ID:** 1426039680346095322

## 1. Visual Theme & Atmosphere
The design atmosphere is clean, professional, and trustworthy, embodying a modern healthcare environment. The ample use of whitespace, smooth border radii, and soft shadows creates an airy, friendly, and anxiety-free mood suitable for a dental clinic.

## 2. Color Palette & Roles
*   **Deep Trust Navy** (`#113d69`): Used as the primary color for important icons, badges, borders, and some backgrounds. Conveys clinical expertise and trust.
*   **Coral Red Alert** (`#E8534A`): Used as the accent color for primary call-to-action (CTA) buttons ("Book Appointment") and highlight elements. Provides a warm, energetic contrast.
*   **Solid Navy Heading** (`#1A3C5E`): Used exclusively for text headings to maintain high readability and a professional tone.
*   **Soft Clinical Grey** (`#f6f7f8`): Used for light background sections to separate content gently without high contrast.
*   **Deep Space Dark** (`#121920`): Used for the dark mode background, providing a sleek, modern alternative to the light theme.

## 3. Typography Rules
*   **Font Family:** `Inter`, sans-serif. Used for its high legibility, modern grotesque style, and versatility across device sizes.
*   **Headings:** Bold to extra-bold (`font-bold`, `font-black`), using tight letter spacing (`tracking-tight`) to give headers a strong, grounded presence.
*   **Body Text:** Regular weight with relaxed line height (`leading-relaxed`) to ensure maximum readability for paragraphs and descriptions.

## 4. Component Stylings
*   **Buttons:** Generously rounded (`rounded-lg`, `rounded-xl`). Primary buttons use the Coral Red (`#E8534A`) with glowing soft shadows (`shadow-xl shadow-accent/30`). Hover states include a subtle scale-up or brightness increase for interactivity.
*   **Cards/Containers:** Substantial border radii (`rounded-2xl`) with soft, diffused shadows (`shadow-xl`). Borders are subtle (`border-slate-100` or `border-slate-700` in dark mode) to create gentle separation. Icons within cards are given a soft, tinted background box (`bg-primary/10`, `rounded-xl`).
*   **Images:** Often fully rounded (`rounded-full`) for profile photos or have significant corner radiuses (`rounded-2xl`) for larger featured images. Usually accompanied by soft shadows and sometimes rotation effects for dynamic layouts.

## 5. Layout Principles
*   **Spacing:** Generous padding (`py-24`, `gap-16`) separates major sections clearly, providing "breathing room" to process information.
*   **Grid System:** Uses standard flexbox and grid (`grid-cols-1`, `md:grid-cols-2`, `lg:grid-cols-4`) for structured multi-column layouts across responsive breakpoints.
*   **Responsive:** Fully mobile-ready, defaulting to stacked columns on mobile and expanding to horizontal layouts on larger screens.
