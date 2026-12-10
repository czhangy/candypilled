import { route208 } from '@/lib/data/platinum/maps';
import { EncounterMethod, MapAnchor } from '@/lib/static/enums';
import { Location } from '@/lib/static/types';

const ROUTE_208: Location = {
    name: 'Route 208',
    map: route208,
    mapAnchor: MapAnchor.Center,
    items: [
        { count: 2, hidden: false, slug: 'nanab-berry', x: 80.47, y: 32.81 },
        { count: 2, hidden: false, slug: 'razz-berry', x: 82.03, y: 32.81 },
        { count: 2, hidden: false, slug: 'bluk-berry', x: 83.59, y: 32.81 },
        { count: 2, hidden: false, slug: 'pinap-berry', x: 85.16, y: 32.81 },
        { count: 1, hidden: false, slug: 'ether', x: 50.78, y: 32.81 },
        { count: 1, hidden: false, slug: 'carbos', x: 27.34, y: 4.69 },
        { count: 1, hidden: false, slug: 'great-ball', x: 24.22, y: 51.56 },
        { count: 1, hidden: true, slug: 'star-piece', x: 8.59, y: 42.19 },
        { count: 1, hidden: true, slug: 'tiny-mushroom', x: 69.53, y: 85.94 },
        { count: 1, npc: true, slug: 'odd-keystone', x: 83.64, y: 90.82 },
    ],
    encountersKey: 'sinnoh-route-208',
    methodSplits: [
        { method: EncounterMethod.Grass, split: 'Fantina' },
        { method: EncounterMethod.Surf, split: 'Byron' },
        { method: EncounterMethod.GoodRod, split: 'Maylene' },
        { method: EncounterMethod.OldRod, split: 'Fantina' },
        { method: EncounterMethod.HoneyTree, split: 'Fantina' },
    ],
    battles: [
        {
            battleKey: 'hiker-jonathan',
            x: 38.33,
            y: 59.57,
        },
        {
            battleKey: 'black-belt-kyle',
            x: 33.64,
            y: 31.45,
        },
        {
            battleKey: 'hiker-robert',
            x: 57.08,
            y: 56.45,
        },
        {
            battleKey: 'aroma-lady-hannah',
            x: 77.39,
            y: 50.2,
        },
        {
            battleKey: 'artist-william',
            x: 86.77,
            y: 62.7,
        },
        {
            battleKey: 'fisherman-cody',
            x: 46.14,
            y: 72.07,
        },
        {
            battleKey: 'hiker-alexander',
            x: 10.21,
            y: 47.07,
        },
    ],
    transitions: [
        {
            direction: 'right',
            height: 512,
            location: 'Hearthome City',
            subarea: 'City',
            width: 20,
            x: 100.98,
            y: 50,
        },
        {
            height: 32,
            location: 'Mt. Coronet',
            subarea: '1F (207)',
            width: 32,
            x: 11.43,
            y: 64.06,
        },
    ],
};

export default ROUTE_208;
