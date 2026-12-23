import {
    seafoamIslands1f,
    seafoamIslandsB1f,
    seafoamIslandsB2f,
    seafoamIslandsB3f,
    seafoamIslandsB4f,
} from '@/lib/data/frlg/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SEAFOAM_ISLANDS: Location = {
    name: 'Seafoam Islands',
    subareas: [
        {
            name: '1F',
            encountersKey: 'seafoam-islands-1f',
            map: seafoamIslands1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B1F',
            encountersKey: 'seafoam-islands-b1f',
            map: seafoamIslandsB1f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B2F',
            encountersKey: 'seafoam-islands-b2f',
            map: seafoamIslandsB2f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B3F',
            encountersKey: 'seafoam-islands-b3f',
            map: seafoamIslandsB3f,
            mapAnchor: MapAnchor.Center,
        },
        {
            name: 'B4F',
            encountersKey: 'seafoam-islands-b4f',
            map: seafoamIslandsB4f,
            mapAnchor: MapAnchor.Center,
        },
    ],
};

export default SEAFOAM_ISLANDS;
