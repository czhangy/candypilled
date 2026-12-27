import { capeBrink } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CAPE_BRINK: Location = {
    name: 'Cape Brink',
    encountersKey: 'two-island-cape-brink',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Giovanni' },
        { method: EncounterMethod.Surf, split: 'Giovanni' },
        { method: EncounterMethod.OldRod, split: 'Giovanni' },
        { method: EncounterMethod.GoodRod, split: 'Giovanni' },
        { method: EncounterMethod.SuperRod, split: 'Giovanni' },
    ],
    map: capeBrink,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: true, slug: 'pp-max', x: 68.75, y: 71.25 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 64.58, y: 33.75 },
    ],
    tutorMoves: [
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'frenzy-plant',
        },
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'blast-burn',
        },
        {
            shards: { blue: 0, green: 0, red: 0, yellow: 0 },
            slug: 'hydro-cannon',
        },
    ],
    transitions: [
        {
            direction: 'down',
            height: 20,
            location: 'Two Island',
            width: 384,
            x: 50.0,
            y: 101.56,
        },
    ],
};

export default CAPE_BRINK;
