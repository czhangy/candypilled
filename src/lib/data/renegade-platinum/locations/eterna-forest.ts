import {
    eternaForestExterior,
    eternaForestInterior,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ETERNA_FOREST: Location = {
    name: 'Eterna Forest',
    subareas: [
        {
            name: 'Interior',
            map: eternaForestInterior,
            mapAnchor: MapAnchor.BottomLeft,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'antidote',
                    x: 16.15,
                    y: 84.9,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'paralyze-heal',
                    x: 43.23,
                    y: 61.98,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'net-ball',
                    x: 52.6,
                    y: 89.06,
                },
                {
                    count: 99,
                    hidden: false,
                    slug: 'shadow-claw',
                    x: 84.9,
                    y: 13.02,
                },
                { count: 1, hidden: false, slug: 'potion', x: 88.02, y: 85.94 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'leaf-stone',
                    x: 18.23,
                    y: 69.27,
                },
                { count: 99, npc: true, slug: 'return', x: 84.93, y: 37.56 },
            ],
            encountersKey: 'eterna-forest',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
                { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
            ],
            tagPartner: [{ battleKey: 'pkmn-trainer-cheryl-tag' }],
            battles: [
                {
                    battleKey: 'pkmn-trainer-cheryl',
                    x: 29.72,
                    y: 86.52,
                },
                {
                    battleKey: 'bug-catcher-jack',
                    x: 39.1,
                    y: 69.86,
                },
                {
                    battleKey: 'lass-briana',
                    x: 42.22,
                    y: 69.86,
                },
                {
                    battleKey: 'psychic-lindsey',
                    x: 52.64,
                    y: 69.86,
                },
                {
                    battleKey: 'psychic-elijah',
                    x: 57.85,
                    y: 69.86,
                },
                {
                    battleKey: 'bug-catcher-donald',
                    x: 68.26,
                    y: 86.52,
                },
                {
                    battleKey: 'bug-catcher-phillip',
                    x: 68.26,
                    y: 90.69,
                },
                {
                    battleKey: 'psychic-kody',
                    x: 77.64,
                    y: 69.86,
                },
                {
                    battleKey: 'psychic-rachael',
                    x: 80.76,
                    y: 69.86,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Old Chateau',
                    subarea: 'Entrance',
                    width: 32,
                    x: 77.6,
                    y: 15.62,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 205',
                    subarea: 'South',
                    width: 1536,
                    x: 50,
                    y: 100.65,
                },
                {
                    direction: 'right',
                    height: 1536,
                    location: 'Route 205',
                    subarea: 'North',
                    width: 20,
                    x: 100.65,
                    y: 50,
                },
            ],
        },
        {
            name: 'Exterior',
            map: eternaForestExterior,
            mapAnchor: MapAnchor.BottomLeft,
            items: [
                {
                    count: 5,
                    hidden: false,
                    slug: 'razz-berry',
                    x: 60.16,
                    y: 66.41,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'bluk-berry',
                    x: 61.72,
                    y: 66.41,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'cheri-berry',
                    x: 63.28,
                    y: 66.41,
                },
                {
                    count: 5,
                    hidden: false,
                    slug: 'oran-berry',
                    x: 64.84,
                    y: 66.41,
                },
                {
                    count: 99,
                    hidden: false,
                    slug: 'sleep-talk',
                    x: 80.47,
                    y: 89.84,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'silver-powder',
                    x: 57.03,
                    y: 92.97,
                },
            ],
            encountersKey: 'eterna-forest',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
                { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
            ],
            transitions: [
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 205',
                    subarea: 'South',
                    width: 1024,
                    x: 50,
                    y: 100.98,
                },
                {
                    direction: 'right',
                    height: 1024,
                    location: 'Route 205',
                    subarea: 'North',
                    width: 20,
                    x: 100.98,
                    y: 50,
                },
            ],
        },
    ],
};

export default ETERNA_FOREST;
