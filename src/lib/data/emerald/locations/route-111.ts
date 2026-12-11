import {
    route111Desert,
    route111North,
    route111South,
} from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_111: Location = {
    name: 'Route 111',
    subareas: [
        {
            name: 'South',
            map: route111South,
            mapAnchor: MapAnchor.Bottom,
            items: [
                { count: 1, hidden: false, slug: 'hp-up', x: 8.75, y: 63.57 },
                { count: 1, hidden: false, slug: 'elixir', x: 48.75, y: 69.29 },
                {
                    battleKey: 'winstrate-family',
                    count: 1,
                    slug: 'macho-brace',
                },
            ],
            encountersKey: 'hoenn-route-111',
            methodSplits: [
                { method: EncounterMethod.RockSmash, split: 'Flannery' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.Surf, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'aroma-lady-celina',
                    x: 51.25,
                    y: 89.06,
                },
                {
                    battleKey: 'camper-tyron',
                    x: 66.25,
                    y: 89.06,
                },
                {
                    battleKey: 'picnicker-bianca',
                    x: 48.75,
                    y: 73.35,
                },
                {
                    battleKey: 'kindler-hayden',
                    x: 41.25,
                    y: 70.49,
                },
                {
                    battleKey: 'winstrate-family',
                    x: 33.75,
                    y: 63.35,
                },
                {
                    battleKey: 'interviewers-gabby-and-ty-route-111',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 35.0,
                    y: 23.35,
                },
                {
                    battleKey: 'picnicker-irene',
                    x: 26.25,
                    y: 17.63,
                },
                {
                    battleKey: 'camper-travis',
                    x: 28.75,
                    y: 1.92,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 1120,
                    location: 'Route 112',
                    subarea: 'South',
                    width: 20,
                    x: -1.56,
                    y: 50,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 111',
                    subarea: 'Desert',
                    width: 640,
                    x: 50,
                    y: -0.89,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Mauville City',
                    width: 640,
                    x: 50,
                    y: 100.89,
                },
            ],
        },
        {
            name: 'North',
            map: route111North,
            mapAnchor: MapAnchor.BottomLeft,
            items: [
                {
                    count: 2,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 46.25,
                    y: 12.79,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 48.75,
                    y: 12.79,
                },
                {
                    count: 3,
                    hidden: false,
                    slug: 'razz-berry',
                    x: 56.25,
                    y: 12.79,
                },
                {
                    count: 3,
                    hidden: false,
                    slug: 'razz-berry',
                    x: 58.75,
                    y: 12.79,
                },
                {
                    count: 1,
                    npc: true,
                    slug: 'secret-power',
                    x: 33.75,
                    y: 47.31,
                },
            ],
            battles: [
                {
                    battleKey: 'cooltrainer-m-wilton',
                    x: 23.75,
                    y: 63.59,
                },
                {
                    battleKey: 'black-belt-daisuke',
                    x: 81.25,
                    y: 68.24,
                },
                {
                    battleKey: 'cooltrainer-f-brooke',
                    x: 28.75,
                    y: 26.38,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 64,
                    location: 'Route 113',
                    width: 20,
                    x: -1.56,
                    y: 20.93,
                },
                {
                    direction: 'left',
                    height: 48,
                    location: 'Route 112',
                    subarea: 'North',
                    width: 20,
                    x: -1.56,
                    y: 68.6,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 111',
                    subarea: 'Desert',
                    width: 640,
                    x: 50,
                    y: 101.45,
                },
            ],
        },
        {
            name: 'Desert',
            map: route111Desert,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'sandstorm',
                    x: 83.75,
                    y: 92.86,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'stardust',
                    x: 31.25,
                    y: 27.92,
                },
                { count: 1, hidden: true, slug: 'stardust', x: 66.25, y: 48.7 },
                { count: 1, hidden: true, slug: 'protein', x: 48.75, y: 29.22 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'rare-candy',
                    x: 88.75,
                    y: 43.51,
                },
            ],
            encountersKey: 'hoenn-route-111-desert',
            methodSplits: [{ method: EncounterMethod.Sand, split: 'Norman' }],
            battles: [
                {
                    battleKey: 'camper-drew',
                    x: 73.75,
                    y: 5.64,
                },
                {
                    battleKey: 'camper-beau',
                    x: 53.75,
                    y: 18.63,
                },
                {
                    battleKey: 'picnicker-heidi',
                    x: 71.25,
                    y: 23.82,
                },
                {
                    battleKey: 'picnicker-becky',
                    x: 81.25,
                    y: 43.3,
                },
                {
                    battleKey: 'ruin-maniac-dusty',
                    x: 68.75,
                    y: 47.2,
                },
                {
                    battleKey: 'picnicker-celia',
                    x: 56.25,
                    y: 57.6,
                },
                {
                    battleKey: 'ruin-maniac-bryan',
                    x: 73.75,
                    y: 57.6,
                },
                {
                    battleKey: 'camper-branden',
                    x: 93.75,
                    y: 57.6,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Mirage Tower',
                    subarea: '1F',
                    width: 32,
                    x: 48.75,
                    y: 32.83,
                },
                {
                    height: 32,
                    location: 'Desert Ruins',
                    width: 32,
                    x: 73.75,
                    y: 70.41,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 111',
                    subarea: 'North',
                    width: 640,
                    x: 50,
                    y: -0.81,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 111',
                    subarea: 'South',
                    width: 640,
                    x: 50,
                    y: 100.81,
                },
            ],
        },
    ],
};

export default ROUTE_111;
