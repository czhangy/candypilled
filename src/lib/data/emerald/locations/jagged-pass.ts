import { jaggedPass } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const JAGGED_PASS: Location = {
    name: 'Jagged Pass',
    map: jaggedPass,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: false, slug: 'burn-heal', x: 78.33, y: 53.26 },
        { count: 1, hidden: true, slug: 'full-heal', x: 28.33, y: 22.83 },
        { count: 1, hidden: true, slug: 'great-ball', x: 25, y: 64.13 },
    ],
    encountersKey: 'jagged-pass',
    methodSplits: [{ method: EncounterMethod.Cave, split: 'Flannery' }],
    battles: [
        {
            battleKey: 'hiker-eric',
            x: 35,
            y: 18.14,
        },
        {
            battleKey: 'team-magma-grunt-m-jagged-pass',
            x: 55,
            y: 42.05,
        },
        {
            battleKey: 'picnicker-diana',
            x: 31.67,
            y: 46.4,
        },
        {
            battleKey: 'picnicker-autumn',
            x: 48.33,
            y: 55.1,
        },
        {
            battleKey: 'triathlete-biker-m-julio',
            x: 61.67,
            y: 55.1,
        },
        {
            battleKey: 'camper-ethan',
            x: 55,
            y: 76.83,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Mt. Chimney',
            subarea: 'Pre-Lavaridge',
            width: 480,
            x: 50,
            y: -1.36,
        },
        {
            height: 32,
            location: 'Magma Hideout',
            subarea: 'Entrance',
            width: 32,
            x: 55.0,
            y: 39.74,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 112',
            subarea: 'South',
            width: 480,
            x: 50,
            y: 101.36,
        },
    ],
};

export default JAGGED_PASS;
