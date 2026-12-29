import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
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

const PLACEHOLDER_REGEX = /\b(lorem ipsum|todo|tbd|coming soon|to be researched|placeholder)\b/i;

const EXPECTED_BASELINE_50 = [
  // Asia (16)
  'kh', 'cn', 'in', 'jp', 'np', 'kr',
  'vn', 'th', 'id', 'tr', 'ir', 'sa', 'pk', 'kz', 'bt', 'jo',
  // North America (8)
  'ca', 'mx', 'us',
  'cu', 'jm', 'cr', 'pa', 'gt',
  // South America (7)
  'br', 'pe',
  'ar', 'cl', 'co', 'ec', 'bo',
  // Africa (11)
  'eg', 'et', 'ke', 'ma', 'za',
  'ng', 'gh', 'tz', 'sn', 'mg', 'na',
  // Europe (6)
  'fr', 'gr', 'is', 'it', 'ch', 'gb',
  // Oceania (2)
  'au', 'nz',
];

const EXPECTED_CONTINENT_COUNTS = {
  Africa: 54,
  Asia: 47,
  Europe: 20,
  'North America': 8,
  'South America': 7,
  Oceania: 14,
};

const EXPECTED_OCEANIA_ALL_14 = [
  'au', 'fj', 'ki', 'mh', 'fm', 'nr', 'nz', 'pw', 'pg', 'ws', 'sb', 'to', 'tv', 'vu',
];

const EXPECTED_EUROPE_20 = [
  'fr', 'gr', 'is', 'it', 'ch', 'gb',
  'pt', 'es', 'ie', 'nl', 'de', 'at', 'no', 'se', 'fi', 'pl', 'cz', 'hr', 'ro', 'ua',
];

const EXPECTED_AFRICA_NEW_23 = [
  'dz', 'ao', 'bj', 'bw', 'cv', 'cm', 'ci', 'cd', 'dj', 'ga', 'ls', 'ml',
  'mr', 'mu', 'mz', 'rw', 'st', 'sc', 'sl', 'tg', 'tn', 'ug', 'zm',
];

const EXPECTED_AFRICA_34 = [
  'eg', 'et', 'gh', 'ke', 'mg', 'ma', 'na', 'ng', 'sn', 'za', 'tz',
  ...EXPECTED_AFRICA_NEW_23,
];

const EXPECTED_AFRICA_NEW_20 = [
  'bf', 'bi', 'cf', 'td', 'km', 'cg', 'gq', 'er', 'sz', 'gm',
  'gn', 'gw', 'lr', 'ly', 'mw', 'ne', 'so', 'ss', 'sd', 'zw',
];

const EXPECTED_AFRICA_54 = [
  ...EXPECTED_AFRICA_34,
  ...EXPECTED_AFRICA_NEW_20,
];

const EXPECTED_ASIA_NEW_11 = [
  'bd', 'ge', 'la', 'my', 'mv', 'mn', 'om', 'ph', 'sg', 'lk', 'uz',
];

const EXPECTED_ASIA_27 = [
  'bt', 'kh', 'cn', 'in', 'id', 'ir', 'jp', 'jo', 'kz', 'np', 'pk', 'sa', 'kr', 'th', 'tr', 'vn',
  ...EXPECTED_ASIA_NEW_11,
];

const EXPECTED_ASIA_NEW_20 = [
  'af', 'am', 'az', 'bh', 'bn', 'iq', 'il', 'kw', 'kg', 'lb',
  'mm', 'kp', 'ps', 'qa', 'sy', 'tj', 'tl', 'tm', 'ae', 'ye',
];

const EXPECTED_ASIA_47 = [
  ...EXPECTED_ASIA_27,
  ...EXPECTED_ASIA_NEW_20,
];

function parseCliExpectations(argv) {
  const opts = {
    expectTotal: null,
    expectOceania: null,
    expectEurope: null,
    expectAfrica: null,
    expectAsia: null,
  };
  for (const arg of argv) {
    if (arg.startsWith('--expect-total=')) {
      opts.expectTotal = Number(arg.split('=')[1]);
    } else if (arg.startsWith('--expect-oceania=')) {
      opts.expectOceania = Number(arg.split('=')[1]);
    } else if (arg.startsWith('--expect-europe=')) {
      opts.expectEurope = Number(arg.split('=')[1]);
    } else if (arg.startsWith('--expect-africa=')) {
      opts.expectAfrica = Number(arg.split('=')[1]);
    } else if (arg.startsWith('--expect-asia=')) {
      opts.expectAsia = Number(arg.split('=')[1]);
    }
  }
  return opts;
}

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

const cliOpts = parseCliExpectations(process.argv.slice(2));
const worldAtlas = JSON.parse(
  fs.readFileSync(path.join(REPO, 'public/data/expedition-world.json'), 'utf8')
);
const flagRatios = JSON.parse(
  fs.readFileSync(path.join(REPO, 'src/data/flagRatios.json'), 'utf8')
);
const mapFeaturesByCode = new Map(
  worldAtlas.features
    .filter((f) => f.properties?.isCountry && f.properties?.code)
    .map((f) => [f.properties.code.toLowerCase(), f])
);

const vite = await createServer({
  root: REPO,
  logLevel: 'silent',
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
});

try {
  const [{ countries }, { COUNTRY_GEO_META }, dossiersMod, richTextMod] = await Promise.all([
    vite.ssrLoadModule('/src/data/countries.ts'),
    vite.ssrLoadModule('/src/data/countryGeoMeta.ts'),
    vite.ssrLoadModule('/src/data/expeditionDossiers/index.ts'),
    vite.ssrLoadModule('/src/utils/richText.ts'),
  ]);

  const {
    ALL_DOSSIERS,
    isDossierComplete,
    getCountryCoverageStatus,
    getExpeditionCoverageReport,
  } = dossiersMod;
  const { auditRichTextArtifacts, parseInlineRichText, stripRichTextToPlain } = richTextMod;

  const collectDossierStrings = (node, trail, out) => {
    if (typeof node === 'string') {
      out.push({ path: trail, value: node });
    } else if (Array.isArray(node)) {
      node.forEach((item, idx) => collectDossierStrings(item, `${trail}[${idx}]`, out));
    } else if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) {
        if (k === 'sources' || k === 'hex' || k === 'colors' || k === 'code') continue;
        collectDossierStrings(v, trail ? `${trail}.${k}` : k, out);
      }
    }
  };

  const countryByCode = new Map(countries.map((c) => [c.code.toLowerCase(), c]));
  const dossierCodes = Object.keys(ALL_DOSSIERS);
  const errors = [];

  assert.equal(countries.length, 195, 'Expected exactly 195 countries in countries.ts');
  assert.ok(
    dossierCodes.length >= 50,
    `Expected at least 50 baseline dossier records, got ${dossierCodes.length}`
  );

  for (const code of EXPECTED_BASELINE_50) {
    if (!ALL_DOSSIERS[code]) {
      errors.push(`Missing preserved baseline dossier for "${code}".`);
    }
  }

  const seenIntroStrings = new Map();

  for (const code of dossierCodes) {
    const dossier = ALL_DOSSIERS[code];
    const country = countryByCode.get(code);
    const geo = COUNTRY_GEO_META[code];
    const mapFeat = mapFeaturesByCode.get(code);

    if (!country) {
      errors.push(`Dossier "${code}" does not match any country in src/data/countries.ts.`);
      continue;
    }
    if (!geo) {
      errors.push(`Dossier "${code}" missing metadata in src/data/countryGeoMeta.ts.`);
    } else {
      if (geo.populationYear !== 2023) {
        errors.push(`Country "${code}" populationYear expected 2023, got ${geo.populationYear}.`);
      }
      if (!isCoords(geo.capitalCoords)) {
        errors.push(`Country "${code}" has invalid capitalCoords ${JSON.stringify(geo.capitalCoords)}.`);
      }
    }

    if (!mapFeat) {
      errors.push(`Dossier "${code}" (${country.name}) missing vector feature in public/data/expedition-world.json.`);
    } else if (mapFeat.properties.continent !== country.continent) {
      errors.push(
        `Continent mismatch for "${code}": countries.ts="${country.continent}" vs map="${mapFeat.properties.continent}".`
      );
    }

    if (typeof flagRatios[code] !== 'number' || !Number.isFinite(flagRatios[code]) || flagRatios[code] <= 0) {
      errors.push(`Missing valid flag ratio for "${code}" in src/data/flagRatios.json.`);
    }
    for (const dir of ['public/flags', 'src/assets/flags']) {
      if (!fs.existsSync(path.join(REPO, dir, `${code}.svg`))) {
        errors.push(`Missing SVG flag asset ${dir}/${code}.svg for "${country.name}".`);
      }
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

    // Ensure no placeholder phrasing anywhere inside the serialized dossier
    const rawText = JSON.stringify(dossier);
    const placeholderHit = rawText.match(PLACEHOLDER_REGEX);
    if (placeholderHit) {
      errors.push(`Dossier "${code}" contains placeholder phrase "${placeholderHit[0]}".`);
    }

    // Check key intro paragraphs are unique across countries (zero boilerplate copy-paste)
    for (const [field, val] of [
      ['partA.introHook', dossier.partA.introHook],
      ['partA.locationExplanation', dossier.partA.locationExplanation],
      ['flag.intro', dossier.chapters.flag.intro],
      ['history.intro', dossier.chapters.history.intro],
      ['country.intro', dossier.chapters.country.intro],
      ['didYouKnow.intro', dossier.chapters.didYouKnow.intro],
    ]) {
      const normalized = String(val || '').trim().toLowerCase();
      if (normalized.length < 40) {
        errors.push(`Dossier "${code}" ${field} is unexpectedly short (${normalized.length} chars).`);
      }
      const key = `${field}:${normalized}`;
      if (seenIntroStrings.has(key)) {
        errors.push(`Duplicate prose detected between "${seenIntroStrings.get(key)}" and "${code}" on ${field}.`);
      } else {
        seenIntroStrings.set(key, code);
      }
    }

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

    // Validate all educational strings render cleanly with zero unmatched Markdown/HTML artifacts
    const stringEntries = [];
    collectDossierStrings(
      { partA: dossier.partA, chapters: dossier.chapters, krisCompletion: dossier.krisCompletion },
      '',
      stringEntries
    );
    for (const entry of stringEntries) {
      const findings = auditRichTextArtifacts(entry.value);
      for (const f of findings) {
        errors.push(
          `Formatting artifact [${f.kind}] in "${code}" (${entry.path}): "${f.snippet}"`
        );
      }
    }
  }

  // Validate 195-country facts & hints strings for formatting artifacts
  for (const c of countries) {
    for (const [idx, fact] of c.facts.entries()) {
      for (const f of auditRichTextArtifacts(fact)) {
        errors.push(`Formatting artifact [${f.kind}] in countries.ts "${c.code}".facts[${idx}]: "${f.snippet}"`);
      }
    }
    for (const [idx, hint] of (c.hints || []).entries()) {
      for (const f of auditRichTextArtifacts(hint)) {
        errors.push(`Formatting artifact [${f.kind}] in countries.ts "${c.code}".hints[${idx}]: "${f.snippet}"`);
      }
    }
  }

  // Explicit Fiji Chapter 03 regression check: **Mount Tomanivi (1,324 m)** and **Viti Levu** render bold without asterisks
  const fijiLandscape = ALL_DOSSIERS['fj']?.chapters?.country?.landscapeOverview || '';
  const fijiInlineNodes = parseInlineRichText(fijiLandscape);
  const fijiPlain = stripRichTextToPlain(fijiLandscape);
  const boldValues = fijiInlineNodes
    .filter((n) => n.type === 'bold')
    .map((n) => n.children.map((c) => (c.type === 'text' ? c.value : '')).join(''));
  if (!boldValues.includes('Mount Tomanivi (1,324 m)') || !boldValues.includes('Viti Levu')) {
    errors.push('Fiji Ch.03 landscapeOverview expected parsed bold nodes for Mount Tomanivi (1,324 m) and Viti Levu.');
  }
  if (fijiPlain.includes('*')) {
    errors.push(`Fiji Ch.03 stripped text still contains asterisks: "${fijiPlain}"`);
  }

  const report = getExpeditionCoverageReport();
  if (report.totalCountries !== 195) {
    errors.push(`Expected report.totalCountries === 195, got ${report.totalCountries}`);
  }
  if (report.partialCount !== 0) {
    errors.push(`Expected report.partialCount === 0, got ${report.partialCount}`);
  }
  if (report.completeCount + report.awaitingResearchCount !== 195) {
    errors.push('Coverage totals do not sum to 195.');
  }

  for (const [cont, expected] of Object.entries(EXPECTED_CONTINENT_COUNTS)) {
    const row = report.byContinent.find((r) => r.continent === cont);
    if (!row || row.completeCount !== expected) {
      errors.push(`Continent "${cont}" expected ${expected} dossiers, got ${row?.completeCount}.`);
    }
  }

  const oceaniaRow = report.byContinent.find((r) => r.continent === 'Oceania');
  const europeRow = report.byContinent.find((r) => r.continent === 'Europe');
  const africaRow = report.byContinent.find((r) => r.continent === 'Africa');
  const asiaRow = report.byContinent.find((r) => r.continent === 'Asia');

  // Verify every canonical Oceania country is strictly complete and mapped
  const oceaniaCountries = countries.filter((c) => c.continent === 'Oceania');
  if (oceaniaCountries.length !== EXPECTED_OCEANIA_ALL_14.length) {
    errors.push(
      `Expected ${EXPECTED_OCEANIA_ALL_14.length} Oceania countries in canonical dataset, got ${oceaniaCountries.length}.`
    );
  }
  for (const oc of oceaniaCountries) {
    const lower = oc.code.toLowerCase();
    if (!EXPECTED_OCEANIA_ALL_14.includes(lower)) {
      errors.push(`Unexpected Oceania country code "${lower}" (${oc.name}).`);
    }
    if (getCountryCoverageStatus(lower) !== 'complete') {
      errors.push(`Oceania country "${oc.name}" (${lower}) is not complete.`);
    }
  }
  if (!oceaniaRow || oceaniaRow.completeCount !== oceaniaCountries.length || oceaniaRow.awaitingCount !== 0) {
    errors.push(
      `Oceania must reach 100% coverage (${oceaniaCountries.length}/${oceaniaCountries.length}), got ${oceaniaRow?.completeCount}/${oceaniaRow?.totalCountries}.`
    );
  }

  // Verify Europe reaches exactly 20 complete dossiers with zero missing or duplicates
  const completeEuropeCodes = europeRow?.completeCodes || [];
  if (!europeRow || europeRow.completeCount !== 20 || completeEuropeCodes.length !== 20) {
    errors.push(
      `Europe must reach exactly 20 complete dossiers, got ${europeRow?.completeCount}.`
    );
  }
  for (const euCode of EXPECTED_EUROPE_20) {
    if (!completeEuropeCodes.includes(euCode) || getCountryCoverageStatus(euCode) !== 'complete') {
      errors.push(`Expected complete European dossier missing or incomplete: "${euCode}".`);
    }
  }

  // Verify Africa reaches 100% coverage (54/54 sovereign countries)
  const africaCountries = countries.filter((c) => c.continent === 'Africa');
  const completeAfricaCodes = africaRow?.completeCodes || [];
  if (africaCountries.length !== EXPECTED_AFRICA_54.length) {
    errors.push(`Expected ${EXPECTED_AFRICA_54.length} Africa countries in canonical dataset, got ${africaCountries.length}.`);
  }
  if (!africaRow || africaRow.completeCount !== africaCountries.length || africaRow.awaitingCount !== 0) {
    errors.push(
      `Africa must reach 100% coverage (${africaCountries.length}/${africaCountries.length}), got ${africaRow?.completeCount}/${africaRow?.totalCountries}.`
    );
  }
  for (const afCode of EXPECTED_AFRICA_54) {
    if (!completeAfricaCodes.includes(afCode) || getCountryCoverageStatus(afCode) !== 'complete') {
      errors.push(`Expected complete African dossier missing or incomplete: "${afCode}".`);
    }
  }

  // Verify Asia reaches 100% coverage (47/47 sovereign countries)
  const asiaCountries = countries.filter((c) => c.continent === 'Asia');
  const completeAsiaCodes = asiaRow?.completeCodes || [];
  if (asiaCountries.length !== EXPECTED_ASIA_47.length) {
    errors.push(`Expected ${EXPECTED_ASIA_47.length} Asia countries in canonical dataset, got ${asiaCountries.length}.`);
  }
  if (!asiaRow || asiaRow.completeCount !== asiaCountries.length || asiaRow.awaitingCount !== 0) {
    errors.push(
      `Asia must reach 100% coverage (${asiaCountries.length}/${asiaCountries.length}), got ${asiaRow?.completeCount}/${asiaRow?.totalCountries}.`
    );
  }
  for (const asCode of EXPECTED_ASIA_47) {
    if (!completeAsiaCodes.includes(asCode) || getCountryCoverageStatus(asCode) !== 'complete') {
      errors.push(`Expected complete Asian dossier missing or incomplete: "${asCode}".`);
    }
  }

  if (report.completeCount !== 150) {
    errors.push(`Expected overall completeCount === 150 (110 + 20 Africa + 20 Asia), got ${report.completeCount}.`);
  }

  if (cliOpts.expectOceania !== null && oceaniaRow?.completeCount !== cliOpts.expectOceania) {
    errors.push(
      `Expected Oceania completeCount === ${cliOpts.expectOceania}, got ${oceaniaRow?.completeCount}.`
    );
  }
  if (cliOpts.expectEurope !== null && europeRow?.completeCount !== cliOpts.expectEurope) {
    errors.push(
      `Expected Europe completeCount === ${cliOpts.expectEurope}, got ${europeRow?.completeCount}.`
    );
  }
  if (cliOpts.expectAfrica !== null && africaRow?.completeCount !== cliOpts.expectAfrica) {
    errors.push(
      `Expected Africa completeCount === ${cliOpts.expectAfrica}, got ${africaRow?.completeCount}.`
    );
  }
  if (cliOpts.expectAsia !== null && asiaRow?.completeCount !== cliOpts.expectAsia) {
    errors.push(
      `Expected Asia completeCount === ${cliOpts.expectAsia}, got ${asiaRow?.completeCount}.`
    );
  }
  if (cliOpts.expectTotal !== null && report.completeCount !== cliOpts.expectTotal) {
    errors.push(`Expected total completeCount === ${cliOpts.expectTotal}, got ${report.completeCount}.`);
  }

  if (errors.length > 0) {
    console.error('DOSSIER VALIDATION FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
    process.exitCode = 1;
  } else {
    const breakdown = report.byContinent
      .map((c) => `${c.continent}: ${c.completeCount}/${c.totalCountries}`)
      .join(' | ');
    console.log(
      `ALL ${report.completeCount} EXPEDITION DOSSIERS PASSED VALIDATION (${breakdown}; Total: ${report.completeCount}/${report.totalCountries}, Awaiting: ${report.awaitingResearchCount}).`
    );
  }
} finally {
  await vite.close();
}
