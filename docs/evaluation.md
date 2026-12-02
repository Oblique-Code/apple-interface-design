# Evaluation guide

Static validation proves packaging consistency, not skill quality. Use this process before calling a release stable.

## 1. Trigger evaluation

Data: `tests/trigger-evals.json`

For each target agent/client:

1. Install the skill in a clean project with a realistic set of neighboring skills.
2. Run each prompt in a fresh session at least three times.
3. Record whether `SKILL.md` loaded.
4. Calculate precision, recall, false positives, and false negatives.
5. Optimize the frontmatter description against a training subset.
6. Re-run held-out trigger cases; do not report training accuracy as generalization.

Suggested release targets:

- recall ≥ 0.90 on should-trigger cases;
- precision ≥ 0.90 across the full set;
- zero false triggers for fruit, company finance, backend, and strict non-Apple design-system prompts.

Expand the set whenever a real false trigger occurs.

## 2. Output-quality evaluation

Data: `tests/quality-evals.json`

For each case:

1. Run a no-skill baseline and save the complete output/artifact.
2. Run with the skill in a fresh session using the same model/tool conditions.
3. Randomize labels and have at least two reviewers grade each assertion independently.
4. Resolve disagreements and record failure examples, not only totals.
5. Add a regression case before changing instructions.

Score each assertion:

- `1`: clearly satisfied;
- `0.5`: partially satisfied or only implicit;
- `0`: absent or contradicted.

Track:

- assertion pass rate;
- blocker rate (fabricated exact values, copied/restricted assets, inaccessible implementation, platform mismatch);
- output length and references loaded;
- with-skill improvement over baseline.

## 3. Artifact-based cases

Text-only prompts are not enough. Maintain small authorized fixtures for:

- a SwiftUI app with deliberate Dynamic Type and VoiceOver defects;
- an iPad adaptive-layout case;
- a macOS window/menu/keyboard case;
- a web dashboard with fake system chrome, material misuse, and focus defects;
- an interruptible sheet with velocity and activation bugs;
- a strong design that should receive few findings.

Do not include Apple copyrighted UI kits or screenshots as fixtures. Use original demo content and assets.

## 4. Reference-routing evaluation

For each quality case, record the files the agent opened. A pass requires:

- all necessary references loaded;
- unrelated references not loaded;
- `references/sources.md` loaded for volatile/exact claims;
- the full library never loaded without a full-skill maintenance task.

## 5. Freshness evaluation

After a source review:

- add one case for every materially changed Apple rule;
- check that old guidance is absent or clearly historical;
- verify direct URLs and source date;
- run quality cases that depend on changed behavior.

## 6. Reporting template

```text
Release: <version>
Date: <date>
Clients/models: <list>
Trigger precision / recall: <values>
Quality baseline / skill: <values>
Blockers: <count and links>
Median references loaded: <value>
Known weak platforms/modes: <list>
Reviewer agreement: <value>
Decision: release / revise / block
```

Publish methodology and failures with benchmark claims. “Best” requires reproducible comparison, not repository size or star count.
