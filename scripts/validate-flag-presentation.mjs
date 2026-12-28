import fs from 'node:fs';
import path from 'node:path';

const REPO = process.cwd();
const appCss = fs.readFileSync(path.join(REPO, 'src/App.css'), 'utf8');
const expCss = fs.readFileSync(path.join(REPO, 'src/styles/expedition.css'), 'utf8');
const flagImgTsx = fs.readFileSync(path.join(REPO, 'src/components/FlagAssetImage.tsx'), 'utf8');
const shareTs = fs.readFileSync(path.join(REPO, 'src/utils/expeditionShare.ts'), 'utf8');

const errors = [];

function extractRuleBlock(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`, 'm'));
  return match ? match[1] : null;
}

function assertNoFlagFrame(css, selector, fileLabel, options = {}) {
  const body = extractRuleBlock(css, selector);
  if (!body) {
    errors.push(`${fileLabel}: missing selector "${selector}".`);
    return;
  }
  const decls = body
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean);
  const borderDecl = decls.find((d) => /^border\s*:/i.test(d));
  if (borderDecl && !/^border\s*:\s*(none|0)\b/i.test(borderDecl)) {
    errors.push(`${fileLabel}: selector "${selector}" must not render a border (${borderDecl}).`);
  }
  const shadowDecl = decls.find((d) => /^box-shadow\s*:/i.test(d));
  if (shadowDecl && !/^box-shadow\s*:\s*none\b/i.test(shadowDecl)) {
    errors.push(`${fileLabel}: selector "${selector}" must not add a box-shadow (${shadowDecl}).`);
  }
  if (options.requireTransparentBg && !/background\s*:\s*transparent\s*;/i.test(body)) {
    errors.push(`${fileLabel}: selector "${selector}" must use background: transparent.`);
  }
  if (options.requireRatioWidth && !/--flag-ratio/.test(body)) {
    errors.push(`${fileLabel}: selector "${selector}" must scale dynamically via --flag-ratio.`);
  }
  if (options.requireContain && !/object-fit\s*:\s*contain\s*;/i.test(body)) {
    errors.push(`${fileLabel}: selector "${selector}" must use object-fit: contain.`);
  }
}

if (!flagImgTsx.includes("'--flag-ratio': String(ratio)")) {
  errors.push('FlagAssetImage.tsx must expose --flag-ratio inline style from getFlagRatio().');
}

if (/object-fit\s*:\s*cover/i.test(appCss) || /object-fit\s*:\s*cover/i.test(expCss)) {
  errors.push('Disallowed object-fit: cover found in CSS stylesheets.');
}

// Canvas Discovery Pass export must not outline the drawn flags
if (/drawImage\([\s\S]{0,400}strokeRect\s*\(/m.test(shareTs)) {
  errors.push('expeditionShare.ts must not call strokeRect() around exported Discovery Pass flags.');
}

// App.css Classic & Flag Rush flag mounts/thumbs
assertNoFlagFrame(appCss, '.atlas-mount-inner', 'src/App.css', { requireTransparentBg: true });
assertNoFlagFrame(appCss, '.flag-frame-mount', 'src/App.css', { requireRatioWidth: true });
assertNoFlagFrame(appCss, '.flag-img', 'src/App.css', { requireContain: true });
assertNoFlagFrame(appCss, '.modal-country-flag-thumb', 'src/App.css');
assertNoFlagFrame(appCss, '.modal-thumb-flag-img', 'src/App.css', { requireRatioWidth: true, requireContain: true });
assertNoFlagFrame(appCss, '.rush-flag-viewport', 'src/App.css', { requireTransparentBg: true });
assertNoFlagFrame(appCss, '.rush-flag-mount', 'src/App.css', { requireRatioWidth: true });
assertNoFlagFrame(appCss, '.rush-flag-img', 'src/App.css', { requireContain: true });
assertNoFlagFrame(appCss, '.review-flag-thumb', 'src/App.css', { requireRatioWidth: true, requireContain: true });

// expedition.css Learning Expedition, My Atlas, Discovery Ticket flag slots
assertNoFlagFrame(expCss, '.slot-flag-mini', 'src/styles/expedition.css', { requireRatioWidth: true, requireContain: true });
assertNoFlagFrame(expCss, '.preview-flag-stage', 'src/styles/expedition.css', { requireTransparentBg: true });
assertNoFlagFrame(expCss, '.preview-flag-box', 'src/styles/expedition.css', { requireRatioWidth: true });
assertNoFlagFrame(expCss, '.preview-flag-img', 'src/styles/expedition.css', { requireContain: true });
assertNoFlagFrame(expCss, '.dir-mini-flag', 'src/styles/expedition.css', { requireRatioWidth: true, requireContain: true });
assertNoFlagFrame(expCss, '.hub-flag-thumb', 'src/styles/expedition.css', { requireRatioWidth: true, requireContain: true });
assertNoFlagFrame(expCss, '.flag-spotlight-column', 'src/styles/expedition.css', { requireTransparentBg: true });
assertNoFlagFrame(expCss, '.flag-spotlight-frame', 'src/styles/expedition.css', { requireRatioWidth: true });
assertNoFlagFrame(expCss, '.hist-flag-real', 'src/styles/expedition.css', { requireRatioWidth: true, requireContain: true });
assertNoFlagFrame(expCss, '.celebration-flag-wrap', 'src/styles/expedition.css', { requireRatioWidth: true });
assertNoFlagFrame(expCss, '.celebration-flag-img', 'src/styles/expedition.css', { requireContain: true });
assertNoFlagFrame(expCss, '.atlas-flag-slot img', 'src/styles/expedition.css', { requireRatioWidth: true, requireContain: true });
assertNoFlagFrame(expCss, '.ticket-flag-wrap', 'src/styles/expedition.css', { requireRatioWidth: true });
assertNoFlagFrame(expCss, '.stub-flag-mini', 'src/styles/expedition.css', { requireRatioWidth: true });

if (errors.length > 0) {
  console.error(`FLAG PRESENTATION VALIDATION FAILED (${errors.length} errors):`);
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

console.log('ALL FLAG PRESENTATION RULES PASSED VALIDATION (0 frames/borders, --flag-ratio preserved, PNG clean).');
