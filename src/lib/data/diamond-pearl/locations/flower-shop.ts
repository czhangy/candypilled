import { flowerShop } from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const FLOWER_SHOP: Location = {
    name: 'Flower Shop',
    map: flowerShop,
    mapAnchor: MapAnchor.Center,
    items: [{ count: 1, npc: true, slug: 'sprayduck', x: 23.76, y: 46.15 }],
    transitions: [
        {
            height: 32,
            location: 'Floaroma Town',
            width: 32,
            x: 50.21,
            y: 94.23,
        },
    ],
};

export default FLOWER_SHOP;
