#!/usr/bin/env node

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { contrastRatio } from './contrast.mjs';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDirectory, '..');
const errors = [];
const warnings = [];

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

async function read(relativePath) {
  return fs.readFile(path.join(root, relativePath), 'utf8');
}

async function exists(relativePath) {
  try {
    await fs.access(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

async function walk(directory) {
  const output = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...await walk(absolute));
    else output.push(absolute);
  }
  return output;
}

function parseFrontmatter(text) {
  if (!text.startsWith('---\n')) {
    throw new Error('SKILL.md must start with YAML frontmatter.');
  }
  const closing = text.indexOf('\n---\n', 4);
  if (closing === -1) {
    throw new Error('SKILL.md frontmatter has no closing delimiter.');
  }
  const raw = text.slice(4, closing);
  const scalar = (key) => {
    const match = raw.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
    return match?.[1].trim().replace(/^(["'])(.*)\1$/, '$2');
  };
  return { raw, body: text.slice(closing + 5), name: scalar('name'), description: scalar('description'), license: scalar('license') };
}

async function validateSkill() {
  const text = await read('SKILL.md');
  let frontmatter;
  try {
    frontmatter = parseFrontmatter(text);
  } catch (error) {
    fail(error.message);
    return;
  }

  const folderName = path.basename(root);
  if (frontmatter.name !== folderName) {
    fail(`Frontmatter name "${frontmatter.name}" must match folder "${folderName}".`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(frontmatter.name ?? '')) {
    fail('Frontmatter name must be lowercase kebab-case without consecutive hyphens.');
  }
  if ((frontmatter.name?.length ?? 0) > 64) fail('Frontmatter name exceeds 64 characters.');
  if (!frontmatter.description) fail('Frontmatter description is required.');
  if ((frontmatter.description?.length ?? 0) > 1024) fail('Frontmatter description exceeds 1024 characters.');
  if (!/use this skill when/i.test(frontmatter.description ?? '')) {
    warn('Description does not use explicit trigger phrasing.');
  }
  if (frontmatter.license !== 'MIT') fail('Frontmatter license must match the bundled MIT license.');

  const lines = text.split(/\r?\n/).length;
  if (lines > 500) fail(`SKILL.md has ${lines} lines; keep it at or below 500.`);
  const words = frontmatter.body.trim().split(/\s+/).filter(Boolean).length;
  if (words > 4000) warn(`SKILL.md body has ${words} words; review the activated context budget.`);

  const packageJson = JSON.parse(await read('package.json'));
  const version = frontmatter.raw.match(/^\s{2}version:\s*["']?([^\n"']+)/m)?.[1].trim();
  if (version !== packageJson.version) {
    fail(`SKILL.md metadata version "${version}" does not match package.json "${packageJson.version}".`);
  }
  const author = frontmatter.raw.match(/^\s{2}author:\s*(.+)$/m)?.[1].trim();
  if (author !== 'Oblique Code and contributors') {
    fail('SKILL.md metadata must identify Oblique Code and contributors.');
  }
  if (packageJson.author !== 'Oblique Code') {
    fail('package.json must identify Oblique Code as the initial author.');
  }
  if (packageJson.repository?.url !== 'git+https://github.com/Oblique-Code/apple-interface-design.git') {
    fail('package.json repository URL must point to the canonical Oblique Code repository.');
  }

  const packageLock = JSON.parse(await read('package-lock.json'));
  if (packageLock.version !== version || packageLock.packages?.['']?.version !== version) {
    fail('package-lock.json version must match SKILL.md and package.json.');
  }

  const citation = await read('CITATION.cff');
  const citationVersion = citation.match(/^version:\s*["']?([^\n"']+)/m)?.[1].trim();
  if (citationVersion !== version) {
    fail(`CITATION.cff version "${citationVersion}" does not match release version "${version}".`);
  }

  const changelog = await read('CHANGELOG.md');
  if (!changelog.includes(`## [${version}]`)) {
    fail(`CHANGELOG.md has no section for version ${version}.`);
  }
}

async function validateRequiredFiles() {
  const required = [
    'README.md',
    'LICENSE',
    'NOTICE.md',
    'CONTRIBUTING.md',
    'GOVERNANCE.md',
    'MAINTAINERS.md',
    'CODE_OF_CONDUCT.md',
    'SECURITY.md',
    'CITATION.cff',
    'CHANGELOG.md',
    'package-lock.json',
    'docs/ROADMAP.md',
    'docs/TESTING.md',
    'docs/RELEASING.md',
    'docs/release-checklist.md',
    'references/foundations.md',
    'references/platforms.md',
    'references/components-and-patterns.md',
    'references/materials.md',
    'references/motion.md',
    'references/implementation.md',
    'references/web-translation.md',
    'references/review-rubric.md',
    'references/sources.md',
    'assets/review-report.md',
    'assets/web-tokens.css',
    'tests/trigger-evals.json',
    'tests/quality-evals.json',
  ];

  for (const relativePath of required) {
    if (!await exists(relativePath)) fail(`Missing required file: ${relativePath}`);
  }
}

function stripAnchor(target) {
  return target.split('#', 1)[0].split('?', 1)[0];
}

async function validateLinks(files) {
  for (const absolute of files.filter((file) => file.endsWith('.md'))) {
    const text = await fs.readFile(absolute, 'utf8');
    const linkPattern = /\[[^\]]*\]\(([^)]+)\)/g;
    for (const match of text.matchAll(linkPattern)) {
      const target = match[1].trim().replace(/^<|>$/g, '');
      if (!target || target.startsWith('#') || /^(https?:|mailto:)/i.test(target)) continue;
      const clean = decodeURIComponent(stripAnchor(target));
      const resolved = path.resolve(path.dirname(absolute), clean);
      if (!resolved.startsWith(root + path.sep) && resolved !== root) {
        fail(`Link escapes repository: ${path.relative(root, absolute)} -> ${target}`);
        continue;
      }
      try {
        await fs.access(resolved);
      } catch {
        fail(`Broken local link: ${path.relative(root, absolute)} -> ${target}`);
      }
    }
  }
}

async function validateEvals() {
  const trigger = JSON.parse(await read('tests/trigger-evals.json'));
  const quality = JSON.parse(await read('tests/quality-evals.json'));
  const ids = new Set();

  if (!Array.isArray(trigger) || trigger.length < 10) fail('Trigger evals need at least 10 cases.');
  for (const entry of trigger) {
    if (!entry.id || ids.has(entry.id)) fail(`Missing or duplicate eval id: ${entry.id}`);
    ids.add(entry.id);
    if (typeof entry.should_trigger !== 'boolean') fail(`${entry.id}: should_trigger must be boolean.`);
    if (typeof entry.prompt !== 'string' || entry.prompt.length < 12) fail(`${entry.id}: prompt is too short.`);
  }
  const positives = trigger.filter((entry) => entry.should_trigger).length;
  const negatives = trigger.length - positives;
  if (positives < 5 || negatives < 5) fail('Trigger evals need at least 5 positive and 5 negative cases.');

  if (!Array.isArray(quality) || quality.length < 6) fail('Quality evals need at least 6 cases.');
  for (const entry of quality) {
    if (!entry.id || ids.has(entry.id)) fail(`Missing or duplicate eval id: ${entry.id}`);
    ids.add(entry.id);
    if (!['fact', 'build', 'improve', 'review'].includes(entry.mode)) fail(`${entry.id}: unsupported mode.`);
    if (!Array.isArray(entry.assertions) || entry.assertions.length < 3) fail(`${entry.id}: add at least 3 assertions.`);
  }
}

async function validateRepository(files) {
  const forbidden = new Set(['.ttf', '.otf', '.dfont', '.sketch', '.fig']);
  for (const absolute of files) {
    const extension = path.extname(absolute).toLowerCase();
    if (forbidden.has(extension)) {
      fail(`Bundled Apple/resource-like binary is not allowed: ${path.relative(root, absolute)}`);
    }
    const stat = await fs.stat(absolute);
    if (stat.size > 500_000) warn(`Large file (${stat.size} bytes): ${path.relative(root, absolute)}`);
  }

  const notice = await read('NOTICE.md');
  if (!/not affiliated with or endorsed by Apple/i.test(notice)) {
    fail('NOTICE.md must contain the non-affiliation statement.');
  }
  if (!/does not include Apple/i.test(notice)) {
    fail('NOTICE.md must state that Apple assets/content are not bundled.');
  }
  if (!/initial version[\s\S]*created by[\s\S]*Oblique Code/i.test(notice)) {
    fail('NOTICE.md must preserve Oblique Code initial-authorship credit.');
  }

  const license = await read('LICENSE');
  if (!/Copyright \(c\) 2026 Oblique Code and contributors/.test(license)) {
    fail('LICENSE must credit Oblique Code and contributors.');
  }

  const readme = await read('README.md');
  if (!/Initially created by[\s\S]*Oblique Code/i.test(readme)) {
    fail('README.md must explain the founding Oblique Code credit.');
  }
  if (!/open contribution model/i.test(readme)) {
    fail('README.md must expose the community contribution model.');
  }
}

function validateTokenContrast() {
  const pairs = [
    ['light primary text', '#15171a', '#ffffff', 4.5],
    ['light secondary text', '#5d6470', '#ffffff', 4.5],
    ['light action text', '#005bd8', '#ffffff', 4.5],
    ['light action label', '#ffffff', '#005bd8', 4.5],
    ['dark primary text', '#f4f5f7', '#17191e', 4.5],
    ['dark secondary text', '#bdc3ce', '#17191e', 4.5],
    ['dark action text', '#7aabff', '#17191e', 4.5],
  ];

  for (const [name, foreground, background, minimum] of pairs) {
    const ratio = contrastRatio(foreground, background);
    if (ratio < minimum) fail(`${name} contrast ${ratio.toFixed(2)} is below ${minimum}:1.`);
  }
}

async function main() {
  await validateSkill();
  await validateRequiredFiles();
  const files = await walk(root);
  await validateLinks(files);
  await validateEvals();
  await validateRepository(files);
  validateTokenContrast();

  for (const message of warnings) console.warn(`WARN: ${message}`);
  if (errors.length) {
    for (const message of errors) console.error(`ERROR: ${message}`);
    console.error(`\nVerification failed with ${errors.length} error(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(`Verified ${files.length} files with ${warnings.length} warning(s).`);
}

await main();
