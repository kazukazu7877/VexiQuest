import fs from 'node:fs';
import path from 'node:path';

const REPO = process.cwd();
const countriesTxt = fs.readFileSync(path.join(REPO, 'src/data/countries.ts'), 'utf8');
const entries = [
  ...countriesTxt.matchAll(/name:\s*"([^"]+)"\s*,\s*code:\s*"([^"]+)"[^}]*continent:\s*"([^"]+)"/g),
].map((m) => ({
  name: m[1],
  code: m[2],
  continent: m[3],
}));

const ratios = JSON.parse(fs.readFileSync(path.join(REPO, 'src/data/flagRatios.json'), 'utf8'));
const geoMetaTxt = fs.readFileSync(path.join(REPO, 'src/data/countryGeoMeta.ts'), 'utf8');
const publicDir = path.join(REPO, 'public/flags');
const srcAssetsDir = path.join(REPO, 'src/assets/flags');

const errors = [];
const seenCodes = new Set();

if (entries.length !== 195) {
  errors.push(`Expected 195 sovereign countries in countries.ts, found ${entries.length}.`);
}

for (const entry of entries) {
  const { name, code } = entry;
  if (!/^[a-z]{2}$/.test(code)) {
    errors.push(`Country "${name}" has non-canonical code "${code}" (expected 2 lowercase letters).`);
    continue;
  }
  if (seenCodes.has(code)) {
    errors.push(`Duplicate country code "${code}" in countries.ts.`);
  }
  seenCodes.add(code);

  if (!geoMetaTxt.includes(`  ${code}: {`)) {
    errors.push(`Country "${name}" (${code}) missing from src/data/countryGeoMeta.ts.`);
  }

  const ratio = ratios[code];
  if (typeof ratio !== 'number' || !Number.isFinite(ratio) || ratio <= 0) {
    errors.push(`Country "${name}" (${code}) missing valid ratio in src/data/flagRatios.json.`);
  }

  const pubPath = path.join(publicDir, `${code}.svg`);
  const srcPath = path.join(srcAssetsDir, `${code}.svg`);

  if (!fs.existsSync(pubPath)) {
    errors.push(`Missing public flag SVG: public/flags/${code}.svg (${name})`);
    continue;
  }
  if (!fs.existsSync(srcPath)) {
    errors.push(`Missing bundled flag SVG: src/assets/flags/${code}.svg (${name})`);
    continue;
  }

  const pubSvg = fs.readFileSync(pubPath, 'utf8');
  const srcSvg = fs.readFileSync(srcPath, 'utf8');

  if (pubSvg !== srcSvg) {
    errors.push(`Checksum mismatch between public/flags/${code}.svg and src/assets/flags/${code}.svg.`);
  }

  const trimmed = pubSvg.trim();
  if (!trimmed.startsWith('<svg') || !trimmed.endsWith('</svg>')) {
    errors.push(`Malformed root <svg> wrapper in ${code}.svg (${name}).`);
    continue;
  }

  const openMatch = trimmed.match(/^<svg\b([^>]*)>/i);
  const attrs = openMatch ? openMatch[1] : '';

  if (!/\bxmlns\s*=\s*["']http:\/\/www\.w3\.org\/2000\/svg["']/i.test(attrs)) {
    errors.push(`Missing SVG XML namespace in ${code}.svg (${name}).`);
  }

  const widthMatch = attrs.match(/\bwidth\s*=\s*["'](\d+(?:\.\d+)?)["']/i);
  const heightMatch = attrs.match(/\bheight\s*=\s*["'](\d+(?:\.\d+)?)["']/i);
  const vbMatch = attrs.match(/\bviewBox\s*=\s*["']([^"']+)["']/i);

  if (!widthMatch || !heightMatch || Number(widthMatch[1]) <= 0 || Number(heightMatch[1]) <= 0) {
    errors.push(`Missing or non-positive explicit width/height attributes in ${code}.svg (${name}).`);
  }

  if (!vbMatch) {
    errors.push(`Missing viewBox in ${code}.svg (${name}).`);
  } else {
    const vb = vbMatch[1].trim().split(/[\s,]+/).map(Number);
    if (vb.length !== 4 || vb[2] <= 0 || vb[3] <= 0) {
      errors.push(`Invalid viewBox "${vbMatch[1]}" in ${code}.svg (${name}).`);
    } else if (typeof ratio === 'number') {
      const vbRatio = vb[2] / vb[3];
      if (Math.abs(vbRatio - ratio) > 0.03) {
        errors.push(`Aspect ratio mismatch for ${code}.svg (${name}): viewBox=${vbRatio.toFixed(4)} vs flagRatios.json=${ratio}`);
      }
    }
  }

  if (/xlink:href/i.test(trimmed) && !/\bxmlns:xlink\s*=/i.test(attrs)) {
    errors.push(`Uses xlink:href without xmlns:xlink declaration in ${code}.svg (${name}).`);
  }

  if (/<image\b|<foreignObject\b|<script\b/i.test(trimmed)) {
    errors.push(`Disallowed embedded <image>/<foreignObject>/<script> element in ${code}.svg (${name}).`);
  }

  const withoutNs = trimmed.replace(/xmlns(?::\w+)?\s*=\s*["'][^"']+["']/gi, '');
  if (/https?:\/\//i.test(withoutNs)) {
    errors.push(`External HTTP(S) URL reference found in ${code}.svg (${name}).`);
  }

  const innerContent = trimmed.slice(openMatch[0].length, -6).trim();
  if (!/<(?:path|rect|circle|ellipse|polygon|polyline|line|g|use)\b/i.test(innerContent)) {
    errors.push(`Empty flag artwork (no SVG vector primitives) in ${code}.svg (${name}).`);
  }
}

// Also verify difficultyPools & countryGeoMeta cover all 195 codes
const poolsTxt = fs.readFileSync(path.join(REPO, 'src/data/difficultyPools.ts'), 'utf8');
const easyCodes = poolsTxt.match(/EASY_COUNTRY_CODES[^=]*=\s*\[([\s\S]*?)\]/m)?.[1] || '';
const medCodes = poolsTxt.match(/MEDIUM_ADDITIONAL_CODES[^=]*=\s*\[([\s\S]*?)\]/m)?.[1] || '';
const poolMatches = [...(easyCodes + medCodes).matchAll(/'([a-z]{2})'/g)].map((m) => m[1]);
for (const pc of poolMatches) {
  if (!seenCodes.has(pc)) {
    errors.push(`Code "${pc}" in difficultyPools.ts does not exist in countries.ts.`);
  }
}

if (errors.length > 0) {
  console.error(`FLAG ASSET VALIDATION FAILED (${errors.length} errors):`);
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

console.log(`ALL ${seenCodes.size} COUNTRY-TO-FLAG MAPPINGS AND BUNDLED/PUBLIC SVGs PASSED VALIDATION.`);
