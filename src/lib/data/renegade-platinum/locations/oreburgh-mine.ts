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
            encountersKey: 'oreburgh-mine',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Roark' }],
            transitions: [
                {
                    height: 32,
                    location: 'Oreburgh City',
                    subarea: 'City',
                    width: 32,
                    x: 49.63,
                    y: 4.69,
                },
                {
                    height: 32,
                    location: 'Oreburgh Mine',
                    subarea: 'B2F',
                    width: 32,
                    x: 49.63,
                    y: 71.09,
                },
            ],
        },
        {
            name: 'B2F',
            map: oreburghMineB2f,
            mapAnchor: MapAnchor.Center,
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
                    width: 32,
                    x: 48.44,
                    y: 3.91,
                },
            ],
        },
    ],
};

export default OREBURGH_MINE;
