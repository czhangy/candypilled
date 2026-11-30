import {
    victoryRoad1f,
    victoryRoad2f,
    victoryRoadB1f,
} from '@/lib/data/diamond-pearl/maps';
import { GEN_4_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VICTORY_ROAD: Location = {
    name: 'Victory Road',
    subareas: [
        {
            name: '1F',
            map: victoryRoad1f,
            mapAnchor: MapAnchor.Bottom,
            transitions: [
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Exterior',
                    width: 32,
                    x: 63.09,
                    y: 6.22,
                },
                {
                    height: 32,
                    location: 'Pokémon League',
                    subarea: 'Exterior',
                    width: 32,
                    x: 28.3,
                    y: 98.89,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 4.72,
                    y: 31.63,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 4.72,
                    y: 46.18,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '2F',
                    width: 32,
                    x: 10.02,
                    y: 59.24,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: 'B1F',
                    width: 32,
                    x: 80.19,
                    y: 35.64,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: 'B1F',
                    width: 32,
                    x: 81.96,
                    y: 57.23,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: 'B1F',
                    width: 32,
                    x: 86.08,
                    y: 65.26,
                },
            ],
            encountersKey: 'sinnoh-victory-road-1f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Cynthia' }],
            battles: [
                {
                    battleKey: 'psychic-m-bryce',
                    x: 13.18,
                    y: 90.7,
                },
                {
                    battleKey: 'bird-keeper-hana',
                    x: 58.46,
                    y: 74.9,
                },
                {
                    battleKey: 'ace-trainer-f-mariah',
                    x: 18.84,
                    y: 55.1,
                },
                {
                    battleKey: 'black-belt-miles',
                    x: 56.57,
                    y: 55.9,
                },
                {
                    battleKey: 'veteran-edgar',
                    x: 50.91,
                    y: 36.1,
                },
                {
                    battleKey: 'dragon-tamer-clinton',
                    x: 75.44,
                    y: 39.5,
                },
            ],
        },
        {
            name: '2F',
            map: victoryRoad2f,
            mapAnchor: MapAnchor.TopLeft,
            transitions: [
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 35.94,
                    y: 13.49,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 35.94,
                    y: 42.66,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 40.83,
                    y: 67.46,
                },
            ],
            encountersKey: 'sinnoh-victory-road-2f',
            methodSplits: [{ method: EncounterMethod.Cave, split: 'Cynthia' }],
            battles: [
                {
                    battleKey: 'ace-trainer-m-omar',
                    x: 8.31,
                    y: 68.31,
                },
                {
                    battleKey: 'ace-trainer-f-sydney',
                    x: 24.97,
                    y: 92.63,
                },
                {
                    battleKey: 'veteran-clayton',
                    x: 38.31,
                    y: 73.17,
                },
                {
                    customHeight: 40,
                    battleKey: 'double-team-al-and-kay',
                    x: 94.97,
                    y: 50.07,
                },
            ],
        },
        {
            name: 'B1F',
            map: victoryRoadB1f,
            mapAnchor: MapAnchor.Bottom,
            transitions: [
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 3.44,
                    y: 45.42,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 5.94,
                    y: 80.07,
                },
                {
                    height: 48,
                    location: 'Victory Road',
                    subarea: '1F',
                    width: 32,
                    x: 11.25,
                    y: 93.46,
                },
            ],
            encountersKey: 'sinnoh-victory-road-b1f',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Cynthia' },
                { method: EncounterMethod.Surf, split: 'Cynthia' },
                { method: EncounterMethod.OldRod, split: 'Cynthia' },
                { method: EncounterMethod.GoodRod, split: 'Cynthia' },
            ],
            battles: [
                {
                    battleKey: 'psychic-f-valencia',
                    x: 54.96,
                    y: 66.7,
                },
                {
                    customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
                    battleKey: 'double-team-jo-and-pat',
                    x: 74.9,
                    y: 88.1,
                },
                {
                    battleKey: 'ace-trainer-m-henry',
                    x: 79.96,
                    y: 41.3,
                },
                {
                    battleKey: 'dragon-tamer-ondrej',
                    x: 24.96,
                    y: 13.6,
                },
            ],
        },
    ],
};

export default VICTORY_ROAD;
