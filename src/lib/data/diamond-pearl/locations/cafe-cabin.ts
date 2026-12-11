import { cafeCabin } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CAFE_CABIN: Location = {
    name: 'Café Cabin',
    map: cafeCabin,
    mapAnchor: MapAnchor.Center,
    shops: [
        {
            currency: 'money',
            items: [{ cost: 500, slug: 'moomoo-milk' }],
            name: 'Café Counter',
        },
    ],
    battles: [
        {
            battleKey: 'waitress-kati',
            x: 50.3,
            y: 10.3,
        },
        {
            battleKey: 'collector-fernando',
            x: 5.9,
            y: 23.8,
        },
        {
            battleKey: 'collector-edwin',
            x: 28.8,
            y: 23.8,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Route 210',
            subarea: 'South',
            width: 32,
            x: 50,
            y: 91.89,
        },
    ],
};

export default CAFE_CABIN;
