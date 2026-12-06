import {
    snowpointTemple1f,
    snowpointTempleB1f,
    snowpointTempleB2f,
    snowpointTempleB3f,
    snowpointTempleB4f,
    snowpointTempleB5f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SNOWPOINT_TEMPLE: Location = {
    name: 'Snowpoint Temple',
    subareas: [
        {
            name: '1F',
            map: snowpointTemple1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'snowpoint-temple',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Candice' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Snowpoint City',
                    width: 32,
                    x: 50,
                    y: 89.84,
                },
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B1F',
                    width: 32,
                    x: 76.47,
                    y: 21.29,
                },
            ],
        },
        {
            name: 'B1F',
            map: snowpointTempleB1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'snowpoint-temple',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Candice' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: '1F',
                    width: 32,
                    x: 35.2,
                    y: 21.29,
                },
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B2F',
                    width: 32,
                    x: 76.3,
                    y: 21.29,
                },
            ],
        },
        {
            name: 'B2F',
            map: snowpointTempleB2f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'snowpoint-temple',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Candice' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B1F',
                    width: 32,
                    x: 44.0,
                    y: 20.04,
                },
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B3F',
                    width: 32,
                    x: 72.0,
                    y: 20.04,
                },
            ],
        },
        {
            name: 'B3F',
            map: snowpointTempleB3f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'snowpoint-temple',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Candice' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B2F',
                    width: 32,
                    x: 44.3,
                    y: 19.6,
                },
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B4F',
                    width: 32,
                    x: 72.2,
                    y: 19.6,
                },
            ],
        },
        {
            name: 'B4F',
            map: snowpointTempleB4f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'snowpoint-temple',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Candice' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B3F',
                    width: 32,
                    x: 44.4,
                    y: 15.3,
                },
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B5F',
                    width: 32,
                    x: 72.2,
                    y: 15.3,
                },
            ],
        },
        {
            name: 'B5F',
            map: snowpointTempleB5f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'snowpoint-temple',
            methodSplits: [
                { method: EncounterMethod.Walking, split: 'Candice' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Snowpoint Temple',
                    subarea: 'B4F',
                    width: 32,
                    x: 47.7,
                    y: 14.9,
                },
            ],
        },
    ],
};

export default SNOWPOINT_TEMPLE;
