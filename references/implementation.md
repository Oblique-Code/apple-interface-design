# Implementation map

This file maps design intent to common tools. Verify exact APIs and deployment availability in current framework documentation before shipping.

## General rule

A framework component name is not proof of correct behavior. Verify the rendered result, semantics, focus, input, platform adaptation, and accessibility settings in the compiled application.

## SwiftUI

Prefer system structure and semantic values:

- `NavigationStack`, `NavigationSplitView`, `TabView`, `ToolbarItem`, `Menu`, `List`, `Table`, `Form`, `Sheet`, `Alert`, and native controls where their semantics fit.
- Semantic text styles (`.body`, `.headline`, `.title`, and platform equivalents) and Dynamic Type rather than fixed font sizes.
- Semantic colors and shape styles rather than sampled system hex values.
- Safe-area and layout containers rather than screen-size constants.
- Accessibility labels, values, hints only where needed, traits, sort priorities, focus, and custom actions that match the visual task.
- Environment values for accessibility and appearance preferences; previews/tests at large text and contrast settings.

For current material or Liquid Glass APIs, use the standard API for the deployment target and provide availability behavior for older targets. Do not guess modifier names from HIG prose; check developer documentation.

Verification:

- previews at compact/regular widths and accessibility text sizes;
- VoiceOver order and actions;
- keyboard and pointer behavior on iPad/Mac where supported;
- light/dark/increased contrast/reduced motion/reduced transparency;
- actual device performance for material and motion.

## UIKit

- Start with `UINavigationController`, `UITabBarController`, `UISplitViewController`, standard bars, menus, sheets, alerts, lists, collection views, and controls.
- Use Auto Layout, readable content guides, safe areas, trait collections, and self-sizing content.
- Use preferred text styles with content-size adjustment.
- Use dynamic system colors and images; respond to trait changes.
- Expose accessibility labels, values, traits, custom actions, containers, and focus order deliberately.
- Use transition/gesture coordination APIs that preserve cancellation and current presentation state.

Custom controls inherit responsibility for every state, input path, and accessibility behavior that a standard control would provide.

## AppKit

- Preserve macOS window, menu-bar, toolbar, sidebar, inspector, table/outline, focus ring, and responder-chain conventions.
- Make commands reachable from menus and assign expected shortcuts without overriding standard ones.
- Support window resizing, restoration, multiple windows/documents where appropriate, and keyboard-only work.
- Use semantic system colors, text styles, vibrancy/material APIs, and accessibility protocols.
- Avoid importing iOS spacing and control density unchanged.

## React Native

- Choose platform behavior explicitly; a single shared visual component need not have identical navigation or presentation on iOS and Android.
- Use native-backed components and navigation primitives where they preserve expected semantics.
- Pass accessible name, role, state, value, hint, live-region behavior, and actions through to the native tree.
- Support font scaling and avoid fixed-height text containers.
- Use safe-area data, keyboard avoidance, RTL, appearance, and reduced-motion settings from maintained platform APIs.
- Test with Xcode Accessibility Inspector/VoiceOver on the compiled iOS app; JavaScript props alone are not proof.
- Keep high-frequency gesture/animation work off the congested JS path when the framework’s architecture requires it.

Do not call a JavaScript blur view “Liquid Glass” unless it uses a supported native implementation; otherwise label it an approximation.

## Flutter

- Select Cupertino widgets for Apple-platform conventions only where they match the product; use Material or custom host-appropriate behavior on Android.
- Preserve `Semantics`, focus traversal, shortcuts/actions, text scaling, safe areas, restoration, and localization.
- Use adaptive navigation/presentation instead of styling one widget tree to resemble every platform.
- Verify target-size and typography decisions in logical pixels against rendered platform behavior.
- Test with VoiceOver and Accessibility Inspector on a compiled iOS build.
- Treat blur/backdrop filters and custom painters as custom material with full performance/accessibility responsibility.

## Web / React / Vue / Svelte

- Start with semantic HTML: `button`, `a`, `input`, `select`, `dialog` where its behavior is appropriate, headings, lists, tables, landmarks.
- Do not replace native semantics with clickable `div` elements for styling convenience.
- Use CSS custom properties by semantic role, `color-scheme`, relative type units, logical properties, container/media queries, and visible `:focus-visible` styles.
- Preserve browser history, URLs, back/forward, zoom, text reflow, form behavior, autofill, paste, and password managers.
- Use pointer events and capture for direct manipulation; support keyboard and touch alternatives.
- Respect `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`, and an opaque material fallback. Browser support varies; progressive enhancement is mandatory.
- Profile animation and blur with production content.

Read `references/web-translation.md` for the licensing and imitation boundary.

## Electron and Tauri

These are desktop applications, not websites in a borderless rectangle.

- Integrate platform menus, shortcuts, window controls, file dialogs, drag/drop, clipboard, notifications, and accessibility semantics.
- On macOS, keep standard window controls and expected menu behavior unless a documented product need justifies customization.
- Preserve keyboard focus and system text behavior in embedded web content.
- Use relative/internal IPC boundaries securely; design guidance does not override security architecture.
- Test high-DPI, multiple displays, window restoration, full screen, reduced motion, and VoiceOver.

## Figma and design artifacts

- Start from official Apple Design Resources when designing native Apple UI and follow their terms.
- Use components/variants for state, variables for semantic roles, and auto layout for text growth and localization.
- Annotate platform, input, behavior, focus order, state changes, scroll behavior, and accessibility—not only pixels.
- Include loading, empty, error, long-copy, large-text, dark, contrast, and reduced-motion variants.
- Keep prototypes honest: a static frame cannot prove native material, haptics, performance, or screen-reader behavior.

Official resources: <https://developer.apple.com/design/resources/>

## API verification pattern

Before naming an API in an answer or code change:

1. Identify platform, framework, OS/runtime version, and deployment target.
2. Open current official developer documentation.
3. Confirm availability, deprecations, parameter semantics, and accessibility behavior.
4. Add fallback behavior only when the supported deployment range requires it.
5. Compile and test; do not infer correctness from documentation alone.

Label HIG design intent separately from framework API requirements.

## Implementation report

When delivering code, report:

```text
Target: <platform / framework / deployment range>
Applied: <reference files and source classes>
Changed: <files and behavior>
Verified: <build, tests, rendered states, devices/settings>
Unverified: <anything tooling or evidence could not prove>
Adaptations: <where host platform or framework differs from Apple guidance>
```
