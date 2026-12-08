import { route133 } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_133: Location = {
    name: 'Route 133',
    map: route133,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: false, slug: 'big-pearl', x: 73.12, y: 38.75 },
        { count: 1, hidden: false, slug: 'star-piece', x: 10.62, y: 26.25 },
    ],
    encountersKey: 'hoenn-route-133',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        { battleKey: 'swimmer-f-debra', x: 86.88, y: 60.86 },
        { battleKey: 'swimmer-f-linda', x: 85.62, y: 60.86 },
        { battleKey: 'bird-keeper-beck', x: 46.88, y: 40.86 },
        { battleKey: 'cooltrainer-m-warren', x: 9.38, y: 35.86 },
        { battleKey: 'swimmer-m-franklin', x: 8.12, y: 10.86 },
    ],
    transitions: [
        {
            direction: 'right',
            height: 640,
            location: 'Route 132',
            width: 20,
            x: 100.78,
            y: 50,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 134',
            width: 20,
            x: -0.78,
            y: 50,
        },
    ],
};

export default ROUTE_133;
