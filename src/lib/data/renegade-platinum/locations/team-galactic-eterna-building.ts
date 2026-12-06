import {
    teamGalacticEternaBuilding1f,
    teamGalacticEternaBuilding2f,
    teamGalacticEternaBuilding3f,
    teamGalacticEternaBuilding4f,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TEAM_GALACTIC_ETERNA_BUILDING: Location = {
    name: 'Team Galactic Eterna Building',
    subareas: [
        {
            name: '1F',
            map: teamGalacticEternaBuilding1f,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-1f',
                    x: 79.3,
                    y: 43.1,
                },
                {
                    battleKey:
                        'galactic-grunt-m-team-galactic-eterna-building-1f',
                    x: 97.9,
                    y: 43.1,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Eterna City',
                    width: 32,
                    x: 48.01,
                    y: 96.49,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 54.42,
                    y: 32.68,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 81.91,
                    y: 32.68,
                },
                {
                    height: 32,
                    location: "Rotom's Room",
                    width: 32,
                    x: 6.84,
                    y: 3.51,
                },
            ],
        },
        {
            name: '2F',
            map: teamGalacticEternaBuilding2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'In left room',
                    slug: 'thunder-wave',
                },
            ],
            battles: [
                {
                    battleKey:
                        'galactic-grunt-m-team-galactic-eterna-building-2f',
                    x: 8,
                    y: 46.7,
                },
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-2f',
                    x: 50,
                    y: 39,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '1F',
                    width: 32,
                    x: 12.83,
                    y: 28.22,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '1F',
                    width: 32,
                    x: 28.79,
                    y: 28.22,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 38.59,
                    y: 28.22,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 58.08,
                    y: 28.22,
                },
            ],
        },
        {
            name: '3F',
            map: teamGalacticEternaBuilding3f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    category: ItemCategory.HeldItem,
                    count: 1,
                    hidden: false,
                    method: 'In second room',
                    slug: 'wise-glasses',
                },
            ],
            battles: [
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-3f',
                    x: 34.4,
                    y: 25.6,
                },
                {
                    battleKey: 'scientist-travon',
                    x: 52.3,
                    y: 14.5,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 13.64,
                    y: 6.12,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 40.63,
                    y: 6.12,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '4F',
                    width: 32,
                    x: 54.55,
                    y: 6.12,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '4F',
                    width: 32,
                    x: 81.96,
                    y: 6.12,
                },
            ],
        },
        {
            name: '4F',
            map: teamGalacticEternaBuilding4f,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'team-galactic-eterna-building-4f',
            items: [
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'In middle room',
                    slug: 'light-screen',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'In middle room',
                    slug: 'reflect',
                },
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Right side of the room',
                    slug: 'secret-key',
                },
            ],
            methodSplits: [{ method: EncounterMethod.Gift, split: 'Fantina' }],
            battles: [
                {
                    battleKey: 'commander-jupiter',
                    x: 61.47,
                    y: 33.13,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 17.95,
                    y: 10.24,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 40.6,
                    y: 10.24,
                },
            ],
        },
    ],
};

export default TEAM_GALACTIC_ETERNA_BUILDING;
