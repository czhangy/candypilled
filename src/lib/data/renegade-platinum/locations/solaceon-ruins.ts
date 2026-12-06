import {
    solaceonRuins1f,
    solaceonRuinsB1f,
    solaceonRuinsB2f,
    solaceonRuinsB3f,
    solaceonRuinsB4f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const SOLACEON_RUINS: Location = {
    name: 'Solaceon Ruins',
    subareas: [
        {
            name: '1F',
            map: solaceonRuins1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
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
        },
        {
            name: 'B1F',
            map: solaceonRuinsB1f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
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
        },
        {
            name: 'B2F',
            map: solaceonRuinsB2f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
            battles: [
                {
                    battleKey: 'ruin-maniac-karl',
                    x: 70.64,
                    y: 47.29,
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
        },
        {
            name: 'B3F',
            map: solaceonRuinsB3f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-solaceon-ruins',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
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
        },
        {
            name: 'B4F',
            map: solaceonRuinsB4f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'sinnoh-solaceon-ruins',
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'calm-mind',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'defog',
                },
            ],
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Maylene' }],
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
        },
    ],
};

export default SOLACEON_RUINS;
