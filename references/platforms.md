# Platform and input guide

Read this before transferring a pattern between Apple platforms. Verify current details through `references/sources.md` when exact behavior or a new OS release matters.

## Choose by context, not by silhouette

| Target | Typical context | Primary inputs | Design posture |
| --- | --- | --- | --- |
| iOS | Short or interrupted use while held | Touch, virtual keyboard, voice, device sensors | Focus the current task, keep key actions reachable, adapt to orientation and text size |
| iPadOS | Touch plus productivity and multitasking | Touch, keyboard, pointer, Pencil, voice | Use available width, support resizing and multi-column structure without making a “large iPhone” |
| macOS | Longer, precise, often multiwindow work | Pointer, keyboard, trackpad, touch where supported, voice | Support windows, menu commands, shortcuts, density, precision, and restoration |
| watchOS | Brief, glanceable, in-motion use | Touch, Digital Crown, Action button, gestures, voice | Keep hierarchy shallow, make information timely, and minimize steps |
| tvOS | Lean-back viewing at distance | Focus engine, remote, game controller, voice | Make focus unmistakable, type readable at distance, and media controls predictable |
| visionOS | Spatial use in a variable environment | Eyes, indirect/direct gestures, voice, keyboard/pointer | Protect comfort, gaze legibility, depth, field of view, and spatial context |

## iOS

- Prioritize content and the current task; reveal secondary actions without crowding the screen.
- Put frequent controls where they are comfortable to reach without breaking standard navigation.
- Use standard navigation stacks, tab structures, toolbars, sheets, menus, and search patterns before custom shells.
- Respect safe areas and system gestures. Never make a custom gesture the only path to an essential action.
- Support portrait/landscape when the product allows it, Dynamic Type, Dark Mode, VoiceOver, and appearance changes.
- Use permissions and personal data only with a clear benefit and contextual explanation.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/designing-for-ios>

## iPadOS

- Design for windows and available space, not a fixed iPad canvas.
- Consider split views, sidebars, inspectors, toolbars, keyboard commands, pointer states, drag and drop, and Pencil where they serve the task.
- Preserve function and state while compact layouts collapse columns or navigation.
- Avoid scaling every iPhone element up. Larger space may reveal hierarchy, comparisons, and persistent context.
- Test Split View/multitasking widths, external keyboard, pointer, stage/window resizing, and large text.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados>

## macOS

- Put commands in the menu bar, including actions also exposed in toolbars or contextual UI where appropriate.
- Support expected keyboard shortcuts, keyboard-only work, hover/pointer feedback, contextual menus, and precise selection.
- Let windows resize and restore meaningfully. Avoid layouts that work only at the mockup size.
- Use sidebars, split views, inspectors, toolbars, tables, and multiple windows according to the information architecture.
- Keep frequent work modeless when possible; reserve blocking presentation for genuinely blocking decisions.
- Optimize density for pointer/keyboard while providing comfortable hit regions and touch adaptations where supported.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/designing-for-macos>

## watchOS

- Make the value understandable at a glance and the common task achievable in very few steps.
- Keep navigation shallow; use the Digital Crown for precise scrolling or value changes when appropriate.
- Design complications, notifications, and background updates as useful surfaces, not merely app launchers.
- Prefer concise labels, large readable values, and layouts that tolerate motion and brief attention.
- Test independence from the paired phone where the product requires it, accessibility text sizes, and both wrist orientations when relevant.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos>

## tvOS

- Use the focus engine rather than recreating hover. Focus movement must be predictable and visible.
- Design for viewing distance: clear hierarchy, readable text, and generous separation.
- Preserve familiar remote and media behavior. Do not overload directional movement with hidden modes.
- Keep essential actions reachable with remote, controller, and accessibility inputs.
- Test focus entry/exit, long rows, wrap/edge behavior, playback controls, and overscan/safe areas where applicable.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/designing-for-tvos>

## visionOS

- Place primary content comfortably in the field of view. Avoid requiring rapid head/eye movement or large repetitive gestures.
- Use windows, volumes, and immersive spaces according to the content’s spatial need; do not make ordinary 2D UI spatial without a benefit.
- Keep gaze targets sufficiently sized and separated. Apple’s current button guidance calls for a 60 × 60 point hit region.
- Preserve environmental awareness and user control. Avoid head-locked content and involuntary world motion.
- Use system glass/material behavior for windows and controls rather than recreating it as a flat visual effect.
- Test seated/standing context, lighting, distance, accessibility, and transitions into and out of immersion.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos>

## Cross-platform frameworks on Apple devices

React Native, Flutter, Unity, and other frameworks do not erase the host platform.

- Select behavior by runtime platform where conventions differ.
- Map Apple concepts to the framework’s native/semantic components, but verify what the framework actually exposes.
- Do not name a framework widget as if it automatically guarantees HIG alignment.
- Test the compiled app with Apple accessibility tools, real input methods, text scaling, and system settings.
- Bridge to platform APIs only when the benefit justifies maintenance and availability handling.

## Apple-inspired work on web, Android, or Windows

Transfer principles, not platform chrome:

- Preserve browser/host navigation, focus, menus, shortcuts, back behavior, and control semantics.
- Use the host platform’s accessible target sizes and typography conventions.
- Use product branding rather than Apple marks or copied product-page motifs.
- Label web approximations of materials and motion as adaptations, not native equivalence.

## Multi-platform acceptance matrix

For each supported target, record:

| Concern | Questions |
| --- | --- |
| Window/viewport | What are the smallest and largest useful sizes? Can it resize live? |
| Input | Can every essential task be completed with each supported input? |
| Navigation | Does back/close/escape match the host? Is location preserved? |
| Text | Does user-selected size, zoom, localization, and RTL work? |
| Appearance | Light, dark, contrast, transparency, and environmental changes? |
| State | Does selection, focus, loading, error, offline, and restoration survive adaptation? |
| Comfort | Reach, viewing distance, gaze, motion, and repeated gesture load? |
| Performance | Does feedback remain prompt under realistic data and hardware? |
