import {
    undergroundPathEastWestTunnel,
    undergroundPathNorthSouthTunnel,
} from '@/lib/data/frlg/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const UNDERGROUND_PATH: Location = {
    name: 'Underground Path',
    subareas: [
        {
            name: 'East-West Tunnel',
            map: undergroundPathEastWestTunnel,
            mapAnchor: MapAnchor.Left,
            items: [
                { count: 1, hidden: true, slug: 'ether', x: 69.62, y: 33.33 },
                { count: 1, hidden: true, slug: 'potion', x: 8.86, y: 50.0 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'burn-heal',
                    x: 56.96,
                    y: 50.0,
                },
                { count: 1, hidden: true, slug: 'ice-heal', x: 88.61, y: 50.0 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'awakening',
                    x: 39.24,
                    y: 66.67,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'paralyze-heal',
                    x: 21.52,
                    y: 83.33,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'antidote',
                    x: 78.48,
                    y: 83.33,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 7',
                    width: 32,
                    x: 1.82,
                    y: 60.42,
                },
                {
                    height: 32,
                    location: 'Route 8',
                    width: 32,
                    x: 98.1,
                    y: 45.83,
                },
            ],
        },
        {
            name: 'North-South Tunnel',
            encountersKey: 'underground-path-north-south-tunnel',
            methodSplits: [{ method: EncounterMethod.Trade, split: 'Misty' }],
            map: undergroundPathNorthSouthTunnel,
            mapAnchor: MapAnchor.Top,
            items: [
                { count: 1, hidden: true, slug: 'antidote', x: 71.43, y: 9.68 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'paralyze-heal',
                    x: 42.86,
                    y: 24.19,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'awakening',
                    x: 14.29,
                    y: 38.71,
                },
                { count: 1, hidden: true, slug: 'potion', x: 71.43, y: 48.39 },
                { count: 1, hidden: true, slug: 'ether', x: 42.86, y: 62.9 },
                {
                    count: 1,
                    hidden: true,
                    slug: 'ice-heal',
                    x: 85.71,
                    y: 85.48,
                },
                {
                    count: 1,
                    hidden: true,
                    slug: 'burn-heal',
                    x: 28.57,
                    y: 91.94,
                },
            ],
            transitions: [
                {
                    height: 32,
                    location: 'Route 5',
                    width: 32,
                    x: 78.57,
                    y: 4.44,
                },
                {
                    height: 32,
                    location: 'Route 6',
                    width: 32,
                    x: 20.54,
                    y: 96.17,
                },
            ],
        },
    ],
};

export default UNDERGROUND_PATH;
