# Example: evidence-aware review excerpt

## Scope

- **Target:** Web, React
- **Artifact:** One desktop screenshot plus source for the navigation component
- **Task reviewed:** Switch workspaces and open a project
- **Evidence limits:** No running build; keyboard order, computed contrast, responsive states, and motion are not verified

## Verdict

**Conditional.** The page has a clear project hierarchy and restrained visual system. The current navigation implementation creates a confirmed semantic problem, while the screenshot only suggests—not proves—two contrast and resize risks.

## High-impact finding

### [High · Confirmed · STANDARD] Workspace switcher is a clickable generic container

- **Evidence:** `WorkspaceSwitcher.tsx:42` attaches `onClick` to a `div` with no role, keyboard handler, expanded state, or popup relationship.
- **Impact:** Keyboard and screen-reader users may be unable to open or understand the workspace menu.
- **Fix:** Use a semantic `button`; expose accessible name and `aria-expanded`; connect it to a menu implementation with managed focus and Escape/return-focus behavior.
- **Verify:** Complete open, move, select, dismiss, and focus-return paths with keyboard and a screen reader.
- **Source:** STANDARD — <https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/>

## Suspected issue

### [Medium · Suspected · STANDARD] Secondary text may not meet the project contrast target

- **Evidence:** The screenshot shows light gray metadata over white, but no computed colors or opacity are available.
- **Impact:** If measured contrast is low, project metadata may be difficult to read.
- **Fix:** Inspect computed foreground and effective background in every state; adjust the semantic secondary-content token only if it misses the project’s WCAG target.
- **Verify:** Record computed ratios in light/dark and default/disabled states.
- **Source:** STANDARD — <https://www.w3.org/TR/WCAG22/#contrast-minimum>

## What works

- Project names, status, and actions are grouped without wrapping every row in a decorative card.
- The selected workspace is visible and the product brand remains distinct; no fake macOS chrome is used.

The example does not call the UI “HIG-compliant,” invent screenshot measurements, or label the semantic web issue as an Apple violation.
