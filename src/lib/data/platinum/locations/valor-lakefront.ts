import { valorLakefront } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALOR_LAKEFRONT: Location = {
    name: 'Valor Lakefront',
    map: valorLakefront,
    mapAnchor: MapAnchor.TopRight,
    encountersKey: 'valor-lakefront',
    methodSplits: [{ method: EncounterMethod.Grass, split: 'Wake' }],
    battles: [
        {
            battleKey: 'galactic-grunt-m-valor-lakefront',
            x: 60.99,
            y: 51.61,
        },
    ],
    transitions: [
        {
            direction: 'left',
            height: 1024,
            location: 'Lake Valor',
            subarea: 'Pre-Giratina',
            width: 20,
            x: -1.95,
            y: 50.0,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 222',
            subarea: 'Main',
            width: 20,
            x: 101.95,
            y: 50.0,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 214',
            width: 512,
            x: 50.0,
            y: -0.98,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Grand Lake',
            width: 512,
            x: 50.0,
            y: 100.98,
        },
        {
            height: 32,
            location: 'Seven Stars Restaurant',
            width: 32,
            x: 8.0,
            y: 86.52,
        },
    ],
};

export default VALOR_LAKEFRONT;
