# Release checklist

## Scope and source

- [ ] Version and behavior changes are defined.
- [ ] Apple HIG index and affected page change logs were reviewed.
- [ ] Exact APIs/availability were checked in current developer documentation.
- [ ] `references/sources.md` review date is accurate.
- [ ] New official claims have direct primary links and original paraphrases.
- [ ] No Apple or third-party restricted assets/text were added.
- [ ] `NOTICE.md` and license/provenance remain accurate.

## Skill quality

- [ ] `SKILL.md` remains below 500 lines and within the intended activated context budget.
- [ ] Description has held-out positive and negative trigger coverage.
- [ ] References remain one level from `SKILL.md` and have explicit load conditions.
- [ ] New behavior has a trigger or quality regression case.
- [ ] No `APPLE`, `STANDARD`, `ADAPTATION`, or `HOUSE` boundary is blurred.
- [ ] Web/Android guidance preserves host-platform conventions.

## Verification

- [ ] `npm test` passes.
- [ ] `skills-ref validate .` passes using the current reference validator.
- [ ] Model-level trigger evals ran three times per case on target clients.
- [ ] Quality evals ran against a no-skill baseline with blinded grading.
- [ ] Runtime fixtures were tested where source/static review cannot prove behavior.
- [ ] Accessibility and native-platform practitioners reviewed material changes.

## Publication

- [ ] `SKILL.md`, `package.json`, `package-lock.json`, `CITATION.cff`, and changelog versions match.
- [ ] Installation URL and repository ownership are correct.
- [ ] Release notes list affected platforms, behavior, eval results, and known limitations.
- [ ] Tag/release is signed or otherwise follows project policy.
- [ ] No claim says “official,” “certified,” “best,” or “pixel-perfect” without reproducible evidence and qualification.
