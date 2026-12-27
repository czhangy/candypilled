import { route14 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_14: Location = {
    name: 'Route 14',
    encountersKey: 'route-14',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Lt. Surge' }],
    map: route14,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: true, slug: 'zinc', x: 39.58, y: 34.17 },
        { count: 1, hidden: true, slug: 'pinap-berry', x: 81.25, y: 89.17 },
    ],
    battles: [
        { battleKey: 'bird-keeper-carter', x: 31.25, y: 10.42 },
        { battleKey: 'bird-keeper-mitch', x: 35.42, y: 15.42 },
        { battleKey: 'bird-keeper-marlon', x: 68.75, y: 27.08 },
        { battleKey: 'bird-keeper-beck', x: 43.75, y: 23.75 },
        { battleKey: 'bird-keeper-donald', x: 77.08, y: 58.75 },
        { battleKey: 'bird-keeper-benny', x: 77.08, y: 78.75 },
        {
            battleKey: 'twins-kiri-and-jan',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 54.17,
            y: 85.42,
        },
        { battleKey: 'biker-gerald', x: 31.25, y: 62.08 },
        { battleKey: 'biker-malik', x: 31.25, y: 57.08 },
        { battleKey: 'biker-isaac', x: 31.25, y: 52.08 },
        { battleKey: 'biker-lukas', x: 43.75, y: 62.08 },
    ],
    transitions: [
        {
            direction: 'right',
            height: 960,
            location: 'Route 13',
            width: 20,
            x: 102.6,
            y: 50.0,
        },
        {
            direction: 'left',
            height: 960,
            location: 'Route 15',
            width: 20,
            x: -2.6,
            y: 50.0,
        },
    ],
};

export default ROUTE_14;
