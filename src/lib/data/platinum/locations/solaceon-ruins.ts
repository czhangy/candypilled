import {
    solaceonRuins1f,
    solaceonRuinsB1f,
    solaceonRuinsB2f,
    solaceonRuinsB3f,
    solaceonRuinsB4f,
} from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOLACEON_RUINS: Location = {
    name: 'Solaceon Ruins',
    subareas: [
        {
            name: '1F',
            map: solaceonRuins1f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: true, slug: 'fire-stone', x: 13.22, y: 42 },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B1F',
                    width: 32,
                    x: 58.89,
                    y: 34.0,
                },
                {
                    height: 32,
                    location: 'Solaceon Town',
                    width: 32,
                    x: 50,
                    y: 83,
                },
            ],
            encountersKey: 'solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
        },
        {
            name: 'B1F',
            map: solaceonRuinsB1f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    npc: true,
                    slug: 'green-shard',
                    x: 24.06,
                    y: 51.85,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: '1F',
                    width: 32,
                    x: 15.67,
                    y: 33.33,
                },
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B2F',
                    width: 32,
                    x: 15.67,
                    y: 78.7,
                },
            ],
            encountersKey: 'solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
        },
        {
            name: 'B2F',
            map: solaceonRuinsB2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: true,
                    slug: 'water-stone',
                    x: 18.54,
                    y: 83.25,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B1F',
                    width: 32,
                    x: 82.55,
                    y: 72.91,
                },
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B3F',
                    width: 32,
                    x: 82.55,
                    y: 35.47,
                },
            ],
            encountersKey: 'solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
            battles: [
                {
                    battleKey: 'ruin-maniac-karl',
                    x: 70.64,
                    y: 47.29,
                },
            ],
        },
        {
            name: 'B3F',
            map: solaceonRuinsB3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B4F',
                    width: 32,
                    x: 34.33,
                    y: 44.76,
                },
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B4F',
                    width: 32,
                    x: 23.96,
                    y: 86.19,
                },
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B4F',
                    width: 32,
                    x: 65.03,
                    y: 33.33,
                },
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B2F',
                    width: 32,
                    x: 65.03,
                    y: 69.05,
                },
            ],
            encountersKey: 'solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
        },
        {
            name: 'B4F',
            map: solaceonRuinsB4f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'mind-plate',
                    x: 11.44,
                    y: 76.85,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'odd-incense',
                    x: 16.1,
                    y: 76.85,
                },
                { count: 1, hidden: false, slug: 'nugget', x: 11.44, y: 65.02 },
                { count: 1, hidden: false, slug: 'defog', x: 16.1, y: 65.02 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'thunder-stone',
                    x: 90.9,
                    y: 83.74,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B3F',
                    width: 32,
                    x: 72.78,
                    y: 28.57,
                },
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B3F',
                    width: 32,
                    x: 56.04,
                    y: 28.57,
                },
                {
                    height: 32,
                    location: 'Solaceon Ruins',
                    subarea: 'B3F',
                    width: 32,
                    x: 24.02,
                    y: 39.41,
                },
            ],
            encountersKey: 'solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
        },
    ],
};

export default SOLACEON_RUINS;
