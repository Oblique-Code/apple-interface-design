# Releasing

`apple-interface-design` uses semantic versioning, a hand-written changelog, Git tags, and a versioned ZIP with a SHA-256 checksum.

Only maintainers with release access publish a release. Anyone can prepare and review the release pull request.

## Version policy

| Change | Bump | Example |
| --- | --- | --- |
| Typo, source-link repair, or internal script fix with no behavior change | Patch | `0.1.0` → `0.1.1` |
| New compatible guidance, reference, platform coverage, or eval behavior | Minor | `0.1.1` → `0.2.0` |
| Removed/renamed workflow, changed evidence policy, or incompatible behavior | Major | `0.x` → `1.0.0` after stability criteria |

Before v1.0, call out behavioral changes prominently even when semantic versioning permits them in a minor release.

## Prepare a release

1. Run the source freshness protocol in `references/sources.md` for affected areas.
2. Move relevant `CHANGELOG.md` entries from `Unreleased` into a dated version section.
3. Update the version in:
   - `SKILL.md` metadata;
   - `package.json` and `package-lock.json`;
   - `CITATION.cff`.
4. Run:

   ```bash
   npm test
   skills-ref validate .
   ```

5. Complete [release-checklist.md](release-checklist.md).
6. Open a release pull request with benchmark results and known limitations.
7. After merge, create and push an annotated tag:

   ```bash
   git tag -a v0.2.0 -m "release: v0.2.0"
   git push origin v0.2.0
   ```

The release workflow validates the tagged source, creates `apple-interface-design-vX.Y.Z.zip` with a top-level folder, writes its `.sha256`, and attaches both to the GitHub release.

## Release notes

Release notes include:

- affected modes and platforms;
- material guidance/source changes;
- trigger and quality eval results;
- breaking or behavior-changing instructions;
- community contributors and reviewers;
- known limitations and untested areas;
- archive checksum.

Do not describe a release as official, Apple-certified, pixel-perfect, or “the best” without reproducible evidence and appropriate qualification.

## Hotfixes

For a security or seriously harmful guidance issue:

1. follow the private/accelerated process in `SECURITY.md` and `GOVERNANCE.md`;
2. patch the latest supported release;
3. add a non-sensitive regression test;
4. publish an advisory and release notes when disclosure is safe.

## Release ownership

Oblique Code is the founding release steward. Release access can be granted to community maintainers under `GOVERNANCE.md`; employment by Oblique Code is not required.
