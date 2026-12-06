import {
    waywardCave1f,
    waywardCaveB1f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const WAYWARD_CAVE: Location = {
    name: 'Wayward Cave',
    subareas: [
        {
            name: '1F',
            map: waywardCave1f,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'wayward-cave',
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'double-team',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Mira',
                    slug: 'dazzling-gleam',
                },
            ],
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Fantina' }],
            tagPartner: [{ battleKey: 'pkmn-trainer-mira-tag' }],
            battles: [
                {
                    battleKey: 'pkmn-trainer-mira',
                    x: 40.14,
                    y: 72.52,
                },
                {
                    battleKey: 'hiker-reginald',
                    x: 18.26,
                    y: 65.62,
                },
                {
                    battleKey: 'hiker-lorenzo',
                    x: 21.39,
                    y: 65.62,
                },
                {
                    battleKey: 'lass-cassidy',
                    x: 2.64,
                    y: 72.52,
                },
                {
                    battleKey: 'youngster-wayne',
                    x: 5.76,
                    y: 72.52,
                },
                {
                    battleKey: 'camper-diego',
                    x: 2.64,
                    y: 24.25,
                },
                {
                    battleKey: 'picnicker-tori',
                    x: 5.76,
                    y: 24.25,
                },
                {
                    battleKey: 'picnicker-ana',
                    x: 76.6,
                    y: 51.83,
                },
                {
                    battleKey: 'camper-parker',
                    x: 80.76,
                    y: 51.83,
                },
                {
                    battleKey: 'collector-terry',
                    x: 95.35,
                    y: 82.87,
                },
                {
                    battleKey: 'ruin-maniac-gerald',
                    x: 97.43,
                    y: 82.87,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 206',
                    width: 32,
                    x: 31.77,
                    y: 96.66,
                },
                {
                    height: 32,
                    location: 'Route 206',
                    width: 32,
                    x: 43.23,
                    y: 93.75,
                },
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: 'B1F',
                    width: 32,
                    x: 27.86,
                    y: 93.53,
                },
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: 'B1F',
                    width: 32,
                    x: 56.12,
                    y: 93.53,
                },
            ],
        },
        {
            name: 'B1F',
            map: waywardCaveB1f,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'wayward-cave',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Fantina' }],
            transitions: [
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: '1F',
                    width: 32,
                    x: 35.9,
                    y: 89.77,
                },
                {
                    height: 32,
                    location: 'Wayward Cave',
                    subarea: '1F',
                    width: 32,
                    x: 93.48,
                    y: 85.23,
                },
            ],
        },
    ],
};

export default WAYWARD_CAVE;
