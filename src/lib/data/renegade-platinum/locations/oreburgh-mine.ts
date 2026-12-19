import {
    oreburghMineB1f,
    oreburghMineB2f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const OREBURGH_MINE: Location = {
    name: 'Oreburgh Mine',
    subareas: [
        {
            name: 'B1F',
            map: oreburghMineB1f,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'muscle-band',
                    x: 77.42,
                    y: 14.06,
                },
            ],
            encountersKey: 'oreburgh-mine',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Roark' }],
            transitions: [
                {
                    height: 32,
                    location: 'Oreburgh City',
                    subarea: 'City',
                    width: 80,
                    x: 49.63,
                    y: 4.69,
                },
                {
                    height: 32,
                    location: 'Oreburgh Mine',
                    subarea: 'B2F',
                    width: 54,
                    x: 49.63,
                    y: 71.09,
                },
            ],
        },
        {
            name: 'B2F',
            map: oreburghMineB2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'escape-rope',
                    x: 14.06,
                    y: 89.06,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'rare-bone',
                    x: 82.81,
                    y: 76.56,
                },
                { count: 1, npc: true, slug: 'water-stone', x: 57.91, y: 87.7 },
                {
                    count: 1,
                    npc: true,
                    slug: 'thunder-stone',
                    x: 57.91,
                    y: 87.7,
                },
                { count: 1, npc: true, slug: 'fire-stone', x: 57.91, y: 87.7 },
                { count: 1, npc: true, slug: 'sun-stone', x: 57.91, y: 87.7 },
                { count: 1, npc: true, slug: 'moon-stone', x: 57.91, y: 87.7 },
                { count: 1, npc: true, slug: 'leaf-stone', x: 57.91, y: 87.7 },
                { count: 1, npc: true, slug: 'ice-stone', x: 57.91, y: 87.7 },
            ],
            encountersKey: 'oreburgh-mine',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Roark' }],
            battles: [
                {
                    battleKey: 'worker-colin',
                    x: 26.66,
                    y: 87.7,
                },
                {
                    battleKey: 'worker-mason',
                    x: 82.91,
                    y: 62.7,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Oreburgh Mine',
                    subarea: 'B1F',
                    width: 54,
                    x: 48.44,
                    y: 3.91,
                },
            ],
        },
    ],
};

export default OREBURGH_MINE;
