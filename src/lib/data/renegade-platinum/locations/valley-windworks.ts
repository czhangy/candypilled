import {
    valleyWindworks,
    valleyWindworksInterior,
} from '@/lib/data/renegade-platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALLEY_WINDWORKS: Location = {
    name: 'Valley Windworks',
    subareas: [
        {
            name: 'Exterior',
            map: valleyWindworks,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 99,
                    hidden: false,
                    slug: 'thunderbolt',
                    x: 39.06,
                    y: 35.94,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'max-elixir',
                    x: 39.06,
                    y: 35.94,
                },
                { count: 1, hidden: false, slug: 'magnet', x: 70.31, y: 64.06 },
                {
                    count: 99,
                    hidden: false,
                    slug: 'shock-wave',
                    x: 17.19,
                    y: 42.19,
                },
            ],
            encountersKey: 'valley-windworks',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Gardenia' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.SuperRod, split: 'Candice' },
                { method: EncounterMethod.PokeRadar, split: 'Gardenia' },
                { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-valley-windworks',
                    x: 61.04,
                    y: 47.07,
                },
            ],
            transitions: [
                {
                    direction: 'left',
                    height: 512,
                    location: 'Route 205',
                    subarea: 'South',
                    width: 20,
                    x: -1.95,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Valley Windworks',
                    subarea: 'Interior',
                    width: 32,
                    x: 61.04,
                    y: 45.51,
                },
            ],
        },
        {
            name: 'Interior',
            map: valleyWindworksInterior,
            mapAnchor: MapAnchor.Center,
            battles: [
                {
                    battleKey: 'galactic-grunt-m-valley-windworks-interior',
                    x: 11.72,
                    y: 38.2,
                },
                {
                    battleKey: 'galactic-grunt-m-valley-windworks-interior-2',
                    x: 52.63,
                    y: 4.59,
                },
                {
                    battleKey: 'commander-mars-valley-windworks',
                    x: 88.99,
                    y: 31.48,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Valley Windworks',
                    subarea: 'Exterior',
                    width: 32,
                    x: 52.27,
                    y: 96.22,
                },
            ],
        },
    ],
};

export default VALLEY_WINDWORKS;
