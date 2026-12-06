import {
    canalaveLibrary1f,
    canalaveLibrary2f,
    canalaveLibrary3f,
} from '@/lib/data/renegade-platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const CANALAVE_LIBRARY: Location = {
    name: 'Canalave Library',
    subareas: [
        {
            name: '1F',
            map: canalaveLibrary1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Canalave City',
                    width: 32,
                    x: 52.17,
                    y: 93.57,
                },
                {
                    height: 32,
                    location: 'Canalave Library',
                    subarea: '2F',
                    width: 32,
                    x: 45.34,
                    y: 13.57,
                },
            ],
        },
        {
            name: '2F',
            map: canalaveLibrary2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Canalave Library',
                    subarea: '1F',
                    width: 32,
                    x: 24.84,
                    y: 14.07,
                },
                {
                    height: 32,
                    location: 'Canalave Library',
                    subarea: '3F',
                    width: 32,
                    x: 45.34,
                    y: 14.07,
                },
            ],
        },
        {
            name: '3F',
            map: canalaveLibrary3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Canalave Library',
                    subarea: '2F',
                    width: 32,
                    x: 24.84,
                    y: 11.26,
                },
            ],
        },
    ],
};

export default CANALAVE_LIBRARY;
