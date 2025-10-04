# TELSTP Life Science Technology Park - Enterprise Ecosystem Design Guidelines

## Design Approach

**Selected Framework:** Hybrid Design System Approach  
**Primary System:** Material Design 3 with custom enterprise theming  
**Rationale:** This ecosystem requires professional consistency across 12+ applications while maintaining visual distinction between public-facing (Investor Gateway, Main Portal) and utility-focused modules (Employee Portals, Research Platform). Material Design 3 provides the scalability, component maturity, and accessibility needed for enterprise deployment while allowing customization for the life science/research brand identity.

**Key Design Principles:**
1. **Unified Consistency** - Shared design language across all 12+ modules
2. **Role-Based Theming** - Subtle visual variations for different user segments (students, investors, researchers, employees)
3. **Information Hierarchy** - Clear data presentation for research-heavy content
4. **AI-Human Harmony** - Intuitive interfaces for multi-agent AI interactions
5. **Scientific Authority** - Visual design that conveys credibility and innovation

---

## Color Palette

### Core Brand Colors
**Primary (Life Science Blue):**
- Light Mode: 210 75% 45% (Deep scientific blue)
- Dark Mode: 210 70% 60% (Brighter, accessible blue)

**Secondary (Innovation Teal):**
- Light Mode: 180 65% 40% (Research/technology accent)
- Dark Mode: 180 60% 55%

**Tertiary (Growth Green):**
- Light Mode: 150 50% 45% (Life science/biotech connection)
- Dark Mode: 150 45% 60%

### Functional Colors
- **Success:** 140 60% 45% (light) / 140 55% 60% (dark)
- **Warning:** 35 85% 50% (light) / 35 80% 65% (dark)
- **Error:** 5 70% 50% (light) / 5 65% 65% (dark)
- **Info:** 200 70% 50% (light) / 200 65% 65% (dark)

### Neutral Palette
- **Background:** 0 0% 98% (light) / 220 15% 10% (dark)
- **Surface:** 0 0% 100% (light) / 220 12% 14% (dark)
- **Surface Elevated:** 0 0% 100% (light) / 220 12% 18% (dark)
- **Text Primary:** 220 20% 10% (light) / 0 0% 95% (dark)
- **Text Secondary:** 220 15% 40% (light) / 0 0% 70% (dark)

### Module-Specific Accent Colors
- **Telemedicine Hub:** 340 60% 50% (caring/medical red-pink)
- **Investment Gateway:** 45 90% 50% (premium gold - use sparingly)
- **Research Platform:** 270 60% 55% (quantum/innovation purple)

---

## Typography

**Primary Font Family:** Inter (via Google Fonts CDN)  
**Secondary Font Family:** JetBrains Mono (for code, data displays)  
**Display Font:** Poppins (for hero sections, major headings)

### Type Scale
- **Display Large:** Poppins, 64px/72px, 700 weight
- **Display Medium:** Poppins, 48px/56px, 600 weight
- **Headline 1:** Inter, 32px/40px, 600 weight
- **Headline 2:** Inter, 28px/36px, 600 weight
- **Headline 3:** Inter, 24px/32px, 600 weight
- **Body Large:** Inter, 18px/28px, 400 weight
- **Body Medium:** Inter, 16px/24px, 400 weight
- **Body Small:** Inter, 14px/20px, 400 weight
- **Caption:** Inter, 12px/16px, 500 weight
- **Monospace Data:** JetBrains Mono, 14px/20px, 400 weight

---

## Layout System

**Spacing Units:** Tailwind spacing primitives limited to: 1, 2, 3, 4, 6, 8, 12, 16, 20, 24, 32  
**Primary Spacing:** Use 4, 8, 16, 24 for most layouts (p-4, m-8, gap-16, py-24)  
**Micro Spacing:** Use 1, 2, 3 for tight elements (icon margins, badge spacing)  
**Macro Spacing:** Use 20, 24, 32 for section padding and major separations

### Grid System
- **Desktop (lg):** 12-column grid, max-width: 1400px
- **Tablet (md):** 8-column grid, max-width: 1024px
- **Mobile:** Single column, padding: 4-6

### Container Strategy
- **Full-width sections:** w-full with max-w-7xl centered
- **Content sections:** max-w-6xl
- **Reading content:** max-w-4xl
- **Data tables/dashboards:** max-w-full with horizontal scroll on mobile

---

## Component Library

### Navigation
**Global Navigation Bar:**
- Fixed top position with blur backdrop
- Height: 64px (desktop), 56px (mobile)
- Logo + Module selector dropdown + AI Assistant trigger + User menu
- Subtle shadow on scroll

**Module-Specific Sidebar:**
- Collapsible left sidebar (280px expanded, 72px collapsed)
- Icon + label navigation items
- Active state with left border accent
- Hierarchy: Primary navigation → Sub-sections → Actions

### Cards & Containers
**Elevated Card:** Subtle shadow, rounded-2xl, p-6, white/surface background  
**Outlined Card:** 1px border, rounded-xl, p-4, transparent background  
**Interactive Card:** Hover elevation increase, cursor pointer, transition 200ms  
**Dashboard Widget:** Elevated card with header (title + action), content area, optional footer stats

### Forms & Inputs
**Input Fields:**
- Height: 48px (comfortable touch target)
- Rounded-lg borders
- Focus state: Primary color ring, 2px width
- Dark mode: Slightly elevated surface background
- Label above input, 14px, 500 weight

**Buttons:**
- **Primary:** Filled with primary color, white text, rounded-lg, px-6 py-3
- **Secondary:** Outlined with current theme color, rounded-lg, px-6 py-3
- **Tertiary:** Text-only with hover background, rounded-lg, px-4 py-2
- **Icon Buttons:** 40px square, rounded-full, centered icon
- **FAB:** 56px circle, primary color, bottom-right fixed (16px margin)

### Data Display
**Tables:**
- Striped rows for readability (subtle background alternation)
- Sticky header on scroll
- Column sorting indicators
- Responsive: Stack on mobile with cards

**Charts & Visualizations:**
- Use Chart.js or D3.js via CDN
- Consistent color mapping to theme palette
- Tooltips with data details
- Legend placement: top-right or bottom-center

**AI Agent Indicators:**
- Avatar circles with status dot (online: green, processing: pulsing blue, offline: gray)
- Agent name label on hover
- Conversation thread UI: Chat bubbles (user: right-aligned, AI: left-aligned)

### Overlays
**Modals:**
- Center screen, max-width 600px
- Backdrop blur with 50% opacity dark overlay
- Close button (top-right), primary action button (bottom-right)
- Slide-up animation (200ms)

**Drawers:**
- Slide from right (400px width)
- Used for detail views, settings panels
- Overlay backdrop

**Toasts/Notifications:**
- Top-right position, stack vertically
- 4-second auto-dismiss with progress bar
- Icons matching message type (success/error/info/warning)

---

## Images & Media

### Hero Images
**Main Portal Landing:** Large hero image (80vh) showcasing life science research facility, laboratory, or innovation hub with overlaid AI assistant widget  
**Investor Gateway:** Professional hero featuring TELSTP campus architecture or 3D rendered future vision  
**Student Portal:** Dynamic collage of students, research activities, and modern learning spaces  
**Telemedicine Hub:** Compassionate medical professional imagery with technology integration

### Image Treatment
- Use subtle overlays (dark gradient 40% opacity) for text readability on hero images
- Rounded corners (rounded-xl) for content images
- Lazy loading for performance
- Aspect ratios: 16:9 (standard), 21:9 (ultrawide hero), 1:1 (profile/avatar)

### Icons
**Icon Library:** Heroicons (via CDN) for consistent stroke-based icons  
**Icon Sizes:** 16px (inline), 20px (buttons), 24px (navigation), 32px (features), 48px (large displays)  
**Specialized Icons:** Use `<!-- CUSTOM ICON: 3D globe network visualization -->` placeholders for unique needs (quantum computing, AI agents, 3D park visualization)

---

## Module-Specific Design Variations

### Public-Facing Modules (Main Portal, Investor Gateway, Global Parks)
- Vibrant color usage with primary/secondary palette
- Generous whitespace and large typography
- Compelling imagery and visual storytelling
- Multi-column feature showcases (3-column grid on desktop)

### Educational Modules (Student Portal, Research Platform)
- Information-dense layouts with clear hierarchy
- Data tables, charts, and structured content
- Focus on readability and accessibility
- Sidebar navigation with deep nesting support

### Enterprise Modules (Employee Portals, M2-3M Dashboard)
- Efficiency-focused with compact spacing
- Dashboard widgets with real-time data
- Quick actions and keyboard shortcuts
- Monospace fonts for technical data

### AI Companion Interfaces
- Conversational UI with chat-based interaction
- Personality-driven avatars for 6 AI characters
- Context preservation indicators
- Multi-agent orchestration visualizations

---

## Animation & Micro-interactions

**Use Sparingly:** Reserve animations for functional feedback, not decoration

**Permitted Animations:**
- Page transitions: 200ms fade
- Button hover states: Native browser behavior
- Modal/drawer open: 200ms slide/fade
- Loading spinners: Subtle rotation
- AI processing: Pulsing glow on agent avatar
- Success confirmations: Checkmark animation (300ms)

**Prohibited:** Auto-playing carousels, parallax scrolling, excessive hover effects, slideshow transitions

---

## Accessibility & Dark Mode

- WCAG 2.1 AA compliance minimum (AAA for text-heavy sections)
- All interactive elements: Minimum 44px touch target
- Focus indicators: 2px ring with high contrast
- Dark mode toggle: Persistent user preference
- Consistent dark mode implementation across all inputs, forms, and text fields
- Color contrast ratios: 4.5:1 (normal text), 3:1 (large text, UI components)

---

This design system provides the foundation for a cohesive, professional ecosystem that scales across 12+ specialized applications while maintaining the innovative, scientific identity of TELSTP Life Science Technology Park.