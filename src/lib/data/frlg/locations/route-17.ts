import { route17 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_17: Location = {
    name: 'Route 17',
    encountersKey: 'route-17',
    map: route17,
    mapAnchor: MapAnchor.Top,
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
};

export default ROUTE_17;
