#!/usr/bin/env node

import { pathToFileURL } from 'node:url';

function normalizeHex(input) {
  if (typeof input !== 'string') {
    throw new TypeError('Color must be a string.');
  }

  const value = input.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(value)) {
    throw new Error(`Unsupported color "${input}". Use #RGB or #RRGGBB.`);
  }

  return value.length === 3
    ? [...value].map((character) => character.repeat(2)).join('')
    : value;
}

export function hexToRgb(input) {
  const value = normalizeHex(input);
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function linearize(channel) {
  const value = channel / 255;
  return value <= 0.04045
    ? value / 12.92
    : ((value + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(input) {
  const { r, g, b } = hexToRgb(input);
  return (
    0.2126 * linearize(r) +
    0.7152 * linearize(g) +
    0.0722 * linearize(b)
  );
}

export function contrastRatio(foreground, background) {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

function main() {
  const [foreground, background] = process.argv.slice(2);
  if (!foreground || !background) {
    console.error('Usage: node scripts/contrast.mjs <foreground-hex> <background-hex>');
    console.error('Example: node scripts/contrast.mjs "#5d6470" "#ffffff"');
    process.exitCode = 2;
    return;
  }

  try {
    const ratio = contrastRatio(foreground, background);
    console.log(JSON.stringify({ foreground, background, ratio: Number(ratio.toFixed(2)) }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main();
}
