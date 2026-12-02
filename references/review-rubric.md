# Review rubric

Use this for code, rendered UI, screenshots, prototypes, and Figma. A review is evidence-based triage, not a hunt for stylistic violations.

## 1. Declare the evidence

| Artifact | Can support | Cannot prove alone |
| --- | --- | --- |
| Screenshot | Visual hierarchy, visible copy, approximate grouping, obvious clipping | Exact contrast, hit regions, focus order, semantics, dynamic type, motion, input behavior |
| Figma/design file | Tokens, measured layout, defined variants, prototype paths | Runtime semantics, performance, system settings, real assistive technology |
| Source code | Intended components, tokens, states, accessibility properties | Final rendering, computed contrast, focus order under all states, interaction feel |
| Running build | Rendering, state transitions, input, computed values, performance | Every unvisited state or unsupported device |
| Video | Motion path and timing, visible feedback | Keyboard/screen-reader semantics, exact values, interruption unless demonstrated |

State missing evidence as a limitation, not a defect.

## 2. Evidence classes

Tag each finding:

- **APPLE** — current official Apple design/developer source, linked.
- **STANDARD** — applicable accessibility or web/platform standard, linked.
- **ADAPTATION** — reasoned translation to another platform/framework.
- **HOUSE** — product/design recommendation or implementation default.

If a claim has no source, do not word it as an Apple rule.

## 3. Review lenses

Review in this order.

### A. Safety, trust, and accessibility

Check:

- essential actions operable with supported inputs and assistive technology;
- meaningful name, role, value, state, order, focus, and error announcement;
- measured contrast and non-color alternatives;
- text scaling/reflow, language, RTL, captions/transcripts, and timing;
- reduced motion/transparency and increased-contrast behavior;
- permission context, privacy explanation, destructive consequences, undo/recovery;
- no loss of data or trapped flow.

A screenshot-only review can identify suspected risks but must request runtime/code evidence before claiming semantic failure.

### B. Task and information architecture

Check:

- screen/flow has a clear primary job;
- navigation matches hierarchy and preserves location/back path;
- action priority is clear without hiding essential choices;
- controls sit near the content they affect;
- loading, empty, error, offline, success, and restoration are designed;
- modal presentation is necessary and escapable.

### C. Platform and input fidelity

Check:

- target platform and form factor are explicit;
- standard components and expected placement/behavior are used where appropriate;
- safe areas, windows, menus, shortcuts, remote focus, gaze, Crown, Pencil, or other relevant inputs work;
- layout adapts by available space without changing core meaning;
- a web/Android experience keeps host conventions instead of imitating Apple chrome.

### D. Visual system and content

Check:

- semantic type/color/surface/action/status roles;
- hierarchy through order, alignment, grouping, and whitespace before decoration;
- light/dark/contrast behavior and actual computed contrast;
- icon family, weight, alignment, and accessible labels;
- concise, specific, consistent copy and recoverable error language;
- materials used for layer meaning rather than fashion.

### E. Motion, feedback, and performance

Check:

- feedback begins promptly and action commits at the correct event;
- direct manipulation tracks input and preserves grab offset;
- gesture-driven settling starts from current presentation state and remains interruptible;
- enter/exit preserves spatial continuity and focus;
- reduced motion keeps meaning;
- realistic content/hardware shows acceptable responsiveness and no material-induced jank.

### F. Product craft and originality

Check:

- product identity comes from the subject, audience, content, and voice;
- one or a few deliberate moments carry character while routine UI stays clear;
- choices are not generic AI defaults or copied Apple marketing motifs;
- alignment, copy, state details, and edge cases feel finished;
- restraint has not hidden information or flattened the brand.

This lens is usually HOUSE judgment. Say so.

## 4. Severity and confidence

### Severity

- **Blocker:** prevents completion, causes data loss/safety/privacy harm, makes an essential task inaccessible, or has a confirmed legal/platform-release issue.
- **High:** substantial friction, an important platform convention break, unreadable/operability risk, or missing recovery/state.
- **Medium:** localized usability or consistency problem with a clear workaround.
- **Low:** polish or edge case with limited impact.

Do not automatically call every accessibility issue a Blocker; severity depends on affected task and evidence. Do not downgrade an essential inaccessible action because it affects fewer people.

### Confidence

- **Confirmed:** measured or reproduced in a running artifact/source.
- **Strong:** direct evidence supports the conclusion, with a small unverified edge.
- **Suspected:** screenshot/prose suggests a risk; additional evidence is required.

Rank by severity, then confidence, then fix leverage.

## 5. Finding contract

Every finding contains:

```text
[Severity · Confidence · Source class] Short title
Evidence: <location, state, measurement, or reproduction>
Impact: <person/task consequence>
Fix: <specific change in the user’s framework>
Verify: <test that proves the fix>
Source: <primary URL or “HOUSE judgment”>
```

Avoid vague findings such as “improve hierarchy,” “make it more Apple,” or “add accessibility.”

## 6. Scoring, only when requested

Prefer findings over a score. If the user requests one, score 100 points:

| Area | Points |
| --- | ---: |
| Safety, trust, accessibility | 30 |
| Task and information architecture | 20 |
| Platform and input fidelity | 20 |
| Visual system and content | 15 |
| States, motion, feedback, performance | 10 |
| Craft and originality | 5 |

Hard caps:

- Confirmed Blocker: total cannot exceed 59.
- Essential task inaccessible to a supported input: Accessibility area cannot exceed 10/30.
- No evidence for runtime behavior: do not award untested behavior points; mark them `Not evaluated` and show a provisional denominator.
- Cross-platform adaptation is not penalized for differing from Apple when it correctly follows its host platform.

A score is a local review instrument, never “Apple certification.”

## 7. Review workflow

1. State target, artifact, review scope, and evidence limits.
2. Reproduce the primary task and relevant states when possible.
3. Load only relevant references and current primary sources.
4. Record measured observations before recommendations.
5. Group duplicate symptoms under their root cause.
6. Report Blocker/High findings first; do not fill empty sections.
7. Include specific strengths.
8. Provide a sequenced fix plan: access/trust → flow → platform → states → visual/craft.
9. Define verification for every Blocker/High finding.
10. Use `assets/review-report.md` as the report template.

## 8. Reviewer anti-patterns

- Calling preference a HIG violation.
- Quoting exact ratios or dimensions from visual inspection.
- Applying iOS guidance to macOS, web, or Android without translation.
- Treating a framework widget name as proof of accessible behavior.
- Finding twenty low-impact issues while missing a broken task.
- Penalizing product branding because it does not look like an Apple app.
- Recommending more glass, cards, blue, rounded corners, or animation by default.
- Reporting no strengths, which encourages regression.
- Scoring untested areas as if they passed.
