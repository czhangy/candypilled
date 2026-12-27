import { route16 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_16: Location = {
    name: 'Route 16',
    encountersKey: 'route-16',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Lt. Surge' },
        { method: EncounterMethod.Static, split: 'Lt. Surge' },
    ],
    map: route16,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: true, slug: 'leftovers', x: 65.63, y: 67.5 },
        { count: 1, hidden: false, slug: 'fly', x: 21.88, y: 27.5 },
        { count: 1, hidden: false, slug: 'amulet-coin', x: 57.29, y: 32.5 },
    ],
    battles: [
        {
            battleKey: 'young-couple-lea-and-jed',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 64.58,
            y: 26.25,
        },
        { battleKey: 'biker-lao', x: 34.38, y: 61.25 },
        { battleKey: 'cue-ball-koji', x: 30.21, y: 71.25 },
        { battleKey: 'cue-ball-luke', x: 26.04, y: 61.25 },
        { battleKey: 'biker-hideo', x: 21.88, y: 71.25 },
        { battleKey: 'biker-ruben', x: 17.71, y: 61.25 },
        { battleKey: 'cue-ball-camron', x: 13.54, y: 71.25 },
    ],
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Celadon City',
            subarea: 'City',
            width: 20,
            x: 101.3,
            y: 50.0,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 17',
            width: 768,
            x: 50.0,
            y: 103.13,
        },
    ],
};

export default ROUTE_16;
