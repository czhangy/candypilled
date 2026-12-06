import { valorLakefront } from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALOR_LAKEFRONT: Location = {
    name: 'Valor Lakefront',
    map: valorLakefront,
    mapAnchor: MapAnchor.TopRight,
    encountersKey: 'sinnoh-valor-lakefront',
    items: [
        {
            category: ItemCategory.KeyItem,
            count: 1,
            hidden: false,
            method: 'Gift from Cynthia',
            slug: 'secret-potion',
        },
        {
            category: ItemCategory.TmHm,
            count: 1,
            hidden: false,
            method: 'Ground',
            slug: 'energy-ball',
        },
    ],
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Wake' },
        { method: EncounterMethod.PokeRadar, split: 'Wake' },
    ],
    battles: [
        {
            battleKey: 'galactic-grunt-m-valor-lakefront',
            x: 80.52,
            y: 51.66,
        },
    ],
    transitions: [
        {
            height: 32,
            location: 'Lake Valor',
            subarea: 'Pre-Giratina',
            width: 32,
            x: 70.12,
            y: 39.06,
        },
        {
            direction: 'right',
            height: 1024,
            location: 'Route 222',
            subarea: 'Main',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            direction: 'up',
            height: 20,
            location: 'Route 214',
            width: 512,
            x: 75,
            y: -0.98,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 213',
            width: 1024,
            x: 50,
            y: 100.98,
        },
        {
            height: 32,
            location: 'Seven Stars Restaurant',
            width: 32,
            x: 54,
            y: 86.52,
        },
    ],
};

export default VALOR_LAKEFRONT;
