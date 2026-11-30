import {
    lakeValorPostSpearPillar,
    lakeValorPreSpearPillar,
} from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const LAKE_VALOR: Location = {
    name: 'Lake Valor',
    subareas: [
        {
            name: 'Pre-Spear Pillar',
            map: lakeValorPreSpearPillar,
            mapAnchor: MapAnchor.TopRight,
            transitions: [
                {
                    direction: 'right',
                    height: 1024,
                    location: 'Valor Lakefront',
                    width: 20,
                    x: 100.98,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Valor Cavern',
                    subarea: 'Pre-Spear Pillar',
                    width: 32,
                    x: 50.78,
                    y: 50.39,
                },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-f-lake-valor',
                    x: 46.14,
                    y: 28.22,
                },
                {
                    battleKey: 'galactic-grunt-m-lake-valor-1',
                    x: 27.39,
                    y: 50.1,
                },
                {
                    battleKey: 'galactic-grunt-m-lake-valor-2',
                    x: 39.89,
                    y: 54.79,
                },
            ],
        },
        {
            name: 'Post-Spear Pillar',
            map: lakeValorPostSpearPillar,
            mapAnchor: MapAnchor.TopRight,
            transitions: [
                {
                    direction: 'right',
                    height: 1024,
                    location: 'Valor Lakefront',
                    width: 20,
                    x: 100.98,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Valor Cavern',
                    subarea: 'Post-Spear Pillar',
                    width: 32,
                    x: 50.78,
                    y: 50.39,
                },
            ],
            encountersKey: 'lake-valor-area',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Volkner' },
                { method: EncounterMethod.Surf, split: 'Volkner' },
                { method: EncounterMethod.GoodRod, split: 'Volkner' },
                { method: EncounterMethod.OldRod, split: 'Volkner' },
            ],
        },
    ],
};

export default LAKE_VALOR;
