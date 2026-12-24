import {
    victoryRoad1f,
    victoryRoad2f,
    victoryRoad3f,
} from '@/lib/data/frlg/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VICTORY_ROAD: Location = {
    name: 'Victory Road',
    subareas: [
        {
            name: '1F',
            encountersKey: 'victory-road-1f',
            map: victoryRoad1f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'ace-trainer-f-naomi', x: 60.42, y: 28.41 },
                { battleKey: 'ace-trainer-m-rolando', x: 22.92, y: 10.23 },
            ],
        },
        {
            name: '2F',
            encountersKey: 'victory-road-2f',
            map: victoryRoad2f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'black-belt-daisuke', x: 40.2, y: 51.14 },
                { battleKey: 'juggler-nelson', x: 61.76, y: 73.86 },
                { battleKey: 'tamer-vincent', x: 51.96, y: 28.41 },
                { battleKey: 'juggler-gregory', x: 71.57, y: 23.86 },
                { battleKey: 'poke-maniac-dawson', x: 14.71, y: 19.32 },
            ],
        },
        {
            name: '3F',
            encountersKey: 'victory-road-3f',
            map: victoryRoad3f,
            mapAnchor: MapAnchor.Center,
            battles: [
                { battleKey: 'ace-trainer-m-george', x: 90.0, y: 32.95 },
                { battleKey: 'ace-trainer-f-alexa', x: 47.78, y: 23.86 },
                { battleKey: 'ace-trainer-m-colby', x: 23.33, y: 78.41 },
                { battleKey: 'ace-trainer-f-caroline', x: 25.56, y: 73.86 },
                {
                    battleKey: 'double-team-ray-and-tyra',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 86.67,
                    y: 60.23,
                },
            ],
        },
    ],
};

export default VICTORY_ROAD;
