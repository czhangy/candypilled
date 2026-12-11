import { restaurant } from '@/lib/data/platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const RESTAURANT: Location = {
    name: 'Restaurant',
    map: restaurant,
    mapAnchor: MapAnchor.Center,
    battles: [
        { battleKey: 'artist-ismael', customWidth: 51, x: 20.77, y: 7.67 },
        { battleKey: 'rich-boy-roman', customWidth: 51, x: 50.18, y: 7.67 },
        { battleKey: 'gentleman-leonardo', customWidth: 51, x: 79.6, y: 7.67 },
        { battleKey: 'collector-eugene', customWidth: 51, x: 32.54, y: 34.94 },
        {
            battleKey: 'school-kid-m-esteban',
            customWidth: 51,
            x: 67.83,
            y: 34.94,
        },
        { battleKey: 'veteran-emanuel', customWidth: 51, x: 9.01, y: 53.12 },
        { battleKey: 'cameraman-darryl', customWidth: 51, x: 91.36, y: 53.12 },
        { battleKey: 'pi-kendrick', customWidth: 51, x: 26.65, y: 80.4 },
        { battleKey: 'scientist-emilio', customWidth: 51, x: 73.71, y: 80.4 },
    ],
    transitions: [
        {
            height: 32,
            location: 'Valor Lakefront',
            width: 32,
            x: 50.55,
            y: 95.45,
        },
    ],
};

export default RESTAURANT;
