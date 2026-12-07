# UI Rules — Ivan Zrno Portfolio

> **Who this is for:** any agent or developer writing UI for this project.
> **Status:** Binding. If a rule here conflicts with a habit or a default, the rule wins. If a rule seems wrong for a case, ask; don't silently deviate.
> **Companion doc:** [PRD.md](./PRD.md)

The reference is the hero screenshot Ivan provided: a light grey page, a large headline (semi-bold on this site), a black-and-white portrait anchored bottom-right, a thin vertical side rail, a tiny nav and an underlined "Book A Call ↗". **Every page should feel like it belongs next to that hero.**

---

## 1. Design principles

1. **Monochrome.** Four colors, no accent color. Hierarchy comes from size, weight and spacing, never from color.
2. **Typography first.** Big, semi-bold headlines do the visual work. No decorative illustrations, gradients, blobs or patterns. The only exceptions are the pale circle on service cards (§6.4) and the pale logo decoration in the final CTA (§6.8).
3. **Generous whitespace.** When unsure, add space. Sections breathe.
4. **Quiet UI, loud content.** Nav and labels are small and understated so headlines and work visuals stand out.
5. **One clear action per view.** "Book a Call" is the primary action. Don't compete with it.
6. **Restraint.** No shadows (except the rare exception in §6), no heavy rounded corners, no emoji, no icon soup.

---

## 2. Color

### 2.1 Tokens (the only colors allowed)

| Token | Hex | Tailwind classes | Use for |
|---|---|---|---|
| `primary` | `#222222` | `text-primary`, `bg-primary`, `border-primary` | Headlines, body text, logo, buttons, icons, focus ring |
| `secondary` | `#7B7B7B` | `text-secondary`, `border-secondary` | Muted/large supporting text, side rail, dividers (see contrast rule) |
| `tertiary` | `#F8F8F8` | `bg-tertiary` | **Default page background** |
| `white` | `#FFFFFF` | `bg-white`, `text-white` | Cards, alternate sections, text on `bg-primary` |

- **MUST NOT** use any other color in the UI: no Tailwind palette colors (`gray-500`, `blue-600`), no arbitrary hex (`text-[#333]`).
- Borders and dividers: `border-primary/10` (hairline) or `border-secondary/40`. Opacity variants of the tokens are fine for **borders, lines, the service card circle, the final CTA's logo decoration and the booking panel's days (§6.9) only**.
- **The only exceptions:** case study imagery and the Google Meet icon in the booking panel are shown in **full color**.
- Error states in forms use `primary` plus an icon or text (e.g. "⚠ Please enter a valid email"), not red.

### 2.2 Contrast rule (important)
`#7B7B7B` reaches only about **4.0:1 on `#F8F8F8`** and **4.2:1 on `#FFFFFF`**. That **fails** WCAG AA for normal-size text (4.5:1).

- `text-secondary` is **allowed** for:
  - large text, ≥ 24px regular or ≥ 19px bold (needs 3:1, which it passes)
  - decorative or duplicate text marked `aria-hidden="true"` (e.g. the side rail)
  - borders, lines and non-text decoration
  - input placeholders, so they don't look like typed text
- `text-secondary` is **NOT allowed** for body copy, form labels, captions, meta info or any small text that carries meaning. Use `text-primary` for those and create hierarchy with **size and weight** instead.
- **MUST NOT** fade text with opacity (`text-primary/60`): it lowers contrast the same way.

---

## 3. Tailwind v4 setup

Tailwind v4 is configured **in CSS only**. There is no `tailwind.config.js`; **MUST NOT** create one.

`src/styles/global.css` must look like this (extend it, don't fork it):

```css
@import "tailwindcss";
@import "@fontsource-variable/montserrat";

@theme {
  /* Colors */
  --color-primary: #222222;
  --color-secondary: #7b7b7b;
  --color-tertiary: #f8f8f8;
  --color-white: #ffffff;

  /* Font */
  --font-sans: "Montserrat Variable", "Montserrat", ui-sans-serif, system-ui, sans-serif;

  /* Type scale (ratio 1.25). Headings reach full size at 1024px and shrink toward phones. */
  --text-h1: clamp(2.5rem, 1.74rem + 3.25vw, 3.815rem);
  --text-h1--line-height: 1.1;
  --text-h1--letter-spacing: -0.03em;
  --text-h1--font-weight: 600;

  /* Home hero headline: h1 size from 1440px up, smaller below so two lines fit beside the portrait */
  --text-hero: clamp(2.5rem, 5.66vw - 1.27rem, 3.815rem);
  --text-hero--line-height: 1.1;
  --text-hero--letter-spacing: -0.03em;
  --text-hero--font-weight: 600;

  --text-h2: clamp(2.177rem, 1.67rem + 2.16vw, 3.052rem);
  --text-h2--line-height: 1.15;
  --text-h2--letter-spacing: -0.03em;
  --text-h2--font-weight: 600;

  --text-h3: clamp(1.895rem, 1.58rem + 1.35vw, 2.441rem);
  --text-h3--line-height: 1.2;
  --text-h3--letter-spacing: -0.02em;
  --text-h3--font-weight: 600;

  --text-h4: clamp(1.65rem, 1.47rem + 0.76vw, 1.953rem);
  --text-h4--line-height: 1.25;
  --text-h4--letter-spacing: -0.02em;
  --text-h4--font-weight: 600;

  --text-h5: clamp(1.436rem, 1.36rem + 0.32vw, 1.563rem);
  --text-h5--line-height: 1.3;
  --text-h5--letter-spacing: -0.01em;
  --text-h5--font-weight: 600;

  --text-h6: 1.25rem;
  --text-h6--line-height: 1.4;
  --text-h6--letter-spacing: -0.01em;
  --text-h6--font-weight: 600;

  --text-body: 1rem;
  --text-body--line-height: 1.7;

  --text-small: 0.8rem;
  --text-small--line-height: 1.5;

  --text-caption: 0.64rem;
  --text-caption--line-height: 1.4;
  --text-caption--letter-spacing: 0.02em;

  /* Motion */
  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
  --animate-rise: rise 600ms var(--ease-out-soft) backwards;
  --animate-fade: fade 800ms var(--ease-out-soft) backwards;

  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
  }
  @keyframes fade {
    from {
      opacity: 0;
    }
  }
}

@layer base {
  html {
    @apply bg-tertiary text-primary antialiased;
  }
  ::selection {
    @apply bg-primary text-white;
  }
  :focus-visible {
    @apply outline-2 outline-offset-4 outline-primary;
  }
}
```

Rules:
- Use **token utilities**: `text-h1`, `text-h2`, `text-body`, `bg-tertiary`, `text-primary` and so on.
- **MUST NOT** use arbitrary values for color, font size or font family. Arbitrary values for one-off layout measurements (e.g. `max-w-[38rem]`) are acceptable if they're rare.
- `global.css` is imported **once**, in `src/layouts/BaseLayout.astro`.
- If a new token is needed, add it to `@theme` and mention it in this doc. Don't inline it.

---

## 4. Typography

**Font:** Montserrat only, the variable font weights 300–600. **MUST NOT** add a second typeface.

**Type scale (the only sizes allowed):**

| Role | Token | Desktop | Phone (375px) | Weight |
|---|---|---|---|---|
| Hero headline (home only) | `text-hero` | 3.815rem from 1440px, about 3.25rem at 1280px | 2.5rem | 600 |
| h1 | `text-h1` | 3.815rem | 2.5rem | 600 |
| h2 | `text-h2` | 3.052rem | 2.18rem | 600 |
| h3 | `text-h3` | 2.441rem | 1.9rem | 600 |
| h4 | `text-h4` | 1.953rem | 1.65rem | 600 |
| h5, card titles | `text-h5` | 1.563rem | 1.44rem | 600 |
| h6 | `text-h6` | 1.25rem | 1.25rem | 600 |
| Lead paragraph | `text-h6 font-normal` | 1.25rem | 1.25rem | 400 |
| Body | `text-body` | 1rem | 1rem | 400, max width `max-w-[65ch]` |
| Nav, buttons, labels, meta, eyebrows | `text-small` | 0.8rem | 0.8rem | 500 (`font-medium`) |
| Decorative text only (too small to read comfortably) | `text-caption` | 0.64rem | 0.64rem | 400 |

The heading tokens already set the weight, so don't add a `font-*` class to headings.

Rules:
- **Sentence case** everywhere ("Book a call", not "BOOK A CALL" or "Book A Call"). The only exception is the proper names Flowdesk, Payable and Brew & Bean.
- **No all-caps** except tiny eyebrow labels (`uppercase tracking-[0.12em] text-small`), used sparingly.
- **Em-dash lead-in pattern** from the reference: supporting lines start with "— " (e.g. "— I'm Ivan Zrno, …"). Use it for the hero sub-line and section intros, not for body text. Wrapped lines start under the first word, not under the dash.
- All headings are **semi-bold (600)**. Don't use other weights for headings.
- Don't let a single word sit alone on the last line of a headline; use `text-balance` on headings and `text-pretty` on paragraphs.
- Numbers in lists/sections (01, 02, 03) use `tabular-nums` and `text-small`.

---

## 5. Layout and spacing

### 5.1 Container
- **Full width**, with the same edge padding on every screen size, so the header and every section share one left edge. No centered max width: it pushes text inward on wide screens. The only exceptions are the contact page and case study pages, which use a centered 1200px column (`max-w-316` with the edge padding), on case study pages up to the final CTA. On the home page, sections line up with the hero headline from `lg` up (`lg:pl-30`), except the final CTA panel, which fills the full width.
- Horizontal padding: `px-5` (mobile) → `md:px-8`.
- Limit long text with its own max width (e.g. `max-w-[65ch]`), not with the container.
- Wrap this in a `<Container>` component; don't repeat the classes by hand.

### 5.2 Grid
- Use a **12-column grid** on `lg+` (`grid grid-cols-12 gap-x-6`); single column on mobile.
- Text columns rarely span more than 7 of 12 columns. Asymmetry is good (e.g. heading at cols 1–4, text at cols 6–12).

### 5.3 Spacing scale
- Stick to Tailwind's default 4px-based scale. Common steps: 2, 3, 4, 6, 8, 12, 16, 24, 32.
- **Section vertical padding:** `py-24 md:py-32 lg:py-40`. Sections get a lot of room.
- Heading → content gap: `mt-8 md:mt-12`.
- **MUST NOT** use random in-between values (`mt-[37px]`).

### 5.4 Signature element: the side rail
Taken from the reference: a thin vertical strip on the far left of the hero.
- Top: rotated text **"Web Developer"** (`-rotate-90` or `writing-mode: vertical-rl` + `rotate-180`), `text-small`, `text-secondary`, `aria-hidden="true"`.
- Middle: a 1px vertical line, `bg-secondary/40`, filling the space between.
- Bottom: **"2022"**, same style.
- Visible on `lg+` only. Hidden on smaller screens.
- Use it **on the hero only**. Don't repeat it in every section; it loses its effect.

### 5.5 Hero composition
- Height: `min-h-[100svh]` (minus the header if it's not overlaid). Content must never be cut off on short screens.
- Left: headline → supporting line → CTA. "Scroll down ↓" sits at the bottom-left.
- Right: portrait, anchored to the **bottom edge** of the hero (no gap below it). One shoulder may run off the right edge of the screen.
- Headline layout: **two lines**, one sentence per line, from `md` up. Four lines on phones.
- The portrait shrinks to make room for the headline, with the face centered between the end of the headline and the right edge of the screen. The text is level with the face.
- The side rail sits under the logo, and the headline lines up with the first nav link.

---

## 6. Components

### 6.1 Header
- Height about 72–88px, transparent over `bg-tertiary`, **not** sticky by default (a sticky header that hides on scroll down and shows on scroll up is allowed in M8).
- Left: the logo (`Logo.astro`, the IZ monogram: custom geometric letters with sharp corners, the top of the I cut at the angle of the Z's diagonal; 24px, one color, no hover effect, links to `/`), then nav links with `gap-8`. Its paths live in `src/lib/logo.ts`; `public/favicon.svg` and `public/favicon.ico` are drawn from the same paths, so update all three together.
- Nav links: `text-small font-medium text-primary`, underline on hover (see §6.2). Mark the current page with `aria-current="page"` and a permanent underline.
- Right: **"Book a call ↗"** underlined text link to `/contact`. Hidden on the contact page.
- Mobile (`< md`): logo + "Menu" text button. The menu opens a full-screen `bg-tertiary` overlay with large (`text-h2`) stacked links and Book a Call at the bottom. Locks body scroll; Esc closes it; focus is trapped.

### 6.2 Links
- Inline/text links: `underline underline-offset-4 decoration-1`, with a thicker underline or offset shift on hover.
- Nav-style links: no underline at rest, underline animates in on hover (`transition-[text-decoration-color]` or a scaled pseudo-element, 200ms).
- **Arrow vocabulary** (Unicode or a 1.5px-stroke inline SVG, always `aria-hidden`):
  - **↗** external link / Book a Call text link
  - **↓** scroll down
  - **→** internal "go to" / next project / primary button on hover
  - Arrows nudge 2–4px in their direction on hover.

### 6.3 Buttons
Only two styles:
| Variant | Classes (guide) | Use |
|---|---|---|
| **Primary** | `bg-primary text-white px-7 py-4 text-small font-medium rounded-full` with a white dot → hover: the dot fills the button white and the label gains an arrow (`interactive-hover-button.tsx`) | The main CTA in a section (Book a call). On dark backgrounds use `inverted`: white with a dark dot |
| **Text link + arrow** | underlined link per §6.2 | Secondary actions |

- Corners: buttons are `rounded-full` (pill). **Everything else** (cards, images, inputs) is `rounded-none` or at most `rounded-sm`, except service cards, case study covers and images, the home about photo, the final CTA panel and the booking panel (`rounded-2xl`) and service tags (`rounded-full`).
- No outline/ghost buttons, no icon-only buttons except the mobile menu toggle. The booking panel is the exception (§6.9).
- At most **one** primary button per viewport.
- Minimum touch target 44×44px.

### 6.4 Cards (case study cards, service items)
- Case study card (`CaseStudyCards.astro`): no box. Full-color cover (`16/10`, hairline border, `rounded-2xl`) → uppercase `text-small` eyebrow ("CATEGORY · PROJECT") → `text-h5` outcome headline (the card's `h3`) → `text-body` subtitle (`summary`) → "Read case study →". The whole card is the link. From `lg` up the cards share rows (CSS subgrid), so eyebrows, headlines and subtitles line up across cards.
- Hover: the cover is a full-length screenshot of the project's landing page. It scrolls to the end and stops there, then returns quickly when the cursor leaves. "Read case study" underlines. **No shadows, no lift.** Touch screens show only the top of the page.
- Service cards (`ServicesOverview.astro`): `bg-white`, hairline border, `rounded-2xl`. Each has a line icon, number (`01`), service name, title, summary and outlined tags. A pale circle (`bg-primary/5`) sits in the top-right corner, cropped by the card, and grows slightly on hover. No link until the Services page exists.
- If a card needs a surface, use `bg-white` on a `bg-tertiary` section. Max one level of nesting.

### 6.5 Forms
- Labels always visible above inputs (`text-small font-medium text-primary`). **No placeholder-only labels.**
- Inputs: visible boxes with a border on all sides (`border border-primary/10 bg-white`, like the panel), `px-4 py-3 text-body`, `rounded-sm`. Focus: `border-primary` plus the focus ring per §10.
- Select uses the same style with a custom chevron (1.5px stroke).
- Textarea: 5 rows, `resize-y`.
- Errors: text below the field in `text-small text-primary` with a "⚠" prefix, `aria-invalid="true"`, `aria-describedby` linked.
- Success: replace the form with a calm confirmation message (h3 + one line + link home); don't use a toast.
- Submit = primary button, full-width on mobile.

### 6.6 Section heading pattern
Default heading block, used consistently:
```
[eyebrow: "01 — Services" text-small uppercase tracking]   (optional)
[h2: text-h2, text-balance]
[— supporting line: text-h6 font-normal, max-w-[50ch]]               (optional)
```

### 6.7 Footer
- Light (`bg-tertiary`) and links only, so the final CTA above it is the only dark block at the end of the page.
- The logo, nav, email and socials, and "© {year} Ivan Zrno": one row from `lg` up, stacked on phones. No closing line and no Book a call.
- Links look like the header's (`NavLink.astro`). The email and social links are in `site.ts`.

### 6.8 Final CTA
- `FinalCta.astro`: the last section before the footer, the same on every page that has it.
- A `bg-primary` panel with `rounded-2xl` corners and the normal edge padding around it. Everything inside is centered.
- The headline is an `h2` in `text-h1`: first line `text-secondary`, second line white. `text-secondary` on `#222` (about 3.8:1) is allowed for large text only.
- Two pale logo grains (`fill-white/5`), cropped by the panel's edges. From `md` up they stay clear of the text.
- The text rises in line by line (§8).

### 6.9 Booking panel
- `Booking.astro` on the contact page: `bg-white`, hairline border, `rounded-2xl`. The call length, Google Meet and time zone stay at the top while the steps change below.
- These exceptions apply inside the panel only:
  - Open days are round and filled with `bg-primary/10`. Other days are plain `text-secondary` numbers. A dot marks today.
  - Time slots are outlined pills. Days and times turn `bg-primary` with white text on hover.
  - Small lucide line icons, and icon-only buttons for back and previous/next month. Google Meet has its official icon (`google-meet.svg`) in its own colors.
- The form follows §6.5.

---

## 7. Imagery

### 7.1 Hero portrait
- Source: `src/assets/images/ivan-zrno-portrait.webp` (1760×2352, 3:4, already grayscale).
- Render with `astro:assets` `<Image>`: `widths={[480, 768, 1024, 1440]}`, `sizes` matched to the layout, `loading="eager"`, `fetchpriority="high"`.
- **Background blending:** the photo has a pure white (#FFF) background, but the page is #F8F8F8. Apply **`mix-blend-multiply`** to the image so the white blends into the page color and no visible box appears. (Alternatively, the hero section may use `bg-white`, but multiply is preferred.)
- Keep it grayscale; add `grayscale` as a safety net. **MUST NOT** add rounded corners, borders, shadows or frames.
- Alt text: "Portrait of Ivan Zrno".
- The only other photo of Ivan is the home about photo (§7.2).

### 7.2 Home about photo
- Source: `src/assets/images/ivan-zrno-working.png` (1254×1254, in color). Show it with `grayscale` and `rounded-2xl`.
- Use it in the home about section only. The About page has no photo.

### 7.3 Case study visuals
- **Full color.** Don't apply grayscale filters.
- Always via `<Image>` / `<Picture>` with explicit aspect ratios (no layout shift).
- Show them inside generous whitespace, optionally on a `bg-white` stage. No device-mockup clutter unless Ivan provides it.
- Until real visuals exist: a neutral placeholder block (`bg-white border border-primary/10`) with the aspect ratio set and a small caption "Visual coming soon". Mark it with `TODO(ivan)`.

### 7.4 Icons and illustration
- No stock illustrations, 3D renders, emoji or decorative icons, except one lucide line icon per service card, the booking panel's icons (§6.9), and the email, LinkedIn and GitHub icons beside those links (`ContactIcon.astro`).
- If an icon is unavoidable (chevron, menu, close, arrow): inline SVG, **1.5px stroke**, `currentColor`, 16–24px, `aria-hidden`.

---

## 8. Motion

Default level: **subtle**. Richer experiments are allowed in M8, but only behind a feature flag in `src/config/site.ts`.

| Pattern | Spec |
|---|---|
| Reveal on scroll | opacity 0 → 1, translateY 16px → 0, **600ms**, `var(--ease-out-soft)`, triggered once via IntersectionObserver. Add `data-reveal` to the element; the script is in `BaseLayout.astro` |
| Stagger | 60–100ms between siblings, max 5 items staggered |
| Hero load | headline lines reveal in sequence, then the portrait fades in (total ≤ 1.2s) |
| Hover (links) | 150–200ms |
| Hover (primary button) | 300ms |
| Case study cover hover | scrolls down at about 120px per second, back up in 1s or less. Always on, no flag |
| Case study section titles | `position: sticky` from `lg` up, 40px from the top. The page itself scrolls normally |
| Page transitions (experimental) | Astro View Transitions (`<ClientRouter />`), fade/slide only, behind a flag |

Rules:
- **MUST** respect `prefers-reduced-motion: reduce`: disable transforms and show content immediately. Use Tailwind's `motion-safe:` / `motion-reduce:` variants.
- Content must be visible without JS (initial hidden state is applied only when JS runs, e.g. via a `js` class on `<html>`).
- Animate only `opacity` and `transform`. No layout properties.
- **MUST NOT** use bounce/elastic easing, parallax or scroll-jacking in the default build. Custom cursors, marquees and similar extras only as flagged experiments.

---

## 9. Responsive rules

Breakpoints: Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`). Mobile-first: write base styles for mobile, then add `md:`/`lg:` overrides.

| Element | Mobile (< md) | Tablet (md) | Desktop (lg+) |
|---|---|---|---|
| Header nav | "Menu" overlay | Inline nav | Inline nav |
| Side rail | Hidden | Hidden | Visible |
| Hero | Stack: headline → sub-line → CTA → portrait (portrait full-width, bottom-anchored, max ~60svh) | Same stack, larger type | Two columns, portrait right |
| Grids | 1 column | 2 columns | 3 or 12-col layouts |
| Section padding | `py-24` | `py-32` | `py-40` |

- No horizontal overflow at 320px width.
- Touch targets ≥ 44px. Spacing between tappable items ≥ 8px.

---

## 10. Accessibility

- Semantic HTML first. Use `<button>` for actions and `<a>` for navigation, never a `div` with an onclick.
- One `<h1>` per page; headings never skip levels.
- **Focus ring:** `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary` on every interactive element (on dark backgrounds, `outline-white`). **MUST NOT** remove outlines without a replacement.
- A skip link ("Skip to content") is the first focusable element, visible on focus.
- External links (`target="_blank"`) include a visually hidden "(opens in new tab)".
- Decorative elements (side rail, arrows, lines) get `aria-hidden="true"`.
- Contrast per §2.2.

---

## 11. Copy and voice

- **Tone:** confident, direct, outcome-focused. Talk about what the client gets (more inquiries, less manual work, a launched product), not about technology.
- Short sentences. Active voice. Use "I" (Ivan is a solo freelancer); don't use "we".
- No buzzwords ("synergy", "cutting-edge", "pixel-perfect", "passionate").
- CTAs are verbs: "Book a call", "Read case study".
- Never invent facts, stats, clients or testimonials. Placeholder copy is labeled with `TODO(ivan)`.

---

## 12. Do / Don't

| ✅ Do | ❌ Don't |
|---|---|
| Use the 4 color tokens | Use Tailwind palette colors or arbitrary hex |
| Make hierarchy with size and weight | Make hierarchy with color |
| Use semi-bold (600) for all headings | Mix heading weights |
| Leave lots of whitespace | Pack sections tightly |
| Use hairline borders (`border-primary/10`) | Use drop shadows or heavy borders |
| Use pill radius on buttons, service tags and the booking panel's days and times only | Round inputs, or images other than case study covers and images and the home about photo |
| Use ↗ ↓ → arrows, one lucide icon per service card, the booking panel's icons and the contact icons | Use other icons from icon packs, or emoji |
| Show case study visuals in full color | Grayscale case study visuals |
| Keep photos of Ivan grayscale (the portrait also multiply-blended) | Show photos of Ivan beyond the hero portrait and home about photo |
| Use subtle, reduced-motion-safe animation | Use bounce, parallax or scroll-jacking by default |
| Use `text-secondary` only for large or decorative text | Use `text-secondary` for body or labels |

---

## 13. Pre-merge checklist (run before finishing any UI task)

- [ ] Only token colors and type sizes used (search the diff for `#`, `gray-`, `text-[`)
- [ ] Montserrat renders everywhere; no fallback font flashes longer than expected
- [ ] Layout checked at 375, 768, 1024 and 1440px, with no horizontal scroll
- [ ] Every interactive element is keyboard-reachable with a visible focus ring
- [ ] Images use `<Image>`/`<Picture>` with alt text and set dimensions
- [ ] Animations respect `prefers-reduced-motion`, and content is visible with JS disabled
- [ ] No `text-secondary` on small or important text
- [ ] Placeholders marked `TODO(ivan)`
- [ ] `astro check` and `astro build` pass
