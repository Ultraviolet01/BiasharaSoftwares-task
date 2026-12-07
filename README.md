# Biashara Softwares: hero and pricing sections

My submission for the Biashara Softwares Frontend Developer Intern task: the hero section and the
pricing section of the Biashara Softwares website, built from the designs at 390 px, 768 px and
1280 px.

**Live site:** _add link after deploying_

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (design tokens in `src/index.css`)

## Run it locally

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build
npm run lint     # oxlint
```

## Project structure

```
src/
  App.tsx                 page layout: header, hero, pricing
  index.css               Tailwind import, colour/radius/font tokens, focus style
  data/
    navigation.ts         nav links
    pricing.ts            plan types, plan data and the KES formatter
  components/
    Header.tsx            logo, desktop nav and the mobile menu
    Hero.tsx              hero copy, buttons and highlights
    HeroVisual.tsx        mascots, circle and the floating activity cards
    Pricing.tsx           section heading, billing toggle and the cards grid
    BillingToggle.tsx     One-off / Monthly switch with a sliding thumb
    PricingCard.tsx       one card, rendered for every plan in the data
    MenuToggleIcon.tsx    hamburger lines that morph into an X
    Reveal.tsx            fades content up when it scrolls into view
    buttonStyles.ts       shared primary/outline button classes
    CheckItem.tsx         list item with the round tick
    Container.tsx         page width and horizontal padding
    Icons.tsx             inline SVG icons
  hooks/
    useInView.ts          IntersectionObserver hook used by Reveal
```

## How the requirements are met

- **Data-driven cards:** `pricingPlans` in `src/data/pricing.ts` is mapped to `PricingCard`.
  A plan's price is a typed union: either fixed one-off and monthly prices, or a "quote" plan
  such as Custom. The featured style comes from the plan's `badge`, not from its position.
- **Toggle:** `Pricing` holds the billing cycle in state. On Monthly the main price becomes the
  monthly price and the small line shows the one-off price instead.
- **Mobile menu:** below 1024 px a real `<button>` with `aria-expanded` and `aria-controls`
  opens the menu. It closes again with the button, with Escape (focus returns to the button),
  when a link is chosen, or when the window grows to desktop width.
- **Responsive:** one column on mobile, two on tablet with the Custom card spanning both columns
  as in the design, three on desktop. Checked for horizontal overflow at every 10 px from
  320 px to 1600 px.
- **Accessibility:** landmarks (`header`, `nav`, `main`, `section` with headings),
  one `h1`, alt text on the logo and mascots, `aria-pressed` on the toggle buttons,
  a visible purple focus ring on every focusable element. The floating "Site launched" and
  "New order" cards are hidden from screen readers because they are decoration, not real data.

## Motion and interaction

- **Toggle:** a navy thumb slides between One-off and Monthly, and the prices fade in when
  they change.
- **Buttons:** every button and button-styled link shares one set of styles: it lifts and
  gains a soft shadow on hover, presses in when clicked, and shows the focus ring from the
  keyboard. The "Start your project" arrow nudges right on hover.
- **Navigation:** desktop links get an underline that grows on hover. The mobile menu fades
  and slides open, and the menu icon morphs into an X.
- **Hero:** the text fades up in a short stagger on load; the mascots and the activity cards
  float gently.
- **Pricing:** the heading and cards fade up as they scroll into view; cards lift on hover.
- **Reduced motion:** with "reduce motion" turned on in the operating system, animations
  and transitions are switched off and scrolling is instant.

The design has no tabs, so there are none to animate; the One-off / Monthly switch is the
only tab-like control.

## Decisions

- Desktop layout starts at 1024 px, so small laptops get the two-column hero rather than a
  stretched tablet layout.
- The orange in the "Smart Tech For Business" chip is a darker shade of the accent
  (`#C2540A`), because `#FF7A1F` text on a light background does not meet WCAG AA contrast.
- "M-PESA" never breaks across lines.
- The header is sticky so the "Get a quote" button stays in reach.
- Nav links other than Home and Pricing point to `#`, since those sections are out of scope.
