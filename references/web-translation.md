# Apple principles on the web

Use this when the deliverable is a website, web app, Electron/Tauri UI, or other browser-rendered interface.

## Goal

“Apple-quality” on the web means disciplined hierarchy, direct feedback, careful typography, adaptable layout, complete states, accessible interaction, purposeful motion, and restraint. It does **not** mean cloning apple.com or drawing an iPhone shell around a web app.

The web platform’s semantics and user expectations are the authority.

## Translation table

| Apple-platform idea | Web translation | Do not copy literally |
| --- | --- | --- |
| System text styles | Product type roles with relative units, zoom/reflow, language coverage | SF font files or fixed native point metrics |
| Semantic system colors | CSS custom properties by role, light/dark/contrast/forced-color behavior | Sampled iOS/macOS hex values presented as official web tokens |
| Native controls | Semantic HTML and established accessible components | System chrome painted with generic `div`s |
| Dynamic Type | `rem`/`em`, user zoom, reflow, content-driven sizing | Disabling zoom or fixed-height text boxes |
| Safe areas | `env(safe-area-inset-*)` where relevant; responsive layout everywhere | A fake Dynamic Island/status bar |
| SF Symbols | A licensed, consistent web icon set with accessible names | Exported/rehosted SF Symbols outside their terms |
| Liquid Glass | Progressive translucent overlap with opaque fallback | Claiming blur is system Liquid Glass |
| Haptics | Visual/audio feedback and platform APIs only where appropriate | Browser vibration treated as an iPhone haptic engine |
| Navigation stacks/tabs | URLs, browser history, landmarks, tabs only for in-page tab semantics | Breaking back/forward for app-like appearance |
| Pointer/touch motion | Pointer Events, capture, current-state interruption, keyboard alternative | Touch-only gestures or input lockout |

## Typography

Use a lawful system stack or the product’s licensed brand typeface:

```css
:root {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}
```

Notes:

- `-apple-system` uses an installed system font; it does not license font files for distribution.
- Never require Inter, blue, a 4px grid, negative tracking, or a 17px body solely because the user said “Apple.”
- Adjust tracking only for the actual typeface and size after visual testing.
- Use line length and line height appropriate to the content. Marketing, dense tools, and reading surfaces need different rhythms.
- Test 200% zoom/reflow, long words, mixed scripts, browser default font overrides, and text-only zoom where applicable.

## Semantic token posture

Start with roles, not values:

```css
:root {
  color-scheme: light dark;
  --surface-canvas: Canvas;
  --surface-raised: Canvas;
  --content-primary: CanvasText;
  --content-secondary: color-mix(in srgb, CanvasText 68%, Canvas);
  --separator: color-mix(in srgb, CanvasText 18%, Canvas);
  --action: LinkText;
  --focus: Highlight;
  --danger: #b42318;
}
```

The bundled `assets/web-tokens.css` provides conservative HOUSE defaults with light/dark and forced-color behavior. It is not a copy of Apple’s native token set.

## Layout

- Use content-driven grids, flexbox, logical properties, and container queries where helpful.
- Let navigation adapt because the information architecture and available space require it, not because a device width resembles iPad.
- Avoid a pile of identical cards. Use headings, grouping, lists, tables, whitespace, and separators according to content relationships.
- Keep targets comfortable for touch; `44px` is a useful HOUSE starting point for touch-capable web UI, not an Apple requirement for every pointer control.
- Preserve browser scroll and avoid intercepting wheel/touch for ordinary page movement.
- Do not hide scrollbars or focus indicators for aesthetics.

## Interaction and states

- Use native controls whenever possible and restyle without removing semantics.
- Design hover as an enhancement; never make it the only disclosure of important content.
- Provide visible focus with adequate contrast and clear current/selected states.
- Keep URLs and back/forward meaningful in web applications.
- Support loading, empty, partial, error, offline, success, disabled, and permission-denied states.
- Preserve paste, autofill, password managers, form submission, and browser validation semantics or replace them accessibly.
- Icon-only buttons need accessible names; links navigate and buttons act.

## Materials

- Begin with an opaque, readable surface.
- Add `backdrop-filter` only where overlapping content communicates context.
- Check browser support and performance; a border/fill fallback must carry hierarchy alone.
- Test transparency over worst-case content and with forced colors/contrast preferences.
- Keep ordinary content surfaces opaque unless the product has a specific reason.

Read `references/materials.md` before adding glass.

## Motion

- Keep direct manipulation 1:1 and interruptible when the UI is gesture-driven.
- Use CSS transitions for simple state changes; use a spring/gesture engine only when behavior requires one.
- Do not introduce a motion library solely to animate opacity on a button.
- Preserve final state under reduced motion and when a tab is backgrounded.
- Measure input latency, layout shifts, and long tasks with production content.

Read `references/motion.md` for the full contract.

## Accessibility and standards

Apple guidance does not replace web standards. Use the project’s required WCAG version and platform/browser accessibility APIs.

Baseline checks:

- semantic landmarks and heading order;
- keyboard path and visible focus;
- accessible names/roles/values/states;
- contrast from computed colors, including states and materials;
- reflow/zoom and target size per the required standard;
- labels, errors, status announcements, and focus management;
- reduced motion, forced colors, contrast preferences, and high zoom;
- touch, pointer, keyboard, and screen-reader testing.

WCAG 2.2: <https://www.w3.org/TR/WCAG22/>

## Anti-imitation boundary

Do not ship:

- copied Apple navigation labels, product images, page copy, marketing compositions, or hardware silhouettes;
- a status bar, Dynamic Island, home indicator, traffic-light controls, or device bezel as ordinary product chrome;
- SF font files or SF Symbols without rights for that use;
- “macOS window” decorations that conflict with the actual operating system window;
- claims such as “official Apple design,” “HIG-certified,” or “pixel-perfect Liquid Glass.”

A clearly labeled prototype, tutorial, or device preview may use simulated chrome when lawful and necessary, but keep it separate from production UI and disclose that it is simulated.

## Web acceptance matrix

- [ ] Meaningful HTML and browser navigation.
- [ ] Works with keyboard, touch, pointer, zoom, screen reader, and high-contrast/forced-color modes.
- [ ] Typography and icons are lawfully distributed.
- [ ] No Apple marks or system chrome imply affiliation.
- [ ] Light/dark behavior uses semantic roles, not image-sampled colors.
- [ ] Material fallback works without blur/transparency.
- [ ] Motion has reduced behavior and survives interruption/backgrounding.
- [ ] Narrow, wide, long-copy, empty, loading, error, and offline states were rendered.
- [ ] Apple-inspired choices are labeled ADAPTATION or HOUSE, not APPLE requirements.
