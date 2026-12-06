import {
    route210NorthDawn,
    route210NorthLucas,
    route210South,
} from '@/lib/data/renegade-platinum/maps';
import {
    GEN_4_TRUE_DOUBLE_HEIGHT,
    GEN_4_TRUE_DOUBLE_WIDTH,
} from '@/lib/static/constants';
import { EncounterMethod, ItemCategory, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_210: Location = {
    name: 'Route 210',
    subareas: [
        {
            name: 'South',
            map: route210South,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'sinnoh-route-210-south',
            items: [
                {
                    category: ItemCategory.Berry,
                    count: 2,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'aspear-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'razz-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'pinap-berry',
                },
                {
                    category: ItemCategory.KeyItem,
                    count: 1,
                    hidden: false,
                    method: 'Gift from Cynthia',
                    slug: 'old-charm',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Gift from NPC',
                    slug: 'roost',
                },
            ],
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Maylene' },
                { method: EncounterMethod.PokeRadar, split: 'Maylene' },
                { method: EncounterMethod.HoneyTree, split: 'Maylene' },
            ],
            battles: [
                {
                    battleKey: 'jogger-wyatt',
                    x: 86.04,
                    y: 75.1,
                },
                {
                    battleKey: 'rancher-marco',
                    x: 36.04,
                    y: 79.79,
                },
                {
                    battleKey: 'belle-and-pa-ava-and-matt',
                    customHeight: 46,
                    x: 61.04,
                    y: 61.82,
                },
                {
                    battleKey: 'twins-teri-and-tia',
                    customWidth: GEN_4_TRUE_DOUBLE_WIDTH,
                    x: 43.85,
                    y: 51.66,
                },
                {
                    battleKey: 'pkmn-breeder-kahlil',
                    x: 32.91,
                    y: 43.85,
                },
                {
                    battleKey: 'pkmn-breeder-amber',
                    x: 61.04,
                    y: 39.16,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Café Cabin',
                    width: 32,
                    x: 70.51,
                    y: 25.1,
                },
                {
                    direction: 'right',
                    height: 1024,
                    location: 'Route 215',
                    width: 20,
                    x: 101.95,
                    y: 50.0,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Solaceon Town',
                    width: 512,
                    x: 50.0,
                    y: 100.98,
                },
                {
                    direction: 'up',
                    height: 20,
                    location: 'Route 210',
                    subarea: 'North',
                    width: 512,
                    x: 50.0,
                    y: -0.98,
                },
            ],
        },
        {
            name: 'North',
            map: { male: route210NorthDawn, female: route210NorthLucas },
            mapAnchor: MapAnchor.BottomRight,
            tutorMoves: [
                {
                    shards: { blue: 0, green: 0, red: 0, yellow: 0 },
                    slug: 'draco-meteor',
                },
            ],
            encountersKey: 'sinnoh-route-210-north',
            items: [
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'sitrus-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'chesto-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'wiki-berry',
                },
                {
                    category: ItemCategory.Berry,
                    count: 1,
                    hidden: false,
                    method: 'Berry tree',
                    slug: 'aguav-berry',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'solar-beam',
                },
                {
                    category: ItemCategory.TmHm,
                    count: 1,
                    hidden: false,
                    method: 'Ground',
                    slug: 'hurricane',
                },
            ],
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Byron' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Byron' },
                { method: EncounterMethod.GoodRod, split: 'Byron' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
                { method: EncounterMethod.PokeRadar, split: 'Byron' },
                { method: EncounterMethod.HoneyTree, split: 'Byron' },
            ],
            battles: [
                {
                    battleKey: 'ninja-boy-brennan',
                    x: 73.4,
                    y: 92.5,
                },
                {
                    battleKey: 'ninja-boy-fabian',
                    x: 85.9,
                    y: 90.9,
                },
                {
                    battleKey: 'ninja-boy-bruce',
                    x: 96.4,
                    y: 78.3,
                },
                {
                    battleKey: 'ninja-boy-joel',
                    x: 88,
                    y: 29.9,
                },
                {
                    battleKey: 'ace-trainer-f-alyssa',
                    x: 70.3,
                    y: 34.4,
                },
                {
                    battleKey: 'double-team-zac-and-jen',
                    customHeight: GEN_4_TRUE_DOUBLE_HEIGHT,
                    x: 59.9,
                    y: 26,
                },
                {
                    battleKey: 'ace-trainer-m-ernest',
                    x: 56.8,
                    y: 15.6,
                },
                {
                    battleKey: 'ninja-boy-davido',
                    x: 20.3,
                    y: 14.3,
                },
                {
                    battleKey: 'dragon-tamer-patrick',
                    x: 22.4,
                    y: 45.4,
                },
                {
                    battleKey: 'black-belt-adam',
                    x: 40,
                    y: 43.8,
                },
                {
                    battleKey: 'ninja-boy-nathan',
                    x: 47.4,
                    y: 34.6,
                },
                {
                    battleKey: 'bird-keeper-brianna',
                    x: 32.8,
                    y: 32.9,
                },
                {
                    battleKey: 'veteran-brian',
                    x: 15.1,
                    y: 25.1,
                },
                {
                    battleKey: 'pkmn-trainer-dawn-route-210-north',
                    gender: 'male',
                    x: 1.6,
                    y: 29.8,
                },
                {
                    battleKey: 'pkmn-trainer-lucas-route-210-north',
                    gender: 'female',
                    x: 1.6,
                    y: 29.8,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 1024,
                    location: 'Celestic Town',
                    subarea: 'Town',
                    width: 20,
                    x: -0.65,
                    y: 50,
                },
                {
                    direction: 'down',
                    height: 20,
                    location: 'Route 210',
                    subarea: 'South',
                    width: 1536,
                    x: 50.0,
                    y: 100.98,
                },
            ],
        },
    ],
};

export default ROUTE_210;
