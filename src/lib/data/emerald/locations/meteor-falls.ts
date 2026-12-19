import {
    meteorFalls1f,
    meteorFalls1fBack,
    meteorFallsB1f,
    meteorFallsB1fBack,
} from '@/lib/data/emerald/maps';
import { GEN_3_TRUE_DOUBLE_WIDTH } from '@/lib/static/constants';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const WALLACE_METHOD_SPLITS = [
    { method: EncounterMethod.Cave, split: 'Wallace' },
    { method: EncounterMethod.OldRod, split: 'Wallace' },
    { method: EncounterMethod.GoodRod, split: 'Wallace' },
    { method: EncounterMethod.SuperRod, split: 'Wallace' },
    { method: EncounterMethod.Surf, split: 'Wallace' },
];

const METEOR_FALLS: Location = {
    name: 'Meteor Falls',
    subareas: [
        {
            name: '1F',
            map: meteorFalls1f,
            mapAnchor: MapAnchor.Top,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'iron-tail',
                    x: 8.33,
                    y: 10.71,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'moon-stone',
                    x: 8.33,
                    y: 34.52,
                },
                {
                    count: 1,
                    hidden: false,
                    slug: 'full-heal',
                    x: 91.67,
                    y: 13.1,
                },
                { count: 1, hidden: false, slug: 'pp-up', x: 88.33, y: 77.38 },
            ],
            encountersKey: 'meteor-falls-area',
            methodSplits: [
                { method: EncounterMethod.Cave, split: 'Flannery' },
                { method: EncounterMethod.OldRod, split: 'Flannery' },
                { method: EncounterMethod.GoodRod, split: 'Flannery' },
                { method: EncounterMethod.SuperRod, split: 'Flannery' },
                { method: EncounterMethod.Surf, split: 'Flannery' },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F Back',
                    width: 32,
                    x: 35.0,
                    y: 7.59,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: 'B1F',
                    width: 32,
                    x: 18.33,
                    y: 10.71,
                },
                {
                    height: 32,
                    location: 'Route 114',
                    width: 32,
                    x: 91.67,
                    y: 45.68,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: 'B1F',
                    width: 32,
                    x: 88.33,
                    y: 66.96,
                },
                {
                    height: 32,
                    location: 'Route 115',
                    subarea: 'South',
                    width: 32,
                    x: 21.67,
                    y: 95.68,
                },
            ],
        },
        {
            name: '1F Back',
            map: meteorFalls1fBack,
            mapAnchor: MapAnchor.Center,
            encountersKey: 'meteor-falls-back',
            methodSplits: WALLACE_METHOD_SPLITS,
            battles: [
                {
                    battleKey: 'old-couple-john-and-jay',
                    x: 23.33,
                    y: 38.57,
                    customWidth: GEN_3_TRUE_DOUBLE_WIDTH,
                },
                {
                    battleKey: 'dragon-tamer-nicolas',
                    x: 45.0,
                    y: 7.32,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: 'B1F',
                    width: 32,
                    x: 15.0,
                    y: 45.31,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: 'B1F',
                    width: 32,
                    x: 25.0,
                    y: 64.06,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: 'B1F',
                    width: 32,
                    x: 71.67,
                    y: 73.44,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F',
                    width: 32,
                    x: 35.0,
                    y: 94.34,
                },
            ],
        },
        {
            name: 'B1F',
            map: meteorFallsB1f,
            mapAnchor: MapAnchor.Bottom,
            encountersKey: 'meteor-falls-b1f',
            methodSplits: WALLACE_METHOD_SPLITS,
            transitions: [
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: 'B1F Back',
                    width: 32,
                    x: 60.34,
                    y: 8.55,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F Back',
                    width: 32,
                    x: 18.97,
                    y: 16.45,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F Back',
                    width: 32,
                    x: 25.86,
                    y: 29.28,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F Back',
                    width: 32,
                    x: 63.79,
                    y: 40.13,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F',
                    width: 32,
                    x: 12.07,
                    y: 61.02,
                },
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: '1F',
                    width: 32,
                    x: 70.69,
                    y: 98.03,
                },
            ],
        },
        {
            name: 'B1F Back',
            map: meteorFallsB1fBack,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'dragon-claw',
                    x: 50,
                    y: 19.44,
                },
            ],
            encountersKey: 'meteor-falls-backsmall-room',
            methodSplits: WALLACE_METHOD_SPLITS,
            transitions: [
                {
                    height: 32,
                    location: 'Meteor Falls',
                    subarea: 'B1F',
                    width: 32,
                    x: 50.0,
                    y: 90.28,
                },
            ],
        },
    ],
};

export default METEOR_FALLS;
