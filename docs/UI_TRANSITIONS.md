# Grublin Reusable High-Craft UI Transitions Reference

All 20 requested micro-interactions are built in `src/styles/transitions.css` and `src/components/Transitions.tsx`. Every transition is GPU-composited (`transform`, `opacity`, `grid-template-rows`) and respects `prefers-reduced-motion: reduce`.

| # | Transition | Component / Class | Where Used in Grublin |
|---|---|---|---|
| 1 | 3D tilt | `<TiltCard />` / `.tilt-card` | Hero jar stage, product cards, label preview, story flat-lay |
| 2 | Number pop in | `<NumberPop />` / `.num-pop` | Cart badge, wishlist badge, quantities, prices, admin KPIs |
| 3 | Text state swaps | `<TextStateSwap />` / `.state-swap` | `"Add to Bag"` ↔ `"Added!"`, `"Copy ID"` ↔ `"Copied!"` |
| 4 | Confetti burst | `<ConfettiBurst />` | Free-shipping unlock & verified order confirmation |
| 5 | GUI plus reveal | `<PlusReveal />` | Jar anatomy accordion, product details, FAQ items |
| 6 | Icon swap | `<IconSwap />` | Menu↔Close, Plus↔Check, Copy↔Check, Eye↔EyeOff |
| 7 | Success check | `<SuccessCheck />` | OTP verified, order confirmed, contact form submitted |
| 8 | Avatar group hover | `<AvatarGroupHover />` | Hero flavour badge group (no fake customer avatars) |
| 9 | Card stack hover | `<CardStackHover />` | Home jar showcase fanning Apple, Mango & Duo cards |
| 10 | Error state shake | `.is-shaking` | Wrong coupon, wrong OTP, missing consent, invalid login |
| 11 | Input clear with dissolve | `<DissolveInput />` | Shop search, jar label input, coupon, order tracking, admin search |
| 12 | Skeleton loader & reveal | `.skeleton` + `.reveal-content` | Shop category/sort switching, order tracking lookup |
| 13 | Text reveal | `<TextReveal />` | Hero headline & section headings via IntersectionObserver |
| 14 | Shimmer text | `.shimmer-text` | Hero headline accent (`serious crunch.`) |
| 15 | Organic shimmer | `.organic-shimmer` | Flowing warm multi-hue hero backdrop |
| 16 | Dropdown menu morph | `<MorphDropdown />` | Shop sort menu |
| 17 | Toast open close | `<ToastRegion />` / `.toast-card` | Action feedback with progress drain & close button |
| 18 | Like button | `<LikeButton />` | Wishlist heart pop + ring burst on every product card & PDP |
| 19 | Learn more hover | `.learn-more-link` | Animated underline + arrow pill on secondary navigation links |
| 20 | Checkbox check | `<CustomCheckbox />` | Legal consent checkboxes, cookie prefs, packing checklist |

To reuse in your next React project: copy `src/styles/transitions.css`, `src/styles/tokens.css`, and `src/components/Transitions.tsx`, and swap the color tokens!
