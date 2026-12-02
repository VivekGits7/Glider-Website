---
name: Glider Website
description: Voice shown the way a speech lab sees it. A lab printout in two themes for the Glider marketing site.
colors:
  glider-violet: "#7c4dea"
  glider-violet-deep: "#6a3ad6"
  glider-violet-mark: "#8b5cf6"
  dark-display-black: "#0c0d0e"
  dark-plate: "#121315"
  dark-pill: "#060607"
  dark-ink: "#ecedeb"
  dark-ink-2: "#b4b8bc"
  dark-ink-3: "#8d9196"
  dark-rule: "#25272a"
  dark-rule-2: "#3a3d41"
  dark-grid: "#1a1c1f"
  dark-speech-in: "#a98bff"
  dark-speech-out: "#5eb0ff"
  dark-diff-insert: "#8fd19e"
  dark-diff-remove: "#f87171"
  dark-spectro-in-lo: "#4a2d9c"
  dark-spectro-in-hi: "#f1ebff"
  dark-spectro-out-lo: "#1b5590"
  dark-spectro-out-hi: "#e8f4ff"
  light-paper: "#f4f5f4"
  light-plate: "#ffffff"
  light-ink: "#111315"
  light-ink-2: "#3f4348"
  light-ink-3: "#5d6166"
  light-rule: "#dcdedb"
  light-rule-2: "#bfc2be"
  light-grid: "#eff1ee"
  light-speech-in: "#6d3fd8"
  light-speech-out: "#1f6fc4"
  light-diff-insert: "#2f7d5b"
  light-diff-remove: "#c2412d"
  light-spectro-in-lo: "#c9b8f7"
  light-spectro-in-hi: "#1b0f38"
  light-spectro-out-lo: "#b7d4f2"
  light-spectro-out-hi: "#0a2240"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(46px, 6.2vw, 92px)"
    fontWeight: 780
    lineHeight: 0.95
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 84"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.8vw, 54px)"
    fontWeight: 770
    lineHeight: 1.0
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 84"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.3
    fontVariation: "'wdth' 88"
  body-lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
  measure:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.5
  axis:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  hair: "2px"
  plate: "4px"
  key: "5px"
  control: "6px"
  pill: "999px"
spacing:
  gutter-mobile: "20px"
  gutter: "40px"
  plate-pad: "20px"
  block: "56px"
  section-mobile: "96px"
  section: "128px"
  grid-cell: "24px"
components:
  button-primary:
    backgroundColor: "{colors.glider-violet}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.glider-violet-deep}"
  button-quiet:
    backgroundColor: "transparent"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "52px"
  button-small:
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  keycap:
    typography: "{typography.measure}"
    rounded: "{rounded.key}"
    padding: "0 7px"
    height: "26px"
  segmented-option:
    rounded: "{rounded.key}"
    padding: "0 16px"
    height: "36px"
  model-chip:
    rounded: "{rounded.plate}"
    padding: "0 10px"
    height: "30px"
  overlay-pill:
    rounded: "{rounded.pill}"
    padding: "11px 16px 11px 14px"
  figure-plate:
    rounded: "{rounded.plate}"
    padding: "{spacing.plate-pad}"
---

# Design System: Glider Website

## Overview

**Creative North Star: "The Lab Printout"**

The site is a speech-analysis printout. Voice is shown the way a lab sees it: spectrograms with real Hz and ms axes, words aligned under their time slices, figure plates with numbered captions, ruled spec tables and keycaps. The analysis plate is the page's system, not a decoration on it. Every other surface (shortcut table, overlay strip, signal-path diagram, screenshot frame, download table) is built from the same parts: a hairline-ruled container, a gridded ground, a numbered caption, and a mono measurement where a number is being measured.

Density is that of a careful developer tool: flush-left, wide measure, large condensed headlines over quiet ruled rows. Colour carries meaning, not mood. Two neutral worlds (display black and printout paper) hold the same three inks, and each ink has one job. The page is still except for one authored timeline in Fig. 1.

This website is a separate surface from the Glider desktop app, whose own DESIGN.md lives in the Glider repo. The two share only the brand commitments: the thin-line mic mark and Glider violet.

**Key Characteristics:**
- Two complete themes, dark (display black) and light (printout paper), with identical structure.
- Three inks with jobs: violet is speech in, blue is speech out, moss and coral are the diff.
- Archivo semi-condensed (width 84%) for display; JetBrains Mono only for measurements.
- Hairline rules and a 24px plotting grid instead of shadows or cards.
- One motion: the 16 s Fig. 1 timeline. Everything else is still.

## Colors

Neutral lab-paper grounds in two themes, carrying three functional inks and one constant brand violet.

### Primary
- **Glider Violet** (glider-violet): the action colour. Primary button fill in both themes, focus ring, text caret, the overlay pill's listening bars, and the "Your system" badge tint (16% mix). It stays the same value in both themes so the white button label keeps its contrast.
- **Pressed Violet** (glider-violet-deep): primary button hover fill only.
- **Mic Mark Violet** (glider-violet-mark): the stroke of the thin-line mic logo in the nav and footer, in both themes. Brand asset, not a UI colour.

### Secondary (the three inks)
- **Speech-In Violet** (dark-speech-in / light-speech-in): Dictation. Hero word "Speak", CH 1 lamp, phonetic transcription row, Fig. 3 dictation arrows, every Dictation swatch.
- **Speech-Out Blue** (dark-speech-out / light-speech-out): Read Aloud. Hero word "listen", CH 2 lamp and the 24% word highlight under the playhead, reading pill bars, Fig. 3 voice arrows.
- **Diff Moss** (dark-diff-insert / light-diff-insert): Rewrite and inserted text. Hero word "rewrite", CH 3 lamp, inserted words (underlined 2px), done dot, Fig. 3 rewrite arrows.
- **Diff Coral** (dark-diff-remove / light-diff-remove): removed text only, as the 2px strike line in the Rewrite diff.

### Tertiary (spectrogram ramps)
- **Speech-In Ramp** (spectro-in-lo to spectro-in-hi) and **Speech-Out Ramp** (spectro-out-lo to spectro-out-hi): the low and high ends of the canvas spectrogram intensity gradient per theme. Dark runs dim-to-bright, light runs pale-to-ink. Used only inside Fig. 1 canvases.

### Neutral
- **Display Black / Printout Paper** (dark-display-black / light-paper): page ground.
- **Plate** (dark-plate / light-plate): figure plates, gridded grounds, active tab, code blocks.
- **Pill Ground** (dark-pill; the light theme uses light-plate): overlay pill fill.
- **Ink** (dark-ink / light-ink): headlines, values, keycap legends, the 2px section rule, the playhead, the pressed segment fill.
- **Ink 2** (dark-ink-2 / light-ink-2): lead and body paragraphs, nav links, table descriptions.
- **Ink 3** (dark-ink-3 / light-ink-3): labels, captions, table heads, axis numbers, kv keys.
- **Rule** (dark-rule / light-rule): inner hairlines between rows and channels.
- **Rule 2** (dark-rule-2 / light-rule-2): outer hairlines on plates, controls, keycaps, nodes, chips; table head rules.
- **Grid** (dark-grid / light-grid): the 24px plotting grid on gridded grounds.

### Named Rules
**The Three Inks Rule.** Violet means speech in, blue means speech out, moss and coral mean the diff. An ink never appears without its job; a feature never appears without its ink.

**The One Violet Fill Rule.** Glider violet is the only filled accent on the page: the primary download button. Everything else interactive is outlined in Rule 2 or filled with Ink.

**The Paired Theme Rule.** Every colour token exists in both themes with the same role. A new surface is not finished until both `.g.dk` and `.g.lt` render it.

## Typography

**Display Font:** Archivo (variable width and weight, with system-ui)
**Body Font:** Archivo at normal width
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Menlo)

**Character:** A semi-condensed grotesque set heavy and tight for headlines, the same family at full width for reading, and a mono that appears only where something is measured.

### Hierarchy
- **Display** (780, clamp 46 to 92px, 0.95, width 84%): the hero headline only, three stacked lines, one per feature, each with its ink word.
- **Headline** (770, clamp 34 to 54px, 1.0, width 84%): section titles, left half of the section head.
- **Title** (700 to 720, 19 to 20px, width 88%): channel names in Fig. 1 and feature names in tables, each led by a swatch.
- **Body** (400, 17px, 1.55): default; lead paragraphs step up to 18px with a 46 to 52ch measure; table and kv descriptions cap at 44 to 64ch.
- **Label** (400, 14px, 1.4, Ink 3): captions, meta lines, kv keys, "hold" and "press" hints. Sentence case, never uppercase-tracked.
- **Measure** (JetBrains Mono 12.5px; axis ticks 11px): Hz and ms axes, channel numbers (CH 1), keycap legends, filenames, code, "loop 16 s", "1.5x".

### Named Rules
**The Mono Measures Rule.** JetBrains Mono is used only for things a lab instrument would print: frequencies, times, channel numbers, keys, filenames, code. Never for headings, labels or prose.

**The Condensed Display Rule.** Display and headline sizes always run at width 84%; titles at 88%; reading text at 100%. Do not set display type at full width.

## Layout

A single 1320px column with 40px gutters (20px under 720px). The hero is a two-column grid (1.6fr text, 1fr description and CTAs) bottom-aligned, then the full-width Fig. 1 plate 56px below. Each section opens with a 2px Ink rule and a two-column head (headline left, paragraph right, 64px gap), then 44px to content. Sections are 128px apart (96px on mobile). Blocks inside a section sit 56px apart. Nav is a 72px bar with a hairline bottom rule.

Gridded grounds use a 24px plotting grid in the Grid colour on the Plate colour.

Responsive rules:
- Under 980px: hero, section heads and the signal-path layout collapse to one column; nav links hide.
- Under 720px: tables stack into blocks (head row hidden, each row a ruled block with 5px cell rhythm); kv rows stack key over value; Fig. 1 channels stack meta over trace; Fig. 1 word rows stop time-aligning and become a wrapping sentence, phonetics and every other axis tick hide; the overlay strip stacks; signal-path arrows rotate 90 degrees; the nav Download button hides.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth is a printout's depth: hairline rules (Rule inside, Rule 2 outside), the Plate tone lifting a figure off the page ground, and the 24px grid marking plotting areas. The only raised detail is the keycap's 2px bottom border.

### Named Rules
**The Ruled Not Raised Rule.** Separate with a 1px rule or a plate tone, never a shadow. Sections are separated by a 2px Ink rule.

## Shapes

Nearly square. Plates, nodes, model chips and code blocks are 4px; keycaps and segmented options 5px; buttons and icon buttons 6px; the segmented track 7px; canvases and swatches 2px. The overlay pill is the only full round (999px), because it mirrors the app's real overlay. Lamps and the done dot are circles. Swatches are short bars (14 by 4px, 18 by 6px in tables), not dots.

## Components

### Buttons
- **Shape:** gently squared (6px), 52px tall, 0 22px, weight 650 at 16px; small size 40px tall, 0 16px, 15px.
- **Primary:** Glider violet fill, white label, download glyph as inline SVG. One per view: the hero OS download and the matching row in the download table.
- **Hover / Focus:** primary darkens to Pressed Violet and lifts 1px; focus is a 2px Glider violet outline, 3px offset, on every link and button.
- **Quiet:** transparent with a Rule 2 border and Ink label; hover turns the border Ink.
- **Icon button:** 40px square, 6px, Rule 2 border; hover takes the Plate fill. Used for the theme toggle.

### Keycap
- **Style:** JetBrains Mono 12.5px weight 600 legend, min 26px square, 5px radius, Rule 2 border with a 2px bottom edge, page-ground fill. Followed by a 14px Ink 3 label ("hold", "press", "undo").

### Segmented Control
- **Style:** 3px-padded track with a Rule 2 border (7px); 36px options (5px), Ink 2 at 15px weight 550.
- **State:** pressed option fills Ink with page-ground text. Used for the OS switch; it drives every OS-specific keycap on the page.

### Tabs
- 38px, 5px, transparent border; selected tab takes a Rule 2 border and Plate fill. Above the screenshot frame.

### Figure Plate
- **Corner Style:** 4px, Rule 2 border, Plate fill.
- **Structure:** a caption bar ("Fig. n" bold plus title, right-side Ink 3 note) ruled off at the top; channel rows of a 232px meta column (mono CH number, condensed title, keycaps, label, status lamp) and a trace column; a footer legend of ink swatches and a mono measurement.
- **Captions:** every figure carries "Fig. n" in bold Ink followed by a plain sentence in Ink 3, numbered in page order.

### Gridded Ground
- Plate fill with the 24px Grid lines. Used for the overlay strip, the signal-path box and the screenshot frame (32px pad, 12px on mobile).

### Ruled Table and Spec Rows
- **Table:** 13px Ink 3 heads over a Rule 2 line; rows 22px top and bottom with Rule hairlines; first column is a swatch plus condensed title.
- **Spec row (kv):** 132px key column (240px bold variant for notes), Rule hairlines, the first row capped with Rule 2.

### Overlay Pill
- Full-round, Pill Ground fill, Rule 2 border, 14px weight 600. Holds six 3px bars in the feature ink, a status word, and optionally a mono speed or a violet "See changes".

### Signal-Path Node
- 4px, Rule 2 border, page-ground fill, 15px weight 600 with a 13px Ink 3 sub-line. Arrows are 22 by 12 inline SVG strokes in the flow's ink. The outside node uses a dashed border.

### Navigation
- Mic mark and wordmark (700, 19px) left; Ink 2 links at 15px with Ink hover, 28px apart; theme toggle and small quiet Download right. Links hide under 980px.

### Fig. 1 Timeline (signature, the only authored motion)
- One 16 s loop drives the plate. CH 1 (3 to 32%): the violet spectrogram reveals under a 2px Ink playhead and words fade up 5px into place under their time slices, with IPA below. CH 2 (37 to 67%): the blue spectrogram reveals while reply words gain a blue highlight. CH 3 (72 to 88%): coral strikes draw left to right over removed words and moss insertions appear, then the pasted result brightens. The active channel's lamp lights in its ink. The plate fades for the last 3.5% and repeats.
- Spectrograms are canvas drawings synthesised from formant tables, in the theme's spectrogram ramp.
- Reduced motion: no loop; the plate renders the final frame (93%) statically, and all CSS transitions are removed.

## Do's and Don'ts

### Do:
- **Do** give every feature its ink and only its ink: violet Dictation, blue Read Aloud, moss Rewrite, coral only for removed text.
- **Do** set display and headline type in Archivo at width 84%, weights 770 to 780, tight negative tracking.
- **Do** put measurements (Hz, ms, keys, filenames, speeds, code) in JetBrains Mono, and nothing else.
- **Do** build new content from the printout parts: a ruled plate or gridded ground, a "Fig. n" caption, ruled rows, keycaps.
- **Do** ship both themes for every surface, and show shortcuts as keycaps that follow the OS switch.
- **Do** keep the page still apart from the Fig. 1 timeline, and give any timeline a reduced-motion final frame.
- **Do** stack tables and kv rows into ruled blocks under 720px.

### Don't:
- **Don't** use shadows, glows or gradient fills on surfaces; separate with hairline rules and plate tone.
- **Don't** add a second filled accent button or fill controls with an ink colour; inks are for meaning.
- **Don't** set labels in uppercase tracked mono, or use mono for headings and prose.
- **Don't** centre the hero headline over a glowing app screenshot, or replace the shortcut table with a row of icon cards.
- **Don't** round containers beyond 7px; the 999px pill is reserved for the overlay pill.
- **Don't** reuse the desktop app's DESIGN.md tokens here; only the mic mark and Glider violet are shared.
