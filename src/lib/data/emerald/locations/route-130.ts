import { route130 } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_130: Location = {
    name: 'Route 130',
    map: route130,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: false, slug: 'liechi-berry', x: 65.62, y: 23.75 },
    ],
    encountersKey: 'hoenn-route-130',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Winona' },
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    battles: [
        {
            battleKey: 'swimmer-m-rodney',
            x: 88.12,
            y: 53.36,
        },
        {
            battleKey: 'swimmer-f-katie',
            x: 9.38,
            y: 53.36,
        },
        {
            battleKey: 'swimmer-m-santiago',
            x: 9.38,
            y: 75.86,
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 640,
            location: 'Route 129',
            width: 20,
            x: 100.78,
            y: 50,
        },
        {
            direction: 'left',
            height: 640,
            location: 'Route 131',
            width: 20,
            x: -0.78,
            y: 50,
        },
    ],
};

export default ROUTE_130;
