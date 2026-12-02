# Governance

`apple-interface-design` was initially created by [Oblique Code](https://obliquecode.com/) and is developed as an open-source community project.

This document explains who can participate, how decisions are made, and how trusted contributors can become maintainers. The goal is open participation with accountable review—not unrestricted write access.

## Principles

- **Open participation:** anyone may report issues, join discussion, propose changes, review pull requests, fork the project, or build on it under the MIT License.
- **Public reasoning:** ordinary product and policy decisions happen in public issues and pull requests.
- **Evidence before authority:** current primary sources, reproducible failures, evals, and user impact carry more weight than title or employer.
- **Maintainer accountability:** people with merge or release access are responsible for quality, security, provenance, and respectful collaboration.
- **No permanent gatekeeping:** sustained contributors have a documented path to maintainer responsibility.
- **Independent project:** Apple does not sponsor, certify, or govern this repository.

## Roles

### Users

Anyone using, testing, teaching with, or evaluating the skill. Users can open issues and share authorized examples or results.

### Contributors

Anyone whose issue, review, documentation, design, test, code, or other contribution helps the project. A merged commit is not required to participate in discussion or review.

Contributors retain copyright in their original contributions and license them to the project under MIT when submitting them. No copyright assignment or contributor license agreement is required for the current project.

### Maintainers

Maintainers can triage issues, review and merge pull requests, manage releases, handle private security reports, and represent project decisions. They must:

- apply the source and evidence policy consistently;
- protect the project from unlicensed or restricted material;
- require tests/evals for behavior changes;
- disclose relevant conflicts of interest;
- explain significant decisions publicly;
- enforce the code of conduct fairly;
- use least-privilege access and protect release credentials.

Current maintainers are listed in `MAINTAINERS.md`.

### Founding steward

Oblique Code is the founding creator and initial maintainer. The founding steward provides continuity while a wider maintainer community develops. This role does not override the MIT License, prevent forks, claim copyright over community contributions, or guarantee that every Oblique Code preference becomes project policy.

## Decision-making

### Routine changes

Documentation fixes, source corrections, test additions, and focused improvements use normal pull-request review. One approving maintainer may merge when:

- CI passes;
- required evidence and provenance are present;
- review comments are resolved;
- the change fits existing scope and policy.

Authors do not approve their own substantive changes when another maintainer is available.

### Significant changes

A change is significant when it alters scope, evidence policy, licensing, governance, name/branding, compatibility, core architecture, or expected behavior across many tasks.

Significant changes require:

1. a public issue or discussion describing the problem, alternatives, migration, and eval plan;
2. reasonable time for community feedback—normally at least seven days unless a security issue requires faster action;
3. maintainer consensus where practical;
4. a written decision summary in the issue or pull request.

When consensus is not possible, maintainers decide based on evidence, project scope, user impact, and long-term maintenance. The deciding maintainer records the trade-off rather than silently closing discussion.

### Security and urgent corrections

Confirmed security, privacy, legal/provenance, or seriously harmful guidance may be fixed privately or on an accelerated timeline. Maintainers publish a non-sensitive explanation after mitigation when safe.

## Becoming a maintainer

A contributor may be nominated after demonstrating sustained, constructive participation, typically through several of the following:

- high-quality merged changes across more than one part of the repository;
- reliable issue triage or reviews;
- source/freshness maintenance;
- evaluation or accessibility work;
- respectful help for other contributors;
- sound judgment about scope, licensing, and evidence.

An existing maintainer opens a public nomination. After at least seven days for feedback, active maintainers decide by consensus or, if needed, simple majority. At project inception, the founding steward makes the decision and explains it publicly.

Maintainer access starts with the least privilege needed. Release or security access can be granted separately from issue and merge responsibility.

## Inactivity and removal

Maintainers may step down at any time. A maintainer who has been inactive for six months may be moved to emeritus status after private outreach and a public record that does not disclose personal circumstances.

Access may be suspended immediately for compromised accounts or credible security concerns. Permanent removal can follow serious code-of-conduct violations, intentional provenance violations, abuse of access, or repeated failure to meet maintainer responsibilities. Except for urgent security action, removal requires documented maintainer review and an opportunity to respond.

## Forks and project identity

The MIT License permits forks and derivative projects. Forks must preserve the license notice. They may describe their origin accurately but must not imply endorsement by Oblique Code, Apple, or this project’s maintainers.

The names and marks of Oblique Code are not granted under the MIT License. Descriptive credit such as “originally based on Oblique Code’s apple-interface-design project” is welcome; branding that implies an official Oblique Code release is not.

## Governance changes

Changes to this document follow the significant-change process. Governance should evolve as the maintainer community grows, but participation, transparent reasoning, contributor ownership, and MIT freedoms remain baseline commitments.
