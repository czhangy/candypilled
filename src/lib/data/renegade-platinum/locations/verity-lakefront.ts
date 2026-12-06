import { verityLakefront } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VERITY_LAKEFRONT: Location = {
    name: 'Verity Lakefront',
    map: verityLakefront,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Lake Verity',
            subarea: 'Pre-Byron',
            width: 32,
            x: 53.52,
            y: 31.64,
        },
        {
            direction: 'right',
            height: 512,
            location: 'Route 201',
            width: 20,
            x: 101.95,
            y: 50.0,
        },
    ],
};

export default VERITY_LAKEFRONT;
