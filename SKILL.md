---
name: apple-interface-design
description: Use this skill when designing, implementing, improving, or reviewing interfaces for Apple platforms; translating Apple interaction principles to web or cross-platform apps; or answering questions about iOS, iPadOS, macOS, watchOS, tvOS, visionOS, HIG, Liquid Glass, Dynamic Type, SF Symbols, accessibility, Apple-like UI, or fluid gesture motion. Routes builds, audits, and fact lookups through current primary sources while separating Apple guidance from adaptation and taste.
license: MIT
compatibility: Works with any Agent Skills client. Reference guidance is dependency-free; optional verification scripts require Node.js 20 or later.
metadata:
  author: Oblique Code and contributors
  version: "0.1.0"
  repository: https://github.com/Oblique-Code/apple-interface-design
  unofficial: "true"
---

# Apple Interface Design

Produce interfaces that feel intentional and at home on their target platform. Do not reduce “Apple design” to blur, rounded cards, a fixed palette, or copied system chrome.

This is an independent skill, not Apple documentation or an Apple product. Apple’s current documentation wins for Apple-specific facts.

## 1. Classify the request

Establish these before making a consequential design decision. Infer them from the project when possible; ask only when the answer changes the result.

- **Target:** Apple-native, cross-platform app shipping on Apple devices, web/desktop, Android, or design-only artifact.
- **Platform and input:** iOS, iPadOS, macOS, watchOS, tvOS, visionOS; touch, pointer, keyboard, remote, eyes/hands, voice, or mixed.
- **Mode:** fact lookup, new build, improvement, or review.
- **Evidence available:** source code, rendered UI, Figma, screenshot, prototype, or prose.
- **Constraints:** framework, deployment target, existing design system, brand, accessibility target, and business rules.

Do not force Apple platform conventions onto the web or Android. For an “Apple-quality” request on another platform, transfer the principles—clarity, hierarchy, feedback, restraint, adaptability, and craft—while preserving that platform’s semantics and conventions.

## 2. Load only the needed references

All paths are relative to this skill directory.

| Need | Read |
| --- | --- |
| Any build or review | `references/foundations.md` |
| Platform, form factor, or input decisions | `references/platforms.md` |
| Navigation, controls, presentation, states, onboarding | `references/components-and-patterns.md` |
| Liquid Glass, materials, blur, translucency | `references/materials.md` |
| Gestures, springs, interruption, feedback, reduced motion | `references/motion.md` |
| SwiftUI, UIKit, AppKit, React Native, Flutter, web, Electron, Tauri, or Figma | `references/implementation.md` |
| Apple-inspired web or desktop-browser UI | `references/web-translation.md` |
| Formal review, screenshot audit, or scored audit | `references/review-rubric.md` and `assets/review-report.md` |
| Exact value, official claim, API, licensing question, or freshness check | `references/sources.md` |

Do not read every reference by default. Do not cite a file you did not inspect.

## 3. Apply the evidence policy

Label consequential claims using one of four classes:

- **APPLE:** current Apple guidance or developer documentation.
- **STANDARD:** an external standard such as WCAG.
- **ADAPTATION:** a translation to a different platform or framework.
- **HOUSE:** a practical starting value or design judgment, not an Apple requirement.

For exact dimensions, API names, availability, platform behavior, licensing, or recently changed features:

1. Open `references/sources.md`.
2. Verify the linked primary source when network access exists.
3. Name the target platform and the date-sensitive caveat.
4. If verification is unavailable, say that the detail is unverified; do not promote memory to specification.

Paraphrase guidance and link to the official page. Do not reproduce large sections of Apple documentation or redistribute Apple artwork, fonts, templates, or symbols.

## 4. Choose the workflow

### A. Fact lookup

1. Identify the platform and topic.
2. Read the narrow reference and its primary source.
3. Answer the question first.
4. State where the answer applies and distinguish official guidance from interpretation.
5. Link the primary source; mention uncertainty or version dependence.

Use this shape:

```text
Answer: <direct answer>
Applies to: <platform/version/context>
Basis: <APPLE | STANDARD | ADAPTATION | HOUSE> — <source>
Caveat: <only when material>
```

### B. New build

1. Inspect the existing project, components, routes, data, and constraints before styling.
2. State the screen’s primary user task in one sentence.
3. Select information architecture and standard components before visual treatment.
4. Define semantic roles for type, color, spacing, surface, action, status, focus, and motion. Reuse project tokens when they are sound.
5. Design the complete state set: initial, loading, empty, populated, error, offline where relevant, disabled, focused, pressed, selected, success, and destructive confirmation or undo.
6. Implement with native or semantic controls first. Preserve business logic unless the user asks to change it.
7. Verify the rendered behavior at relevant sizes, appearances, text scales, input methods, and accessibility settings.
8. Report what changed, what was verified, and what remains unverified.

### C. Improvement

1. Review the current result before redesigning it.
2. Preserve what already works, the product’s identity, and existing behavior.
3. Fix in this order: blockers and accessibility, task flow, platform conventions, states, hierarchy, then polish.
4. Make the smallest coherent change set that solves the actual problems.
5. Re-render and re-run relevant checks. Do not claim improvement from source inspection alone when a visual or interaction claim requires rendering.

### D. Review

1. Declare the artifact and what it can prove. A screenshot cannot prove focus order, VoiceOver labels, dynamic type, reduced motion, or true contrast without underlying values.
2. Load the platform, topic, and rubric references.
3. Review the flow and state transitions, not only the resting screen.
4. Separate violations of sourced guidance from recommendations and taste.
5. Rank findings by user impact and confidence; avoid a quota of findings.
6. For each finding give: evidence, impact, concrete fix, source class, and primary link when applicable.
7. Include strengths so good decisions survive iteration.

Never estimate a contrast ratio, target size, or animation timing from a screenshot as if measured. State what data is needed.

## 5. Core decision rules

- **Purpose before appearance.** The task and content hierarchy decide the layout.
- **Host platform first.** Standard components and conventions are the default on Apple platforms; another host platform keeps its own conventions.
- **System behavior is part of the design.** Account for safe areas, resizing, localization, right-to-left layout, text scaling, keyboard and pointer use, and restoration.
- **Semantic roles over copied values.** Use dynamic type and semantic colors on Apple platforms. Do not hard-code a screenshot’s “system” hex values into a native app.
- **Accessibility is a release condition.** Provide names, roles, values, state, logical order, visible focus, alternatives to gesture/color/audio, readable contrast, text scaling, and reduced-motion/transparency behavior.
- **Controls expose complete states.** Pressed, focused, disabled, selected, loading, error, and destructive behavior are designed, not assumed.
- **Materials communicate layers.** Liquid Glass belongs primarily to supported navigation and control layers, not as decoration on every content surface. Prefer system rendering over hand-built imitation.
- **Motion communicates cause and continuity.** Gesture-driven objects track input, remain interruptible, and continue from their current displayed state. Simple state changes do not require a physics engine.
- **Feedback is immediate; commitment follows semantics.** Show a press state promptly, but do not execute payment, deletion, or navigation merely on pointer-down.
- **Brand without counterfeiting.** Keep product identity in content, voice, color, imagery, and deliberate moments. Do not copy Apple product pages, marks, hardware silhouettes, or system UI to imply affiliation.
- **Restraint is a result, not a preset.** No mandatory white background, blue accent, system font, pill radius, glass layer, card grid, or spring value applies to every product.

## 6. Web and cross-platform boundary

When the target is not a native Apple interface:

- Use semantic HTML or native host controls and preserve expected focus, navigation, and input behavior.
- Do not self-host San Francisco fonts or use SF Symbols outside their license. Use a lawful system-font stack and an approved icon set.
- Do not fake a status bar, Dynamic Island, traffic-light controls, or device frame in a shipping product. Such chrome is acceptable only in a clearly labeled prototype or device preview.
- Treat `44px` touch targets, spring presets, blur amounts, radii, and shadows as HOUSE defaults unless a host-platform standard says otherwise.
- Build opaque fallbacks for transparency and preserve usability with zoom, forced colors, reduced motion, and unavailable `backdrop-filter`.

Read `references/web-translation.md` before implementation.

## 7. Completion gate

Before saying the work is complete, verify the applicable items:

- [ ] Target platform, framework, input methods, and mode are explicit or safely inferred.
- [ ] Relevant references—not the entire library—were read.
- [ ] Exact or current Apple claims were checked against primary sources, or marked unverified.
- [ ] Primary task, hierarchy, navigation, and action priority are clear.
- [ ] Standard/semantic controls were used or deviations were justified.
- [ ] Loading, empty, error, disabled, focus, selected, success, and destructive states are covered where applicable.
- [ ] Light/dark appearance, large text, localization/RTL, narrow/wide layouts, keyboard, and relevant accessibility settings were tested or logged as untested.
- [ ] Motion and materials have a functional reason and an accessible fallback.
- [ ] The rendered result—not only source code—was inspected when tooling permits.
- [ ] Findings distinguish APPLE, STANDARD, ADAPTATION, and HOUSE guidance.
- [ ] No claim of Apple affiliation, certification, or “pixel-perfect” system equivalence is made.

If a check could not run, say so plainly. “HIG-aligned” is a review judgment, not an Apple certification.
