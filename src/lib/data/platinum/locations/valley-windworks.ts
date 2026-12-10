import {
    valleyWindworksExterior,
    valleyWindworksInterior,
} from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const VALLEY_WINDWORKS: Location = {
    name: 'Valley Windworks',
    subareas: [
        {
            name: 'Exterior',
            map: valleyWindworksExterior,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 1,
                    hidden: false,
                    slug: 'thunderbolt',
                    x: 57.81,
                    y: 14.06,
                },
                { count: 1, hidden: false, slug: 'potion', x: 70.31, y: 64.06 },
                {
                    count: 1,
                    hidden: false,
                    slug: 'electirizer',
                    x: 26.56,
                    y: 29.69,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'max-elixir',
                    x: 39.06,
                    y: 35.94,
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
                    y: 50.0,
                },
                {
                    height: 32,
                    location: 'Valley Windworks',
                    subarea: 'Interior',
                    width: 32,
                    x: 60.94,
                    y: 44.92,
                },
            ],
            encountersKey: 'valley-windworks',
            methodSplits: [
                { method: EncounterMethod.Surf, split: 'Byron' },
                { method: EncounterMethod.OldRod, split: 'Gardenia' },
                { method: EncounterMethod.GoodRod, split: 'Maylene' },
                { method: EncounterMethod.HoneyTree, split: 'Gardenia' },
                { method: EncounterMethod.Grass, split: 'Gardenia' },
                { method: EncounterMethod.Static, split: 'Gardenia' },
            ],
            battles: [
                {
                    battleKey: 'galactic-grunt-m-valley-windworks',
                    x: 61.04,
                    y: 47.07,
                },
            ],
        },
        {
            name: 'Interior',
            map: valleyWindworksInterior,
            mapAnchor: MapAnchor.Center,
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
            battles: [
                {
                    battleKey: 'galactic-grunt-m-valley-windworks-interior-1',
                    x: 11.86,
                    y: 38.24,
                },
                {
                    battleKey: 'galactic-grunt-m-valley-windworks-interior-2',
                    x: 52.49,
                    y: 4.62,
                },
                {
                    battleKey: 'commander-mars-valley-windworks-interior',
                    x: 89.28,
                    y: 31.51,
                },
            ],
        },
    ],
};

export default VALLEY_WINDWORKS;
