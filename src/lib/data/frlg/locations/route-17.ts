import { route17 } from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_17: Location = {
    name: 'Route 17',
    encountersKey: 'route-17',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Lt. Surge' }],
    map: route17,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: true, slug: 'full-restore', x: 43.75, y: 33.44 },
        { count: 1, hidden: true, slug: 'pp-up', x: 18.75, y: 42.81 },
        { count: 1, hidden: true, slug: 'rare-candy', x: 77.08, y: 52.19 },
        { count: 1, hidden: true, slug: 'max-revive', x: 18.75, y: 78.44 },
        { count: 1, hidden: true, slug: 'max-elixir', x: 60.42, y: 98.44 },
    ],
    battles: [
        { battleKey: 'cue-ball-isaiah', x: 47.92, y: 9.53 },
        { battleKey: 'biker-virgil', x: 18.75, y: 11.41 },
        { battleKey: 'cue-ball-raul', x: 64.58, y: 15.16 },
        { battleKey: 'biker-billy', x: 31.25, y: 23.91 },
        { battleKey: 'cue-ball-jamal', x: 10.42, y: 38.28 },
        { battleKey: 'biker-nikolas', x: 77.08, y: 25.78 },
        { battleKey: 'cue-ball-zeek', x: 89.58, y: 38.28 },
        { battleKey: 'cue-ball-corey', x: 77.08, y: 58.91 },
        { battleKey: 'biker-jaxon', x: 18.75, y: 72.66 },
        { battleKey: 'biker-william', x: 68.75, y: 83.91 },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Route 16',
            width: 384,
            x: 50.0,
            y: -0.39,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 18',
            width: 384,
            x: 50.0,
            y: 100.39,
        },
    ],
};

export default ROUTE_17;
