import { route134 } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_134: Location = {
    name: 'Route 134',
    map: route134,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: false, slug: 'carbos', x: 63.12, y: 43.75 },
        { count: 1, hidden: false, slug: 'star-piece', x: 28.12, y: 68.75 },
    ],
    encountersKey: 'hoenn-route-134',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'sailor-hudson',
            x: 79.38,
            y: 35.86,
        },
        {
            battleKey: 'swimmer-f-laurel',
            x: 73.12,
            y: 18.36,
        },
        {
            battleKey: 'swimmer-m-jack',
            x: 61.88,
            y: 23.36,
        },
        {
            battleKey: 'battle-girl-reyna',
            x: 63.12,
            y: 40.86,
        },
        {
            battleKey: 'black-belt-hitoshi',
            x: 61.88,
            y: 40.86,
        },
        {
            battleKey: 'dragon-tamer-aaron',
            customWidth: 54,
            x: 53.13,
            y: 58.36,
        },
        {
            battleKey: 'bird-keeper-alex',
            x: 30.63,
            y: 58.36,
        },
        {
            battleKey: 'sailor-kelvin',
            x: 30.63,
            y: 75.86,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 640,
            location: 'Slateport City',
            subarea: 'City',
            width: 20,
            x: -0.78,
            y: 50,
        },
        {
            direction: 'right',
            height: 640,
            location: 'Route 133',
            width: 20,
            x: 100.78,
            y: 50,
        },
    ],
};

export default ROUTE_134;
