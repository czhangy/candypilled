import { route6 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_6: Location = {
    name: 'Route 6',
    encountersKey: 'route-6',
    map: route6,
    mapAnchor: MapAnchor.Top,
    battles: [
        { battleKey: 'bug-catcher-keigo', x: 14.58, y: 40.62 },
        { battleKey: 'camper-ricky', x: 52.08, y: 53.12 },
        { battleKey: 'picnicker-nancy', x: 56.25, y: 53.12 },
        { battleKey: 'bug-catcher-elijah', x: 85.42, y: 63.12 },
        { battleKey: 'picnicker-isabelle', x: 56.25, y: 80.62 },
        { battleKey: 'camper-jeff', x: 56.25, y: 83.12 },
    ],
};

export default ROUTE_6;
