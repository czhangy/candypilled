import {
    victoryRoad1f,
    victoryRoad2f,
    victoryRoad3f,
} from '@/lib/data/frlg/maps';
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
        },
        {
            name: '2F',
            encountersKey: 'victory-road-2f',
            map: victoryRoad2f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: '3F',
            encountersKey: 'victory-road-3f',
            map: victoryRoad3f,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default VICTORY_ROAD;
