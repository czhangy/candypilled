import { route6 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_6: Location = {
    name: 'Route 6',
    encountersKey: 'route-6',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Misty' },
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
    ],
    map: route6,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: true, slug: 'sitrus-berry', x: 22.92, y: 13.75 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 81.25, y: 13.75 },
    ],
    battles: [
        { battleKey: 'bug-catcher-keigo', x: 14.58, y: 40.62 },
        { battleKey: 'camper-ricky', x: 52.08, y: 53.12 },
        { battleKey: 'picnicker-nancy', x: 56.25, y: 53.12 },
        { battleKey: 'bug-catcher-elijah', x: 85.42, y: 63.12 },
        { battleKey: 'picnicker-isabelle', x: 56.25, y: 80.62 },
        { battleKey: 'camper-jeff', x: 56.25, y: 83.12 },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Saffron City',
            subarea: 'City',
            width: 384,
            x: 50.0,
            y: -1.56,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Vermilion City',
            width: 384,
            x: 50.0,
            y: 101.56,
        },
        {
            height: 32,
            location: 'Underground Path',
            subarea: 'North-South Tunnel',
            width: 32,
            x: 81.25,
            y: 33.75,
        },
    ],
};

export default ROUTE_6;
