import { flowerShop } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FLOWER_SHOP: Location = {
    name: 'Flower Shop',
    map: flowerShop,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Floaroma Town',
            subarea: 'Town',
            width: 32,
            x: 50.21,
            y: 94.23,
        },
    ],
};

export default FLOWER_SHOP;
