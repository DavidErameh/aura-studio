# Product Requirements Document
## Aura Studio — Interior Design Portfolio / Landing Page

| | |
|---|---|
| **Document type** | PRD (Desktop & Mobile) |
| **Prepared for** | Client capability showcase / sales-facing website |
| **Status** | Draft v1.0 |
| **Date** | August 4, 2026 |
| **Source reference** | Client-provided visual concept (single reference mock, desktop only) |

> **Note on scope:** The reference image shows only a desktop composition. Mobile requirements in this PRD are derived from standard responsive best practice applied to the same content model, since no mobile mock was supplied. All imagery, logos, and copy in the reference are placeholders ("AURA STUDIO," Lorem Ipsum, stock photography) and will be swapped for real client assets prior to launch.

---

## 1. Purpose & Context

This is a **one-page marketing/portfolio site** for an interior styling studio, built to demonstrate design and front-end capability to prospective clients. It is not a functional booking or e-commerce product — it's a polished showcase piece: brand story, project gallery, process explainer, and light content marketing (journal), ending in a newsletter capture.

## 2. Goals

1. Communicate a premium, editorial brand feel (warm neutral palette, serif display type, generous whitespace) within seconds of landing.
2. Showcase project work visually with minimal text friction.
3. Explain the studio's process to build trust with prospective clients.
4. Capture leads via newsletter signup.
5. Perform and look equally intentional on mobile — not a compressed afterthought.

## 3. Target Audience

- Prospective residential/commercial clients researching interior stylists.
- Referral traffic (social, word of mouth) doing a quick credibility check.
- Secondary: other designers/press evaluating the studio's aesthetic.

## 4. Scope

**In scope:** Single-page responsive site (desktop + mobile), all sections listed below, placeholder content/images, basic interactivity (nav, carousels, video modal trigger, newsletter form UI).

**Out of scope (v1):** CMS/backend, real newsletter integration (UI only, stubbed submit), Philosophy/Careers/Contact as fully built-out subpages (nav links present but can point to anchors or placeholder pages), e-commerce, user accounts, multi-language.

## 5. Site Architecture

Single scrolling page with a persistent top navigation:

```
Home (current) · Philosophy · Interiors · Careers · Contact
```

Sections in order: **Header/Nav → Hero → Our Philosophy → Selected Projects → The Process → Journal → Newsletter Footer**

---

## 6. Global Design System

| Element | Spec |
|---|---|
| **Palette** | Warm neutrals: taupe/greige background (#EDE7DD-ish), charcoal/near-black text & footer (#2A2622-ish), cream section background (#F7F4EE-ish), muted gold/brass accent for icons & dividers |
| **Typography — display** | Serif, high-contrast, generous letter-spacing (e.g. Playfair Display / Canela-style) for logo, hero title, section titles ("Our Philosophy," "The Process," "Selected Projects," "Journal") |
| **Typography — body/UI** | Clean sans-serif, small size, wide letter-spacing for nav and micro-labels (uppercase, tracked out) |
| **Imagery style** | Warm, softly lit interior photography; placeholders = neutral-toned interior/architecture stock images at matching aspect ratios |
| **Buttons/links** | Text links with underline or arrow (e.g. "VIEW VIDEO →"), no heavy filled buttons — brand favors understated CTAs |
| **Iconography** | Thin-line hand-illustrated icons for Process section; simple line icons for social links in footer |
| **Motion** | Subtle fade/slide-in on scroll for sections; carousel arrows on hover; no aggressive animation |

---

## 7. Page Sections — Desktop & Mobile Specs

### 7.1 Header / Navigation

**Content:** Logo/wordmark (left) · Nav links: Home, Philosophy, Interiors, Careers, Contact (right)

| | Desktop | Mobile |
|---|---|---|
| Layout | Horizontal bar, logo left, links right, transparent over hero image | Logo left, single hamburger icon right |
| Behavior | Sticky on scroll, background fades in from transparent to solid on scroll | Tapping hamburger opens full-screen or slide-in overlay menu with stacked links, large touch targets |
| Breakpoint trigger | ≥ 1024px | < 768px (tablet gets a condensed version of desktop nav or hamburger — designer's call) |

### 7.2 Hero

**Content:** Studio wordmark ("AURA STUDIO"), one-line tagline ("Luxury Interior Styling Studio"), full-bleed background photo of a styled living room.

| | Desktop | Mobile |
|---|---|---|
| Layout | Full-width image, ~70–80vh, centered title overlay, nav overlaid on top | Full-width image, reduced height (~60vh) to preserve load speed and keep title legible; title font scales down but stays centered |
| Text treatment | Large serif title + small tracked-out tagline beneath, both centered | Same hierarchy, tighter line-height, reduced tracking so tagline doesn't wrap awkwardly |
| Image handling | Single hero image, object-fit: cover | Same image, cropped/positioned to keep key subject (sofa grouping) in frame — art-direct a mobile-specific crop if possible |

### 7.3 Our Philosophy

**Content:** Section title, 2–3 sentence body copy, "View Video" link, video thumbnail with play button (opens modal or inline player).

| | Desktop | Mobile |
|---|---|---|
| Layout | Two-column: text + CTA on left (~40%), video thumbnail on right (~60%) | Single column, stacked: title → body copy → CTA → video thumbnail full-width below |
| Video interaction | Click thumbnail/play button → modal video player (placeholder: stub with alert or embed placeholder) | Same modal behavior, modal sized to viewport width |

### 7.4 Selected Projects (Gallery Carousel)

**Content:** Section title, prev/next arrow controls, horizontally scrolling project cards (image + caption, e.g. "High-end Homes").

| | Desktop | Mobile |
|---|---|---|
| Layout | 3 cards visible at once (one partially cropped at right edge to hint scroll), fixed aspect-ratio images, caption below each | 1 card visible at a time (edge-peek of next card optional), swipeable |
| Controls | Arrow buttons top-right of section header | Swipe gesture primary; arrows optional/hidden or replaced by dot pagination |
| Card content | Image (placeholder), category label under image | Same, image scales to full card width, maintain aspect ratio |

### 7.5 The Process

**Content:** Centered section title, 3 numbered steps each with a hand-illustrated icon, short label, and 1-sentence description, connected by arrow/line between steps. Dot pagination beneath (suggests this may also be a swipeable module on smaller screens or paginated for >3 steps).

| | Desktop | Mobile |
|---|---|---|
| Layout | 3 columns in a row, arrows connecting step 1→2→3 | Stacked vertically, one step per row; connecting arrows either removed or rotated 90° to point downward |
| Pagination dots | Decorative/optional at this width | Functional if steps become swipeable cards instead of a static stack (designer's choice — recommend static stack for clarity on mobile) |

### 7.6 Journal (Blog Preview Carousel)

**Content:** Section title, prev/next arrows, 3+ article cards (image, title, 1-line excerpt, "Read more" link).

| | Desktop | Mobile |
|---|---|---|
| Layout | 3 cards visible, same carousel pattern as Selected Projects | 1 card visible, swipeable, dot pagination beneath |
| Card content | Image, title (serif), excerpt (sans, muted), "Read more" underlined link | Same content, full-width stacked card |

### 7.7 Newsletter Footer

**Content:** "Stay Inspired – Join Our Newsletter" heading/prompt, email input (implied), social icons (e.g. Facebook, Twitter/X, Instagram, Pinterest).

| | Desktop | Mobile |
|---|---|---|
| Layout | Dark full-width bar, prompt text left, social icons right, single row | Stacked: prompt text top, email input full-width below it, social icons centered row at bottom |
| Form | Email field + submit (UI only, no live integration in v1) | Same, full-width tap-friendly input and button |

---

## 8. Responsive Breakpoints (recommended)

| Breakpoint | Range | Notes |
|---|---|---|
| Mobile | < 768px | Single column throughout, hamburger nav, swipe carousels |
| Tablet | 768–1023px | Hybrid: 2-up grids where desktop uses 3-up; nav may condense to hamburger |
| Desktop | ≥ 1024px | Full layout as described above |
| Large desktop | ≥ 1440px | Max content width capped (e.g. 1280–1400px), centered, generous side margins |

## 9. Functional Requirements

- Sticky/scroll-aware header with solid-on-scroll background transition.
- Mobile nav overlay/drawer with open + close states.
- Two carousels (Selected Projects, Journal): arrow controls on desktop, swipe + dot pagination on mobile.
- Video modal trigger from Philosophy section (placeholder video or embed).
- Newsletter form: client-side validation only for v1 (real email format check); submit action stubbed/logged, not wired to ESP.
- Smooth-scroll anchor navigation from header links to in-page sections where applicable (Philosophy, Interiors→Selected Projects).

## 10. Non-Functional Requirements

- **Performance:** Lazy-load below-the-fold images (Projects, Journal); hero image optimized for fast LCP.
- **Accessibility:** Semantic headings per section, alt text on all images, keyboard-operable carousels and modal, visible focus states, sufficient color contrast for body text on cream/taupe backgrounds.
- **Responsiveness:** No horizontal scroll/overflow at any breakpoint outside intentional carousels.
- **Browser support:** Latest 2 versions of Chrome, Safari, Firefox, Edge; iOS Safari and Android Chrome for mobile.

## 11. Placeholder Asset List

- 1 hero interior photo
- 1 philosophy video thumbnail + placeholder video
- 3–6 project images (portrait/landscape mix, labeled "High-end Homes" or similar category tags)
- 3 process icons (hand-illustrated line style)
- 3–6 journal article thumbnails + dummy titles/excerpts
- Studio wordmark/logo (placeholder text lockup acceptable for v1)

## 12. Assumptions & Open Questions

- **Assumption:** "AURA STUDIO" is a placeholder brand name pending real client branding.
- **Assumption:** Philosophy, Careers, Contact nav items link to future subpages or in-page anchors for v1; not required to be fully built pages yet.
- **Open question:** Should mobile Process steps be a swipeable carousel (matching Projects/Journal pattern) or a static vertical stack? Recommend static stack for readability; flag for client confirmation.
- **Open question:** Is real newsletter/CRM integration needed for this showcase, or is UI-only sufficient?
- **Open question:** Target framework/stack (static HTML/CSS/JS vs. React/Next) — not specified; this PRD is stack-agnostic.

## 13. Success Metrics (for a showcase site)

- Visual/interaction fidelity to reference concept (qualitative client sign-off).
- Page load performance (target: LCP < 2.5s on desktop, < 3.5s on mobile).
- No layout breakage across defined breakpoints.
- Newsletter form completes a full interaction cycle (validation → success state) even without live backend.

---

*Next step: once this PRD is approved, recommend producing desktop and mobile wireframes/mockups per section before development begins.*
