# Project memory

## Product intent & audience

- Portfolio site (originally built months ago), recently reworked/redesigned per user's request.
- Owner is a woman presenting as a "virtual assistant" personal brand; site markets her services to prospective clients.
- Sections: Hero, Services, Work, Process, Intro, Stats, Contact, About, Testimonial, Footer.

## Brand personality & voice

- Cinematic, personal, warm-yet-premium; "feature menu" concept gives it a high-end studio feel.
- Voice mixes professional service copy with a serif accent line ("& virtual assistant") for personality.

## Visual design & UX direction

- Inspired by inspora.design "feature menu": dark translucent panel floating over cinematic imagery; hovering/tapping menu items cross-fades the background scene and lights up a glowing colored orb (cool blue = Home, ember orange = Work, gold = Services, mint = About), with a soft color wash across the panel.
- Palette: replaced old purple with ember orange (primary accent) + cool blue (secondary); gold and mint as tertiary highlights.
- Typography: serif accent used for expressive lines; mobile-tuned type scales.
- Components/patterns: glass-nav utility with tinted translucent background; Services as hoverable rows with tinted glow orbs; Work grid is bento-style with featured wide cards on larger screens; Process tabs each carry an accent color with glow following the active step; Contact has drifting orange/blue orbs behind CTA; Hero has subtle drifting ambient glows and keeps her cinematic portrait.
- Mobile: heavy responsiveness priority — stacked layouts, touch-friendly targets (menu uses tap instead of hover), tighter spacing, smaller type, About gains a "Work With Me" button on mobile; edge-fade polish on grids.
- User has not yet reviewed; colors, menu scenes, and orb intensity are adjustable if requested.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Rebuilt around the feature-menu concept as the site centerpiece; menu interaction doubles on mobile as tap-to-swap.
- Chose ember/blue palette to match the inspiration source rather than retaining prior purple branding.
- Light-touch polish (not full rewrite) for Process, Intro, Stats, About, Testimonial, Footer.

## Open questions & assumptions

- User hasn't confirmed the new palette, menu scenes, or orb intensity — may need toning down or recoloring.
- Whether bento Work grid ordering/featured items match her priorities.
- Exact content details (services list, testimonials, stats) assumed current; may need refresh alongside the redesign.