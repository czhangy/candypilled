import { globalTerminal } from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const GLOBAL_TERMINAL: Location = {
    name: 'Global Terminal',
    map: globalTerminal,
    mapAnchor: MapAnchor.Center,
    transitions: [
        {
            height: 32,
            location: 'Jubilife City',
            subarea: 'City',
            width: 32,
            x: 48.2,
            y: 97.04,
        },
    ],
};

export default GLOBAL_TERMINAL;
