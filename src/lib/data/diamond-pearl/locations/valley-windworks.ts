import {
    valleyWindworks,
    valleyWindworksInterior,
} from '@/lib/data/diamond-pearl/maps';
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
                    count: 1,
                    hidden: false,
                    slug: 'thunderbolt',
                    x: 57.81,
                    y: 14.06,
                },
                { count: 1, hidden: false, slug: 'potion', x: 70.31, y: 64.06 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'max-elixir',
                    x: 35.94,
                    y: 32.81,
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
                    x: 11.72,
                    y: 38.1,
                },
                {
                    battleKey: 'galactic-grunt-m-valley-windworks-interior-2',
                    x: 52.63,
                    y: 4.49,
                },
                {
                    battleKey: 'commander-mars-valley-windworks-interior',
                    x: 88.99,
                    y: 31.38,
                },
            ],
        },
    ],
};

export default VALLEY_WINDWORKS;
