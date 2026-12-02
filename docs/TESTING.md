# Testing

Testing has four layers. Passing static checks does not prove that a model uses the skill well.

## 1. Deterministic repository checks

Requires Node.js 20 or later:

```bash
npm test
```

This runs:

- unit tests for the opaque-color contrast helper;
- Agent Skill frontmatter/name/version checks;
- package authorship and canonical repository checks;
- required-file and local-link checks;
- trigger/quality eval schema checks;
- Apple-asset binary guardrails;
- notice, license, governance-credit, and contribution-model checks;
- selected token contrast checks.

No network access or runtime package install is required.

## 2. Agent Skills specification validation

When the reference CLI is available:

```bash
skills-ref validate .
```

This checks the official format separately from the project’s stricter rules.

## 3. Trigger evaluation

Use `tests/trigger-evals.json` in fresh sessions with realistic neighboring skills. Run each case at least three times on every supported client and record whether `SKILL.md` loaded.

Do not tune against all cases and then report the same cases as held-out performance. Keep a validation set and add real false positives/negatives as regressions.

## 4. Output-quality evaluation

Use `tests/quality-evals.json` with:

- a no-skill baseline;
- the same model/tool conditions with the skill;
- randomized output labels;
- at least two human reviewers;
- explicit assertion scores and blocker tracking.

Full methodology: [evaluation.md](evaluation.md).

## Manual checklist before a release

- [ ] Install from a clean local clone using the documented command.
- [ ] Confirm the skill appears with the intended name and description.
- [ ] Run one fact, build, improve, and review task.
- [ ] Verify only relevant references load.
- [ ] Verify exact/current claims route to `references/sources.md`.
- [ ] Confirm web/Android cases preserve host conventions.
- [ ] Confirm screenshot-only reviews state evidence limits.
- [ ] Confirm a strong design receives a concise review.
- [ ] Confirm no output claims Apple affiliation, certification, or pixel-perfect equivalence.
- [ ] Inspect the release archive and checksum.
- [ ] Review all changed scripts and external links as supply-chain inputs.

## Adding a test

A good regression test:

- reproduces a real failure or source change;
- contains no secret, customer, private, or restricted material;
- describes observable behavior rather than exact wording;
- names the mode and platform where relevant;
- fails before the fix and passes after it;
- does not overfit one model’s phrasing.

Deterministic utility behavior belongs in `tests/*.test.mjs`. Model activation/output behavior belongs in the JSON eval sets.
