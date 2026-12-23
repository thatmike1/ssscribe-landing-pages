---
name: ssscribe
description: chunky-illustrated editorial landing pages for voice note transcription bots
colors:
  frosty-blue-wash: "#eef4ff"
  deep-midnight-ink: "#0a1840"
  messenger-blue: "#3b82f6"
  yolk-yellow: "#ffdc5e"
  messenger-blue-strong: "#2563eb"
  dusty-slate: "#55679b"
  clean-white: "#ffffff"
typography:
  display:
    fontFamily: "Momo Trust Display, Bricolage Grotesque, sans-serif"
    fontSize: "clamp(3rem, 8vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Momo Trust Display, Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Momo Trust Display, Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.25rem, 3vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Space Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  pill: "999px"
  card: "24px"
  frame: "26px"
  bubble: "18px"
spacing:
  pad-x: "clamp(20px, 5vw, 48px)"
  pad-y-sm: "clamp(28px, 5vw, 40px)"
  pad-y-md: "clamp(40px, 7vw, 56px)"
  pad-y-lg: "clamp(56px, 10vw, 88px)"
components:
  button-primary:
    backgroundColor: "{colors.messenger-blue-strong}"
    textColor: "{colors.clean-white}"
    rounded: "{rounded.pill}"
    padding: "14px 32px"
  button-primary-hover:
    backgroundColor: "{colors.deep-midnight-ink}"
    textColor: "{colors.clean-white}"
    rounded: "{rounded.pill}"
    padding: "14px 32px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.deep-midnight-ink}"
    rounded: "{rounded.pill}"
    padding: "14px 32px"
  chip-language:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.deep-midnight-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 16px"
  card-pricing:
    backgroundColor: "{colors.clean-white}"
    textColor: "{colors.deep-midnight-ink}"
    rounded: "{rounded.card}"
    padding: "40px 32px"
---

# messscribe today

Use the snake’s colours across the whole page. Yellow opens and closes the
story. Blue carries the chat demo, ink backs the three steps, pink holds
the languages and pale blue frames the pricing receipt. Separate surfaces
with colour and space. Leave the snake free of a frame in the hero.

Round voice bars join each section to the next. Keep text clear of the bars
at full height. With reduced motion, show the finished layout immediately.
Follow `src/index.css` for current tokens and `src/components/landing/wave-edge.tsx`
for interaction.

# original design brief (archived)

The front matter, DESIGN.json and the sections below describe the previous
version. Its ink borders, shadows and layout rules are historical.

## 1. Overview

**Creative North Star: "The Hissing Zine"**

a self-published zine with a snake on the masthead. the design is loud in form
but quiet in voice: oversized headlines in tight tracking, hard ink borders,
offset shadows that feel stamped onto the page, and a lowercase tone that never
raises its voice. the snake mascot enters the scene like an editorial
character, not clip art.

the system rejects three aesthetics by name. **sleek saas**: no soft shadows,
no system-font stacks, no polished corporate smoothness. **raw brutalism**: the
hard edges are neo-brutalist, not anti-design. warmth and playfulness matter.
**glossy gradients**: no blurs, no glass, no frosted surfaces. everything is
flat color, hard-edged, and intentional.

the visual identity lives in css variables (`--accent`, `--ink`, `--bg`) so
themed siblings (messscribe, whatsscribe, instascribe) are a class swap, not a
fork. messscribe is the current theme; the system is designed for more.

**Key Characteristics:**
- oversized display type with tight tracking and low line-height
- 1.5-2px ink borders on everything interactive
- hard offset shadows (no blur, no spread) as structural decoration
- pill shapes for all small interactive elements
- monospace labels as editorial eyebrows
- light tinted background, never pure white page

## 2. Colors

a muted blue-white ground with dark navy ink and two deliberate accents. the
palette is restrained in count but committed in usage: messenger-blue carries
cta weight, yolk-yellow punctuates moments.

### Primary
- **Messenger Blue** (#3b82f6): the accent that earns its role. the `sss` in the wordmark, storyboard step numbers, eyebrow text on the dark
  band. never used as a background fill for large surfaces.

- **Messenger Blue, strong** (#2563eb, `--accent-strong`): solid fills that
  carry white text, so the cta buttons. plain messenger blue only reaches
  3.68:1 under white.

### Secondary
- **Yolk Yellow** (#ffdc5e): warmth and punctuation. badge backgrounds, hover
  highlights, occasional structural accents. used sparingly so it stays
  special.

### Neutral
- **Frosty Blue Wash** (#eef4ff): the page ground. tinted toward the brand hue,
  never pure white. this is what makes the cards pop without needing shadows
  for separation.
- **Deep Midnight Ink** (#0a1840): text, borders, and the dark storyboard band.
  doubles as `--ink` and `--fg`. the darkest value in the system.
- **Dusty Slate** (#55679b): muted secondary text, timestamps, supporting copy.
  blue-shifted to stay in the same family as the ink.
- **Clean White** (#ffffff): card surfaces and pill fills. always bordered with
  ink; never floating.

### Named Rules
**The Ink Border Rule.** every white surface touching the page ground gets a
1.5-2px `var(--ink)` border. white cards, pills, buttons, inputs. no
exceptions. without the border, white on frosty-blue is too subtle.

### Theming
the whatsscribe variant swaps three values: `--bg` to `#e9f5ec` (minty wash),
`--accent` to `#25d366` (whatsapp green), `--ink` to `#0a2a1a` (forest ink).
the system, shadows, borders, and all component logic stay identical.

## 3. Typography

**Display Font:** Momo Trust Display (with Bricolage Grotesque fallback)
**UI Font:** Bricolage Grotesque (`--font-ui`, set on the page shell: copy, buttons, nav, chips)
**Body Font:** Inter (with system-ui fallback)
**Label Font:** Space Mono (monospace)

**Character:** Momo Trust Display is wide, round and heavy even at its one
weight. with tight tracking it gives the wordmark and the stretched-out "sss"
their personality. Bricolage Grotesque carries the interface copy, Space Mono
the editorial eyebrows and Inter the readable body, so the stack moves between
bold personality and clean information delivery.

Momo ships a single weight, 400. everything set in it goes through
`displayFace` in `src/components/landing/styles.ts`, which pins the weight so
the browser never synthesises a faux bold.

### Hierarchy
- **Display** (400, clamp(3rem, 8vw, 6rem), line-height 0.9, -0.045em):
  hero headline only. one per page. the scale IS the design at this level.
- **Headline** (400, clamp(2rem, 5vw, 3.5rem), line-height 0.95, -0.035em):
  section headings. "try it in your language.", "47 languagesss.", "okay,
  sssold?"
- **Title** (400, clamp(1.25rem, 3vw, 1.75rem), line-height 1, -0.02em):
  card headers, pricing tier names, storyboard step headings.
- **Body** (400, 1.0625rem, line-height 1.55): running text, descriptions,
  feature explanations. max 65-75ch line length.
- **Label** (Space Mono 400, 0.75rem, line-height 1.3, 0.06em tracking,
  uppercase): eyebrow text above sections, version stamps, chip labels,
  monospace metadata. the editorial voice of the zine.

### Named Rules
**The Wide Screen Rule.** past ~1900px the hero, headlines and mascot keep
growing with the viewport, and the content band goes up to 1760px, so a big
monitor gets a bigger page instead of wider margins.

**The Lowercase Rule.** all display and headline text is lowercase. no
title case, no sentence case, no all-caps display. the brand whispers; the
type size does the shouting.

**The Tight Tracking Rule.** display and headline text use negative letter
spacing (-0.035em to -0.05em). this creates the chunky, compressed feel.
labels go the opposite direction with positive tracking (0.06em) for contrast.

## 4. Elevation

the system is flat by default. shadows are structural decoration, not depth
cues. they simulate print misregistration: a hard offset with no blur, as if a
block was stamped slightly off-register onto the page. elements don't float
above the surface; they're pressed into it with a visible offset.

### Shadow Vocabulary
- **Accent Stamp** (`4px 4px 0 var(--accent)`): hero cta button only. the
  accent-colored offset draws the eye to the single most important action.
- **Ink Stamp** (`6px 6px 0 var(--ink)`): pricing cards, chat preview frame,
  final cta card. structural weight for key content containers.

### Named Rules
**The No-Blur Rule.** shadows never have blur or spread. `box-shadow` values
are always `Xpx Ypx 0 color`. if you're about to type `rgba(0,0,0,0.1)` or
a non-zero blur radius, stop. that's the ai default, not this brand.

**The Two-Shadow Rule.** only two shadow values exist in the system: accent
stamp and ink stamp. don't invent new ones. if an element needs visual weight,
use a border, not a third shadow variant.

## 5. Components

### Buttons
bold, confident, pill-shaped. they fill their space without apology.

- **Shape:** full pill (999px radius), 1.5px ink border on all variants
- **Primary:** strong messenger-blue background, white text, 14px 32px padding,
  accent stamp shadow (4px 4px 0). font-ui at ~1rem, weight 700.
- **Hover:** background shifts to deep-midnight-ink and a stamped button leans
  2px into its shadow.
- **Press:** a stamped button lands flush on its shadow (4px, shadow gone). the
  shadow shrinks by as much as the button moves, so the stamp stays put.
- **Ghost:** transparent background, ink text, ink border. same padding and
  shape. no shadow at rest.
- **Ghost Hover:** frosty-blue-wash background fill.

### Chips / Pills
the zine's stickers. language pills, feature tags, the "live preview" badge.

- **Style:** clean-white background, ink text, 1.5px ink border, full pill
  radius. padding 6px 16px. body-weight text with flag emoji where applicable.
- **State:** pills are display-only labels and never move. the flag chips in the
  live preview are the exception, because they are buttons: selected is ink with
  white text, hover lifts, press pushes back down.
- **Badge variant:** messenger-blue background, white text, used for the hero
  "live preview" eyebrow.

### Cards
the chat preview frame and the storyboard mockups. substantial, bordered,
grounded.

- **Corner Style:** generously rounded (24px radius)
- **Background:** clean-white
- **Border:** 2px solid var(--ink). always present.
- **Shadow:** ink stamp (6px 6px 0 var(--ink)) on key cards. not every card
  gets a shadow; borders alone provide baseline separation.
- **Internal Padding:** generous. components inside cards fill the space
  rather than leaving emptiness.

### Receipt (signature)
pricing is not a card grid — it's a single printed receipt, tilted and
stamped onto the page, with editorial commentary set beside it.

- **Paper:** warm off-white (#fffdf7) against the page ground, 1.5px ink
  border, everything set in Space Mono. it should read as a thing that came
  out of a till, not a plan comparison.
- **Torn edge:** a `clip-path` polygon cuts the bottom edge into a saw-tooth.
  the outline is an ink sheet with the paper laid 2px inside it, both cut by the
  same polygon, since a border can't follow a clip. because clipping would eat a `box-shadow`, the ink stamp is applied
  as `drop-shadow(7px 7px 0 var(--ink))` on a wrapper, so the hard offset
  follows the tear.
- **Tilt:** ~1.4deg rotation on the same wrapper. stamped onto the page, not
  aligned to it.
- **Motion:** it feeds out of the till once, in steps, when it scrolls in.
- **Rows:** label left, value right, separated by dashed hairlines. free tier
  and paid tier are two blocks on one slip; the total line is the only place
  accent color appears.
- **Commentary:** display-weight headings plus body copy in the adjacent
  column, arguing the prices rather than tabulating them.

### Navigation
sticky, minimal, functional.

- **Style:** opaque page-ground background — no blur, no transparency (see
  the blur rule in Don'ts). wordmark + text links + cta button.
- **Typography:** body weight for links, display font.
- **Mobile:** links hidden below 768px, cta button always visible.

### Storyboard blocks (signature)
the how-it-works section inverts: ink background, page-ground text, three
numbered blocks reading forward / wait / read.

- **Numbering:** two-digit mono index in accent, set on the baseline of a
  display-weight step title.
- **Mockup panel:** a translucent white wash (6% over the ink ground) with a
  12px radius, holding a miniature of the actual chat moment — a voice-note
  bubble, a typing indicator with the language-detection line, a transcript
  plus tl;dr pair. no device chrome; the panel is the stage.
- **Type:** mockup text is 13px with 11px labels at every width. nothing goes
  under 11px.
- **Alignment:** three-up from 900px, where title, panel and caption share rows
  across the blocks (subgrid): equal panels, captions on one line.
- **Caption:** a line of muted body copy under each panel.

### Wordmark (signature)
the `messscribe` / `whatsscribe` text with the `sss` substring painted in
the accent color. this is the brand mark. rendered in Momo Trust Display at
its one weight, 400.

## 6. Do's and Don'ts

### Do:
- **Do** use 1.5-2px `var(--ink)` borders on every interactive element and
  every white surface on the page ground.
- **Do** use hard offset shadows (`Xpx Ypx 0 color`) exclusively. only the
  two defined values: accent stamp and ink stamp.
- **Do** keep all display and headline text lowercase. the type size carries
  the emphasis; case does not.
- **Do** use Space Mono for editorial eyebrows, version stamps, and metadata
  labels. it's the zine's annotation voice.
- **Do** give the snake mascot deliberate, earned appearances: hero, storyboard
  peek, final cta. each one should feel like a character entrance.
- **Do** use css variables for all theme-dependent values so sibling themes
  are a class swap.
- **Do** fill component interiors generously. the bold/confident component
  philosophy means elements take up space, not float in emptiness.

### Don't:
- **Don't** use soft drop-shadows (`box-shadow: 0 4px 12px rgba(0,0,0,0.1)`).
  that's sleek saas, not this brand.
- **Don't** use blur, frosted glass, glassmorphism, or gradient backgrounds.
  this is explicitly rejected as an anti-reference.
- **Don't** use pure `#000` black or pure `#fff` white as page backgrounds.
  the frosty-blue-wash and deep-midnight-ink are the system extremes.
- **Don't** scatter the snake mascot across sections as decoration. it earns
  each appearance.
- **Don't** use title case or sentence case in headlines. lowercase, always.
- **Don't** use Inter for headlines or display text. Momo Trust Display is
  the lead; Inter is the body workhorse.
- **Don't** ask Momo Trust Display for a weight above 400. it has none, and
  the browser fakes one.
- **Don't** use border-left or border-right greater than 1px as a colored
  accent stripe on cards, list items, or callouts.
- **Don't** use gradient text (`background-clip: text` with gradient
  background).
- **Don't** create identical card grids (same-sized cards with icon + heading +
  text repeated). vary the layout rhythm.
