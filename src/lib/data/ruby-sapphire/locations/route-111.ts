import {
    route111Desert,
    route111North,
    route111South,
} from '@/lib/data/ruby-sapphire/maps';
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
                { count: 1, hidden: false, slug: 'hp-up', x: 8.75, y: 67.1 },
                {
                    battleKey: 'winstrate-family',
                    count: 1,
                    slug: 'macho-brace',
                },
            ],
            encountersKey: 'hoenn-route-111',
            methodSplits: [
                { method: EncounterMethod.OldRod, split: 'Brawly' },
                { method: EncounterMethod.RockSmash, split: 'Flannery' },
                { method: EncounterMethod.GoodRod, split: 'Winona' },
                { method: EncounterMethod.SuperRod, split: 'Winona' },
                { method: EncounterMethod.Surf, split: 'Winona' },
            ],
            battles: [
                {
                    battleKey: 'winstrate-family',
                    x: 33.75,
                    y: 66.89,
                },
                {
                    battleKey: 'interviewers-gabby-and-ty-route-111',
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                    x: 35,
                    y: 30.73,
                },
                {
                    battleKey: 'picnicker-irene',
                    x: 26.25,
                    y: 25.6,
                },
                {
                    battleKey: 'camper-travis',
                    x: 28.75,
                    y: 11.41,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 1240,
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
                    y: -0.81,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Mauville City',
                    width: 640,
                    x: 50,
                    y: 100.81,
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
                    y: 12.94,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 48.75,
                    y: 12.94,
                },
                {
                    count: 3,
                    hidden: false,
                    slug: 'razz-berry',
                    x: 56.25,
                    y: 12.94,
                },
                {
                    count: 3,
                    hidden: false,
                    slug: 'razz-berry',
                    x: 58.75,
                    y: 12.94,
                },
                {
                    count: 1,
                    npc: true,
                    slug: 'secret-power',
                    x: 33.75,
                    y: 47.87,
                },
            ],
            battles: [
                {
                    battleKey: 'cooltrainer-m-wilton',
                    x: 23.75,
                    y: 64.34,
                },
                {
                    battleKey: 'black-belt-daisuke',
                    x: 81.25,
                    y: 69.04,
                },
                {
                    battleKey: 'cooltrainer-f-brooke',
                    x: 28.75,
                    y: 29.04,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 64,
                    location: 'Route 113',
                    width: 20,
                    x: -1.56,
                    y: 21.18,
                },
                {
                    direction: 'left',
                    height: 48,
                    location: 'Route 112',
                    subarea: 'North',
                    width: 20,
                    x: -1.56,
                    y: 69.41,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 111',
                    subarea: 'Desert',
                    width: 640,
                    x: 50,
                    y: 101.47,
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
                    x: 81.25,
                    y: 97.42,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'stardust',
                    x: 31.25,
                    y: 31.61,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'stardust',
                    x: 66.25,
                    y: 52.26,
                },
                { count: 1, hidden: true, slug: 'protein', x: 48.75, y: 32.9 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'rare-candy',
                    x: 88.75,
                    y: 47.1,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'root-fossil',
                    x: 81.25,
                    y: 10.97,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'claw-fossil',
                    x: 83.75,
                    y: 10.97,
                },
            ],
            encountersKey: 'hoenn-route-111-desert',
            methodSplits: [{ method: EncounterMethod.Sand, split: 'Norman' }],
            battles: [
                {
                    battleKey: 'camper-cliff',
                    x: 53.75,
                    y: 22.38,
                },
                {
                    battleKey: 'picnicker-heidi',
                    x: 71.25,
                    y: 27.54,
                },
                {
                    battleKey: 'camper-drew',
                    x: 61.25,
                    y: 39.15,
                },
                {
                    battleKey: 'ruin-maniac-dusty',
                    x: 68.75,
                    y: 50.77,
                },
                {
                    battleKey: 'picnicker-becky',
                    x: 81.25,
                    y: 54.64,
                },
            ],
            transitions: [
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
                {
                    height: 32,
                    location: 'Desert Ruins',
                    width: 32,
                    x: 73.75,
                    y: 73.79,
                },
            ],
        },
    ],
};

export default ROUTE_111;
