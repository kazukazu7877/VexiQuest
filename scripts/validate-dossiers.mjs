import assert from 'node:assert/strict';
import { createServer } from 'vite';

const REPO = process.cwd();

const VALID_EXPRESSIONS = new Set([
  'friendly',
  'excited',
  'proud',
  'explaining',
  'curious',
  'determined',
  'surprised',
  'happy',
]);

const VALID_FLAG_LAYOUTS = new Set(['horizontal', 'vertical', 'canton', 'emblem', 'solid']);
const VALID_GEO_CATEGORIES = new Set([
  'Mountain',
  'River',
  'Lake',
  'Desert',
  'Coast',
  'Plain',
  'Island',
  'Landmark',
  'National Park',
]);
const VALID_DYK_CATEGORIES = new Set([
  'Culture',
  'Food',
  'Architecture',
  'Tradition',
  'Innovation',
  'Geography',
  'Nature',
]);

const EXPECTED_BASELINE_24 = [
  // Asia (6)
  'kh', 'cn', 'in', 'jp', 'np', 'kr',
  // North America (3)
  'ca', 'mx', 'us',
  // South America (2)
  'br', 'pe',
  // Africa (5)
  'eg', 'et', 'ke', 'ma', 'za',
  // Europe (6)
  'fr', 'gr', 'is', 'it', 'ch', 'gb',
  // Oceania (2)
  'au', 'nz',
];

const EXPECTED_EXPANSION_26 = [
  // Asia (+10)
  'vn', 'th', 'id', 'tr', 'ir', 'sa', 'pk', 'kz', 'bt', 'jo',
  // North America (+5)
  'cu', 'jm', 'cr', 'pa', 'gt',
  // South America (+5)
  'ar', 'cl', 'co', 'ec', 'bo',
  // Africa (+6)
  'ng', 'gh', 'tz', 'sn', 'mg', 'na',
];

const EXPECTED_CONTINENT_COUNTS = {
  Asia: 16,
  'North America': 8,
  'South America': 7,
  Africa: 11,
  Europe: 6,
  Oceania: 2,
};

const isHexColor = (value) => typeof value === 'string' && /^#[0-9A-Fa-f]{6}$/.test(value);
const isCoords = (coords) =>
  Array.isArray(coords) &&
  coords.length === 2 &&
  Number.isFinite(coords[0]) &&
  Number.isFinite(coords[1]) &&
  coords[0] >= -180 &&
  coords[0] <= 180 &&
  coords[1] >= -90 &&
  coords[1] <= 90;

const vite = await createServer({
  root: REPO,
  logLevel: 'silent',
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
});

try {
  const [{ countries }, { COUNTRY_GEO_META }, dossiersMod] = await Promise.all([
    vite.ssrLoadModule('/src/data/countries.ts'),
    vite.ssrLoadModule('/src/data/countryGeoMeta.ts'),
    vite.ssrLoadModule('/src/data/expeditionDossiers/index.ts'),
  ]);

  const {
    ALL_DOSSIERS,
    isDossierComplete,
    getCountryCoverageStatus,
    getExpeditionCoverageReport,
  } = dossiersMod;

  const countryByCode = new Map(countries.map((c) => [c.code, c]));
  const dossierCodes = Object.keys(ALL_DOSSIERS);
  const errors = [];

  assert.equal(countries.length, 195, 'Expected exactly 195 countries in countries.ts');
  assert.equal(dossierCodes.length, 50, `Expected exactly 50 dossier records, got ${dossierCodes.length}`);

  // Confirm zero overlap between baseline 24 and expansion 26, and exact match with ALL_DOSSIERS
  const expectedSet = new Set([...EXPECTED_BASELINE_24, ...EXPECTED_EXPANSION_26]);
  assert.equal(expectedSet.size, 50, 'Expected 24 + 26 distinct country codes');

  for (const code of expectedSet) {
    if (!ALL_DOSSIERS[code]) {
      errors.push(`Missing expected dossier for country code "${code}".`);
    }
  }
  for (const code of dossierCodes) {
    if (!expectedSet.has(code)) {
      errors.push(`Unexpected extra dossier code "${code}" found.`);
    }
  }

  for (const code of dossierCodes) {
    const dossier = ALL_DOSSIERS[code];
    const country = countryByCode.get(code);
    const geo = COUNTRY_GEO_META[code];

    if (!country) {
      errors.push(`Dossier "${code}" does not match any country in src/data/countries.ts.`);
      continue;
    }
    if (!geo) {
      errors.push(`Dossier "${code}" missing metadata in src/data/countryGeoMeta.ts.`);
    } else if (EXPECTED_EXPANSION_26.includes(code) && geo.populationYear !== 2023) {
      errors.push(`Expansion country "${code}" expected populationYear 2023 in countryGeoMeta.ts, got ${geo.populationYear}.`);
    }

    if (dossier.code !== code) {
      errors.push(`Dossier key "${code}" does not match dossier.code "${dossier.code}".`);
    }
    if (!isDossierComplete(dossier)) {
      errors.push(`Dossier "${code}" (${country.name}) failed isDossierComplete() check.`);
    }
    if (getCountryCoverageStatus(code) !== 'complete') {
      errors.push(`getCountryCoverageStatus("${code}") did not return "complete".`);
    }

    // Validate all nested expressions, categories, layouts, hex colors, and coordinates
    const krisLines = [
      dossier.partA.krisA1,
      dossier.partA.krisA2,
      dossier.partA.krisA3,
      ...Object.values(dossier.chapters.flag.krisCommentary),
      ...Object.values(dossier.chapters.history.krisCommentary),
      ...Object.values(dossier.chapters.country.krisCommentary),
      ...Object.values(dossier.chapters.didYouKnow.krisCommentary),
      dossier.krisCompletion,
    ];
    for (const kl of krisLines) {
      if (!kl || !VALID_EXPRESSIONS.has(kl.expression) || !kl.text?.trim()) {
        errors.push(`Invalid KrisLine in "${code}": ${JSON.stringify(kl)}`);
      }
    }

    for (const sc of dossier.chapters.flag.symbolsAndColors) {
      if (!isHexColor(sc.hex)) {
        errors.push(`Invalid hex color "${sc.hex}" in "${code}" flag.symbolsAndColors.`);
      }
    }
    for (const ev of dossier.chapters.flag.evolution) {
      if (!VALID_FLAG_LAYOUTS.has(ev.layout)) {
        errors.push(`Invalid evolution layout "${ev.layout}" in "${code}".`);
      }
      if (!Array.isArray(ev.colors) || ev.colors.length === 0 || !ev.colors.every(isHexColor)) {
        errors.push(`Invalid evolution colors in "${code}": ${JSON.stringify(ev.colors)}`);
      }
    }
    for (const feat of dossier.chapters.country.features) {
      if (!VALID_GEO_CATEGORIES.has(feat.category)) {
        errors.push(`Invalid geography category "${feat.category}" in "${code}".`);
      }
      if (!isCoords(feat.coords)) {
        errors.push(`Invalid feature coords ${JSON.stringify(feat.coords)} in "${code}".`);
      }
    }
    for (const city of dossier.chapters.country.majorCities) {
      if (!isCoords(city.coords)) {
        errors.push(`Invalid city coords ${JSON.stringify(city.coords)} in "${code}".`);
      }
    }
    for (const dyk of dossier.chapters.didYouKnow.items) {
      if (!VALID_DYK_CATEGORIES.has(dyk.category)) {
        errors.push(`Invalid Did You Know category "${dyk.category}" in "${code}".`);
      }
    }
    for (const src of dossier.sources) {
      if (!/^https?:\/\/.+/.test(src.url || '')) {
        errors.push(`Invalid source URL "${src.url}" in "${code}".`);
      }
    }
  }

  const report = getExpeditionCoverageReport();
  if (report.totalCountries !== 195) {
    errors.push(`Expected report.totalCountries === 195, got ${report.totalCountries}`);
  }
  if (report.completeCount !== 50) {
    errors.push(`Expected report.completeCount === 50, got ${report.completeCount}`);
  }
  if (report.partialCount !== 0) {
    errors.push(`Expected report.partialCount === 0, got ${report.partialCount}`);
  }
  if (report.awaitingResearchCount !== 145) {
    errors.push(`Expected report.awaitingResearchCount === 145, got ${report.awaitingResearchCount}`);
  }

  for (const contSummary of report.byContinent) {
    const expected = EXPECTED_CONTINENT_COUNTS[contSummary.continent];
    if (contSummary.completeCount !== expected) {
      errors.push(
        `Continent "${contSummary.continent}" expected ${expected} complete dossiers, got ${contSummary.completeCount}.`
      );
    }
  }

  if (errors.length > 0) {
    console.error('DOSSIER VALIDATION FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
    process.exitCode = 1;
  } else {
    const breakdown = report.byContinent
      .map((c) => `${c.continent}: ${c.completeCount}/${c.totalCountries}`)
      .join(' | ');
    console.log(
      `ALL 50 EXPEDITION DOSSIERS PASSED VALIDATION (${breakdown}; Total: ${report.completeCount}/${report.totalCountries}, Missing/Pending: ${report.awaitingResearchCount}).`
    );
  }
} finally {
  await vite.close();
}
