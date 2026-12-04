export interface ExpeditionMapFeatureProperties {
  code: string | null;
  name: string;
  continent: string;
  isCountry: boolean;
}

export interface ExpeditionMapFeature {
  type: 'Feature';
  id: string;
  properties: ExpeditionMapFeatureProperties;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  geometry: any;
}

export interface ExpeditionFeatureCollection {
  type: 'FeatureCollection';
  features: ExpeditionMapFeature[];
}

let cachedAtlasPromise: Promise<ExpeditionFeatureCollection> | null = null;
let cachedAtlasData: ExpeditionFeatureCollection | null = null;

export function getCachedAtlasSync(): ExpeditionFeatureCollection | null {
  return cachedAtlasData;
}

export function loadExpeditionAtlas(): Promise<ExpeditionFeatureCollection> {
  if (cachedAtlasData) {
    return Promise.resolve(cachedAtlasData);
  }
  if (!cachedAtlasPromise) {
    cachedAtlasPromise = fetch('/data/expedition-world.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load expedition map data (${res.status})`);
        }
        return res.json() as Promise<ExpeditionFeatureCollection>;
      })
      .then((data) => {
        cachedAtlasData = data;
        return data;
      })
      .catch((err) => {
        cachedAtlasPromise = null;
        throw err;
      });
  }
  return cachedAtlasPromise;
}
