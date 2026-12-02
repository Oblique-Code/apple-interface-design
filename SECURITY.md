# Security policy

Agent Skills can influence file access, code execution, network access, and external actions. Treat skill changes like software supply-chain changes, not harmless prompt edits.

## Supported versions

Security fixes are applied to the latest release on the default branch. Before v1.0, APIs and instructions may change while fixes are developed.

## Report a vulnerability

Preferred: use GitHub’s private **Security → Report a vulnerability** flow for <https://github.com/Oblique-Code/apple-interface-design>.

If private reporting is unavailable, email [hello@obliquecode.com](mailto:hello@obliquecode.com) with the subject `apple-interface-design security`. Do not include secrets or affected-user data beyond what is necessary to reproduce the issue.

Include:

- affected version or commit;
- threat scenario and impact;
- reproduction with non-sensitive data;
- whether scripts, instructions, links, or a dependency are involved;
- suggested mitigation if known.

Please allow maintainers reasonable time to investigate and coordinate a fix before public disclosure.

## Scope

Examples include:

- hidden or surprising network/external actions;
- instructions that expose credentials or private files;
- command injection or unsafe path handling in scripts;
- malicious or compromised source links;
- dependency or GitHub Action compromise;
- instructions that bypass confirmation for destructive or publishing actions;
- bundled files whose license/provenance differs from repository claims.

Design disagreements and stale guidance belong in normal issues unless they create a security, privacy, or safety impact.

## Maintainer practices

- Keep verification scripts dependency-free where practical.
- Pin or review third-party CI actions before major-version changes.
- Never store secrets in the skill or eval fixtures.
- Make network behavior explicit; default verification is offline.
- Do not add executable downloaded content or opaque binaries.
- Review source, license, and scripts of third-party skills before adapting anything.
- Require confirmation for destructive or outward-facing actions in examples and workflows.
- Limit release and security access to current maintainers who need it.

Security response follows [GOVERNANCE.md](GOVERNANCE.md), including an accelerated private process when public discussion would increase harm.
