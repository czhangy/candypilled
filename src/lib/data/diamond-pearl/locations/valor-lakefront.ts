import { valorLakefront } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALOR_LAKEFRONT: Location = {
    name: 'Valor Lakefront',
    map: valorLakefront,
    mapAnchor: MapAnchor.TopRight,
    encountersKey: 'valor-lakefront',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Maylene' }],
    battles: [
        {
            battleKey: 'galactic-grunt-m-valor-lakefront',
            x: 61.04,
            y: 51.66,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1024,
            location: 'Lake Valor',
            subarea: 'Pre-Spear Pillar',
            width: 20,
            x: -1.95,
            y: 50,
        },
        { height: 32, location: 'Restaurant', width: 48, x: 8.01, y: 86.33 },
        {
            direction: 'up',
            height: 20,
            location: 'Route 214',
            width: 512,
            x: 50,
            y: -0.98,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Grand Lake',
            width: 512,
            x: 50,
            y: 100.98,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 222',
            subarea: 'Main',
            width: 20,
            x: 101.95,
            y: 50,
        },
    ],
};

export default VALOR_LAKEFRONT;
