import { route8 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_8: Location = {
    name: 'Route 8',
    encountersKey: 'route-8',
    map: route8,
    mapAnchor: MapAnchor.Right,
    battles: [
        { battleKey: 'lass-julia', x: 86.81, y: 71.25 },
        { battleKey: 'gamer-rich', x: 77.08, y: 76.25 },
        { battleKey: 'super-nerd-glenn', x: 71.53, y: 31.25 },
        {
            battleKey: 'twins-eli-and-anne',
            customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
            x: 56.94,
            y: 16.25,
        },
        { battleKey: 'lass-paige', x: 40.97, y: 16.25 },
        { battleKey: 'super-nerd-leslie', x: 40.97, y: 21.25 },
        { battleKey: 'lass-andrea', x: 40.97, y: 26.25 },
        { battleKey: 'lass-megan', x: 40.97, y: 31.25 },
        { battleKey: 'biker-jaren', x: 34.03, y: 86.25 },
        { battleKey: 'biker-ricardo', x: 20.14, y: 81.25 },
        { battleKey: 'gamer-stan', x: 29.86, y: 16.25 },
        { battleKey: 'super-nerd-aidan', x: 13.19, y: 31.25 },
    ],
};

export default ROUTE_8;
