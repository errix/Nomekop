import { describe, expect, it } from 'vitest';
import { formsForSpecies } from '../config/real-forms';
import ownedJson from '../data/owned-species.json';
import {
  OWNED_SPECIES_FILE,
  getOwnedSpecies,
  isAnyFormOwned,
  isFormOwned,
  ownershipMarkForPill,
} from './ownedSpecies';

describe('owned-species seed (Eric’s first acquisitions)', () => {
  it('uses the Delibird top-level shape: version, updatedAt, species[]', () => {
    expect(Object.keys(ownedJson).sort()).toEqual(['species', 'updatedAt', 'version']);
    expect(OWNED_SPECIES_FILE.version).toBe(1);
    expect(OWNED_SPECIES_FILE.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(Array.isArray(OWNED_SPECIES_FILE.species)).toBe(true);
    expect(OWNED_SPECIES_FILE.species.length).toBeGreaterThanOrEqual(2);
  });

  it('accepts Delibird’s empty staging draft as a valid top-level document', () => {
    // Exact shape from nomekop-ownership/owned-species.draft.json
    const delibirdDraft = {
      version: 1,
      updatedAt: '2026-09-21T00:32:33-07:00',
      species: [] as unknown[],
    };
    expect(Object.keys(delibirdDraft).sort()).toEqual(Object.keys(ownedJson).sort());
    expect(delibirdDraft.version).toBe(OWNED_SPECIES_FILE.version);
    expect(Array.isArray(delibirdDraft.species)).toBe(true);
    expect(delibirdDraft.species).toEqual([]);
  });

  it('keeps species.owned in sync with any form flag', () => {
    for (const row of OWNED_SPECIES_FILE.species) {
      expect(row.owned).toBe(Object.values(row.forms).some(Boolean));
    }
  });

  it('seeds Suicune, Gengar, and Alolan Exeggutor with real acquired entries', () => {
    expect(ownedJson.species.map((row) => [row.dex, row.key, row.owned])).toEqual([
      [245, 'suicune', true],
      [94, 'gengar', true],
      [103, 'exeggutor', true],
      [486, 'regigigas', true],
      [267, 'beautifly', true],
      [344, 'claydol', true],
      [968, 'orthworm', true],
      [966, 'revavroom', true],
      [425, 'drifloon', true],
      [467, 'magmortar', true],
      [52, 'meowth', true],
      [131, 'lapras', true],
      [359, 'absol', true],
      [470, 'leafeon', true],
      [461, 'weavile', true],
      [719, 'diancie', true],
      [670, 'floette', true],
      [87, 'dewgong', true],
      [411, 'bastiodon', true],
      [375, 'metang', true],
      [663, 'talonflame', true],
      [705, 'sliggoo', true],
      [30, 'nidorina', true],
      [490, 'manaphy', true],
      [402, 'kricketune', true],
      [303, 'mawile', true],
      [498, 'tepig', true],
      [494, 'victini', true],
      [145, 'zapdos', true],
      [133, 'eevee', true],
    ]);

    const byDex = Object.fromEntries(ownedJson.species.map((row) => [row.dex, row]));

    expect(byDex[245]?.forms).toEqual({ base: true });
    expect(byDex[245]?.acquired).toEqual([
      { at: '2026-09-21T16:35:07.000Z', raw: 'Suicune' },
    ]);

    expect(byDex[94]?.forms).toEqual({
      base: true,
      mega: false,
      gigantamax: false,
    });
    expect(byDex[94]?.acquired).toEqual([{ at: '2026-09-21T16:35:07.000Z', raw: 'Gengar' }]);

    expect(byDex[103]?.forms).toEqual({ base: false, alolan: true });
    expect(byDex[103]?.acquired).toEqual([
      { at: '2026-09-21T16:35:07.000Z', raw: 'Alolan Exeggutor' },
    ]);

    expect(byDex[486]?.forms).toEqual({ base: true });
    expect(byDex[486]?.acquired).toEqual([
      { at: '2026-09-21T17:42:49.000Z', raw: 'Regigigas' },
    ]);

    expect(byDex[267]?.forms).toEqual({ base: true });
    expect(byDex[267]?.acquired).toEqual([
      { at: '2026-09-21T17:42:49.000Z', raw: 'Beautifly' },
    ]);

    expect(byDex[344]?.forms).toEqual({ base: true });
    expect(byDex[344]?.acquired).toEqual([{ at: '2026-09-21T17:42:49.000Z', raw: 'Claydol' }]);

    expect(byDex[968]?.forms).toEqual({ base: true });
    expect(byDex[968]?.acquired).toEqual([
      { at: '2026-09-22T07:58:47.000Z', raw: 'Orthworm' },
    ]);

    expect(byDex[966]?.forms).toEqual({ base: true });
    expect(byDex[966]?.acquired).toEqual([
      { at: '2026-09-22T07:58:47.000Z', raw: 'Revavroom' },
    ]);

    expect(byDex[425]?.forms).toEqual({ base: true });
    expect(byDex[425]?.acquired).toEqual([
      {
        at: '2026-09-24T03:12:41.000Z',
        raw: 'Drifloon (Base) — Illustration Rare, 30th Celebration 136/128; Notion card photo via catalogs',
      },
    ]);

    expect(byDex[467]?.forms).toEqual({ base: true });
    expect(byDex[467]?.acquired).toEqual([
      {
        at: '2026-09-24T04:19:44.000Z',
        raw: 'Magmortar (Base) — Trainer Gallery Rare Holo, Crown Zenith Galarian Gallery GG03/GG70; Notion card photo via catalogs',
      },
    ]);

    expect(byDex[52]?.forms).toEqual({
      base: false,
      alolan: true,
      galarian: false,
      gigantamax: false,
    });
    expect(byDex[52]?.acquired).toEqual([
      {
        at: '2026-09-24T04:25:42.000Z',
        raw: 'Alolan Meowth — Illustration Rare, 30th Celebration 139/128; Notion card photo via catalogs',
      },
    ]);

    expect(byDex[131]?.forms).toEqual({ base: true, gigantamax: false });
    expect(byDex[131]?.acquired).toEqual([
      {
        at: '2026-09-24T07:11:44.000Z',
        raw: 'Lapras (Base) — Trainer Gallery Rare Holo, Crown Zenith Galarian Gallery GG05/GG70; Notion card photo via catalogs',
      },
    ]);

    expect(byDex[359]?.forms).toEqual({ base: true, mega: false, 'mega-z': false });
    expect(byDex[359]?.acquired).toEqual([
      {
        at: '2026-09-24T07:14:48.000Z',
        raw: 'Absol (Base) — Trainer Gallery Rare Holo, Crown Zenith Galarian Gallery GG16/GG70; Notion card photo via catalogs',
      },
    ]);

    expect(byDex[470]?.forms).toEqual({ base: true });
    expect(byDex[470]?.acquired).toEqual([
      { at: '2026-09-25T20:59:15.000Z', raw: 'Leafeon (Base) — via catalogs' },
    ]);

    expect(byDex[461]?.forms).toEqual({ base: true });
    expect(byDex[461]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Weavile (Base) — via catalogs' },
    ]);

    expect(byDex[719]?.forms).toEqual({ base: true, mega: false });
    expect(byDex[719]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Diancie (Base) — via catalogs' },
    ]);

    expect(byDex[670]?.forms).toEqual({
      base: false,
      'eternal-flower': false,
      mega: true,
    });
    expect(byDex[670]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Floette (Mega) — via catalogs' },
    ]);

    expect(byDex[87]?.forms).toEqual({ base: true });
    expect(byDex[87]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Dewgong (Base) — via catalogs' },
    ]);

    expect(byDex[411]?.forms).toEqual({ base: true });
    expect(byDex[411]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Bastiodon (Base) — via catalogs' },
    ]);

    expect(byDex[375]?.forms).toEqual({ base: true });
    expect(byDex[375]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Metang (Base) — via catalogs' },
    ]);

    expect(byDex[663]?.forms).toEqual({ base: true });
    expect(byDex[663]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Talonflame (Base) — via catalogs' },
    ]);

    expect(byDex[705]?.forms).toEqual({ base: true, hisuian: false });
    expect(byDex[705]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Sliggoo (Base) — via catalogs' },
    ]);

    expect(byDex[30]?.forms).toEqual({ base: true });
    expect(byDex[30]?.acquired).toEqual([
      { at: '2026-10-12T21:44:15.000Z', raw: 'Nidorina (Base) — via catalogs' },
    ]);

    expect(byDex[490]?.forms).toEqual({ base: true });
    expect(byDex[490]?.acquired).toEqual([
      { at: '2026-10-24T15:42:20-07:00', raw: 'Manaphy (Base) — via catalogs' },
    ]);

    expect(byDex[402]?.forms).toEqual({ base: true });
    expect(byDex[402]?.acquired).toEqual([
      { at: '2026-10-24T15:42:20-07:00', raw: 'Kricketune (Base) — via catalogs' },
    ]);

    expect(byDex[303]?.forms).toEqual({ base: true, mega: false });
    expect(byDex[303]?.acquired).toEqual([
      { at: '2026-10-24T15:42:20-07:00', raw: 'Mawile (Base) — via catalogs' },
    ]);

    expect(byDex[498]?.forms).toEqual({ base: true });
    expect(byDex[498]?.acquired).toEqual([
      { at: '2026-10-24T15:42:20-07:00', raw: 'Tepig (Base) — via catalogs' },
    ]);

    expect(byDex[494]?.forms).toEqual({ base: true });
    expect(byDex[494]?.acquired).toEqual([
      { at: '2026-10-24T15:42:20-07:00', raw: 'Victini (Base) — via catalogs' },
    ]);

    expect(byDex[145]?.forms).toEqual({ base: false, galarian: true });
    expect(byDex[145]?.acquired).toEqual([
      { at: '2026-10-24T15:43:16-07:00', raw: 'Zapdos (Galarian) — via catalogs' },
    ]);

    expect(byDex[133]?.forms).toEqual({ base: true, gigantamax: false });
    expect(byDex[133]?.acquired).toEqual([
      {
        at: '2026-11-23T16:14:24-08:00',
        raw: 'Eevee (Base) — Delta Reign 114/103 IR, via catalogs',
      },
    ]);
  });

  it('uses catalog form ids (not display labels) as form keys', () => {
    for (const row of OWNED_SPECIES_FILE.species) {
      const catalogIds = new Set(formsForSpecies(row.dex).map((form) => form.id));
      for (const formId of Object.keys(row.forms)) {
        expect(catalogIds.has(formId), `${row.key} form "${formId}" is not a catalog id`).toBe(
          true,
        );
      }
    }
  });
});

describe('ownership → D1 rev3 pill mark', () => {
  it('maps Suicune: Base owned; All forms rollup filled', () => {
    expect(getOwnedSpecies(245)?.key).toBe('suicune');
    expect(ownershipMarkForPill(245, 'all')).toBe('owned');
    expect(ownershipMarkForPill(245, 'base')).toBe('owned');
    expect(isFormOwned(245, 'base')).toBe(true);
    expect(isAnyFormOwned(245)).toBe(true);
  });

  it('maps Gengar: Base owned; Mega / Gigantamax empty; All forms rollup filled', () => {
    expect(ownershipMarkForPill(94, 'all')).toBe('owned');
    expect(ownershipMarkForPill(94, 'base')).toBe('owned');
    expect(ownershipMarkForPill(94, 'mega')).toBe('unowned');
    expect(ownershipMarkForPill(94, 'gigantamax')).toBe('unowned');
    expect(isFormOwned(94, 'base')).toBe(true);
    expect(isFormOwned(94, 'mega')).toBe(false);
    expect(isAnyFormOwned(94)).toBe(true);
  });

  it('maps Alolan Exeggutor: Alolan owned; Base empty; All forms rollup filled', () => {
    expect(ownershipMarkForPill(103, 'all')).toBe('owned');
    expect(ownershipMarkForPill(103, 'alolan')).toBe('owned');
    expect(ownershipMarkForPill(103, 'base')).toBe('unowned');
    expect(isFormOwned(103, 'alolan')).toBe(true);
    expect(isFormOwned(103, 'base')).toBe(false);
    expect(isAnyFormOwned(103)).toBe(true);
  });

  it('treats a catalog species with no seed row as all-empty (All forms ring)', () => {
    expect(getOwnedSpecies(25)).toBeUndefined();
    expect(isAnyFormOwned(25)).toBe(false);
    expect(ownershipMarkForPill(25, 'all')).toBe('unowned');
    expect(ownershipMarkForPill(25, 'base')).toBe('unowned');
    expect(isFormOwned(25, 'base')).toBe(false);
  });

  it('treats a missing form key as unowned (additive mark, not inferred)', () => {
    expect(ownershipMarkForPill(245, 'mega')).toBe('unowned');
    expect(isFormOwned(245, 'mega')).toBe(false);
  });

  it('exports the same JSON the loader typed', () => {
    expect(ownedJson).toBe(OWNED_SPECIES_FILE);
  });
});
