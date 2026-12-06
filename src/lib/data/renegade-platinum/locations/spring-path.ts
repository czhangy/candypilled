import { springPath } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SPRING_PATH: Location = {
    name: 'Spring Path',
    map: springPath,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            direction: 'left',
            height: 512,
            location: 'Route 214',
            width: 20,
            x: -1.95,
            y: 50,
        },
        {
            height: 32,
            location: 'Sendoff Spring',
            width: 32,
            x: 84.38,
            y: 25.78,
        },
    ],
};

export default SPRING_PATH;
