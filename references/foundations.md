# Foundations

Read this for every build or review. These are decision tools, not a visual preset.

## Authority and scope

Use this order when guidance conflicts:

1. Safety, law, accessibility, and explicit product requirements.
2. The target platform’s current conventions and technical constraints.
3. Current Apple guidance for software shipping on Apple platforms.
4. Product research, content, and brand requirements.
5. This skill’s adaptations and house defaults.

On a non-Apple platform, Apple guidance is inspiration unless the host platform independently supports the same principle. Never trade native semantics or accessibility for visual resemblance.

## Eight design questions

Apple’s current design-principles page describes eight themes. Use them as questions rather than a style checklist.

| Theme | Ask |
| --- | --- |
| Purpose | What meaningful job does this interface help a person complete? |
| Agency | Can people choose, escape, undo, and recover without losing work? |
| Responsibility | Are intent, permissions, data use, risks, and irreversible effects clear? |
| Familiarity | Do controls and behavior build on concepts people already understand? |
| Flexibility | Does the experience adapt to abilities, inputs, contexts, sizes, and platforms? |
| Simplicity | Has every element earned its place, with important actions kept discoverable? |
| Craft | Are wording, alignment, state, animation, sound, and edge cases deliberately finished? |
| Delight | Does character support the task instead of decorating over it? |

Primary source: <https://developer.apple.com/design/human-interface-guidelines/design-principles>

## Information architecture and hierarchy

- Write the screen’s single primary task before choosing layout.
- Put the most important content and action in the expected reading path.
- Use order, alignment, spacing, grouping, and progressive disclosure before containers and decoration.
- Keep controls close to the content they affect.
- Make location, available destinations, current state, and exit paths apparent.
- Preserve the same core function as the layout adapts. Adapt presentation, not meaning.
- Treat scroll, sheets, windows, tabs, sidebars, and split views as behavioral structures, not visual motifs.

## Typography

### Apple platforms

- Prefer system text styles for interface copy. They carry platform metrics and support user-selected text sizes.
- Use semantic styles such as body, headline, title, caption, and their platform equivalents rather than hard-coded point sizes.
- Let containers grow, wrap, and reflow at large accessibility sizes. Do not solve clipping by disabling text scaling.
- A custom font must preserve legibility, language coverage, Bold Text behavior where applicable, and text scaling.
- Match symbol/icon emphasis to nearby text unless a deliberate hierarchy calls for a difference.

### Any platform

- Build hierarchy from a small set of roles, not arbitrary sizes.
- Avoid light weights at small sizes and dense line lengths without testing.
- Do not assume tracking rules from one typeface apply to another.
- Test long localized strings, mixed scripts, user zoom, and right-to-left layout.

Current default and minimum custom-type guidance is platform-specific. Verify it from Apple’s Accessibility and Typography pages before quoting numbers.

## Color and appearance

- Name colors by purpose: content, secondary content, background, grouped background, separator, fill, accent, destructive, warning, success, focus.
- On Apple platforms, use semantic system colors instead of copied hex values.
- A custom color needs tested light, dark, and increased-contrast behavior; mechanical inversion is not a design.
- Never communicate status by color alone. Pair it with text, shape, symbol, or position.
- Reserve accent color for meaning. A product may have a brand palette; “Apple-like” does not require blue.
- Measure contrast from actual foreground/background values. For translucent surfaces, test representative and worst-case backgrounds.

Apple points to WCAG and APCA as useful contrast measures and Accessibility Inspector for platform testing. Use the standard required by the project; do not invent a ratio from a screenshot.

## Layout and adaptability

- Respect safe areas, system overlays, window controls, and reserved regions.
- Adapt to available space and content rather than a list of device models.
- Support orientation, multitasking, resizing, external displays, text-size changes, and localization where the platform allows them.
- Keep controls and content in predictable relative locations across transitions.
- Avoid fixed widths or heights that clip large text or translated copy.
- Preview extreme supported cases first: smallest useful width, largest useful width, largest text, longest labels, empty data, and dense data.

## Accessibility release floor

For each interactive element, verify:

- **Name:** meaningful accessible label when visible text is insufficient.
- **Role:** correct control semantics, not a clickable generic container.
- **Value/state:** selected, expanded, checked, current, invalid, progress, and disabled states exposed.
- **Order:** reading and focus order follow the task, not accidental DOM/view order.
- **Input:** touch, pointer, keyboard, switch/voice, or platform-relevant alternatives.
- **Perception:** sufficient contrast; no color-only, sound-only, gesture-only, or motion-only meaning.
- **Scaling:** text and icons enlarge; layout reflows without loss of content or action.
- **Preferences:** reduced motion, reduced transparency/increased contrast where available, Bold Text, captions, and other relevant settings.
- **Timing:** avoid time-limited controls; provide pause or explicit dismissal where needed.

APPLE: Apple’s Buttons page gives custom buttons a hit region of at least 44 × 44 points and 60 × 60 points on visionOS. Treat those as hit regions, not mandatory visible rectangles, and verify component-specific/platform-specific guidance at the source.

Primary sources:

- <https://developer.apple.com/design/human-interface-guidelines/accessibility>
- <https://developer.apple.com/design/human-interface-guidelines/buttons>
- <https://developer.apple.com/design/human-interface-guidelines/typography>

## Content and writing

- Use the person’s vocabulary, not implementation terms.
- Button labels describe the action; headings describe the destination or content.
- Keep one term for one concept throughout a flow.
- Error text says what happened, what remains safe, and what the person can do next.
- Empty states explain the state and offer a meaningful next action when one exists.
- Permission requests appear in context and explain the direct benefit before the system prompt.
- Destructive actions name the object and consequence. Prefer undo for routine recoverable actions.
- Keep copy concise without removing information needed for trust or recovery.

## Brand and originality

A native-feeling app can still be recognizable.

- Let system components carry expected behavior; express identity through content, imagery, voice, accent, and a few deliberate moments.
- Do not repeat a logo in navigation when the product context is already clear.
- Do not copy another product’s page structure or decorative signature without a product reason.
- Do not use Apple marks, product imagery, fonts, or symbols outside their terms.
- “Minimal” does not mean hiding essential actions. Simplicity can require more context, not fewer pixels.

## Foundation anti-patterns

- Glass or cards used to manufacture hierarchy that the content lacks.
- Every section inside an identical rounded rectangle.
- A fixed “Apple” palette, radius, spacing grid, or font applied to unrelated products.
- Color-coded status with no text or symbol.
- Tiny low-contrast labels mistaken for refinement.
- Oversized marketing typography transplanted into a productivity interface.
- A mobile shell copied onto desktop, or desktop density copied onto watch/TV/spatial UI.
- A design review that treats personal taste as HIG.
