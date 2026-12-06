import { floaromaTown } from '@/lib/data/platinum/maps';
import { ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FLOAROMA_TOWN: Location = {
    name: 'Floaroma Town',
    map: floaromaTown,
    mapAnchor: MapAnchor.Center,
    items: [
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'oran-berry',
        },
        {
            category: ItemCategory.Berry,
            count: 1,
            hidden: false,
            method: 'Berry tree',
            slug: 'cheri-berry',
        },
    ],
    transitions: [
        { height: 32, location: 'Flower Shop', width: 32, x: 64.39, y: 35.55 },
        {
            direction: 'up',
            height: 20,
            location: 'Floaroma Meadow',
            width: 512,
            x: 50,
            y: -1.95,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 204',
            subarea: 'North',
            width: 512,
            x: 50,
            y: 101.95,
        },
        {
            direction: 'right',
            height: 512,
            location: 'Route 205',
            subarea: 'South',
            width: 20,
            x: 101.95,
            y: 50,
        },
    ],
};

export default FLOAROMA_TOWN;
