import { route125 } from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_125: Location = {
    name: 'Route 125',
    map: route125,
    mapAnchor: MapAnchor.Bottom,
    items: [{ count: 1, hidden: false, slug: 'big-pearl', x: 58.13, y: 43.75 }],
    encountersKey: 'hoenn-route-125',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'swimmer-m-nolen',
            x: 9.38,
            y: 78.36,
        },
        {
            battleKey: 'sailor-ernest',
            x: 26.88,
            y: 75.86,
        },
        {
            battleKey: 'sr-and-jr-kim-and-iris',
            x: 22.5,
            y: 48.36,
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
        },
        {
            battleKey: 'swimmer-f-sharon',
            x: 38.12,
            y: 70.86,
        },
        {
            battleKey: 'swimmer-f-tanya',
            x: 48.12,
            y: 60.86,
        },
        {
            battleKey: 'bird-keeper-presley',
            x: 54.37,
            y: 48.36,
        },
        {
            battleKey: 'expert-m-auron',
            x: 60.62,
            y: 48.36,
        },
        {
            battleKey: 'swimmer-m-stan',
            x: 56.88,
            y: 23.36,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Shoal Cave',
            subarea: 'Entrance (High)',
            width: 32,
            x: 28.13,
            y: 48.13,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Mossdeep City',
            subarea: 'City',
            width: 1280,
            x: 50,
            y: 101.56,
        },
    ],
};

export default ROUTE_125;
