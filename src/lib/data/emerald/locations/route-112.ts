import { route112North, route112South } from '@/lib/data/emerald/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_112: Location = {
    name: 'Route 112',
    subareas: [
        {
            name: 'South',
            map: route112South,
            mapAnchor: MapAnchor.BottomRight,
            items: [
                { count: 1, hidden: false, slug: 'nugget', x: 36.25, y: 58.75 },
            ],
            encountersKey: 'hoenn-route-112',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Flannery' },
            ],
            battles: [
                {
                    battleKey: 'camper-larry',
                    x: 73.75,
                    y: 73.36,
                },
                {
                    battleKey: 'picnicker-carol',
                    x: 56.25,
                    y: 65.86,
                },
                {
                    battleKey: 'hiker-trent',
                    x: 38.75,
                    y: 50.86,
                },
                {
                    battleKey: 'hiker-brice',
                    x: 61.25,
                    y: 35.86,
                },
            ],
            transitions: [
                {
                    direction: 'right',
                    height: 640,
                    location: 'Route 111',
                    subarea: 'South',
                    width: 20,
                    x: 101.56,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Fiery Path',
                    width: 32,
                    x: 28.75,
                    y: 41.25,
                },
                {
                    height: 32,
                    location: 'Jagged Pass',
                    width: 32,
                    x: 17.5,
                    y: 66.25,
                },
                {
                    direction: 'left',
                    height: 640,
                    location: 'Lavaridge Town',
                    width: 20,
                    x: -1.56,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Mt. Chimney',
                    subarea: 'Pre-Lavaridge',
                    width: 32,
                    x: 72.5,
                    y: 18.75,
                },
            ],
        },
        {
            name: 'North',
            map: route112North,
            mapAnchor: MapAnchor.Center,
            items: [
                {
                    count: 2,
                    hidden: false,
                    slug: 'rawst-berry',
                    x: 68.75,
                    y: 32.5,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'pecha-berry',
                    x: 71.25,
                    y: 32.5,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'pecha-berry',
                    x: 73.75,
                    y: 32.5,
                },
                {
                    count: 2,
                    hidden: false,
                    slug: 'rawst-berry',
                    x: 76.25,
                    y: 32.5,
                },
            ],
            encountersKey: 'hoenn-route-112',
            methodSplits: [
                { method: EncounterMethod.Grass, split: 'Flannery' },
            ],
            battles: [
                {
                    battleKey: 'kindler-bryant',
                    x: 78.75,
                    y: 36.72,
                },
                {
                    battleKey: 'aroma-lady-shayla',
                    x: 78.75,
                    y: 56.72,
                },
            ],
            transitions: [
                {
                    direction: 'right',
                    height: 320,
                    location: 'Route 111',
                    subarea: 'North',
                    width: 20,
                    x: 101.56,
                    y: 50,
                },
                {
                    height: 32,
                    location: 'Fiery Path',
                    width: 32,
                    x: 56.25,
                    y: 52.5,
                },
            ],
        },
    ],
};

export default ROUTE_112;
