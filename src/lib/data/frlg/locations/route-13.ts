import { route13 } from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_13: Location = {
    name: 'Route 13',
    encountersKey: 'route-13',
    map: route13,
    mapAnchor: MapAnchor.Right,
    battles: [
        { battleKey: 'picnicker-alma', x: 86.81, y: 31.25 },
        { battleKey: 'bird-keeper-sebastian', x: 88.19, y: 61.25 },
        { battleKey: 'picnicker-susie', x: 75.69, y: 56.25 },
        { battleKey: 'beauty-lola', x: 60.42, y: 36.25 },
        { battleKey: 'beauty-sheila', x: 59.03, y: 36.25 },
        { battleKey: 'picnicker-valerie', x: 49.31, y: 51.25 },
        { battleKey: 'picnicker-gwen', x: 40.97, y: 56.25 },
        { battleKey: 'bird-keeper-robert', x: 13.19, y: 71.25 },
        { battleKey: 'bird-keeper-perry', x: 22.92, y: 26.25 },
        { battleKey: 'biker-jared', x: 20.14, y: 41.25 },
    ],
};

export default ROUTE_13;
