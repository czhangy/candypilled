import { route8 } from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_8: Location = {
    name: 'Route 8',
    encountersKey: 'route-8',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Lt. Surge' }],
    map: route8,
    mapAnchor: MapAnchor.Right,
    items: [
        { count: 1, hidden: true, slug: 'rawst-berry', x: 59.03, y: 52.5 },
        { count: 1, hidden: true, slug: 'lum-berry', x: 53.47, y: 57.5 },
        { count: 1, hidden: true, slug: 'leppa-berry', x: 59.03, y: 77.5 },
    ],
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
    transitions: [
        {
            direction: 'right',
            height: 320,
            location: 'Lavender Town',
            width: 20,
            x: 100.87,
            y: 50.0,
        },
        {
            direction: 'left',
            height: 320,
            location: 'Saffron City',
            subarea: 'City',
            width: 20,
            x: -0.87,
            y: 50.0,
        },
        {
            height: 32,
            location: 'Underground Path',
            subarea: 'East-West Tunnel',
            width: 32,
            x: 18.75,
            y: 22.5,
        },
    ],
};

export default ROUTE_8;
