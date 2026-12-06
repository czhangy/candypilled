import {
    valorCavernPostGiratina,
    valorCavernPreGiratina,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALOR_CAVERN: Location = {
    name: 'Valor Cavern',
    subareas: [
        {
            name: 'Pre-Giratina',
            map: valorCavernPreGiratina,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'commander-saturn-valor-cavern',
                    x: 50,
                    y: 59.57,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Lake Valor',
                    subarea: 'Pre-Giratina',
                    width: 32,
                    x: 49.89,
                    y: 95.7,
                },
            ],
        },
        {
            name: 'Post-Giratina',
            map: valorCavernPostGiratina,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'valor-cavern-post-giratina',
            methodSplits: [
                { method: EncounterMethod.Static, split: 'Volkner' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Lake Valor',
                    subarea: 'Post-Giratina',
                    width: 32,
                    x: 49.89,
                    y: 95.7,
                },
            ],
        },
    ],
};

export default VALOR_CAVERN;
