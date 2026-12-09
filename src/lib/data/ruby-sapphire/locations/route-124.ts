import { route124 } from '@/lib/data/ruby-sapphire/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_124: Location = {
    name: 'Route 124',
    map: route124,
    mapAnchor: MapAnchor.TopLeft,
    items: [
        { count: 1, hidden: false, slug: 'red-shard', x: 35.62, y: 15.62 },
        { count: 1, hidden: false, slug: 'blue-shard', x: 39.38, y: 66.88 },
        { count: 1, hidden: false, slug: 'yellow-shard', x: 73.12, y: 14.37 },
        { count: 1, hidden: false, slug: 'fire-stone', x: 87.19, y: 59.69 },
        { count: 1, hidden: false, slug: 'thunder-stone', x: 89.06, y: 59.69 },
        { count: 1, hidden: false, slug: 'water-stone', x: 87.19, y: 61.56 },
        { count: 1, hidden: false, slug: 'leaf-stone', x: 89.06, y: 61.56 },
    ],
    encountersKey: 'hoenn-route-124-area',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        { battleKey: 'swimmer-f-jenny', x: 18.12, y: 34.18 },
        { battleKey: 'swimmer-f-grace', x: 61.88, y: 56.68 },
        { battleKey: 'swimmer-m-roland', x: 41.88, y: 31.68 },
        {
            battleKey: 'sis-and-bro-rita-and-sam',
            x: 22.42,
            y: 55.5,
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
        },
        { battleKey: 'swimmer-m-spencer', x: 73.12, y: 74.18 },
        { battleKey: 'swimmer-m-chad', x: 75.62, y: 92.93 },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1280,
            location: 'Lilycove City',
            width: 20,
            x: -0.78,
            y: 50,
        },
        {
            direction: 'right',
            height: 1280,
            location: 'Mossdeep City',
            subarea: 'City',
            width: 20,
            x: 100.78,
            y: 50,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 126',
            width: 1280,
            x: 50,
            y: 100.78,
        },
    ],
};

export default ROUTE_124;
