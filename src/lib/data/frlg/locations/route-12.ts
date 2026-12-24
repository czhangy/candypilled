import { route12 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_12: Location = {
    name: 'Route 12',
    encountersKey: 'route-12',
    map: route12,
    mapAnchor: MapAnchor.Top,
    battles: [
        { battleKey: 'fisherman-ned', x: 72.92, y: 26.88 },
        { battleKey: 'fisherman-chip', x: 39.58, y: 33.54 },
        { battleKey: 'fisherman-hank', x: 68.75, y: 39.38 },
        { battleKey: 'fisherman-elliot', x: 56.25, y: 49.38 },
        {
            battleKey: 'young-couple-gia-and-jes',
            customHeight: 41,
            x: 81.25,
            y: 53.12,
        },
        { battleKey: 'rocker-luca', x: 56.25, y: 76.88 },
        { battleKey: 'camper-justin', x: 43.75, y: 82.71 },
        { battleKey: 'fisherman-andrew', x: 77.08, y: 90.21 },
    ],
};

export default ROUTE_12;
