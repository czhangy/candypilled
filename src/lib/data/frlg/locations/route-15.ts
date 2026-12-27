import { route15 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_15: Location = {
    name: 'Route 15',
    encountersKey: 'route-15',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Lt. Surge' }],
    map: route15,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: false, slug: 'rain-dance', x: 28.47, y: 32.5 },
        { count: 1, hidden: false, slug: 'exp-share', x: 22.92, y: 57.5 },
    ],
    battles: [
        { battleKey: 'picnicker-becky', x: 72.92, y: 41.25 },
        {
            battleKey: 'crush-kin-ron-and-mya',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 55.56,
            y: 36.25,
        },
        { battleKey: 'picnicker-celia', x: 39.58, y: 31.25 },
        { battleKey: 'biker-ernest', x: 88.19, y: 66.25 },
        { battleKey: 'biker-alex', x: 82.64, y: 61.25 },
        { battleKey: 'beauty-grace', x: 75.69, y: 61.25 },
        { battleKey: 'beauty-olivia', x: 70.14, y: 61.25 },
        { battleKey: 'picnicker-kindra', x: 61.81, y: 66.25 },
        { battleKey: 'bird-keeper-chester', x: 52.08, y: 71.25 },
        { battleKey: 'bird-keeper-edwin', x: 43.75, y: 61.25 },
        { battleKey: 'picnicker-yazmin', x: 31.25, y: 66.25 },
    ],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Fuchsia City',
            width: 20,
            x: -0.87,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 320,
            location: 'Route 14',
            width: 20,
            x: 100.87,
            y: 50.0,
        },
    ],
};

export default ROUTE_15;
