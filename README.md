<div align="center">

# Apple Interface Design

**Evidence-aware design guidance for Apple platforms, cross-platform apps, and Apple-inspired interfaces.**

[![Website](https://img.shields.io/badge/created%20by-Oblique%20Code-111?style=flat-square)](https://obliquecode.com/)
[![CI](https://img.shields.io/github/actions/workflow/status/Oblique-Code/apple-interface-design/ci.yml?branch=main&style=flat-square&label=tests)](https://github.com/Oblique-Code/apple-interface-design/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-MIT-111?style=flat-square)](LICENSE)
[![Contributions](https://img.shields.io/badge/contributions-welcome-2f7d32?style=flat-square)](CONTRIBUTING.md)

</div>

---

> **Initially created by [Oblique Code](https://obliquecode.com/). Built in the open with community contributors.** Anyone can use, study, fork, discuss, and propose improvements under the MIT License.

`apple-interface-design` is an Agent Skill for designing, implementing, improving, and reviewing Apple-platform and Apple-inspired interfaces. It keeps current Apple guidance, external standards, cross-platform adaptations, and design judgment clearly separated.

> **Independent and unofficial.** This project is not affiliated with or endorsed by Apple Inc. It links to Apple documentation but does not bundle Apple’s HIG, fonts, symbols, UI kits, screenshots, or other assets.

## Why this exists

Existing Apple-design skills tend to specialize in only one part of the problem:

- motion skills explain springs and direct manipulation but not complete platform design;
- HIG mirrors provide coverage but are large, quickly stale, and can create redistribution questions;
- visual presets turn one palette, font, radius, or glass recipe into a false universal rule;
- many skills lack trigger evals, evidence limits, source policy, and CI.

This project combines a lean router, original summaries, primary-source links, platform-specific guidance, deterministic validation, and checked-in evaluation cases.

## What makes it different

- **Target-aware:** distinguishes iOS, iPadOS, macOS, watchOS, tvOS, visionOS, cross-platform Apple apps, web, Android, and design artifacts.
- **Mode-aware:** routes fact lookup, new build, improvement, and review differently.
- **Evidence-aware:** labels claims `APPLE`, `STANDARD`, `ADAPTATION`, or `HOUSE`.
- **Freshness-aware:** exact and current facts are checked against primary sources or marked unverified.
- **Copyright-conscious:** paraphrases and links instead of mirroring Apple text or assets.
- **Progressively disclosed:** `SKILL.md` stays concise and loads one-level references only when needed.
- **Review-honest:** screenshots cannot prove contrast, focus order, VoiceOver, Dynamic Type, or motion by themselves.
- **Host-platform respectful:** transfers principles to web or Android without painting fake Apple chrome.
- **Testable:** includes positive/negative trigger cases, output-quality cases, an offline verifier, contrast tests, and CI.
- **Community-developed:** public governance, contribution paths, transparent decisions, and a route from contributor to maintainer.

## Repository layout

```text
apple-interface-design/
├── SKILL.md                         # Router, workflows, evidence policy, completion gate
├── references/
│   ├── foundations.md              # Principles, hierarchy, type, color, access, writing, brand
│   ├── platforms.md                # iOS/iPadOS/macOS/watchOS/tvOS/visionOS and inputs
│   ├── components-and-patterns.md  # Navigation, controls, presentation, forms, states
│   ├── materials.md                # Liquid Glass, standard materials, web boundary
│   ├── motion.md                   # Direct manipulation, interruption, reduced motion
│   ├── implementation.md           # SwiftUI/UIKit/AppKit/RN/Flutter/web/Electron/Figma
│   ├── web-translation.md          # Browser semantics, licensing, anti-imitation boundary
│   ├── review-rubric.md            # Artifact limits, severity, confidence, scoring
│   └── sources.md                  # Primary links, freshness protocol, claim policy
├── assets/                         # Review template and optional generic web tokens
├── scripts/                        # Dependency-free verification and contrast helper
├── tests/                          # Trigger, quality, and deterministic tests
├── examples/                       # Original design-brief and review examples
├── docs/                           # Research, architecture, evaluation, release process
├── GOVERNANCE.md                   # Community roles and decision-making
├── MAINTAINERS.md                  # Current project stewards
└── CONTRIBUTING.md                 # How anyone can participate
```

## Install

### Skills installer

```bash
npx skills add Oblique-Code/apple-interface-design
```

### Local clone

```bash
git clone https://github.com/Oblique-Code/apple-interface-design.git
npx skills add ./apple-interface-design
```

### GitHub Packages (npm)

Each tagged release is also published as `@oblique-code/apple-interface-design` on GitHub Packages. GitHub Packages requires a personal access token with `read:packages`, even for public packages:

```bash
echo "@oblique-code:registry=https://npm.pkg.github.com" >> .npmrc
npm install @oblique-code/apple-interface-design
```

The skill is then in `node_modules/@oblique-code/apple-interface-design/`; copy or symlink that folder into your client's skill directory.

Or copy/symlink the whole folder into the skill directory used by an Agent Skills-compatible client. Keep the directory name `apple-interface-design` so it matches the `name` field in `SKILL.md`.

Common project-local convention:

```text
.agents/skills/apple-interface-design/
```

Restart the client or session when its skill catalog loads only at startup.

## Example prompts

```text
Review this SwiftUI checkout flow for iPhone and iPad. Separate measured issues,
current Apple guidance, and your own craft recommendations.
```

```text
Make this React dashboard feel Apple-quality without copying macOS chrome or
using restricted fonts. Preserve our brand and browser conventions.
```

```text
Fix this draggable sheet: it jumps when re-grabbed, loses release velocity, and
does not respect reduced motion.
```

```text
Which material should this visionOS control use? Verify the current primary
source and state API/OS availability separately from design guidance.
```

```text
Audit these screenshots, but do not infer exact contrast, hit sizes, screen-reader
order, or runtime behavior that the screenshots cannot prove.
```

## Verification

Node.js 20 or later is required only for maintainer scripts. The skill guidance itself is dependency-free.

```bash
npm test
```

When the Agent Skills reference CLI is available:

```bash
skills-ref validate .
```

Check two opaque hex colors:

```bash
npm run contrast -- "#5d6470" "#ffffff"
```

The contrast helper rejects alpha colors because a meaningful result requires compositing against the actual background.

## Evaluation status

The repository includes an evaluation plan and datasets, but checked-in prompts are not proof of model performance. Before v1.0, they must run across target clients/models with no-skill baselines and blinded human grading.

See [the evaluation guide](docs/evaluation.md).

## Source and freshness policy

- Last human source review: **2026-12-01**.
- Primary source map: [references/sources.md](references/sources.md).
- Review after major Apple design/OS announcements and whenever relevant HIG change logs move.
- Store original paraphrases and links, not Apple page bodies or images.
- Label implementation defaults as `HOUSE`; never turn them into “Apple specs.”

## Open contribution model

Everyone is welcome to contribute. You do not need to work for Oblique Code, receive an invitation, or transfer copyright.

- **Small fix:** open a pull request directly.
- **New rule or behavior:** open an issue with a real failure case and source/evidence.
- **Large change:** start a public proposal before implementation.
- **Security issue:** use private vulnerability reporting rather than a public issue.
- **Ongoing participation:** active, trusted contributors can be nominated as maintainers.

Start with [CONTRIBUTING.md](CONTRIBUTING.md), then read [GOVERNANCE.md](GOVERNANCE.md) for how decisions and maintainer roles work.

High-value contributions include:

- a real failure case plus a regression eval;
- a correction linked to a current primary source;
- platform behavior verified in an original running fixture;
- accessibility, localization, RTL, input, privacy, or state coverage;
- clearer boundaries between official guidance and adaptation;
- lower context cost without losing decision quality.

Do not submit copied HIG text, Apple screenshots, SF font or symbol files, UI-kit assets, secrets, or unlicensed third-party material.

## Stewardship and credit

- **Founding creator and steward:** [Oblique Code](https://obliquecode.com/) · [@Oblique-Code](https://github.com/Oblique-Code)
- **Maintainers:** listed in [MAINTAINERS.md](MAINTAINERS.md)
- **Community contributors:** recognized in Git history and the [GitHub contributors graph](https://github.com/Oblique-Code/apple-interface-design/graphs/contributors)

Oblique Code’s founding role does not limit the MIT rights to use, fork, modify, or redistribute the project. Merge and release access remains with maintainers so reviews, security, licensing, and source quality stay accountable.

## License and notice

Original project content is available under the [MIT License](LICENSE), copyright Oblique Code and contributors. See [NOTICE.md](NOTICE.md) for authorship, Apple-content, trademark, third-party-material, and non-affiliation boundaries.

The MIT License does not grant rights to Apple’s documentation, marks, fonts, symbols, templates, images, or other resources.

---

<div align="center">
<sub>Initially created by <a href="https://obliquecode.com/">Oblique Code</a>. Improved by everyone who contributes.</sub>
</div>
