import {
    teamGalacticEternaBuilding1f,
    teamGalacticEternaBuilding2f,
    teamGalacticEternaBuilding3f,
    teamGalacticEternaBuilding4f,
} from '@/lib/data/platinum/maps';
import { MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const TEAM_GALACTIC_ETERNA_BUILDING: Location = {
    name: 'Team Galactic Eterna Building',
    subareas: [
        {
            name: '1F',
            map: teamGalacticEternaBuilding1f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Eterna City',
                    width: 32,
                    x: 57.05,
                    y: 97.47,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 62.5,
                    y: 62.5,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 84.43,
                    y: 62.5,
                },
            ],
            battles: [
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-1',
                    x: 60.74,
                    y: 70.22,
                },
                {
                    battleKey:
                        'galactic-grunt-m-team-galactic-eterna-building-1',
                    x: 75.51,
                    y: 70.22,
                },
            ],
        },
        {
            name: '2F',
            map: teamGalacticEternaBuilding2f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-speed',
                    x: 12.32,
                    y: 92.86,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '1F',
                    width: 32,
                    x: 18.78,
                    y: 26.33,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '1F',
                    width: 32,
                    x: 40.88,
                    y: 26.33,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 54.2,
                    y: 19.97,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 80.8,
                    y: 19.97,
                },
            ],
            battles: [
                {
                    battleKey:
                        'galactic-grunt-m-team-galactic-eterna-building-2',
                    x: 12.36,
                    y: 43.79,
                },
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-2',
                    x: 57.06,
                    y: 57.99,
                },
            ],
        },
        {
            name: '3F',
            map: teamGalacticEternaBuilding3f,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'x-sp-atk',
                    x: 43.26,
                    y: 63.26,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 14.36,
                    y: 25.9,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 40.88,
                    y: 25.9,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '4F',
                    width: 32,
                    x: 54.2,
                    y: 20.7,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '4F',
                    width: 32,
                    x: 80.8,
                    y: 20.7,
                },
            ],
            battles: [
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-3',
                    x: 34.74,
                    y: 49.7,
                },
                {
                    battleKey: 'scientist-travon',
                    x: 78.99,
                    y: 36.09,
                },
            ],
        },
        {
            name: '4F',
            map: teamGalacticEternaBuilding4f,
            mapAnchor: MapAnchor.Center,
            items: [
                { count: 1, hidden: false, slug: 'revive', x: 38.84, y: 48.24 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'blue-shard',
                    x: 34.42,
                    y: 48.24,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'up-grade',
                    x: 91.88,
                    y: 40.99,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 18.78,
                    y: 25.4,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 40.88,
                    y: 25.4,
                },
            ],
            battles: [
                {
                    battleKey:
                        'commander-jupiter-team-galactic-eterna-building',
                    x: 60.98,
                    y: 44.97,
                },
            ],
        },
    ],
};

export default TEAM_GALACTIC_ETERNA_BUILDING;
