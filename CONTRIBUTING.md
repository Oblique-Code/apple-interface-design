# Contributing

Thank you for helping improve `apple-interface-design`.

The project was initially created by [Oblique Code](https://obliquecode.com/) and is open to contributions from everyone. You do not need to be affiliated with Oblique Code, receive an invitation, or assign your copyright.

## Ways to contribute

Contributions are more than code. Useful participation includes:

- reporting a false trigger, missed trigger, or weak output;
- correcting stale guidance with a current primary source;
- adding an authorized test fixture or evaluation case;
- reviewing pull requests for platform behavior, accessibility, or language;
- improving instructions, examples, translations, tooling, or documentation;
- testing the skill in another Agent Skills client;
- helping triage issues and welcome contributors.

## Quick start

1. Fork the repository.
2. Create a focused branch:

   ```bash
   git checkout -b fix/clear-description
   ```

3. Make the smallest coherent change.
4. Add or update a regression case when behavior changes.
5. Run:

   ```bash
   npm test
   ```

6. If available, also run:

   ```bash
   skills-ref validate .
   ```

7. Open a pull request using the template.

Small corrections can go directly to a pull request. For major scope, governance, licensing, architecture, or evidence-policy changes, open a proposal issue first. See [GOVERNANCE.md](GOVERNANCE.md).

## What makes a strong contribution

1. It starts from a demonstrated failure, source change, or real task—not only a longer style manifesto.
2. It preserves the boundary between `APPLE`, `STANDARD`, `ADAPTATION`, and `HOUSE` guidance.
3. It uses current primary sources and original wording.
4. It keeps Apple-native behavior distinct from web, Android, and cross-platform adaptations.
5. It treats accessibility, states, localization, input, privacy, and recovery as core design.
6. It spends context carefully. A shorter rule that changes a decision is better than repeated background.

## Source requirements

Acceptable evidence, in order:

- current Apple design/developer documentation for `APPLE` claims;
- versioned standards for `STANDARD` claims;
- framework/platform documentation plus tested behavior for implementation facts;
- clearly labeled practitioner judgment for `ADAPTATION` or `HOUSE` guidance.

Do not upgrade a conference example, third-party blog, screenshot measurement, framework default, or competing skill’s wording into an official rule.

## Copyright, license, and contribution terms

By submitting a contribution, you confirm that:

- the work is yours to submit, or you have documented permission and compatible licensing;
- you license your contribution under this repository’s MIT License;
- you understand that the public Git history identifies the contribution and author account;
- you are not transferring copyright to Oblique Code or another maintainer.

The project currently requires **no contributor license agreement and no copyright assignment**.

Do not contribute:

- copied or lightly transformed HIG page bodies;
- Apple screenshots, illustrations, UI-kit frames, icons, or production templates;
- SF font files or SF Symbols files;
- Apple marketing copy, product images, or hardware silhouettes;
- third-party skill text/code without compatible licensing, required attribution, and a documented reason;
- secrets, customer data, private designs, or unapproved proprietary artifacts.

Short quotations should be exceptional, necessary, attributed, and linked. Prefer original paraphrase.

## Evaluation requirements

Behavior changes should add a case to one of:

- `tests/trigger-evals.json` for activation behavior;
- `tests/quality-evals.json` for fact/build/improve/review behavior;
- deterministic unit tests for scripts.

An assertion should describe observable behavior, not demand exact phrasing. If a runtime claim cannot be proven statically, describe the authorized fixture and actual platform test.

## Writing style

- Use direct, testable instructions.
- Name the target platform and input method.
- Explain why a rule affects a person or task.
- Avoid `always` and `never` unless the boundary is genuinely categorical.
- Label implementation numbers as `HOUSE` unless a primary source makes them normative for the stated context.
- Use respectful, people-first, neutral language.
- Do not claim Apple affiliation, endorsement, certification, or pixel-perfect equivalence.

## File ownership

- `SKILL.md`: routing, workflows, and rules needed on every activation.
- `references/foundations.md`: cross-cutting design/accessibility/content principles.
- `references/platforms.md`: platform and input differences.
- `references/components-and-patterns.md`: component/pattern selection.
- `references/materials.md`: material/Liquid Glass decisions and fallback.
- `references/motion.md`: motion and direct manipulation.
- `references/implementation.md`: framework mapping.
- `references/web-translation.md`: browser/desktop-web boundary.
- `references/review-rubric.md`: audit evidence, severity, confidence, reporting.
- `references/sources.md`: primary URLs and freshness protocol.
- `assets/`: output resources, never hidden instruction copies.
- `scripts/`: deterministic, dependency-light verification.
- `tests/`: trigger and quality regression cases.

If two files could own a rule, put it in the narrower file and route to it from `SKILL.md`.

## Source refresh pull requests

A refresh pull request must:

1. list official pages and change-log dates reviewed;
2. explain material changes in original words;
3. update the human review date only after the source protocol runs;
4. add/update evals for behavior that changed;
5. avoid importing third-party page bodies or media;
6. bump the version when public behavior changes.

## Pull request review

Maintainers review for scope, evidence, user impact, provenance, tests, and context cost. Reviewers may request changes even when the underlying idea is sound. Significant decisions follow the public process in `GOVERNANCE.md`.

A typical pull request includes:

```text
Problem / source change:
Evidence class and primary links:
Behavior changed:
Eval added or updated:
Runtime/platform testing:
Copyright/provenance check:
Known limitations:
```

## Recognition and maintainership

Contributors are credited through Git history and the [contributors graph](https://github.com/Oblique-Code/apple-interface-design/graphs/contributors). Sustained contributors can be nominated as maintainers; employment by Oblique Code is not required. See [MAINTAINERS.md](MAINTAINERS.md) and [GOVERNANCE.md](GOVERNANCE.md).

## Conduct and security

Participation is governed by [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Report vulnerabilities privately according to [SECURITY.md](SECURITY.md).
