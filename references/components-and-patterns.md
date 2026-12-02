# Components and patterns

Choose components from task semantics and platform conventions, not from a desired screenshot.

## Navigation

### Hierarchical navigation
Use a navigation stack or equivalent when people move from a collection or summary into increasing detail. Preserve a clear back path and state when returning.

### Top-level destinations
Use a tab structure for a small set of peer destinations people switch among frequently. Tabs navigate; they do not perform one-off actions. Keep destination identity stable as the layout adapts.

On wider Apple layouts, a tab structure may adapt to a sidebar or split view. Make adaptation preserve destinations, selection, and deep-link behavior.

### Sidebars and split views
Use a sidebar for persistent, scannable hierarchy and a split view when simultaneous parent/detail context improves the task. Collapse gracefully at compact widths; do not merely shrink columns.

### Toolbars and menus
Toolbars hold frequent actions in the current context. Menus hold additional or less frequent commands. On macOS, commands also need appropriate menu-bar and keyboard access.

### Search
Give search prominence proportional to its role. Preserve the query and result context across navigation where useful. Design no-results, loading, error, filter, recent-search, and keyboard behavior.

Primary source index:
<https://developer.apple.com/design/human-interface-guidelines/components/navigation-and-search>

## Actions and controls

- Start from the closest standard control. Custom styling must retain role, state, hit region, focus, labels, keyboard behavior, and accessibility APIs.
- Give the likely primary action clear emphasis, but avoid making many actions compete at the same level.
- A destructive action names the consequence and is never visually confused with the safe default.
- Use a toggle for an immediately applied binary setting; use a button when an action occurs; use a checkbox only where the host convention supports independent choices.
- Use segmented controls for a small set of closely related modes or views, not top-level app navigation.
- Labels should be specific verbs for actions and nouns for destinations or objects.
- Icon-only actions require an accessible name and a symbol that remains understandable without brand familiarity.

APPLE: Apple’s Buttons page specifies at least a 44 × 44 point hit region for buttons, and 60 × 60 points on visionOS. Verify target guidance for other controls and platforms rather than applying this as a universal visible size.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/buttons>

## Presentation choices

| Need | Prefer | Avoid |
| --- | --- | --- |
| A compact list of commands | Menu/context menu | A custom mini-modal with no keyboard semantics |
| Lightweight contextual information or choices | Popover | A full-screen flow that loses context |
| A focused, self-contained subordinate task | Sheet | Stacking multiple sheets or hiding escape |
| A rare decision that must block progress | Alert/dialog | Alerts for ordinary feedback or recoverable deletion |
| Temporary status or undo | Inline status or nonblocking notice | Auto-dismissing essential information |
| Deep task with its own hierarchy | Navigation or separate window | Forcing everything into one modal |

Presentation must have an obvious exit, predictable focus behavior, state restoration, and a response to Escape/back/system dismissal.

Primary source index:
<https://developer.apple.com/design/human-interface-guidelines/components/presentation>

## Forms and data entry

- Prefer selection and system-provided data over retyping when privacy and intent allow it.
- Use the correct keyboard/input configuration, autocomplete semantics, and validation timing.
- Keep labels persistent; a placeholder is not a durable label.
- Validate near the source of the error and preserve entered values.
- Announce errors and state changes to assistive technology; move focus only when it helps recovery.
- Support paste, password managers, hardware keyboard, and expected submit behavior.
- Group related fields and reveal conditional fields without losing context.
- Destructive changes should be reversible or clearly confirmed when irreversible.

Primary sources:

- <https://developer.apple.com/design/human-interface-guidelines/entering-data>
- <https://developer.apple.com/design/human-interface-guidelines/text-fields>

## Lists, tables, collections, and charts

- Choose a list for scannable rows, a table for aligned multi-column comparison, and a collection/grid for visually distinct items.
- Keep selection, sorting, filtering, editing, reordering, disclosure, and row actions consistent with the platform.
- Let rows grow for large text and translated content.
- Do not make every row a separate decorative card when grouping and separators communicate structure better.
- Charts need a text equivalent, units, clear scales, non-color cues, and accessible data inspection.
- Empty and partial data are intentional states, not exceptions.

## Loading, empty, error, offline, and success

Design states as part of the component contract.

- **Loading:** show structure or progress promptly; use determinate progress when meaningful; do not fake precision.
- **Empty:** distinguish first use, no results, filtered-out data, and removed data; offer the next useful action.
- **Error:** preserve context and input; explain recovery; include retry only when retry can help.
- **Offline:** say what remains available and whether changes will sync.
- **Success:** confirm at the place of action; avoid interrupting routine success with a modal.
- **Disabled:** use only when the reason is discoverable. Sometimes leaving an action enabled and explaining unmet requirements is clearer.

Primary sources:

- <https://developer.apple.com/design/human-interface-guidelines/loading>
- <https://developer.apple.com/design/human-interface-guidelines/feedback>

## Undo, confirmation, and destructive work

- Prefer undo for frequent, recoverable actions.
- Confirm when an action is difficult or impossible to reverse, has broad consequences, or creates a serious commitment.
- Name the object and consequence; avoid generic “Are you sure?” copy.
- Make the safe escape clear and preserve focus/context after cancellation.
- Do not use color as the only indication of danger.

Primary source: <https://developer.apple.com/design/human-interface-guidelines/undo-and-redo>

## Onboarding, accounts, and permissions

- Let people reach value quickly. Teach through the task rather than a long feature tour.
- Ask for sign-in only when account value or synchronization requires it; preserve a guest path when the product permits one.
- Request permissions in context, after explaining the direct benefit and alternatives.
- Handle denial gracefully and show how to continue or change the setting later.
- Never imitate a system permission alert before triggering it in a way that confuses source or intent.
- Do not request data “for later” without a current need.

Primary sources:

- <https://developer.apple.com/design/human-interface-guidelines/onboarding>
- <https://developer.apple.com/design/human-interface-guidelines/privacy>
- <https://developer.apple.com/design/human-interface-guidelines/managing-accounts>

## Input equivalence

For every essential action, list supported paths:

- touch or direct gesture;
- visible control alternative;
- keyboard/shortcut where relevant;
- pointer/hover/focus behavior;
- remote/focus engine on tvOS;
- eyes/gesture alternatives on visionOS;
- voice, switch, or assistive technology semantics.

A gesture can accelerate an action but should not be its only discoverable route.

## Component acceptance checklist

- [ ] Correct semantic component and platform placement.
- [ ] Visible and accessible label, role, value, and state.
- [ ] Default, hover/focus where relevant, pressed, selected, disabled, loading, error, and destructive states.
- [ ] Comfortable hit region and separation for the target input.
- [ ] Keyboard, back/Escape, focus entry/return, and assistive technology behavior.
- [ ] Large text, long copy, RTL, narrow/wide layout, light/dark/contrast appearance.
- [ ] Immediate feedback without premature action commitment.
- [ ] No hidden critical action, gesture-only path, or color-only meaning.
