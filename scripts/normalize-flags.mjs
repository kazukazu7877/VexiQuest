import fs from 'node:fs';
import path from 'node:path';

const REPO = process.cwd();
const countriesTxt = fs.readFileSync(path.join(REPO, 'src/data/countries.ts'), 'utf8');
const codes = [...countriesTxt.matchAll(/name:\s*"([^"]+)"\s*,\s*code:\s*"([^"]+)"/g)].map((m) => ({
  name: m[1],
  code: m[2].toLowerCase(),
}));

const publicFlagsDir = path.join(REPO, 'public/flags');
const bundledFlagsDir = path.join(REPO, 'src/assets/flags');
fs.mkdirSync(bundledFlagsDir, { recursive: true });

let normalizedCount = 0;

for (const { code } of codes) {
  const srcPath = path.join(publicFlagsDir, `${code}.svg`);
  const raw = fs.readFileSync(srcPath, 'utf8');

  // Strip XML declarations, comments, and editor metadata blocks cleanly while preserving geometry
  let svg = raw
    .replace(/^\uFEFF/, '')
    .replace(/<\?xml[\s\S]*?\?>\s*/gi, '')
    .replace(/<!--[\s\S]*?-->\s*/g, '')
    .replace(/<metadata[\s\S]*?<\/metadata>\s*/gi, '')
    .replace(/<sodipodi:namedview[\s\S]*?(?:\/>|<\/sodipodi:namedview>)\s*/gi, '')
    .trim();

  const openMatch = svg.match(/^<svg\b([^>]*)>/i);
  if (!openMatch) {
    throw new Error(`Invalid <svg> root tag in ${code}.svg`);
  }

  let attrs = openMatch[1];
  const vbMatch = attrs.match(/\bviewBox\s*=\s*["']([^"']+)["']/i);
  if (!vbMatch) {
    throw new Error(`Missing viewBox in ${code}.svg`);
  }

  const parts = vbMatch[1].trim().split(/[\s,]+/).map(Number);
  if (parts.length !== 4 || !Number.isFinite(parts[2]) || !Number.isFinite(parts[3]) || parts[2] <= 0 || parts[3] <= 0) {
    throw new Error(`Invalid viewBox "${vbMatch[1]}" in ${code}.svg`);
  }

  const targetH = 300;
  const targetW = Math.max(1, Math.round((targetH * parts[2]) / parts[3]));

  // Normalize explicit positive intrinsic dimensions matching the viewBox aspect ratio
  attrs = attrs
    .replace(/\s*\bwidth\s*=\s*["'][^"']*["']/gi, '')
    .replace(/\s*\bheight\s*=\s*["'][^"']*["']/gi, '');

  if (!/\bxmlns\s*=/i.test(attrs)) {
    attrs = ` xmlns="http://www.w3.org/2000/svg"${attrs}`;
  }

  const normalizedOpen = `<svg width="${targetW}" height="${targetH}"${attrs}>`;
  svg = normalizedOpen + svg.slice(openMatch[0].length);

  fs.writeFileSync(srcPath, `${svg}\n`, 'utf8');
  fs.writeFileSync(path.join(bundledFlagsDir, `${code}.svg`), `${svg}\n`, 'utf8');
  normalizedCount++;
}

console.log(`Normalized ${normalizedCount} flag SVGs into public/flags and src/assets/flags.`);
