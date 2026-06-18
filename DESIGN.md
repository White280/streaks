---
name: Streaks
description: A calm, dark, on-device habit tracker built for the quick daily check-in.
colors:
  bg: "#0F1115"
  surface: "#161A22"
  surface-raised: "#1B2030"
  line: "#23293A"
  hairline: "rgba(255,255,255,0.08)"
  ink: "#F2F3F5"
  muted: "#8A8F98"
  teal: "#5DCAA5"
  teal-deep: "#04342C"
  amber: "#EF9F27"
  danger: "#E24B4A"
  heat-1: "#0F6E56"
  heat-2: "#1D9E75"
  heat-3: "#5DCAA5"
  scrim: "rgba(0,0,0,0.5)"
  on-danger: "#FFFFFF"
typography:
  display:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.3px"
  title:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "normal"
  body:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
  label:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "normal"
  micro:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
rounded:
  cell: "3px"
  chip: "9px"
  btn: "10px"
  sm: "12px"
  md: "14px"
  sheet: "22px"
  pill: "99px"
spacing:
  page: "16px"
  card: "14px"
  gap-sm: "8px"
  gap-md: "12px"
components:
  habit-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "14px"
  check-done:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.teal-deep}"
    rounded: "{rounded.pill}"
    size: "28px"
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.teal-deep}"
    rounded: "{rounded.btn}"
    padding: "11px 18px"
  button-ghost:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.btn}"
    padding: "11px 16px"
  stat-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "14px 10px"
  text-input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.btn}"
    padding: "12px"
---

# Design System: Streaks

## 1. Overview

**Creative North Star: "Nightstand Focus"**

Streaks is the app you reach for in the dark — first thing in the morning, last
thing at night — to mark the day's habits and glance at your momentum. The whole
system is tuned for that low-light, one-handed, half-awake moment. The canvas is a
near-black charcoal (`#0F1115`), surfaces lift only one quiet step out of it, and
the single living color is a soft teal that means "done." Nothing glows, pulses,
or competes for attention. The interface is at rest until you touch it, and the
only thing that ever shouts is the genuine state of your day.

This is a **product** surface: design serves the task, never the other way around.
Density is low and deliberate — big tap targets, generous breathing room, one clear
action per row. Motivation comes from an honest reflection of effort (a streak that
actually means something, a heatmap that fills only when you show up), not from
reward theater. The amber flame is a quiet tally, not a trophy.

It explicitly rejects two things. First, **childish gamification** — no confetti
storms, mascots, loud badges, or points-grinding; rewards stay tasteful and
proportionate. Second, **trendy gimmicks** — no glassmorphism, neon gradients, or
animation that ages badly. When in doubt, the system chooses the timeless,
legible, restrained option.

**Key Characteristics:**
- Near-black charcoal base; surfaces lift one step, never float.
- One living accent (teal = done) used sparingly; amber as a quiet secondary tally.
- Flat by default — depth comes from tonal layering, not shadows.
- System font only; weights 400/500/600 carry the entire hierarchy.
- Calm motion: short, eased state changes; no choreography.
- Built for low light and one-handed reach.

## 2. Colors

A near-monochrome charcoal field with a single teal accent and a restrained amber
tally — warmth rationed, never sprayed.

### Primary
- **Resting Teal** (`#5DCAA5`): The one living color. Marks completion (the filled
  check), the progress fill, primary-button surfaces, and active navigation. It is
  the brightest thing on screen and earns that role by appearing only where
  something is genuinely done or actionable.

### Secondary
- **Tally Amber** (`#EF9F27`): The streak flame and its count. A warm, quiet
  secondary used exclusively for streak indicators — a number, not a celebration.
- **Deep Teal Ink** (`#04342C`): Text and glyphs placed *on* the teal accent
  (the checkmark inside a done circle, primary-button label). Never used as a
  surface.

### Neutral
- **Nightstand Black** (`#0F1115`): The page canvas. Near-black with a faint cool
  cast so it reads as "off" rather than pure OLED black.
- **Lifted Surface** (`#161A22`): Cards, sheets, the progress and stat containers.
  One quiet step above the canvas — the primary way depth is expressed.
- **Raised Control** (`#1B2030`): Secondary buttons, the header icon button, the
  active-but-neutral chip. One step above a surface.
- **Hairline fill** (`#23293A`): The empty heatmap cell and the progress track —
  the solid dim used as a *fill* (and the source of the heat ramp's base step).
- **Hairline border** (`rgba(255,255,255,0.08)`): Dividers and form-control borders
  — the tab-bar top edge, text input, and picker tiles. A translucent white that
  separates dark surfaces more subtly than a solid line.
- **Ink** (`#F2F3F5`): Primary text. Near-white, never pure `#FFF`, to stay easy
  on dark-adapted eyes.
- **Muted Ink** (`#8A8F98`): Secondary labels, dates, hints, completed-task text.

### Tertiary
- **Heat Ramp** (`#0F6E56` → `#1D9E75` → `#5DCAA5`): The three-step teal intensity
  used only in the consistency heatmap, over the `#23293A` empty cell. Darkest =
  early/partial, brightest = the resting teal at full strength.
- **Danger** (`#E24B4A`): Destructive actions only (delete a habit). Never
  decorative, never a status color elsewhere.
- **Scrim** (`rgba(0,0,0,0.5)`): The backdrop behind the editor and confirm
  sheets — dims the app to isolate the foreground (≈50% black, per the
  modal-dismissal convention).
- **On-Danger** (`#FFFFFF`): Text on the filled danger button (the confirm
  "Delete"). The single place pure white is used, for maximum contrast on red.

### Named Rules
**The One Light Rule.** Teal is the only color that may read as "bright" on a
screen. If a second element is competing with teal for the eye, it is wrong —
mute it. The accent's scarcity is what makes "done" feel like something.

**The No Pure Black, No Pure White Rule.** The canvas is `#0F1115`, not `#000`;
text is `#F2F3F5`, not `#FFF`. The faint softening on both ends is deliberate and
load-bearing for low-light comfort. Never substitute the pure values.

## 3. Typography

**Display Font:** Inter Variable (with `-apple-system, BlinkMacSystemFont, "Segoe
UI", Roboto, sans-serif` fallback)
**Body Font:** Same — Inter throughout, all weights via the variable axis.
**Label/Mono Font:** None distinct — one family, differentiated by weight and size.

**Character:** Inter is a neutral, screen-tuned grotesque that sharpens numeric and
label precision (streak counts, X/N, dates) over the OS default while staying quiet.
Self-hosted (latin variable woff2 at `fonts/inter-variable.woff2`, `font-display:
swap`) so it loads fast and works offline — no third-party font CDN. Personality
still comes from spacing and restraint, not flourish. (Inter is a common choice;
that's an accepted trade for its legibility and precision here.)

### Hierarchy
- **Display** (600, 26px, line-height 1.1, letter-spacing -0.3px): The screen
  title ("Today", "Habits", "Stats"). One per screen, top-left.
- **Title** (600, 22px, line-height 1.2): Stat-card values and other prominent
  numbers — the figures you're meant to read at a glance.
- **Body** (400, 15px): Habit names and primary interactive text. The default
  voice of the app.
- **Label** (400, 13px): Dates, schedule subtitles, progress copy, muted hints,
  streak counts.
- **Micro** (500, 11px): Tab-bar labels and stat-card captions. The only place
  weight 500 is paired with the smallest size, for legibility at scale.

### Named Rules
**The Two-and-a-Half Weights Rule.** The entire hierarchy is carried by 400, 500,
and a 600 reserved for titles and screen headers. No 700, no italics, no all-caps.
Hierarchy comes from size and color, not from heavy or shouty type.

## 4. Elevation

Flat by default. Streaks conveys depth almost entirely through **tonal layering** —
each step away from the canvas is a slightly lighter charcoal (`#0F1115` canvas →
`#161A22` surface → `#1B2030` raised control), never a shadow. There are no
`box-shadow` tokens in the resting system. The single exception is functional: a
focus ring on inputs and the active scale-down on press. The tab bar uses a
`backdrop-filter: blur(12px)` over a translucent panel so content scrolls softly
beneath it — depth as atmosphere, not as a drop shadow.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. The only permitted depth
cues are tonal lift (a lighter charcoal) and motion (press-scale, the sheet slide).
If you reach for a `box-shadow` to separate two elements, raise the tonal step
instead. A glowing or heavily-shadowed card means the layering failed.

## 5. Components

### Buttons
- **Shape:** Softly rounded (10px / `{rounded.btn}`). Circular (50%) for the
  icon-only header buttons.
- **Primary:** Teal surface (`#5DCAA5`) with deep-teal-ink label (`#04342C`),
  padding 11px 18px, weight 600. The only filled, colored button.
- **Ghost / Secondary:** Raised-control surface (`#1B2030`) with ink text — for
  "Cancel" and neutral actions.
- **Link:** Bare teal text, no background — for low-stakes inline actions ("Every
  day").
- **Destructive:** Bare danger-red text (`#E24B4A`), no fill — delete only.
- **Hover / Focus / Active:** No hover state (touch-first). Press feedback is a
  `transform: scale(0.97)` — tactile, immediate, silent.

### Cards / Containers
- **Corner Style:** 12px (`{rounded.sm}`) for habit and stat cards; 14px
  (`{rounded.md}`) for the progress and heatmap blocks.
- **Background:** Lifted Surface (`#161A22`) on the canvas.
- **Shadow Strategy:** None. Separation is tonal (see Elevation).
- **Border:** None at rest. The tab bar carries a single `0.5px` hairline top edge.
- **Internal Padding:** 14px (`{spacing.card}`).

### Inputs / Fields
- **Style:** Canvas-colored fill (`#0F1115`) inside a lifted sheet, 1px translucent
  hairline border (`rgba(255,255,255,0.08)`), 10px radius, 16px text (large enough
  to never trigger mobile-zoom).
- **Focus:** Border shifts to teal (`#5DCAA5`); no glow, no ring bloom.
- **Icon picker / Weekday picker:** Bordered tiles on the canvas (10px and the
  smaller 9px `chip` radius respectively); selected state fills teal with deep-teal
  text (weekdays) or tints teal with a teal border (icons). Selection is shown by
  fill *and* contrast, never color alone.

### Navigation
- **Style:** Fixed bottom tab bar, three items (Today / Habits / Stats), icon over
  an 11px label. Translucent panel with `backdrop-filter: blur(12px)` and a `0.5px`
  hairline top.
- **States:** Default muted (`#8A8F98`); active item turns teal (icon + label
  together). No underline, no pill, no background highlight.
- **Mobile treatment:** Respects `env(safe-area-inset-bottom)`; primary actions
  sit within one-handed thumb reach.

### Signature Component — The Habit Row
The core object. A single tap-target row: a 28px completion circle (hairline ring
when open; teal fill with a deep-teal check when done, entering with a brief
`pop`), an optional muted habit glyph, the habit name (struck through and muted
when done), and a right-aligned amber flame + streak count. One row = one decision,
one tap. The whole card scales to `0.985` on press. This row is the app.

### Signature Component — The Consistency Heatmap
A GitHub-style grid of ~18 week-columns × 7 day-rows. Empty/scheduled-but-undone
cells are hairline-fill (`#23293A`, the smallest 3px `cell` radius); completed days
fill with the teal heat ramp.
Unscheduled days (e.g. weekends for a weekday habit) stay empty by design, so the
grid honestly reflects each habit's own schedule. Reflection, not decoration.

## 6. Do's and Don'ts

### Do:
- **Do** keep teal (`#5DCAA5`) as the only bright color on any screen — completion,
  progress, primary action, active nav. Its rarity is the point (The One Light Rule).
- **Do** express depth by stepping the charcoal tone (`#0F1115` → `#161A22` →
  `#1B2030`), not with shadows (The Flat-By-Default Rule).
- **Do** keep the canvas `#0F1115` and text `#F2F3F5` — never pure black or pure
  white (The No Pure Black, No Pure White Rule).
- **Do** verify muted text (`#8A8F98`) and completed-task text clear WCAG AA
  (≥4.5:1) against their actual surface before shipping; bump toward ink if close.
- **Do** keep every tap target ≥44px and within one-handed reach.
- **Do** show state with shape *and* color together (a check inside the done
  circle, fill on a selected tile) so it survives color-blindness and glare.
- **Do** keep motion short and eased (`cubic-bezier(0.4, 0, 0.2, 1)`, ~120–350ms):
  press-scale, the progress fill, the sheet slide, the check pop. Nothing more.

### Don't:
- **Don't** add **childish gamification** — no confetti, mascots, loud badges, or
  points-grinding. The amber flame is a tally, not a trophy.
- **Don't** add **trendy gimmicks** — no glassmorphism beyond the single functional
  nav blur, no neon gradients, no animation that will look dated in two years.
- **Don't** introduce a second saturated color to compete with teal; mute anything
  that fights it for the eye.
- **Don't** reach for `box-shadow` to separate elements — raise the tonal step.
- **Don't** use light-gray body text "for elegance" on the dark canvas; that
  low-contrast look is the single biggest reason dark UIs become unreadable.
- **Don't** use weight 700, italics, or all-caps; size and color carry hierarchy.
- **Don't** rely on color alone to signal done/selected/streak state.
