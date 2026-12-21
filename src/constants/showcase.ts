export interface CuratedShowcaseItem {
  id: string;
  label: string;
  tag: string;
  orientation: 'landscape' | 'portrait';
}

/**
 * Editorial selection of recent, visually audited education renders.
 * IDs are resolved server-side through /api/showcase?ids=... so the wall stays
 * locked to strong recent work even after newer renders complete.
 */
export const CURATED_SHOWCASE: CuratedShowcaseItem[] = [
  {
    id: 'e3499370-d26f-4a67-a8ac-dd679205c9f6',
    label: 'Vera Nails — French manicure micro-lesson',
    tag: 'Beauty',
    orientation: 'portrait',
  },
  {
    id: 'c8166223-3ed8-4a32-abd5-a5658077903f',
    label: 'Dina Armays — The cost of one interruption',
    tag: 'Focus',
    orientation: 'portrait',
  },
  {
    id: 'b205255a-5a84-4752-880c-a1ef3601af52',
    label: 'Alex James Allan — Four-time rhythm lesson',
    tag: 'Music theory',
    orientation: 'portrait',
  },
  {
    id: 'c6d7e445-1a72-4ccf-963c-a19c4d425fbb',
    label: 'NK Stretching — Progression ladder & tension scale',
    tag: 'Mobility',
    orientation: 'portrait',
  },
  {
    id: '0b782a9e-89d4-4e0c-9dd7-aa2c8a3e0cb4',
    label: 'Dolly Jain Yoga — Stress response & heart rate',
    tag: 'Neuroscience',
    orientation: 'portrait',
  },
  {
    id: '3ae5c82a-8aae-47ea-90ae-b1cef294b0dc',
    label: 'Chinese with Amy — Vocabulary review lesson',
    tag: 'Language',
    orientation: 'portrait',
  },
];

export const CURATED_SHOWCASE_IDS = CURATED_SHOWCASE.map((item) => item.id);

/** Landscape hero backdrop — Zarinavibes spaced-repetition memory lesson. */
export const HERO_SHOWCASE_ID = '5d9eed0d-6855-4c29-8835-fe9d7c2e3aee';
