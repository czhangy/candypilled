import { route206 } from '@/lib/data/diamond-pearl/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_206: Location = {
    name: 'Route 206',
    map: route206,
    mapAnchor: MapAnchor.Top,
    items: [
        { count: 1, hidden: false, slug: 'poison-barb', x: 14.06, y: 37.11 },
        { count: 1, hidden: false, slug: 'full-heal', x: 79.69, y: 80.86 },
        { count: 1, hidden: false, slug: 'burn-heal', x: 45.31, y: 59.77 },
        { count: 1, hidden: false, slug: 'super-repel', x: 82.81, y: 43.36 },
        { count: 1, hidden: true, slug: 'elixir', x: 79.69, y: 55.86 },
        { count: 1, hidden: true, slug: 'potion', x: 23.44, y: 46.48 },
        { count: 1, hidden: false, slug: 'rawst-berry', x: 17.19, y: 40.23 },
        { count: 1, hidden: false, slug: 'rawst-berry', x: 20.31, y: 40.23 },
        { count: 1, hidden: false, slug: 'razz-berry', x: 23.44, y: 90.23 },
        { count: 1, hidden: false, slug: 'razz-berry', x: 26.56, y: 90.23 },
        { count: 1, hidden: false, slug: 'exp-share', x: 53.13, y: 0.39 },
    ],
    encountersKey: 'sinnoh-route-206',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Maylene' },
        { method: EncounterMethod.HoneyTree, split: 'Maylene' },
    ],
    battles: [
        {
            battleKey: 'cyclist-m-axel',
            x: 45.41,
            y: 19.58,
        },
        {
            battleKey: 'cyclist-f-megan',
            x: 36.04,
            y: 27.39,
        },
        {
            battleKey: 'cyclist-m-james',
            x: 51.66,
            y: 35.99,
        },
        {
            battleKey: 'cyclist-f-nicole',
            x: 36.04,
            y: 43.02,
        },
        {
            battleKey: 'cyclist-m-john',
            x: 48.54,
            y: 53.17,
        },
        {
            battleKey: 'cyclist-m-ryan',
            x: 39.16,
            y: 65.67,
        },
        {
            battleKey: 'cyclist-f-rachel',
            x: 36.04,
            y: 72.71,
        },
        {
            battleKey: 'cyclist-f-kayla',
            x: 57.91,
            y: 77.39,
        },
        {
            battleKey: 'hiker-theodore',
            x: 73.54,
            y: 35.99,
        },
    ],
    transitions: [
        {
            direction: 'up',
            height: 20,
            location: 'Eterna City',
            width: 512,
            x: 50,
            y: -0.49,
        },
        {
            direction: 'down',
            height: 20,
            location: 'Route 207',
            width: 512,
            x: 50,
            y: 100.49,
        },
        {
            height: 32,
            location: 'Wayward Cave',
            subarea: '1F',
            width: 32,
            x: 35.94,
            y: 27.73,
        },
        {
            height: 32,
            location: 'Wayward Cave',
            subarea: '1F',
            width: 32,
            x: 70.31,
            y: 24.56,
        },
    ],
};

export default ROUTE_206;
