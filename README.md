# SaaS Pricing Section

**Live demo:** `https://<your-username>.github.io/<your-repo>/` *(replace with your published GitHub Pages URL)*

A responsive, accessible three-tier pricing section for a fictional project-management tool, built with semantic HTML5, modern CSS3 (BEM + custom properties), and vanilla JavaScript. Works directly via `file://` or any static dev server such as VS Code Live Server with zero external dependencies.

---

## Screenshots

### Desktop (1440px)

| Monthly Billing | Yearly Billing (20% Off) |
| --- | --- |
| ![Desktop monthly pricing view](screenshots/monthly-desktop.png) | ![Desktop yearly pricing view](screenshots/yearly-desktop.png) |

**Popular Plan Hover State (1440px):**

![Desktop hover state on Pro card](screenshots/hover-desktop.png)

### Mobile (360px)

| Monthly Billing | Yearly Billing (20% Off) |
| --- | --- |
| ![Mobile monthly pricing view](screenshots/monthly-mobile.png) | ![Mobile yearly pricing view](screenshots/yearly-mobile.png) |

---

## Key Features

- **Monthly / Yearly Billing Toggle:** Real `<button type="button">` segmented controls using `aria-pressed`, `role="group"`, and `role="status"` live announcements (`"Showing monthly prices"` / `"Showing yearly prices"`).
- **Attribute-Driven DOM Updates:** Every dynamic price, period, billing note, and savings chip reads directly from `data-monthly` and `data-yearly` attributes—zero hardcoded pricing data in `script.js`.
- **Zero Layout Shift:** `.plan__save:empty` hides with `visibility: hidden` and reserves height alongside `min-height` on `.plan__note` so toggling billing cycles never changes card height.
- **Visual Hierarchy & Corner Ribbons:** Highlighted **Popular** card (`scale(1.04)` on desktop, indigo border and soft tint, solid primary CTA) and pure-CSS 45° corner ribbons clipped by `overflow: hidden` with safe clearance down to `320px`.
- **Smooth, Motion-Safe Interactions:** Cards lift `translateY(-6px)` (composing with `scale(1.04)` on the Popular card on desktop) inside `@media (hover: hover) and (prefers-reduced-motion: no-preference)`. Web Animations API text transitions (`220ms`) are skipped when `prefers-reduced-motion: reduce` is active.
- **Responsive Mobile-First Ordering:** Three equal CSS Grid columns at `800px+`; single centered column (`max-width: 480px`) below `800px` with the Popular plan promoted first visually via `order: -1` while preserving logical DOM order (`Starter`, `Pro`, `Team`).
- **Accessible by Default:** WCAG 2.2 AA contrast across all states (`>= 4.86:1` for text, `>= 5.19:1` for focus rings), `3px` `:focus-visible` outlines with `3px` offset, `>= 44×44px` touch targets, `forced-colors: active` borders, and `h1 > h2 > h3` heading hierarchy.

---

## Plans & Pricing Logic

All yearly totals apply an exact **20% discount**:

$$\text{Yearly Total} = 12 \times \text{Monthly Price} \times 0.8$$

| Plan | Subtitle | Monthly | Yearly (20% Off) | Savings | Yearly Effective Rate | CTA | Highlight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Starter** | For individuals getting started | `$10 / month` | `$96 / year` | `Save $24` | `$8 / mo` | Choose Starter (Outlined) | — |
| **Pro** | For freelancers and growing studios | `$25 / month` | `$240 / year` | `Save $60` | `$20 / mo` | Choose Pro (Solid Primary) | **Popular** |
| **Team** | For teams that ship together | `$60 / month` | `$576 / year` | `Save $144` | `$48 / mo` | Choose Team (Outlined) | **Best Value** |

### Why Pro Is "Popular" & Team Is "Best Value"

- **Popular (`Pro`):** Positioned as the middle tier offering the strongest balance of capability (unlimited projects, 50 GB storage, advanced analytics, workflow automations, and priority support) and predictable pricing for the typical freelance or small studio buyer.
- **Best Value (`Team`):** Delivers the lowest per-member cost (`$6/member/mo` monthly or `$4.80/member/mo` yearly across 10 seats) and the highest shared storage allocation (`500 GB`, i.e., `50 GB/member` vs. `5 GB` on Starter), making it the most economical tier at scale.

---

## Running Locally

No build step, package manager, or backend is required.

1. **Direct file open:** Double-click `index.html` (or drag it into any modern browser).
2. **VS Code Live Server:**
   - Open the project folder in VS Code.
   - Install/enable the **Live Server** extension (`ritwickdey.LiveServer`).
   - Right-click `index.html` and choose **Open with Live Server**.

---

## Accessibility & Performance Notes

- **HTML5 Outline & Landmarks:** `<main>` holds a visually hidden `<h1>` (`"Pricing plans"`), `<section id="pricing">` with `<h2>`, and three `<article class="plan">` cards labelled by their `<h3>` headings, followed by `<footer>`. Screen readers hear `"Pro, Popular"` and `"Team, Best Value"` naturally because ribbons sit immediately after `<h3>` in DOM order.
- **Keyboard & Reduced Motion:** Full Tab/Enter/Space operation across the toggle group and CTAs; non-motion border/shadow feedback remains active when `prefers-reduced-motion: reduce` is enabled.
- **Zero External Requests:** Uses system UI fonts, inline SVG check icons (`aria-hidden="true"`), and a percent-encoded inline SVG data-URI favicon. Single CSS file (`style.css`) and single deferred script (`script.js`).
- **Validation & Contrast:** Verified with the W3C Nu HTML Checker (`0` errors) and automated contrast, viewport (`320px`–`1440px`), keyboard, hover, and reduced-motion checks in headless Microsoft Edge.

---

## Decisions

- **Product Naming:** Kept the page `<title>` generic (`Simple, transparent pricing — Project Management`) and used no brand logo to strictly avoid any accidental resemblance to real companies.
- **Save Chip Placement:** Placed `.plan__save` on its own flex-column line below `.plan__price` rather than inline beside the period label so `"$576 per year"` + `"Save $144"` never wraps differently between monthly and yearly states at narrow column widths (`800px`).
- **Note `min-height` Breakpoint:** Kept `.plan__note` at `min-height: 2.8em` below `1024px` (where two-line wrapping occurs) and `min-height: 1.5em` at `1024px+` (single-line notes), preserving `0px` card height shift at all viewports without excess desktop whitespace.
- **Hover Media Query Separation:** Placed non-motion feedback (stronger shadow and border color) outside `@media (hover: hover) and (prefers-reduced-motion: no-preference)` and explicit `transform` lifts inside flat media queries (`@media (min-width: 800px) and ...`) for predictable specificity and broad CSS parser compatibility.
- **Active Toggle Clicks:** Clicking the already-active billing button returns early in `script.js` so no redundant DOM mutations, animations, or screen-reader status announcements fire.
- **Ribbon Pointer Events:** Added `pointer-events: none` on `.ribbon` so hovering near the top-right corner always registers cleanly on the parent `.plan` card.

---

## File Structure

```text
saas-pricing-section/
├── .gitignore
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── monthly-desktop.png
    ├── yearly-desktop.png
    ├── hover-desktop.png
    ├── monthly-mobile.png
    └── yearly-mobile.png
```
