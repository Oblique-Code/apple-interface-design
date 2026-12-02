# Sources, freshness, and claim policy

Last human source review: **2026-12-01**.

This file is a source map, not a mirror. Open the current primary page when an answer depends on exact wording, dimensions, availability, API names, licensing, or release changes.

## Claim classes

| Label | Meaning | Required handling |
| --- | --- | --- |
| APPLE | Apple’s current design or developer guidance | Link the exact Apple page; name platform/context; paraphrase |
| STANDARD | A relevant external standard | Link versioned source; state conformance target |
| ADAPTATION | Translation to a different platform/framework | Explain the mapping and host-platform trade-off |
| HOUSE | Product judgment or implementation default | Label it; never present as Apple’s value |

## Primary Apple design sources

| Topic | Primary URL | Why to open it |
| --- | --- | --- |
| HIG index | <https://developer.apple.com/design/human-interface-guidelines/> | Current topic inventory and “new and updated” pages |
| Design principles | <https://developer.apple.com/design/human-interface-guidelines/design-principles> | Purpose, agency, responsibility, familiarity, flexibility, simplicity, craft, delight |
| Accessibility | <https://developer.apple.com/design/human-interface-guidelines/accessibility> | Text scaling, contrast posture, control sizing, input alternatives, motion, platform considerations |
| Layout | <https://developer.apple.com/design/human-interface-guidelines/layout> | Hierarchy, safe areas, adaptation, size classes, current layout specs |
| Typography | <https://developer.apple.com/design/human-interface-guidelines/typography> | System fonts, Dynamic Type, platform type specifications |
| Color | <https://developer.apple.com/design/human-interface-guidelines/color> | Semantic/system color and appearance behavior |
| Materials | <https://developer.apple.com/design/human-interface-guidelines/materials> | Liquid Glass vs standard materials, variants, legibility, platform behavior |
| Motion | <https://developer.apple.com/design/human-interface-guidelines/motion> | Purposeful/system motion and platform/input considerations |
| Buttons | <https://developer.apple.com/design/human-interface-guidelines/buttons> | Hit regions, styles, roles, content, platform differences |
| Components | <https://developer.apple.com/design/human-interface-guidelines/components> | Current component taxonomy |
| Patterns | <https://developer.apple.com/design/human-interface-guidelines/patterns> | Current experience-pattern taxonomy |
| Inputs | <https://developer.apple.com/design/human-interface-guidelines/inputs> | Current input methods and platform behavior |
| Design resources | <https://developer.apple.com/design/resources/> | Official UI kits, fonts, SF Symbols, templates, and their download terms |

## Platform overviews

- iOS: <https://developer.apple.com/design/human-interface-guidelines/designing-for-ios>
- iPadOS: <https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados>
- macOS: <https://developer.apple.com/design/human-interface-guidelines/designing-for-macos>
- watchOS: <https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos>
- tvOS: <https://developer.apple.com/design/human-interface-guidelines/designing-for-tvos>
- visionOS: <https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos>

When a new form factor or OS behavior appears, add its official page here only after direct review.

## Key pattern pages

- Feedback: <https://developer.apple.com/design/human-interface-guidelines/feedback>
- Loading: <https://developer.apple.com/design/human-interface-guidelines/loading>
- Onboarding: <https://developer.apple.com/design/human-interface-guidelines/onboarding>
- Privacy: <https://developer.apple.com/design/human-interface-guidelines/privacy>
- Entering data: <https://developer.apple.com/design/human-interface-guidelines/entering-data>
- Searching: <https://developer.apple.com/design/human-interface-guidelines/searching>
- Settings: <https://developer.apple.com/design/human-interface-guidelines/settings>
- Undo and redo: <https://developer.apple.com/design/human-interface-guidelines/undo-and-redo>
- Gestures: <https://developer.apple.com/design/human-interface-guidelines/gestures>
- Writing: <https://developer.apple.com/design/human-interface-guidelines/writing>

## Developer sources

HIG describes design intent. Verify implementation details in framework documentation.

- Apple Developer Documentation: <https://developer.apple.com/documentation/>
- Adopting Liquid Glass: <https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass>
- Accessibility: <https://developer.apple.com/accessibility/>
- Accessibility Inspector: <https://developer.apple.com/documentation/accessibility/accessibility-inspector>
- Designing Fluid Interfaces (WWDC 2018): <https://developer.apple.com/videos/play/wwdc2018/803/>

## External standards

- WCAG 2.2: <https://www.w3.org/TR/WCAG22/>
- WAI-ARIA Authoring Practices: <https://www.w3.org/WAI/ARIA/apg/>
- Agent Skills specification: <https://agentskills.io/specification>
- Agent Skills best practices: <https://agentskills.io/skill-creation/best-practices>

Apple guidance may cite an external standard. Use the standard required by the project and record its version; do not treat an Apple aesthetic request as a substitute for web accessibility conformance.

## Freshness protocol

Run this protocol:

- before a release of this skill;
- after Apple’s major annual design/OS announcements;
- when an official HIG page shows a newer change log;
- when a user asks about a new component, form factor, or API;
- when a source link redirects or disappears.

Steps:

1. Review the HIG index’s new/updated section.
2. Review change logs for the affected platform, accessibility, layout, materials, typography, motion, and component pages.
3. Update original paraphrases only; do not import page bodies or images.
4. Update the review date in this file and `metadata.version` in `SKILL.md` for a release.
5. Add or update eval cases covering the changed behavior.
6. Run `npm test`.
7. Record the change in the release notes or pull request.

## Copyright and trademark boundary

- Apple’s HIG, images, videos, fonts, templates, symbols, marks, and product names remain subject to Apple’s rights and terms.
- This repository contains original procedural guidance and short paraphrases with links; it intentionally does not bundle a HIG mirror or Apple assets.
- The MIT license covers this repository’s original content only.
- “Apple,” platform names, SF Symbols, and related names are used descriptively. This project is not affiliated with or endorsed by Apple Inc.
- Downloaded Apple design resources may have use restrictions beyond this repository’s license. Read their terms before redistribution or non-Apple-platform use.

This is a maintainers’ risk-reduction policy, not legal advice.
