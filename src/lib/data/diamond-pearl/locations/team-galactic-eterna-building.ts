import {
    teamGalacticEternaBuilding1f,
    teamGalacticEternaBuilding2f,
    teamGalacticEternaBuilding3f,
    teamGalacticEternaBuilding4f,
} from '@/lib/data/diamond-pearl/maps';
import { MapAnchor } from '@/lib/static/enums';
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
                        'galactic-grunt-f-team-galactic-eterna-building-1',
                    x: 71.7,
                    y: 22.8,
                },
                {
                    battleKey:
                        'galactic-grunt-m-team-galactic-eterna-building-1',
                    x: 97.1,
                    y: 22.8,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Eterna City',
                    width: 32,
                    x: 53.12,
                    y: 95.29,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 68.75,
                    y: 11.76,
                },
            ],
        },
        {
            name: '2F',
            map: teamGalacticEternaBuilding2f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '1F',
                    width: 32,
                    x: 42.97,
                    y: 12.05,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 68.75,
                    y: 12.05,
                },
            ],
            battles: [
                {
                    battleKey:
                        'galactic-grunt-m-team-galactic-eterna-building-2',
                    x: 9.2,
                    y: 81.2,
                },
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-2',
                    x: 59.6,
                    y: 52.3,
                },
            ],
        },
        {
            name: '3F',
            map: teamGalacticEternaBuilding3f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '2F',
                    width: 32,
                    x: 42.97,
                    y: 12.05,
                },
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '4F',
                    width: 32,
                    x: 68.75,
                    y: 12.05,
                },
            ],
            battles: [
                {
                    battleKey:
                        'galactic-grunt-f-team-galactic-eterna-building-3',
                    x: 47.1,
                    y: 52.3,
                },
                {
                    battleKey: 'scientist-travon',
                    x: 97.07,
                    y: 23.49,
                },
            ],
        },
        {
            name: '4F',
            map: teamGalacticEternaBuilding4f,
            mapAnchor: MapAnchor.Center,
            transitions: [
                {
                    height: 32,
                    location: 'Team Galactic Eterna Building',
                    subarea: '3F',
                    width: 32,
                    x: 36.72,
                    y: 12.05,
                },
            ],
            battles: [
                {
                    battleKey:
                        'commander-jupiter-team-galactic-eterna-building',
                    x: 54.1,
                    y: 51.1,
                },
            ],
        },
    ],
};

export default TEAM_GALACTIC_ETERNA_BUILDING;
