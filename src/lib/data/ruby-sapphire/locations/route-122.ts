import { route122 } from '@/lib/data/ruby-sapphire/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_122: Location = {
    name: 'Route 122',
    map: route122,
    mapAnchor: MapAnchor.Center,
    encountersKey: 'hoenn-route-122',
    methodSplits: [
        { method: EncounterMethod.OldRod, split: 'Winona' },
        { method: EncounterMethod.GoodRod, split: 'Winona' },
        { method: EncounterMethod.SuperRod, split: 'Winona' },
        { method: EncounterMethod.Surf, split: 'Winona' },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 121',
            width: 640,
            x: 50,
            y: -1.56,
        },
        {
            height: 32,
            location: 'Mt. Pyre',
            subarea: '1F',
            width: 32,
            x: 56.25,
            y: 73.13,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 123',
            subarea: 'East',
            width: 640,
            x: 50,
            y: 101.56,
        },
    ],
};

export default ROUTE_122;
