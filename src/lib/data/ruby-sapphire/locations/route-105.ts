import { route105 } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_105: Location = {
    name: 'Route 105',
    map: route105,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: false, slug: 'iron', x: 21.25, y: 91.88 },
        { count: 1, hidden: true, slug: 'heart-scale', x: 38.75, y: 85.62 },
    ],
    encountersKey: 'hoenn-route-105',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'swimmer-f-dawn',
            x: 48.75,
            y: 11.68,
        },
        {
            battleKey: 'swimmer-f-beverly',
            x: 66.25,
            y: 45.43,
        },
        {
            battleKey: 'ruin-maniac-foster',
            x: 31.25,
            y: 64.18,
        },
        {
            battleKey: 'swimmer-m-austin',
            x: 26.25,
            y: 55.43,
        },
        {
            battleKey: 'swimmer-m-luis',
            x: 46.25,
            y: 75.43,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 104',
            subarea: 'South',
            width: 640,
            x: 50,
            y: -0.78,
        },
        { height: 32, location: 'Island Cave', width: 32, x: 23.75, y: 25.39 },
        {
            direction: 'down',
            height: 20,
            location: 'Route 106',
            width: 640,
            x: 50,
            y: 100.78,
        },
    ],
};

export default ROUTE_105;
