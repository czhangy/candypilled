import {
    veilstoneStore1f,
    veilstoneStore2f,
    veilstoneStore3f,
    veilstoneStore4f,
    veilstoneStore5f,
} from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VEILSTONE_STORE: Location = {
    name: 'Veilstone Store',
    subareas: [
        {
            name: '1F',
            map: veilstoneStore1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone City',
                    width: 32,
                    x: 47.5,
                    y: 95.29,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '2F',
                    width: 32,
                    x: 55.0,
                    y: 55.29,
                },
            ],
        },
        {
            name: '2F',
            map: veilstoneStore2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '1F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '3F',
                    width: 32,
                    x: 55.0,
                    y: 56.63,
                },
            ],
        },
        {
            name: '3F',
            map: veilstoneStore3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '2F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '4F',
                    width: 32,
                    x: 55.0,
                    y: 56.63,
                },
            ],
        },
        {
            name: '4F',
            map: veilstoneStore4f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '3F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '5F',
                    width: 32,
                    x: 55.0,
                    y: 56.63,
                },
            ],
        },
        {
            name: '5F',
            map: veilstoneStore5f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Veilstone Store',
                    subarea: '4F',
                    width: 32,
                    x: 35.0,
                    y: 56.63,
                },
            ],
        },
    ],
};

export default VEILSTONE_STORE;
