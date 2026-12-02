# Architecture

## Product boundary

`apple-interface-design` is one domain skill with four workflows:

1. current fact lookup;
2. build;
3. improvement;
4. review.

It covers native Apple interfaces and explicit translations of Apple interaction/design principles to other hosts. It is not a general frontend skill, Apple marketing clone, component library, HIG mirror, or source of Apple assets.

## Progressive disclosure

### Tier 1: discovery

Only the frontmatter name and description load. The description includes native platforms, common Apple design terms, cross-platform translation, reviews, and gesture motion while avoiding unrelated uses of “Apple.”

### Tier 2: orchestration

`SKILL.md` classifies target, input, mode, artifact, and constraints; routes to references; defines evidence handling; and sets completion criteria.

### Tier 3: topic context

The agent reads one-level-deep references only when the task needs them:

```text
SKILL.md
├── references/foundations.md
├── references/platforms.md
├── references/components-and-patterns.md
├── references/materials.md
├── references/motion.md
├── references/implementation.md
├── references/web-translation.md
├── references/review-rubric.md
└── references/sources.md
```

Assets are output templates/defaults; scripts are deterministic maintenance aids. They do not load into the model context unless used.

## Evidence model

Every consequential rule belongs to one class:

- `APPLE`: current Apple primary source;
- `STANDARD`: external standard;
- `ADAPTATION`: cross-platform translation;
- `HOUSE`: product judgment or starting default.

This solves two recurring failure modes: presenting web approximations as native system behavior and presenting taste as HIG.

## Source strategy

The repository intentionally stores:

- original procedures;
- short paraphrases;
- direct primary-source URLs;
- the date of the last human source review.

It intentionally excludes:

- mirrored Apple HIG pages;
- Apple screenshots/illustrations;
- SF font files;
- SF Symbols files;
- Apple UI kits and production templates.

Volatile claims are verified live when possible. Offline answers mark exact details as unverified instead of guessing.

## Quality layers

1. **Static skill validation** — frontmatter, name/folder match, context size, required files, local links, eval schema, license/notice, asset policy.
2. **Deterministic utilities** — contrast calculation with unit tests; no alpha support unless compositing context is known.
3. **Trigger eval data** — positive and negative prompts, including ambiguous “Apple” uses.
4. **Quality eval data** — mode-specific assertions for evidence, platform boundaries, motion semantics, materials, and freshness.
5. **CI** — runs tests and verification on every push and pull request.
6. **Human/model benchmarking** — required before v1.0; intentionally not faked by static scripts.

## Why no HIG scraper

A scraper can detect changes but also encourages bulk redistribution and creates false confidence that transformed text is correct. This repository instead keeps a small source map and a human review protocol. A future change monitor may store only URLs, dates, hashes, and headings—never page bodies or images—after terms and rate limits are reviewed.

## Why generic web tokens exist

The optional CSS file demonstrates semantic roles, fallbacks, forced colors, and reduced preferences. Values are explicitly `HOUSE` defaults. The skill tells agents to reuse a project’s design system or change these values rather than treating them as Apple tokens.

## Why the review rubric uses confidence

Artifact types prove different facts. Confidence prevents a screenshot suspicion from becoming a fabricated exact violation and makes missing runtime evidence visible. Severity captures user impact; source class captures authority. A single score cannot replace these dimensions.

## Release criteria

A stable release needs:

- passing offline verification;
- source review date current for the release;
- trigger precision benchmarked on target clients;
- quality improvement measured against no-skill baselines;
- practitioner review for native platform and accessibility content;
- legal/provenance review;
- documented breaking changes and version bump.
