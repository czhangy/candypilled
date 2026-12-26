import { route25 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_25: Location = {
    name: 'Route 25',
    encountersKey: 'route-25',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Misty' },
        { method: EncounterMethod.Surf, split: 'Sabrina' },
        { method: EncounterMethod.OldRod, split: 'Misty' },
        { method: EncounterMethod.GoodRod, split: 'Lt. Surge' },
        { method: EncounterMethod.SuperRod, split: 'Lt. Surge' },
    ],
    map: route25,
    mapAnchor: MapAnchor.Left,
    items: [
        { count: 1, hidden: false, slug: 'secret-power', x: 36.81, y: 12.5 },
        { count: 1, hidden: true, slug: 'elixir', x: 20.14, y: 12.5 },
        { count: 1, hidden: true, slug: 'bluk-berry', x: 56.25, y: 17.5 },
        { count: 1, hidden: true, slug: 'ether', x: 81.25, y: 32.5 },
        { count: 1, hidden: true, slug: 'oran-berry', x: 46.53, y: 42.5 },
        { count: 1, hidden: false, slug: 'ss-ticket', x: 71.53, y: 22.5 },
    ],
    battles: [
        { battleKey: 'hiker-franklin', x: 15.97, y: 21.25 },
        { battleKey: 'hiker-wayne', x: 24.31, y: 36.25 },
        { battleKey: 'youngster-joey', x: 25.69, y: 11.25 },
        { battleKey: 'youngster-dan', x: 31.25, y: 21.25 },
        { battleKey: 'picnicker-kelsey', x: 31.25, y: 41.25 },
        { battleKey: 'hiker-nob', x: 38.19, y: 46.25 },
        { battleKey: 'camper-flint', x: 39.58, y: 21.25 },
        { battleKey: 'youngster-chad', x: 50.69, y: 21.25 },
        { battleKey: 'lass-haley', x: 59.03, y: 26.25 },
    ],
    transitions: [
        {
            direction: 'left',
            height: 320,
            location: 'Route 24',
            width: 20,
            x: -0.87,
            y: 50.0,
        },
    ],
};

export default ROUTE_25;
