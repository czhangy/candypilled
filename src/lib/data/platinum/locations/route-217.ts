import { route217 } from '@/lib/data/platinum/maps';
import { EncounterMethod, FieldCondition, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_217: Location = {
    name: 'Route 217',
    map: route217,
    mapAnchor: MapAnchor.Bottom,
    items: [
        { count: 1, hidden: false, slug: 'rock-climb', x: 26.56, y: 38.67 },
        { count: 1, hidden: false, slug: 'iron', x: 54.69, y: 58.2 },
        { count: 1, hidden: false, slug: 'hail', x: 39.06, y: 47.27 },
        { count: 1, hidden: false, slug: 'blue-shard', x: 29.69, y: 80.08 },
        { count: 1, hidden: false, slug: 'ultra-ball', x: 73.44, y: 73.83 },
        { count: 1, hidden: false, slug: 'rare-candy', x: 89.06, y: 41.8 },
        { count: 1, hidden: true, slug: 'iron', x: 14.06, y: 59.77 },
        { count: 1, hidden: true, slug: 'max-revive', x: 89.06, y: 27.73 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 10.94, y: 33.98 },
        { count: 1, hidden: true, slug: 'revival-herb', x: 51.56, y: 76.95 },
        { count: 1, hidden: true, slug: 'max-repel', x: 54.69, y: 41.02 },
        { count: 1, hidden: true, slug: 'ultra-ball', x: 79.69, y: 53.52 },
        { count: 1, hidden: true, slug: 'protein', x: 35.94, y: 49.61 },
        { count: 1, hidden: true, slug: 'max-potion', x: 95.31, y: 37.11 },
        { count: 1, hidden: true, slug: 'full-heal', x: 82.81, y: 72.27 },
        { count: 1, hidden: true, slug: 'nugget', x: 1.56, y: 63.67 },
        { count: 1, hidden: false, slug: 'icicle-plate', x: 17.19, y: 43.36 },
        { count: 1, hidden: false, slug: 'spell-tag', x: 89.06, y: 23.05 },
    ],
    encountersKey: 'sinnoh-route-217',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Candice' }],
    battles: [
        {
            battleKey: 'ace-trainer-snow-m-dalton',
            fieldCondition: FieldCondition.Hail,
            x: 61.04,
            y: 88.33,
        },
        {
            battleKey: 'ninja-boy-matthew',
            fieldCondition: FieldCondition.Hail,
            x: 70.41,
            y: 74.27,
        },
        {
            battleKey: 'skier-f-madison',
            fieldCondition: FieldCondition.Hail,
            x: 11.04,
            y: 68.65,
        },
        {
            battleKey: 'skier-m-shawn',
            fieldCondition: FieldCondition.Hail,
            x: 95.41,
            y: 68.65,
        },
        {
            battleKey: 'ninja-boy-ethan',
            fieldCondition: FieldCondition.Hail,
            x: 7.91,
            y: 50.83,
        },
        {
            battleKey: 'skier-f-lexie',
            fieldCondition: FieldCondition.Hail,
            x: 20.41,
            y: 31.15,
        },
        {
            battleKey: 'skier-m-bjorn',
            fieldCondition: FieldCondition.Hail,
            x: 82.91,
            y: 31.15,
        },
        {
            battleKey: 'black-belt-luke',
            fieldCondition: FieldCondition.Hail,
            x: 11.04,
            y: 13.33,
        },
        {
            battleKey: 'ace-trainer-snow-f-olivia',
            fieldCondition: FieldCondition.Hail,
            x: 45.41,
            y: 8.64,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Acuity Lakefront',
            width: 512,
            x: 50,
            y: -0.49,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 216',
            width: 512,
            x: 50.0,
            y: 100.49,
        },
    ],
};

export default ROUTE_217;
