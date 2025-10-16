# Construction Design Website - Design Guidelines

## Design Approach: Reference-Based Professional Portfolio

**Selected References**: Drawing inspiration from modern architecture/construction portfolios (Bjarke Ingels Group, Zaha Hadid Architects) combined with professional service providers (Stripe's clarity, Linear's sophistication)

**Core Principle**: Industrial sophistication - combining construction industry gravitas with modern web design elegance. Bold imagery, structured layouts, and purposeful minimalism.

## Color Palette

**Dark Mode (Primary)**:
- Background Base: 220 15% 8%
- Surface Elevated: 220 12% 12%
- Primary Brand: 35 85% 55% (Construction orange - confidence, energy, action)
- Secondary Accent: 210 15% 45% (Steel blue - trust, professionalism)
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 65%

**Light Mode**:
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary Brand: 35 90% 50%
- Text Primary: 220 20% 15%

## Typography

**Font Stack**: 
- Headings: 'Inter' or 'Manrope' (700, 600, 500) - strong, geometric, modern
- Body: 'Inter' (400, 500) - clean readability
- Accents: 'JetBrains Mono' for technical specs/metrics

**Scale**:
- Hero Headline: text-6xl md:text-7xl lg:text-8xl font-bold
- Section Headers: text-4xl md:text-5xl font-semibold
- Subsections: text-2xl md:text-3xl font-medium
- Body: text-base md:text-lg leading-relaxed

## Layout System

**Spacing Primitives**: Use tailwind units of 4, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 md:py-24 lg:py-32
- Component gaps: gap-8 md:gap-12
- Container max-width: max-w-7xl with px-6 md:px-8

**Grid Strategy**:
- Portfolio Gallery: 2-column (md) → 3-column (lg) masonry-style grid
- Services: 2-column split layout
- Process Timeline: Horizontal scroll cards on mobile, 4-column grid on desktop

## Component Library

**Hero Section**:
- Full-bleed hero image showcasing flagship construction project (architectural photography, dramatic angle)
- Overlay gradient: from-slate-900/90 to-slate-900/40
- Centered headline + subheadline + dual CTAs ("View Projects", "Get Consultation")
- Subtle scroll indicator with down arrow

**Portfolio Gallery**:
- Card-based masonry grid with project images
- Hover effect: overlay with project title, category tag, and subtle scale transform
- Category filters: All, Residential, Commercial, Industrial
- Each card: aspect-ratio-[4/3] with object-cover images

**Process Timeline**:
- Horizontal stepped visualization with 5 stages
- Each step: Large icon, stage number, title, brief description
- Connecting lines between stages with gradient progress indicator
- Stages: "Design Consultation" → "Planning & Architecture" → "Web Development" → "Construction" → "Deployment"

**Service Cards**:
- 3-column grid layout (stacks on mobile)
- Each card: Icon top-left, service title, description, "Learn More" link
- Border-left accent in primary color
- Subtle hover lift effect

**Case Study Showcases**:
- Large format image blocks with before/after slider integration
- Side panel with project stats (Duration, Type, Technologies, Team Size)
- Technical specifications in monospace font
- Tabbed content for different project phases

**Contact Section**:
- Two-column layout: Form (left) + Contact info + Map placeholder (right)
- Form fields: Name, Email, Project Type (dropdown), Budget Range, Message
- Inline validation with error states
- Large prominent "Submit Inquiry" button

**Navigation**:
- Sticky header with logo left, nav links center, "Contact Us" CTA right
- Mobile: Hamburger menu with slide-in panel
- Links: Home, Portfolio, Services, Process, Contact

**Footer**:
- 4-column grid: Company info, Quick Links, Services, Newsletter signup
- Social media icons, certifications/trust badges
- Copyright and legal links

## Images

**Required Images**:
1. **Hero Image**: Large-scale construction/architectural project - dramatic angle, golden hour lighting, completed building or active construction site (1920x1080)
2. **Portfolio Images**: 9-12 project photos showcasing variety (residential homes, commercial buildings, industrial facilities) - professional architectural photography
3. **Process Icons**: 5 custom illustrations for timeline stages (sketch/blueprint, 3D model, code/web, construction, rocket/deployment)
4. **Before/After**: 2-3 case study transformations showing design evolution

**Image Treatment**: 
- Subtle vignette on hero image
- Portfolio images with 16:9 or 4:3 aspect ratio maintained
- All images optimized with lazy loading

## Animations & Interactions

**Minimal, Purposeful Motion**:
- Fade-in-up on scroll for sections (stagger children by 100ms)
- Smooth hover transforms on cards (scale-105, slight shadow increase)
- Progress indicator animation on timeline (stroke-dasharray progression)
- No distracting parallax or complex scroll animations

## Accessibility & Polish

- Maintain dark mode consistency across all form inputs and interactive elements
- Ensure WCAG AA contrast ratios (minimum 4.5:1 for text)
- Focus states with visible 2px outline in primary color
- Semantic HTML5 structure throughout
- Alt text for all images describing construction context

This design creates a professional, trust-building experience that showcases construction expertise while maintaining modern web standards and visual sophistication.