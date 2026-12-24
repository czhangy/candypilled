import { route24 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_24: Location = {
    name: 'Route 24',
    encountersKey: 'route-24',
    map: route24,
    mapAnchor: MapAnchor.Bottom,
    battles: [
        { battleKey: 'bug-catcher-cale', x: 52.08, y: 78.12 },
        { battleKey: 'lass-ali', x: 43.75, y: 70.62 },
        { battleKey: 'youngster-timmy', x: 52.08, y: 63.12 },
        { battleKey: 'lass-reli', x: 43.75, y: 55.62 },
        { battleKey: 'camper-ethan', x: 52.08, y: 48.12 },
        { battleKey: 'team-rocket-grunt-m-route-24', x: 52.08, y: 38.12 },
        { battleKey: 'camper-shane', x: 22.92, y: 53.12 },
    ],
};

export default ROUTE_24;
