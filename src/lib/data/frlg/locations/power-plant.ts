import { powerPlant } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const POWER_PLANT: Location = {
    name: 'Power Plant',
    encountersKey: 'power-plant',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Sabrina' },
        { method: EncounterMethod.Static, split: 'Sabrina' },
    ],
    map: powerPlant,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'thunder-stone', x: 93.75, y: 10.26 },
        { count: 1, hidden: false, slug: 'elixir', x: 54.17, y: 56.41 },
        { count: 1, hidden: false, slug: 'protect', x: 83.33, y: 56.41 },
        { count: 1, hidden: false, slug: 'max-potion', x: 14.58, y: 69.23 },
        { count: 1, hidden: false, slug: 'thunder', x: 95.83, y: 94.87 },
        { count: 1, hidden: true, slug: 'thunder-stone', x: 16.67, y: 30.77 },
        { count: 1, hidden: true, slug: 'max-elixir', x: 60.42, y: 41.03 },
    ],
    transitions: [
        {
            height: 32,
            location: 'Route 10',
            subarea: 'North',
            width: 32,
            x: 10.42,
            y: 98.08,
        },
        {
            height: 32,
            location: 'Route 10',
            subarea: 'North',
            width: 32,
            x: 1.56,
            y: 28.21,
        },
    ],
};

export default POWER_PLANT;
