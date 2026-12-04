---
name: Professional Portfolio System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45474a'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777b'
  outline-variant: '#c6c6ca'
  surface-tint: '#5d5e62'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1a1c1f'
  on-primary-container: '#838487'
  inverse-primary: '#c6c6ca'
  secondary: '#0040e0'
  on-secondary: '#ffffff'
  secondary-container: '#2e5bff'
  on-secondary-container: '#efefff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#181c21'
  on-tertiary-container: '#80848b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e6'
  primary-fixed-dim: '#c6c6ca'
  on-primary-fixed: '#1a1c1f'
  on-primary-fixed-variant: '#45474a'
  secondary-fixed: '#dde1ff'
  secondary-fixed-dim: '#b8c3ff'
  on-secondary-fixed: '#001356'
  on-secondary-fixed-variant: '#0035be'
  tertiary-fixed: '#dfe2ea'
  tertiary-fixed-dim: '#c3c6ce'
  on-tertiary-fixed: '#181c21'
  on-tertiary-fixed-variant: '#43474d'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.15'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  section-gap-desktop: 160px
  section-gap-mobile: 80px
  container-max: 1200px
  gutter: 32px
  margin-mobile: 24px
---

## Brand & Style

The design system is engineered to project an aura of quiet confidence, technical mastery, and refined taste. It targets high-end professional contexts—creative direction, senior engineering, and executive consulting—where the work must speak for itself.

The aesthetic follows a **Premium Minimalism** movement. It relies on extreme discipline regarding whitespace, a restricted but high-impact color palette, and a focus on "the breath between elements." The emotional response should be one of clarity and reliability. 

Key principles include:
- **Spatial Luxury:** Generous margins and gutters that prevent information density from feeling overwhelming.
- **Intentional Contrast:** Using deep, authoritative tones against vast white space to draw the eye to critical proof points.
- **Motion as Narrative:** Transitions should be subtle, using "ease-in-out" curves to mimic the fluid movement of high-end physical editorial.

## Colors

This design system utilizes a high-contrast palette to establish immediate hierarchy.

- **Primary (Deep Charcoal):** Used for headlines, primary navigation, and heavy UI elements. It provides the "anchor" for the minimalist aesthetic.
- **Secondary (Electric Blue):** A high-vibrancy accent used sparingly for interactive triggers, progress indicators, and subtle highlights. It prevents the design from feeling static.
- **Tertiary (Soft Tint):** A wash color for secondary containers, providing a gentle logic for grouping content without adding visual weight.
- **Neutral (Slate):** Used for body text and metadata to ensure long-form readability without the harshness of pure black.

Surfaces should primarily remain white (#FFFFFF) to maximize the perception of digital "breathing room."

## Typography

The typography uses **Manrope**, a modern, geometric sans-serif that balances functional precision with a sophisticated character. 

**Hierarchical Rules:**
- **Display Scales:** Reserved for hero sections and impact statements. These use heavy weights and tight letter-spacing to create a "blocky," authoritative feel.
- **Body Text:** Set with generous line height (1.6) to optimize for comfortable reading of project descriptions and case studies.
- **Labels:** Always presented in uppercase with increased letter-spacing to clearly distinguish metadata (dates, categories, skills) from narrative content.

## Layout & Spacing

The layout philosophy is built on a **Fixed Grid with Fluid Margins**. Content is contained within a 1200px central column to ensure optimal line lengths and visual focus on large displays.

- **Vertical Rhythm:** Sections are separated by massive gaps (160px) to force the user to focus on one project or experience at a time.
- **Grid System:** A 12-column grid is used for desktop. Case studies typically span 8 columns (centered) for readability, while skill grids use a 3 or 4-column repeat.
- **Responsive Behavior:** On mobile, the grid collapses to 1 column. Margins are kept wide (24px) to maintain the "spacious" brand promise even on small screens.

## Elevation & Depth

To maintain a minimalist and professional look, this design system avoids heavy shadows. Depth is communicated through **Tonal Layering** and **Ghost Outlines**.

- **Surface Levels:** The base is pure white. Secondary content (like cards or code blocks) sits on a tertiary-colored surface (#F4F7FF).
- **Interactive Depth:** Elements do not "lift" off the page with shadows. Instead, they respond to interaction through subtle scale transforms (e.g., 1.02x) or color shifts.
- **Separators:** Use ultra-thin (1px) borders in a light gray (#E2E8F0) rather than shadows to define boundaries between sections or list items.

## Shapes

The shape language is **Structured and Soft**. A subtle corner radius (0.25rem) is applied to maintain a professional, architectural feel without the aggressiveness of sharp 90-degree corners.

- **Standard Elements:** Buttons, input fields, and small cards use the `Soft` (0.25rem) radius.
- **Containers:** Large project cards or image containers may use `rounded-lg` (0.5rem) to feel more like distinct "objects" within the open layout.
- **Strictness:** Do not use pill-shaped or overly rounded elements, as they detract from the sophisticated, "engineered" tone of the portfolio.

## Components

### Buttons
- **Primary:** Deep charcoal background, white text, no border. On hover, background shifts to Electric Blue.
- **Ghost:** Transparent background, primary color border (1px), primary color text. Used for secondary actions like "View Source."

### Project Cards
- Minimalist containers with no background or border by default. 
- Large, high-quality image at the top with a `16:9` or `4:3` aspect ratio.
- Typography sits directly on the page background below the image to maintain a "gallery" aesthetic.

### Chips/Tags
- Used for "Skills" or "Technologies." 
- Small, uppercase labels with a subtle tertiary background (#F4F7FF) and no border. These should feel lightweight and non-intrusive.

### Input Fields
- Underline-style or subtle border-bottom only. This reduces visual clutter in contact forms, keeping the minimalist aesthetic intact. Focus states should trigger a 2px Electric Blue bottom border.

### Experience Timeline
- A vertical 1px line using the neutral color. Experience items are placed as simple typographic blocks with dates set in the `label-md` style.