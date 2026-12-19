import { route106 } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_106: Location = {
    name: 'Route 106',
    map: route106,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: false, slug: 'protein', x: 36.88, y: 72.5 },
        { count: 1, hidden: true, slug: 'poke-ball', x: 51.88, y: 57.5 },
        { count: 1, hidden: true, slug: 'stardust', x: 66.88, y: 62.5 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 85.62, y: 77.5 },
    ],
    encountersKey: 'hoenn-route-106',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Brawly' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'fisherman-ned',
            x: 81.88,
            y: 71.72,
        },
        {
            battleKey: 'fisherman-elliot',
            x: 64.38,
            y: 71.72,
        },
        {
            battleKey: 'swimmer-f-nicole',
            x: 23.12,
            y: 26.72,
        },
        {
            battleKey: 'swimmer-m-douglas',
            x: 36.88,
            y: 56.72,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 105',
            width: 1280,
            x: 50,
            y: -3.12,
        },
        {
            height: 32,
            location: 'Granite Cave',
            subarea: '1F',
            width: 32,
            x: 60.62,
            y: 81.56,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Dewford Town',
            width: 1280,
            x: 50,
            y: 103.12,
        },
    ],
};

export default ROUTE_106;
