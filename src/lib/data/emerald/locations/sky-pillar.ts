import {
    skyPillar1f,
    skyPillar2f,
    skyPillar3f,
    skyPillar4f,
    skyPillar5f,
    skyPillarEntrance,
    skyPillarOutside,
    skyPillarTop,
} from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SKY_PILLAR: Location = {
    name: 'Sky Pillar',
    subareas: [
        {
            name: 'Entrance',
            map: skyPillarEntrance,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: 'Outside',
                    width: 32,
                    x: 80.56,
                    y: 29.17,
                },
                {
                    height: 32,
                    location: 'Route 131',
                    width: 32,
                    x: 36.11,
                    y: 95.83,
                },
            ],
        },
        {
            name: 'Outside',
            map: skyPillarOutside,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '1F',
                    width: 32,
                    x: 51.79,
                    y: 23.1,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: 'Entrance',
                    width: 32,
                    x: 62.5,
                    y: 57.88,
                },
            ],
        },
        {
            name: '1F',
            map: skyPillar1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sky-pillar-1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Juan' }],
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '2F',
                    width: 32,
                    x: 75.0,
                    y: 8.71,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: 'Outside',
                    width: 32,
                    x: 50.0,
                    y: 96.43,
                },
            ],
        },
        {
            name: '2F',
            map: skyPillar2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '3F',
                    width: 32,
                    x: 25.0,
                    y: 8.71,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '1F',
                    width: 32,
                    x: 75.0,
                    y: 8.71,
                },
            ],
        },
        {
            name: '3F',
            map: skyPillar3f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sky-pillar-3f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Juan' }],
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '2F',
                    width: 32,
                    x: 25.0,
                    y: 8.71,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '4F',
                    width: 32,
                    x: 53.57,
                    y: 8.71,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '4F',
                    width: 32,
                    x: 82.14,
                    y: 8.71,
                },
            ],
        },
        {
            name: '4F',
            map: skyPillar4f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '5F',
                    width: 32,
                    x: 25.0,
                    y: 8.71,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '3F',
                    width: 32,
                    x: 53.57,
                    y: 8.71,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '3F',
                    width: 32,
                    x: 82.14,
                    y: 8.71,
                },
            ],
        },
        {
            name: '5F',
            map: skyPillar5f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sky-pillar-5f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Juan' }],
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '4F',
                    width: 32,
                    x: 25.0,
                    y: 8.71,
                },
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: 'Top',
                    width: 32,
                    x: 75.0,
                    y: 8.71,
                },
            ],
        },
        {
            name: 'Top',
            map: skyPillarTop,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sky-pillar-apex',
            methodSplits: [
                { method: EncounterMethod.Static, split: 'Wallace' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Sky Pillar',
                    subarea: '5F',
                    width: 32,
                    x: 61.11,
                    y: 59.24,
                },
            ],
        },
    ],
};

export default SKY_PILLAR;
