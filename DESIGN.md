# DESIGN.md — E-Canteen Unpam Viktor

## Design Read
Reading this as: Campus food-court PWA landing and pre-order storefront for Civitas Akademika Universitas Pamulang (Kampus 2 Viktor), in a warm editorial food-journal and architectural collage style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Three Dials
- **ENERGY 2 (Balanced):** Warm culinary storytelling paired with authentic UNPAM Kampus 2 Viktor photography. Expressive editorial serif headlines without loud SaaS gradients or gimmicks.
- **RHYTHM 3 (Varied & Asymmetric):** Sections alternate composition deliberately:
  1. Asymmetric hero with left editorial copy and right diagonal multi-layer collage.
  2. Asymmetric split band with angled UNPAM Viktor campus photo on the left and 3 hairline-divided value pillars on the right.
  3. Interactive tabbed & searchable menu showcase with a crisp cart drawer and live order-status tracker.
  4. High-contrast charcoal campus showcase featuring authentic UNPAM Viktor canteen & courtyard photography and the 3-stage pickup workflow.
  5. Split location guide (Gedung A, B, C & Area Kantin Kampus 2 Viktor) paired with a functional tenant/feedback form and a clean single-strip footer.
- **MOTION 2 (Subtle & Purposeful — "animasinya tipis-tipis"):**
  - Staggered initial hero reveal (`12px` rise, `420ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
  - IntersectionObserver scroll-reveal (`12px` fade-up, once per section) so sections settle into place without looping noise.
  - Micro-interactions on hover (`200ms` transitions, subtle `scale-[1.03]` photo zoom, crisp button lift, and subtle B&W-to-color transition on the hero canteen photo).
  - Full `@media (prefers-reduced-motion: reduce)` fallback disabling transforms and animations.

## Color Palette (WCAG AA Verified via contrast-check.py)
- **Canvas Cream:** `#F5F1EB` (warm paper editorial ground)
- **Elevated Surface:** `#FFFDF9` (menu cards, drawers, paper-tag sticker)
- **Soft Sand Border:** `#E2D9CE` (hairline dividers without heavy drop shadows)
- **Charcoal Ink:** `#1C1C1C` (primary typography & primary action buttons — `15.15:1` on cream)
- **Muted Stone Ink:** `#575049` (supporting body text — `7.05:1` on cream)
- **Deliberate Accent (Burnt Terracotta):**
  - `#C2561A` for large italic serif display accents (`4.02:1` PASS large text)
  - `#A84712` for normal-size accent labels on `#F5F1EB` (`5.22:1` PASS normal text)
  - `#A24310` for normal-size accent labels on `#FFFFFF` (`6.27:1` PASS normal text)
  - `#B85016` with `#FFFFFF` ink for primary accent pills/stamps (`5.00:1` PASS normal text)
- **Brand Theme Choice (R-21):** Warm cream paper palette is fixed intentionally to preserve the culinary & campus editorial identity from the approved visual direction.

## Typography (R-06)
- **Display Font:** `Playfair Display` (400, 600, 700, italic) — gives warm culinary editorial character and matches the visual direction's italic accent phrases.
- **Body & UI Font:** `Plus Jakarta Sans` (400, 500, 600, 700) — high Indonesian readability and crisp tabular numerals for Rupiah pricing and queue codes.

## Decision Reasons (R-31)
- **Diagonal terracotta & charcoal framing:** Echoes the uploaded brand concept while visually anchoring real UNPAM Kampus 2 Viktor photography so the campus feels instantly recognizable.
- **Hairline dividers instead of heavy card shadows:** Keeps the warm paper surface flat and tactile while reserving elevation only for the interactive cart drawer and active food cards.
- **No fabricated stats or testimonials:** Displays real operating hours (`06.00 - 20.00 WIB`), real campus address (`Jl. Raya Puspitek No. 46, Buaran, Pamulang`), and honest `[Contoh Katalog]` markers where sample menu pricing is shown for pre-order simulation.
